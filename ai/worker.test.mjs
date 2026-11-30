import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.mjs";
import "../ai-client.js";
const env={ALLOWED_ORIGIN:"https://example.com",ACCESS_TOKEN:"test",GROQ_API_KEY:"fake",AI_LIMITER:{limit:async()=>({success:true})}};
const req=(token="test",body={task:"tutor",level:"A2",message:"Hola"})=>new Request("https://worker.example",{method:"POST",headers:{Origin:env.ALLOWED_ORIGIN,Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(body)});
test("reject unauthorized",async()=>assert.equal((await worker.fetch(req("wrong"),env)).status,401));
test("reject invalid payload",async()=>assert.equal((await worker.fetch(req("test",{task:"invalid"}),env)).status,400));
test("rate limit",async()=>assert.equal((await worker.fetch(req(),{...env,AI_LIMITER:{limit:async()=>({success:false})}})).status,429));
test("client quota fallback",async()=>assert.deepEqual(await MarabouAI.request({endpoint:"https://worker.example",token:"test",task:"tutor",message:"Hola"},async()=>new Response("",{status:429})),{ok:false,reason:"quota"}));
test("client success",async()=>assert.deepEqual(await MarabouAI.request({endpoint:"https://worker.example",token:"test",task:"tutor",message:"Hola"},async()=>Response.json({text:"Hola"})),{ok:true,text:"Hola"}));

test("reject foreign origin and oversized body",async()=>{assert.equal((await worker.fetch(new Request("https://worker.example",{method:"POST",headers:{Origin:"https://other.example"}}),env)).status,403);assert.equal((await worker.fetch(req("test",{task:"tutor",level:"A2",message:"x".repeat(9000)}),env)).status,413);});

test("invalid requests do not consume Groq rate budget",async()=>{let calls=0;const e={...env,AI_LIMITER:{limit:async()=>{calls++;return {success:false}}}};assert.equal((await worker.fetch(req("test",{task:"invalid"}),e)).status,400);assert.equal(calls,0);assert.equal((await worker.fetch(req(),e)).status,429);assert.equal(calls,1);});
test("limiter failure fails closed",async()=>assert.equal((await worker.fetch(req(),{...env,AI_LIMITER:{limit:async()=>{throw Error("offline")}}})).status,502));

test("associated device authentication and revocation via service binding",async()=>{const original=globalThis.fetch;const token="a".repeat(64);let active=true,calls=0;const e={...env,SYNC_SERVICE:{fetch:async request=>{assert.equal(request.headers.get("Authorization"),"Bearer "+token);return active?Response.json({device:{id:"phone"}}):new Response("",{status:401});}}};try{globalThis.fetch=async(url,options)=>{assert.equal(url,"https://api.groq.com/openai/v1/chat/completions");calls++;assert.ok(!options.body.includes(token));return Response.json({choices:[{message:{content:"Hola"}}]});};assert.equal((await worker.fetch(req(token),e)).status,200);active=false;assert.equal((await worker.fetch(req(token),e)).status,401);assert.equal(calls,1);assert.equal((await worker.fetch(req(token),env)).status,503);assert.equal((await worker.fetch(req(token),{...e,SYNC_SERVICE:{fetch:async()=>{throw Error("offline")}}})).status,503);}finally{globalThis.fetch=original;}});

test("numeric usage telemetry preserves response",async()=>{const original=globalThis.fetch,log=console.log;const lines=[];try{globalThis.fetch=async()=>Response.json({usage:{total_tokens:42},choices:[{message:{content:"Hola"}}]});console.log=(x)=>lines.push(x);const r=await worker.fetch(req(),env);assert.deepEqual(await r.json(),{text:"Hola"});assert.deepEqual(lines,["MARABOU_FINOPS_GROQ_TOKENS=42"]);}finally{globalThis.fetch=original;console.log=log;}});
