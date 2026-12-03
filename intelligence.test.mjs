import test from "node:test";
import assert from "node:assert/strict";
import "./intelligence-engine.js";
const intelligence=globalThis.MarabouIntelligence;
const sample=(lesson,question,correct,extra={})=>({lesson,question,correct,selected:correct?"estoy":"soy",answer:"estoy",format:"choice",date:"2026-12-03",...extra});
test("prioritises unresolved misconceptions and a new context",()=>{
 const wrong=sample("Ser et estar","Je suis fatigué",false,{exerciseId:"old-1"});
 const attempts=[wrong,sample("Ser et estar","La maison est grande",false,{exerciseId:"old-2"}),sample("Futur","Je vais courir",true,{exerciseId:"future-1"})];
 const coach=intelligence.model(attempts,[],"2026-12-03");
 assert.equal(coach.focus[0].title,"Ser et estar");
 assert.equal(coach.profiles.get("Ser et estar").unresolved,2);
 const fresh={title:"Ser et estar",question:"Nuevo contexto",kind:"choice",identity:"new"};
 const repeat={...fresh,identity:"old-1"};
 const mastered={...fresh,title:"Futur"};
 assert.ok(coach.priority(fresh)>coach.priority(repeat),"new context should win on same weak concept");
 assert.ok(coach.priority(fresh)>coach.priority(mastered));
});
test("a later correction resolves the same exercise without deleting historical attempts",()=>{
 const incorrect=sample("Por et para","Viajo ___ aprender",false,{exerciseId:"same"});
 const corrected={...incorrect,correct:true};
 const m=intelligence.model([corrected,incorrect],[],"2026-12-03");
 assert.equal(m.profiles.get("Por et para").unresolved,0);
 assert.equal(m.profiles.get("Por et para").errors,1);
 assert.equal(m.profiles.get("Por et para").total,2);
 assert.equal(m.focus.length,0);
});
test("mastery demands distinct exercises, never a repeated single question",()=>{
 const repetitions=Array.from({length:7},()=>sample("Conjugaison","même question",true,{exerciseId:"repeat",date:"2026-12-02"}));
 assert.equal(intelligence.model(repetitions).profiles.get("Conjugaison").stable,false);
 const variety=Array.from({length:7},(_,i)=>sample("Conjugaison","différente "+i,true,{exerciseId:"q-"+i,date:"2026-12-02"}));
 assert.equal(intelligence.model(variety).profiles.get("Conjugaison").stable,true);
});
test("accent-warning answers stay correct but encourage writing review",()=>{
 const a=[sample("Voyage","El camión",true,{accentWarning:true,format:"translation",exerciseId:"accent"})];
 const m=intelligence.model(a);
 const writing={title:"Voyage",kind:"translation",question:"nouveau",identity:"fresh"};
 const choices={...writing,kind:"choice"};
 assert.equal(m.profiles.get("Voyage").errors,0);
 assert.equal(m.focus.length,0);
 assert.ok(m.priority(writing)>m.priority(choices));
});
test("actionable local feedback recognises lexical, omission and word order errors",()=>{
 assert.match(intelligence.diagnosis("el libro rojo","rojo el libro"),/ordre/);
 assert.match(intelligence.diagnosis("yo trabajo","yo trabajo mañana"),/manque/);
 assert.match(intelligence.diagnosis("nosotros soy","nosotros somos"),/soy/);
 assert.equal(intelligence.diagnosis("Buenos días","buenos días"),null);
});
test("no attempts produces no fabricated weakness or dependency on storage",()=>{
 const m=intelligence.model([],["Sport"]);
 assert.equal(m.focus.length,0);
 assert.equal(intelligence.advice([]),null);
 assert.equal(m.priority({title:"Inconnue",question:"q"}),0);
});
