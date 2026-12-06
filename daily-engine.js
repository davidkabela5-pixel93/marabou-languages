/* Local adaptive planning, independent of AI services. */
globalThis.MarabouDaily=Object.freeze({
 mastery(attempts){const map=new Map();for(const a of attempts){if(!a||typeof a.correct!=="boolean"||typeof a.lesson!=="string")continue;let v=map.get(a.lesson);if(!v){v={total:0,correct:0,distinct:new Set(),weight:0,success:0};map.set(a.lesson,v)}if(v.total>=12)continue;const w=Math.pow(.85,v.total++);v.weight+=w;v.success+=a.correct?w:0;v.correct+=Number(a.correct);if(a.correct)v.distinct.add(a.exerciseId||a.question);}return new Map([...map].map(([k,v])=>[k,{total:v.total,accuracy:Math.round(100*v.success/v.weight),mastered:v.total>=5&&v.distinct.size>=3&&v.success/v.weight>=.8}]));},
 plan({seconds,remainingLessons,due,weak,focus=0}){let left=Math.max(0,900-Math.max(0,Number(seconds)||0));const steps=[];const add=(kind,cap)=>{const seconds=Math.min(left,cap);if(seconds>0){steps.push({kind,seconds});left-=seconds;}};if(due)add("review",180);if(focus>0)add("mixed",240);if(remainingLessons)add("lesson",weak?420:480);add("mixed",left);return steps;},
 select(pool,attempts,history,limit){
  const mastery=this.mastery(attempts),intelligence=globalThis.MarabouIntelligence?.model(attempts)||null,last=new Set((history||[])[0]||[]),counts=new Map();
  for(const keys of history||[])for(const key of keys)counts.set(key,(counts.get(key)||0)+1);
  const recent=new Map(),lessonWeak=new Map(),today=new Date();
  const date=today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0")+"-"+String(today.getDate()).padStart(2,"0");
  for(const a of attempts||[]){
   if(!a||typeof a.correct!=="boolean")continue;
   const key=a.exerciseId||JSON.stringify([a.lesson,a.question]);
   if(!recent.has(key))recent.set(key,a);
  }
  for(const a of recent.values())if(!a.correct)lessonWeak.set(a.lesson,(lessonWeak.get(a.lesson)||0)+1);
  const score=q=>{
   const m=mastery.get(q.title),prior=recent.get(q.identity||q.key),weak=Math.min(5,lessonWeak.get(q.title)||0);
   let points=(q.transfer?3+weak*1.5:0)+(q.targeted?5:0)+(m&&!m.mastered?(100-m.accuracy)/18:0)-(m?.mastered?4:0)+(intelligence?.priority(q)||0);
   if(prior)points+=prior.correct?(prior.date===date?-18:-5):(prior.date===date?1:9);
   else points+=4;
   if(last.has(q.key))points-=7;
   points-=(counts.get(q.key)||0)*1.5;
   return points;
  };
  const normalize=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[¿¡.,!?;:]/g,"").replace(/\s+/g," ").trim();
  const recentStimuli=new Set((attempts||[]).slice(0,300).map(a=>normalize(a?.sourcePhrase)).filter(Boolean));
  const ranked=pool.slice().sort((a,b)=>{const ar=recentStimuli.has(normalize(a.sourcePhrase||a.audio||a.example||a.question||a.key)),br=recentStimuli.has(normalize(b.sourcePhrase||b.audio||b.example||b.question||b.key));return ar===br?score(b)-score(a):Number(ar)-Number(br)}),out=[],keys=new Set(),stimuli=new Set(),lessons=new Map();
  const add=q=>{
   if(!q||out.length>=limit||keys.has(q.key))return;
   const phrase=normalize(q.sourcePhrase||q.audio||q.example||q.question||q.key);
   if(stimuli.has(phrase)||(lessons.get(q.title)||0)>=2)return;
   keys.add(q.key);stimuli.add(phrase);lessons.set(q.title,(lessons.get(q.title)||0)+1);out.push(q);
  };
  for(const kind of ["grammar","vocabulary","listening","writing","comprehension"]){
   for(const q of ranked){if(q.dailyKind!==kind)continue;const before=out.length;add(q);if(out.length>before)break;}
  }
  for(const q of ranked)add(q);
  return out;
 }
});
