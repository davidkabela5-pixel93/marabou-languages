export async function backupRoute(req,env,out,path){
 if(req.method!=="GET")return out({error:"method"},405);
 if(!(await env.SYNC_LIMITER.limit({key:"backups:"+(req.headers.get("CF-Connecting-IP")||"unknown")})).success)return out({error:"rate_limit"},429);
 const token=req.headers.get("Authorization")||"";
 if(!/^Bearer [a-f0-9]{64}$/.test(token))return out({error:"auth"},401);
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(token.slice(7)))),x=>x.toString(16).padStart(2,"0")).join("");
 const db=env.DB;
 if(!(await db.prepare("SELECT id FROM sync_devices WHERE token_hash=? AND revoked_at IS NULL").bind(digest).first()))return out({error:"auth"},401);
 if(path==="/v1/backups"){
 const rows=await db.prepare("SELECT revision,created_at,length(CAST(payload AS BLOB)) AS bytes FROM sync_backups ORDER BY revision DESC LIMIT 30").all();
 return out({backups:rows.results});
 }
 const id=path.slice("/v1/backups/".length);
 if(!/^[1-9][0-9]{0,14}$/.test(id))return out({error:"not_found"},404);
 const row=await db.prepare("SELECT revision,created_at,payload FROM sync_backups WHERE revision=?").bind(Number(id)).first();
 return row?out({revision:row.revision,createdAt:row.created_at,progress:JSON.parse(row.payload)}):out({error:"not_found"},404);
}
