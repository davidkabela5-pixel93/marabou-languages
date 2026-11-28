import {validateProgress} from "./progress-merge.mjs";
export async function backupRoute(req,env,out,path){
 if(req.method!==(path==="/v1/backups/restore"?"POST":"GET"))return out({error:"method"},405);
 if(!(await env.SYNC_LIMITER.limit({key:"backups:"+(req.headers.get("CF-Connecting-IP")||"unknown")})).success)return out({error:"rate_limit"},429);
 const token=req.headers.get("Authorization")||"";
 if(!/^Bearer [a-f0-9]{64}$/.test(token))return out({error:"auth"},401);
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(token.slice(7)))),x=>x.toString(16).padStart(2,"0")).join("");
 const db=env.DB;
 if(!(await db.prepare("SELECT id FROM sync_devices WHERE token_hash=? AND revoked_at IS NULL").bind(digest).first()))return out({error:"auth"},401);
 if(path==="/v1/backups/restore"){
 let data;try{if(!req.body||req.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase()!=="application/json")return out({error:"content"},415);const reader=req.body.getReader(),dec=new TextDecoder();let size=0,raw="";while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>1024){await reader.cancel();return out({error:"too_large"},413);}raw+=dec.decode(value,{stream:true});}data=JSON.parse(raw+dec.decode());}catch{return out({error:"input"},400);}
 if(!Number.isSafeInteger(data?.revision)||!Number.isSafeInteger(data?.expectedRevision)||data.revision<1||data.expectedRevision<1)return out({error:"input"},400);
 const backup=await db.prepare("SELECT payload FROM sync_backups WHERE revision=?").bind(data.revision).first();
 if(!backup)return out({error:"not_found"},404);
 const progress=JSON.parse(backup.payload);validateProgress(progress);
 const result=await db.prepare("UPDATE sync_progress SET payload=?,revision=revision+1,epoch=epoch+1,updated_at=? WHERE id=1 AND revision=? AND EXISTS (SELECT 1 FROM sync_devices WHERE token_hash=? AND revoked_at IS NULL)").bind(backup.payload,Date.now(),data.expectedRevision,digest).run();
 if(result.meta.changes!==1)return out({error:"conflict"},409);
 return out({revision:data.expectedRevision+1,progress});
 }
 if(path==="/v1/backups"){
 const rows=await db.prepare("SELECT revision,created_at,length(CAST(payload AS BLOB)) AS bytes FROM sync_backups ORDER BY revision DESC LIMIT 30").all();
 const current=await db.prepare("SELECT revision,epoch FROM sync_progress WHERE id=1").first();return out({backups:rows.results,currentRevision:current?.revision||0,epoch:current?.epoch||0});
 }
 const id=path.slice("/v1/backups/".length);
 if(!/^[1-9][0-9]{0,14}$/.test(id))return out({error:"not_found"},404);
 const row=await db.prepare("SELECT revision,created_at,payload FROM sync_backups WHERE revision=?").bind(Number(id)).first();
 return row?out({revision:row.revision,createdAt:row.created_at,progress:JSON.parse(row.payload)}):out({error:"not_found"},404);
}
