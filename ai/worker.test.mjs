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
