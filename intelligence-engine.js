/* V1.4 — deterministic pedagogical intelligence. No network calls and no saved-state migration. */
(function(root){
"use strict";
const normalize=v=>String(v??"").normalize("NFC").toLocaleLowerCase("es").replace(/[¿¡.,!?;:]/g,"").trim().replace(/\s+/g," ");
const identity=a=>a.exerciseId||JSON.stringify([a.lesson,a.format||"choice",["dictation","match"].includes(a.format)?a.answer:a.question]);
const questionIdentity=q=>q.identity||JSON.stringify([q.title||q.topic,q.kind||"choice",["dictation","match"].includes(q.kind)?q.options?.[q.answer]:q.question]);
function model(attempts=[],interests=[],today){
 const date=today||new Date().toLocaleDateString("sv-SE");
 const topics=new Map(),latest=new Map();
 const safe=Array.isArray(attempts)?attempts.slice(0,1000):[];
 for(const a of safe){
  if(!a||typeof a.correct!=="boolean"||typeof a.lesson!=="string"||!a.lesson||typeof a.question!=="string")continue;
  const id=identity(a);
  if(!latest.has(id))latest.set(id,a);
  const p=topics.get(a.lesson)||{title:a.lesson,total:0,correct:0,errors:0,accent:0,distinct:new Set(),failed:new Set(),skills:new Map(),recent:[],latestError:null};
  if(p.total>=18)continue;
  p.total++;
  p.correct+=Number(a.correct);
  p.errors+=Number(!a.correct);
  p.accent+=Number(!!a.accentWarning);
  if(a.correct)p.distinct.add(id);
  if(!a.correct){p.failed.add(id);if(!p.latestError)p.latestError=a;}
  const format=a.format||"choice",skill=p.skills.get(format)||{total:0,errors:0};
  skill.total++;skill.errors+=Number(!a.correct);
  p.skills.set(format,skill);
  p.recent.push(a);
  topics.set(a.lesson,p);
 }
 const profiles=new Map(),focus=[];
 for(const [name,p] of topics){
  const unresolved=[...latest].filter(([,a])=>a.lesson===name&&!a.correct).length;
  const score=Math.round(100*p.correct/p.total);
  const stable=p.total>=6&&p.distinct.size>=4&&score>=85&&unresolved===0;
  const needsWork=unresolved>0||p.errors>=2&&score<85;
  const priority=Math.min(20,unresolved*4+p.failed.size*1.5+p.accent*0.75+(p.total>=3&&score<70?3:0));
  const result={title:name,total:p.total,correct:p.correct,errors:p.errors,accuracy:score,distinct:p.distinct.size,unresolved,accent:p.accent,stable,needsWork,priority,
   skill:[...p.skills].sort((a,b)=>b[1].errors-a[1].errors)[0]?.[0]||null,
   lastError:p.latestError?{question:p.latestError.question,answer:p.latestError.answer,selected:p.latestError.selected,category:p.latestError.category}:null};
  profiles.set(name,result);
  if(needsWork)focus.push(result);
 }
 focus.sort((a,b)=>b.priority-a.priority||a.title.localeCompare(b.title,"fr"));
 const preferred=new Set(Array.isArray(interests)?interests:[]);
 function priority(q){
  if(!q||!q.title)return 0;
  const p=profiles.get(q.title),prior=latest.get(questionIdentity(q));
  let n=0;
  if(p){n+=p.needsWork?Math.min(11,p.priority):p.stable?-6:1;
    if(p.needsWork&&!prior)n+=6; // same concept, genuinely new situation
    if(p.accent&&["translation","dictation"].includes(q.kind))n+=Math.min(3,p.accent);
  }
  if(prior)n+=prior.correct?(prior.date===date?-25:-7):(prior.date===date?-5:2);
  if(q.transfer)n+=2;
  if(q.theme&&preferred.has(q.theme))n+=2;
  return n;
 }
 function reasoning(q){
  const p=profiles.get(q?.title);
  if(!p)return "Nouvelle situation pour découvrir et appliquer une notion.";
  if(p.needsWork)return p.unresolved+" réponse(s) à corriger · "+p.accuracy+" % sur "+p.total+" essais récents.";
  if(p.stable)return "Consolidation : plusieurs réponses correctes dans différents contextes.";
  return "En cours d'acquisition : varier les contextes pour vérifier la compréhension.";
 }
 return {profiles,focus,priority,reasoning,latest};
}
function diagnosis(selected,correct){
 const a=normalize(selected),b=normalize(correct);
 if(!a||!b||a===b)return null;
 const tokens=a.split(" "),expected=b.split(" ");
 if(a.normalize("NFD").replace(/[\u0301\u0308]/g,"")===b.normalize("NFD").replace(/[\u0301\u0308]/g,""))return "Les mots sont corrects ; ajoute les accents manquants.";
 if(tokens.length===expected.length&&tokens.slice().sort().join("|")===expected.slice().sort().join("|"))return "Les mots sont présents mais dans un autre ordre. Relis leur position dans la phrase.";
 const mismatches=[];
 for(let i=0;i<Math.min(tokens.length,expected.length);i++)if(tokens[i]!==expected[i])mismatches.push([tokens[i],expected[i]]);
 if(tokens.length===expected.length&&mismatches.length<=2&&mismatches.length>0){
  return "Compare "+mismatches.map(([a,b])=>"« "+a+" » et « "+b+" »").join(", ")+". Vérifie le sens, le sujet et la forme attendue.";
 }
 if(tokens.length<expected.length)return "Il manque des éléments à la phrase. Relis la traduction de référence et repère les mots absents.";
 if(tokens.length>expected.length)return "Ta réponse contient des mots supplémentaires. Vérifie leur nécessité dans cette situation.";
 return "Compare chaque segment avec la réponse attendue, puis reformule sans regarder.";
}
function advice(attempts){
 const f=model(attempts).focus[0];
 return f?{title:f.title,detail:f.unresolved?f.unresolved+" erreur(s) non corrigée(s) : entraîne-toi dans d'autres contextes.":"Une notion demande encore de la pratique.",category:f.lastError?.category||"Consolidation"}:null;
}
root.MarabouIntelligence=Object.freeze({model,diagnosis,advice});
})(globalThis);
