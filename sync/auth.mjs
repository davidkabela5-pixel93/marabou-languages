const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,"0")).join("");
const random=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const hash=async s=>hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)));
const sixDigits=()=>{const a=new Uint32Array(1);do{crypto.getRandomValues(a);}while(a[0]>=4294000000);return String(a[0]%1000000).padStart(6,"0");};
const codeDigest=async(code,secret)=>{const enc=new TextEncoder();const key=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return hex(await crypto.subtle.sign("HMAC",key,enc.encode("pairing:"+code)));};
const valid=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s);
async function body(req){
 if(!req.headers.get("Content-Type")?.startsWith("application/json"))throw Error("input");
 const reader=req.body.getReader();let size=0,raw="";const dec=new TextDecoder();
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>2048){await reader.cancel();throw Error("input");}raw+=dec.decode(value,{stream:true});}
 return JSON.parse(raw+dec.decode());
}
export async function deviceRoute(req,env,out,path){
 const db=env.DB,now=Date.now(),bearer=req.headers.get("Authorization")||"",token=bearer.startsWith("Bearer ")?bearer.slice(7):"";
 if(!["/v1/devices/bootstrap","/v1/devices/me","/v1/devices","/v1/devices/rename","/v1/devices/revoke","/v1/pairings","/v1/pairings/redeem"].includes(path))return out({error:"not_found"},404);
 if(req.method!==((path.endsWith("/me")||path==="/v1/devices")?"GET":"POST"))return out({error:"method"},405);
 if(!(await env.SYNC_LIMITER.limit({key:"devices:"+ (req.headers.get("CF-Connecting-IP")||"unknown")})).success)return out({error:"rate_limit"},429);
 let device=null;
 if(valid(token))device=await db.prepare("SELECT id,label FROM sync_devices WHERE token_hash=? AND revoked_at IS NULL").bind(await hash(token)).first();
 if(path.endsWith("/me"))return device?out({device}):out({error:"auth"},401);
 if(["/v1/devices","/v1/devices/rename","/v1/devices/revoke"].includes(path)){
 if(!device)return out({error:"auth"},401);
 if(path==="/v1/devices"){const rows=await db.prepare("SELECT id,label,created_at,last_sync_at FROM sync_devices WHERE revoked_at IS NULL ORDER BY created_at,id").all();return out({currentId:device.id,devices:rows.results});}
 let data;try{data=await body(req);}catch{return out({error:"input"},400);}
 if(typeof data?.id!=="string"||data.id.length>64)return out({error:"input"},400);
 if(path.endsWith("/rename")){
 if(typeof data.label!=="string"||!data.label.trim()||data.label.length>60)return out({error:"input"},400);
 const r=await db.prepare("UPDATE sync_devices SET label=? WHERE id=? AND revoked_at IS NULL AND EXISTS (SELECT 1 FROM sync_devices WHERE id=? AND revoked_at IS NULL)").bind(data.label.trim(),data.id,device.id).run();return r.meta.changes?out({ok:true}):out({error:"not_found"},404);}
 if(data.id===device.id)return out({error:"self_revoke"},409);
 const r=await db.prepare("UPDATE sync_devices SET revoked_at=? WHERE id=? AND revoked_at IS NULL AND EXISTS (SELECT 1 FROM sync_devices WHERE id=? AND revoked_at IS NULL)").bind(now,data.id,device.id).run();return r.meta.changes?out({ok:true}):out({error:"not_found"},404);
 }
 if(path==="/v1/pairings"){
 if(!device)return out({error:"auth"},401);
 const expires=now+300000;
 await db.prepare("DELETE FROM sync_pairings WHERE expires_at<=?").bind(now).run();
 for(let i=0;i<8;i++){const code=sixDigits();const digest=await codeDigest(code,env.SYNC_ADMIN_TOKEN);const results=await db.batch([db.prepare("DELETE FROM sync_pairings WHERE issuer_id=? AND consumed_by IS NULL").bind(device.id),db.prepare("INSERT OR IGNORE INTO sync_pairings(code_hash,issuer_id,expires_at) VALUES(?,?,?)").bind(digest,device.id,expires)]);const result=results[1];if(result.meta.changes===1)return out({code,expiresAt:expires},201);}
 return out({error:"unavailable"},503);
 }
 if(path.endsWith("/bootstrap")&&(!valid(token)||await hash(token)!==await hash(env.SYNC_ADMIN_TOKEN)))return out({error:"auth"},401);
 let data;try{data=await body(req);}catch{return out({error:"input"},400);}
 if(typeof data?.label!=="string"||!data.label.trim()||data.label.length>60)return out({error:"input"},400);
 const id=crypto.randomUUID(),secret=random(32),digest=await hash(secret),label=data.label.trim();
 if(path.endsWith("/bootstrap")){
 const r=await db.prepare("INSERT INTO sync_devices(id,label,token_hash,created_at) SELECT ?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM sync_devices)").bind(id,label,digest,now).run();
 if(r.meta.changes!==1)return out({error:"already_initialized"},409);
 }else{
 if(typeof data.code!=="string"||!/^[0-9]{6}$/.test(data.code))return out({error:"input"},400);
 // Atomic global fixed-window budget: at most 10 redemption attempts per five-minute window.
 const budget=await db.prepare("INSERT INTO sync_pairing_budget(id,window_start,attempts) VALUES(1,?,1) ON CONFLICT(id) DO UPDATE SET window_start=CASE WHEN window_start<=? THEN excluded.window_start ELSE window_start END, attempts=CASE WHEN window_start<=? THEN 1 ELSE attempts+1 END WHERE window_start<=? OR attempts<10").bind(now,now-300000,now-300000,now-300000).run();
 if(budget.meta.changes!==1)return out({error:"rate_limit"},429);
 const codeHash=await codeDigest(data.code,env.SYNC_ADMIN_TOKEN);
 const results=await db.batch([
 db.prepare("UPDATE sync_pairings SET consumed_by=? WHERE code_hash=? AND consumed_by IS NULL AND expires_at>? AND EXISTS (SELECT 1 FROM sync_devices WHERE id=issuer_id AND revoked_at IS NULL)").bind(id,codeHash,now),
 db.prepare("INSERT INTO sync_devices(id,label,token_hash,created_at) SELECT ?,?,?,? WHERE EXISTS (SELECT 1 FROM sync_pairings WHERE code_hash=? AND consumed_by=?)").bind(id,label,digest,now,codeHash,id)
 ]);
 if(results[1].meta.changes!==1)return out({error:"invalid_code"},409);
 }
 return out({device:{id,label},token:secret},201);
}
