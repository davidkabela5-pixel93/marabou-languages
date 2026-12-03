import test from "node:test";
import assert from "node:assert/strict";
import "./quiz-translation.js";
import "./pedagogy-advanced.js";
const engine=globalThis.MarabouTranslation;
test("all 84 hand-authored transfer exercises have real French translations, not the scenario",()=>{
 assert.equal(engine.transferCount,84);
 for(let day=1;day<=84;day++)for(const prefix of ["a","d"]){
  const q=globalThis.MarabouAdvanced.question({day,id:prefix+day,title:"Leçon "+day,rule:"Règle "+day});
  const t=engine.describe(q);
  assert.ok(t,"missing transfer "+prefix+day);
  assert.ok(t.french.length>=13,"too-short French translation for "+prefix+day);
  assert.ok(t.spanish.includes(q.options[q.answer]),"completed Spanish must include answer "+prefix+day);
  assert.notEqual(t.french,q.translation,"scenario is not the literal translation "+prefix+day);
 }
});
test("written answers use the exact French prompt, including a correct answer without accents",()=>{
 const q={question:"Traduis en espagnol : J'ai mangé à la maison.",kind:"translation",options:["Comí en casa."],answer:0,translation:"Unrelated description"};
 assert.deepEqual(engine.describe(q),{spanish:"Comí en casa.",french:"J'ai mangé à la maison."});
});
test("personalised grammar cloze sentence uses a curated full translation",()=>{
 const q={question:"Después del partido, nosotros ___ cansados.",options:["estamos","somos","tenemos"],answer:0};
 assert.deepEqual(engine.describe(q),{spanish:"Después del partido, nosotros estamos cansados.",french:"Après le match, nous sommes fatigués."});
});
test("audio and reading comprehension show Spanish original and selected correct French",()=>{
 const q={question:"Écoute cette situation puis identifie son sens.",audio:"¿Dónde está la estación?",options:["Où est la gare ?","Où est l'hôtel ?"],answer:0,dailyKind:"listening"};
 assert.deepEqual(engine.describe(q),{spanish:"¿Dónde está la estación?",french:"Où est la gare ?"});
 const c={question:"Dans cette situation, que signifie « Estoy cansado » ?",options:["Je suis fatigué","Je suis content"],answer:0,dailyKind:"comprehension",sourcePhrase:"Estoy cansado"};
 assert.deepEqual(engine.describe(c),{spanish:"Estoy cansado",french:"Je suis fatigué"});
});
test("gap and word-order exercises produce full Spanish expressions and translated meaning",()=>{
 const gap={question:"Complète : Mañana ___ al centro. · Demain, je vais au centre.",kind:"gap",options:["voy"],answer:0};
 assert.deepEqual(engine.describe(gap),{spanish:"Mañana voy al centro.",french:"Demain, je vais au centre."});
 const order={question:"Reconstitue la phrase : Je vais au travail.",kind:"order",options:["Voy al trabajo."],answer:0};
 assert.equal(engine.describe(order).french,"Je vais au travail.");
});
test("unknown scenarios never present a generic context as a fabricated translation",()=>{
 const q={question:"Complète la phrase inconnue",options:["voy","es"],answer:0,translation:"Tu expliques un voyage",example:"une autre phrase"};
 assert.equal(engine.describe(q),null);
});
