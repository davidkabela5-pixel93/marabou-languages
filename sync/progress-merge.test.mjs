import test from "node:test";
import assert from "node:assert/strict";
import {mergeProgress} from "./progress-merge.mjs";
const fresh=()=>({schemaVersion:3,done:[],knownCards:[],sessions:[],attempts:[],daily:{},reviews:{},best:0,quizHistory:[]});
const day="2026-11-28";
const session=(id,seconds)=>({id,date:day,type:"Leçon",title:"Test",seconds,score:100});
test("independent sessions add, repeated merge is idempotent and order independent",()=>{const a={...fresh(),done:["a1"],sessions:[session("a",900)],daily:{[day]:900}},b={...fresh(),done:["a2"],sessions:[session("b",600)],daily:{[day]:600}};const m=mergeProgress(a,b);assert.equal(m.daily[day],1500);assert.deepEqual(m.done,["a1","a2"]);assert.deepEqual(mergeProgress(m,a),m);assert.deepEqual(mergeProgress(b,a),m);});
test("shared session not duplicated; legacy daily floor retained",()=>{const a={...fresh(),sessions:[session("a",60)],daily:{[day]:300}},b={...fresh(),sessions:[session("a",60)]};assert.equal(mergeProgress(a,b).daily[day],300);assert.equal(mergeProgress(a,b).sessions.length,1);});
test("review conflicts deterministic and latest wins",()=>{const a={...fresh(),reviews:{v1:{step:1,due:day,updatedAt:1}}},b={...fresh(),reviews:{v1:{step:2,due:day,updatedAt:2}}};assert.equal(mergeProgress(a,b).reviews.v1.step,2);assert.deepEqual(mergeProgress(a,b),mergeProgress(b,a));});
test("invalid payload rejected",()=>{assert.throws(()=>mergeProgress(fresh(),{...fresh(),daily:{[day]:-1}}));assert.throws(()=>mergeProgress(fresh(),{...fresh(),sessions:[session("x",-1)]}));});

test("three independent devices converge without duplicate sessions",()=>{const a={...fresh(),done:["a1"],sessions:[session("a",60)]},b={...fresh(),done:["a2"],sessions:[session("b",120)]},c={...fresh(),done:["a3"],sessions:[session("c",180),session("a",60)]};const x=mergeProgress(mergeProgress(a,b),c),y=mergeProgress(a,mergeProgress(c,b));assert.deepEqual(x,y);assert.equal(x.daily[day],360);assert.equal(x.sessions.length,3);assert.deepEqual(mergeProgress(x,x),x);});

test("preferences latest update including empty selection wins",()=>{const base={schemaVersion:3,done:[],knownCards:[],sessions:[],attempts:[],daily:{}};const a={...base,preferences:{interests:["Sport"],updatedAt:1}},b={...base,preferences:{interests:[],updatedAt:2}};assert.deepEqual(mergeProgress(a,b).preferences,b.preferences);assert.deepEqual(mergeProgress(b,a).preferences,b.preferences);});
