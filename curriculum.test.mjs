import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const source=readFileSync(new URL("./app.js",import.meta.url),"utf8");
const rows=vm.runInNewContext(source.slice(source.indexOf("const beginnerRows="),source.indexOf("lessons.splice(0,lessons.length,...beginnerRows"))+"\nbeginnerRows");
const rule=vm.runInNewContext(source.slice(source.indexOf("function beginnerRule("),source.indexOf("\nfunction beginnerCourseQuestions"))+"\nbeginnerRule");
test("84 complete lessons and unique individual rules",()=>{assert.equal(rows.length,84);assert.equal(new Set(rows.map(r=>r[0])).size,84);assert.equal(new Set(rows.map((_,i)=>rule(i))).size,84);for(const r of rows){assert.equal(r.length,9);assert.ok(r.every(x=>typeof x==="string"&&x.trim()));assert.equal(new Set(r.slice(6)).size,3);}assert.match(rule(66),/porque.*No salimos/i);assert.match(rule(58),/pretérito indefinido/i);assert.doesNotMatch(rule(66),/pero marque une oposición\.$/i);});
