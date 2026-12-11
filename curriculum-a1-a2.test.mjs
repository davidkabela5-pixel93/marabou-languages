import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const context={};vm.runInNewContext(readFileSync(new URL("./pedagogical-curriculum.js",import.meta.url),"utf8"),context);
const c=context.MarabouCurriculum;
test("all stable ids have communication goals and ordered prerequisites",()=>{assert.equal(c.lessons.length,84);assert.deepEqual(Array.from(c.lessons,x=>x.id),Array.from({length:84},(_,i)=>"a"+(i+1)));for(const l of c.lessons){assert.ok(l.goal.length>15);assert.ok(l.transferPrompt.length>15);assert.ok(l.successCriteria.length>20);assert.ok(l.reviewCondition.length>20);assert.deepEqual(Array.from(l.prerequisites),l.day===1?[]:["a"+(l.day-1)]);}});
test("curriculum bands and session phases are coherent",()=>{assert.equal(c.lessons.filter(x=>x.cefrLabel==="A1").length,28);assert.equal(c.lessons.filter(x=>x.cefrLabel==="A1 → A2").length,28);assert.equal(c.lessons.filter(x=>x.cefrLabel.startsWith("A2")).length,28);assert.equal(c.phases.length,6);assert.equal(c.phases.reduce((n,x)=>n+x.minutes,0),15);for(const w of c.weeks)assert.ok(w.theme&&w.outcome&&w.referenceModules);});
test("diagnostic samples 8 items per band without overlap",()=>{assert.equal(c.diagnostic.A1.length,8);assert.equal(c.diagnostic.A2.length,8);assert.equal(new Set([...c.diagnostic.A1,...c.diagnostic.A2]).size,16);for(const id of c.diagnostic.A1)assert.equal(c.byId[id].cefrLabel,"A1");for(const id of c.diagnostic.A2)assert.equal(c.byId[id].cefrLabel,"A2 (en construction)");});
