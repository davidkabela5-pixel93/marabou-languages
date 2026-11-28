/* Local personalization. FSRS-4.5 equations, four ratings Again/Hard/Good/Easy. */
(()=>{
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),day=86400000;
const themes=["Voyages","Sport","Technologie","Finance","Football","Vie quotidienne","Travail","Restaurants"];
const w=[0.4872,1.4003,3.7145,13.8206,5.1618,1.2298,0.8975,0.031,1.6474,0.1367,1.0461,2.1072,0.0793,0.3246,1.587,0.2272,2.8755];
function review(old,ok,now=Date.now()){
 const g=typeof ok==="boolean"?(ok?3:1):([1,2,3,4].includes(ok)?ok:1),valid=old&&Number.isFinite(old.stability)&&old.stability>=.1&&old.stability<=36500&&Number.isFinite(old.difficulty)&&old.difficulty>=1&&old.difficulty<=10&&Number.isFinite(old.lastReview)&&old.lastReview>=0&&old.lastReview<=now;
 let stability,difficulty;
 if(!valid){stability=w[g-1];difficulty=clamp(w[4]-(g-3)*w[5],1,10);}
 else{const S=old.stability,D=old.difficulty,R=Math.pow(1+19/81*Math.max(0,(now-old.lastReview)/day)/S,-.5);
 difficulty=clamp(w[7]*w[4]+(1-w[7])*(D-w[6]*(g-3)),1,10);
 stability=g>1?S*(1+Math.exp(w[8])*(11-D)*Math.pow(S,-w[9])*(Math.exp((1-R)*w[10])-1)*(g===2?w[15]:g===4?w[16]:1)):Math.min(S,w[11]*Math.pow(D,-w[12])*(Math.pow(S+1,w[13])-1)*Math.exp((1-R)*w[14]));}
 stability=clamp(stability,.1,36500);return {stability,difficulty,lastReview:now,days:Math.max(1,Math.min(365,Math.round(stability)))};
}
function mastery(attempts,now=Date.now()){
 const map=new Map();for(const a of attempts){if(!a||typeof a.correct!=="boolean")continue;const name=a.lesson||"Autres",v=map.get(name)||{total:0,weight:0,success:0,distinct:new Set()};if(v.total>=20)continue;const age=Math.max(0,(now-Date.parse(a.date))/day)||0,weight=Math.pow(.85,v.total)*Math.pow(.98,Math.min(age,3650));v.total++;v.weight+=weight;v.success+=a.correct?weight:0;if(a.correct)v.distinct.add(a.exerciseId||a.question);map.set(name,v);}
 return [...map].map(([name,v])=>({name,total:v.total,score:Math.round(100*v.success/v.weight),distinct:v.distinct.size,mastered:v.total>=5&&v.distinct.size>=3&&v.success/v.weight>=.85})).sort((a,b)=>a.score-b.score);
}
const variants=[
["ser|estar","Después del partido, nosotros ___ cansados.","estamos","somos","tenemos","Estar exprime un état." ,"Sport"],
["ser|estar","El hotel ___ cerca de la estación.","está","es","tiene","Estar situe un lieu.","Voyages"],
["ser|estar","Mi hermano ___ ingeniero.","es","está","hay","Ser exprime la profession.","Technologie"],
["por|para","Estudio español ___ viajar.","para","por","de","Para exprime un but.","Voyages"],
["por|para","Gracias ___ tu ayuda.","por","para","a","Por introduit ici la cause.","Travail"],
["gustar|gusta","Me ___ los partidos de fútbol.","gustan","gusta","gusto","Gustan s’accorde avec le pluriel.","Football"],
["gustar|gusta","Me ___ la comida española.","gusta","gustan","gusto","Gusta s’accorde avec le singulier.","Restaurants"],
["tener|oblig","Tengo ___ ahorrar dinero.","que","de","a","Tener que exprime une obligation.","Finance"],
["futur|projet|ir a","Mañana voy ___ correr.","a","de","por","Ir a + infinitif exprime un projet.","Sport"],
["passé composé|perfecto","Hoy he ___ mucho.","trabajado","trabajo","trabajar","Haber + participe passé.","Travail"]];
function concepts(attempts,now=Date.now()){return mastery(attempts.map(a=>({...a,lesson:concept(a)})),now);}
function concept(a){const title=String(a.lesson||""),q=String(a.question||"");if(a.format==="comprehension"||a.format==="immersion")return "Compréhension";if(a.format==="oral"||a.format==="dictation"||a.format==="listening")return "Compréhension orale";if(a.format==="vocab"||a.format==="match"||q.startsWith("Que signifie"))return "Vocabulaire";for(const [pattern,label] of [["ser|estar","Ser et estar"],["por|para","Por et para"],["gustar|gusta","Gustar"],["passé composé|perfecto","Passé composé"],["imparfait","Imparfait"],["futur|projet","Futur"],["article|pronom","Articles et pronoms"],["accord|adjectif","Accords"],["préposition","Prépositions"],["présent|verbe","Conjugaison"]])if(new RegExp(pattern,"i").test(title))return label;return title||"Autres";}
variants.push(
["ser|estar","Las llaves ___ en la mesa.","están","son","hay","Estar indique la position.","Vie quotidienne"],
["ser|estar","La reunión ___ importante.","es","está","tiene","Ser caractérise la réunion.","Travail"],
["por|para","El tren pasa ___ Madrid.","por","para","de","Por indique le passage.","Voyages"],
["gustar|gusta","Nos ___ aprender idiomas.","gusta","gustan","gustamos","Un infinitif commande gusta.","Vie quotidienne"],
["tener|oblig","Ella ___ que estudiar.","tiene","tengo","tienen","Tener à la troisième personne.","Travail"],
["passé composé|perfecto","Esta semana hemos ___ mucho.","corrido","corremos","correr","Haber suivi du participe.","Sport"],
["présent|verbe","Yo ___ en una empresa.","trabajo","trabajas","trabajan","Présent, première personne.","Technologie"],
["article|pronom","___ mapas están aquí.","Los","Las","El","Mapas est masculin pluriel.","Voyages"],
["accord|adjectif","Las casas son ___.","blancas","blanco","blancos","Accord féminin pluriel.","Vie quotidienne"],
["imparfait","Antes yo ___ mucho.","leía","leímos","lees","Imparfait, première personne.","Vie quotidienne"]);
function exercises(attempts,interests=[]){const weak=mastery(attempts).filter(x=>x.score<85);const seen=new Set(attempts.map(a=>a.question));return variants.flatMap(([pattern,question,correct,b,c,explanation,theme],i)=>{const match=weak.find(x=>new RegExp(pattern,"i").test(x.name));return match&&!seen.has(question)?[{question,options:[correct,b,c],answer:0,title:match.name,explanation,rule:explanation,key:"personal-"+i,identity:JSON.stringify([match.name,"choice",question]),dailyKind:"grammar",targeted:true,theme}]:[];}).sort((a,b)=>Number(interests.includes(b.theme))-Number(interests.includes(a.theme)));}
function interests(){if(typeof state!=="undefined"&&Array.isArray(state.preferences?.interests))return state.preferences.interests.filter(x=>themes.includes(x));try{const v=JSON.parse(localStorage.getItem("marabouInterests")||"[]");return Array.isArray(v)?v.filter(x=>themes.includes(x)):[];}catch{return [];}}
globalThis.MarabouPersonal=Object.freeze({review,mastery,concepts,exercises,interests,themes});
})();
