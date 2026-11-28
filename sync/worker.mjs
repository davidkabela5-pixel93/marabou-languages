import {backupRoute} from "./backup-route.mjs";
import {deviceRoute} from "./auth.mjs";
import {progressRoute} from "./progress-route.mjs";
const response=(body,status,origin)=>new Response(JSON.stringify(body),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Vary":"Origin",...(origin?{"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"Authorization, Content-Type","Access-Control-Allow-Methods":"GET, POST, OPTIONS"}:{})}});
async function equalToken(a,b){const enc=new TextEncoder();const [x,y]=await Promise.all([a,b].map(v=>crypto.subtle.digest("SHA-256",enc.encode(v))));const u=new Uint8Array(x),v=new Uint8Array(y);let diff=0;for(let i=0;i<u.length;i++)diff|=u[i]^v[i];return diff===0;}
export default {async fetch(req,env){
 const origin=req.headers.get("Origin");
 if(origin!==null&&origin!==env.ALLOWED_ORIGIN)return response({error:"origin"},403);
 const out=(body,status=200)=>response(body,status,origin);
 const url=new URL(req.url);
 if(req.method==="OPTIONS")return out({});
 if(!env.DB||!env.SYNC_LIMITER||!env.SYNC_ADMIN_TOKEN||!/^[a-f0-9]{64}$/.test(env.SYNC_ADMIN_TOKEN))return out({error:"configuration"},503);
 try{
 if(url.pathname==="/v1/backups"||url.pathname.startsWith("/v1/backups/"))return await backupRoute(req,env,out,url.pathname);
 if(url.pathname==="/v1/progression")return await progressRoute(req,env,out);
 if(url.pathname!=="/v1/health")return await deviceRoute(req,env,out,url.pathname);
 if(req.method!=="GET")return out({error:"method"},405);
 if(!(await env.SYNC_LIMITER.limit({key:"health"})).success)return out({error:"rate_limit"},429);
 if(!await equalToken(req.headers.get("Authorization")||"","Bearer "+env.SYNC_ADMIN_TOKEN))return out({error:"auth"},401);
 const row=await env.DB.prepare("SELECT version FROM sync_schema WHERE version = 1").first();
 if(row?.version!==1)return out({error:"schema"},503);
 return out({status:"ok",schema:1,api:"v1",progressionEnabled:!!(await env.DB.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='sync_progress'").first())});
 }catch{return out({error:"unavailable"},503);}
}};
