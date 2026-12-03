import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const code=readFileSync(new URL("./pedagogy-advanced.js",import.meta.url),"utf8");
const ctx=vm.createContext({});
vm.runInContext(code,ctx);
const engine=ctx.MarabouAdvanced;
test("84 unique, linguistically grounded grammar transfers",()=>{
 assert.equal(engine.count,84);
 const seen=new Set();
 for(let day=1;day<=84;day++){
  const l={day,id:"a"+day,title:"Leçon "+day,rule:"Règle "+day},q=engine.question(l),guide=engine.guide(l);
  assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);
  assert.ok(q.sourcePhrase.includes(q.options[q.answer]));
  assert.ok(!seen.has(q.sourcePhrase),"Repeated source phrase day "+day);seen.add(q.sourcePhrase);
  assert.ok(q.question.includes("Complète"));assert.ok(guide.contrast.length>10);
  assert.ok(engine.feedback(q,q.options[1],false).includes(guide.contrast));
  assert.equal(q.transfer,true);assert.equal(q.dailyKind,"grammar");
 }
});
test("no new saved-state storage or external API needed",()=>{
 assert.equal(engine.question({day:0}),null);
 assert.equal(engine.question({day:85}),null);
 assert.equal(engine.question({day:1.5}),null);
});