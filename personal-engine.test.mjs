import test from "node:test";import assert from "node:assert/strict";import "./personal-engine.js";
const p=globalThis.MarabouPersonal;
test("review scheduling is finite and failure reduces stability",()=>{const now=Date.UTC(2026,10,29),a=p.review(null,true,now),b=p.review(a,true,now+4*86400000),c=p.review(b,false,now+8*86400000);assert.ok(b.stability>a.stability);assert.ok(c.stability<=b.stability);assert.ok(c.days>=1);});
test("mastery requires diverse evidence",()=>{const a=Array.from({length:6},()=>({lesson:"Ser et estar",question:"same",correct:true,date:"2026-11-29"}));assert.equal(p.mastery(a)[0].mastered,false);assert.equal(p.mastery(a.map((x,i)=>({...x,question:String(i)})))[0].mastered,true);});
test("variants target weak concepts and prefer interests",()=>{const a=[{lesson:"Ser et estar",question:"old",correct:false,date:"2026-11-29"}];const v=p.exercises(a,["Sport"]);assert.equal(v[0].theme,"Sport");assert.ok(v.every(x=>x.title==="Ser et estar"));assert.ok(!p.exercises([...a,{...a[0],question:v[0].question}],["Sport"]).some(x=>x.question===v[0].question));});

test("four ratings and concept grouping",()=>{const now=Date.now();assert.ok(p.review(null,4,now).days>p.review(null,2,now).days);assert.equal(p.concepts([{lesson:"Ser et estar",question:"x",correct:true,date:"2026-11-29"}])[0].name,"Ser et estar");});
