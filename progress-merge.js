(()=>{"use strict";
// Pure additive merge. No deletion semantics; legacy daily counters are lower bounds.
const date=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
const obj=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const num=v=>Number.isSafeInteger(v)&&v>=0;
const str=v=>typeof v==="string";
const canonical=v=>Array.isArray(v)?v.map(canonical):obj(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
const key=v=>JSON.stringify(canonical(v));
const compare=(a,b)=>a<b?-1:a>b?1:0;
function unique(items,id){const m=new Map();for(const x of items){const k=id(x),old=m.get(k);if(old===undefined||compare(key(x),key(old))>0)m.set(k,x);}return [...m.values()];}
function validateProgress(v){
 if(!obj(v)||v.schemaVersion!==3||!["done","knownCards","sessions","attempts"].every(k=>Array.isArray(v[k]))||!obj(v.daily))throw Error("invalid_progress");
 if(!v.done.every(x=>str(x)&&/^[ad]\d+$/.test(x))||!v.knownCards.every(x=>str(x)&&/^v\d+$/.test(x)))throw Error("invalid_ids");
 if(!v.sessions.every(s=>obj(s)&&str(s.id)&&s.id.length>0&&date(s.date)&&num(s.seconds)&&str(s.type)&&str(s.title)&&(s.cardCount===undefined||num(s.cardCount))&&(s.score==null||Number.isFinite(s.score))))throw Error("invalid_sessions");
 if(!v.attempts.every(a=>obj(a)&&str(a.lesson)&&str(a.question)&&typeof a.correct==="boolean"&&date(a.date)))throw Error("invalid_attempts");
 if(!Object.entries(v.daily).every(([d,n])=>date(d)&&num(n)))throw Error("invalid_daily");
 if(v.reviews!==undefined&&(!obj(v.reviews)||!Object.entries(v.reviews).every(([id,r])=>/^v\d+$/.test(id)&&obj(r)&&num(r.step)&&r.step<=5&&date(r.due)&&num(r.updatedAt))))throw Error("invalid_reviews");
 if(v.quizHistory!==undefined&&(!Array.isArray(v.quizHistory)||!v.quizHistory.every(x=>Array.isArray(x)&&x.every(str))))throw Error("invalid_history");
 if(v.preferences!==undefined&&(!obj(v.preferences)||!num(v.preferences.updatedAt)||!Array.isArray(v.preferences.interests)||v.preferences.interests.length>8||!v.preferences.interests.every(x=>["Voyages","Sport","Technologie","Finance","Football","Vie quotidienne","Travail","Restaurants"].includes(x))))throw Error("invalid_preferences");
 if(v.best!==undefined&&!num(v.best))throw Error("invalid_best");
 return v;
}
function mergeProgress(a,b){
 validateProgress(a);validateProgress(b);
 const sessions=unique([...a.sessions,...b.sessions],s=>s.id).sort((x,y)=>compare(y.date,x.date)||compare(y.id,x.id));
 const attempts=unique([...a.attempts,...b.attempts],x=>key([x.date,x.lesson,x.question,x.selected??null,x.correct,x.exerciseId||"",x.format||""])).sort((x,y)=>compare(y.date,x.date)||compare(key(x),key(y)));
 const sums=new Map();for(const s of sessions){const n=(sums.get(s.date)||0)+s.seconds;if(!num(n))throw Error("invalid_total");sums.set(s.date,n);}
 const daily=Object.fromEntries([...new Set([...Object.keys(a.daily),...Object.keys(b.daily),...sums.keys()])].sort().map(d=>[d,Math.max(a.daily[d]||0,b.daily[d]||0,sums.get(d)||0)]));
 const days=Object.keys(daily).filter(d=>daily[d]>0).sort().reverse();let streak=0;if(days.length){const set=new Set(days),d=new Date(days[0]);while(set.has(d.toISOString().slice(0,10))){streak++;d.setUTCDate(d.getUTCDate()-1);}}
 const reviews={};for(const source of [a.reviews||{},b.reviews||{}])for(const [id,r] of Object.entries(source)){const old=reviews[id];if(!old||r.updatedAt>old.updatedAt||r.updatedAt===old.updatedAt&&key(r)>key(old))reviews[id]=r;}
 const p=[a.preferences,b.preferences].filter(Boolean).sort((x,y)=>y.updatedAt-x.updatedAt||compare(key(y),key(x)))[0];
 return canonical({...(p?{preferences:p}:{}),schemaVersion:3,done:[...new Set([...a.done,...b.done])].sort(),knownCards:[...new Set([...a.knownCards,...b.knownCards])].sort(),sessions,attempts,daily,streak,lastDay:days[0]||"",reviews,best:Math.max(a.best||0,b.best||0),quizHistory:unique([...(a.quizHistory||[]),...(b.quizHistory||[])],key).sort((x,y)=>compare(key(x),key(y)))});
}

window.MarabouProgressMerge={mergeProgress,validateProgress};
})();
