import {validateProgress,mergeProgress} from "./progress-merge.mjs";
const LIMIT=750000;
const empty=()=>({schemaVersion:3,done:[],knownCards:[],sessions:[],attempts:[],daily:{},reviews:{},best:0,quizHistory:[]});
export async function progressRoute(req,env,out){
 if(!["GET","POST"].includes(req.method))return out({error:"method"},405);
 if(!(await env.SYNC_LIMITER.limit({key:"progress:"+(req.headers.get("CF-Connecting-IP")||"unknown")})).success)return out({error:"rate_limit"},429);
 const token=req.headers.get("Authorization")||"";
 if(!/^Bearer [a-f0-9]{64}$/.test(token))return out({error:"auth"},401);
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(token.slice(7)))),x=>x.toString(16).padStart(2,"0")).join("");
 const db=env.DB,device=await db.prepare("SELECT id FROM sync_devices WHERE token_hash=? AND revoked_at IS NULL").bind(digest).first();
 if(!device)return out({error:"auth"},401);
 const touch=async()=>{const r=await db.prepare("UPDATE sync_devices SET last_sync_at=? WHERE id=? AND revoked_at IS NULL").bind(Date.now(),device.id).run();return r.meta.changes===1;};
 const load=()=>db.prepare("SELECT revision,payload,epoch FROM sync_progress WHERE id=1").first();
 if(req.method==="GET"){const row=await load();return out({revision:row?.revision||0,epoch:row?.epoch||0,progress:row?JSON.parse(row.payload):empty()});}
 let incoming,epoch;try{
 if(!(req.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase()==="application/json")||!req.body)throw Error();
 const reader=req.body.getReader(),decoder=new TextDecoder();let size=0,raw="";
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>LIMIT){await reader.cancel();return out({error:"too_large"},413);}raw+=decoder.decode(value,{stream:true});}
 incoming=JSON.parse(raw+decoder.decode());epoch=incoming.syncEpoch??0;if(!Number.isSafeInteger(epoch)||epoch<0)throw Error();delete incoming.syncEpoch;validateProgress(incoming);
 }catch{return out({error:"invalid_progress"},400);}
 for(let i=0;i<5;i++){
 const row=await load(),revision=row?.revision||0;
 if(epoch!==(row?.epoch||0))return out({error:"restore_required"},409);
 let merged;try{merged=mergeProgress(row?JSON.parse(row.payload):empty(),incoming);}catch{return out({error:"invalid_progress"},400);}
 const payload=JSON.stringify(merged);
 if(new TextEncoder().encode(payload).length>LIMIT)return out({error:"too_large"},413);
 if(row&&payload===row.payload)return await touch()?out({revision,epoch,progress:merged}):out({error:"auth"},401);
 const result=row?await db.prepare("UPDATE sync_progress SET revision=revision+1,payload=?,updated_at=? WHERE id=1 AND revision=? AND EXISTS (SELECT 1 FROM sync_devices WHERE id=? AND revoked_at IS NULL)").bind(payload,Date.now(),revision,device.id).run():await db.prepare("INSERT OR IGNORE INTO sync_progress(id,revision,payload,updated_at) SELECT 1,1,?,? WHERE EXISTS (SELECT 1 FROM sync_devices WHERE id=? AND revoked_at IS NULL)").bind(payload,Date.now(),device.id).run();
 if(result.meta.changes===1)return await touch()?out({revision:revision+1,epoch,progress:merged}):out({error:"auth"},401);
 }
 return out({error:"conflict"},409);
}
