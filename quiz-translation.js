/* V1.4.1: offline, curated bilingual corrections; never pass a scenario as a literal translation. */
(()=>{
"use strict";
const transferFrench=[
 "Bonjour, comment allez-vous ?",
 "Mon collègue vient de Valence.",
 "Je suis italien, mais aujourd'hui je suis en France.",
 "Ma sœur a vingt-cinq ans.",
 "Mon bureau est près de l'aéroport.",
 "Merci d'avoir attendu un instant.",
 "On se voit à une heure.",
 "J'ai besoin d'une carte pour le voyage.",
 "Le bureau est très lumineux.",
 "Il y a des tables libres.",
 "Les fenêtres sont petites.",
 "Mes frères étudient l'espagnol.",
 "Où sont tes amis aujourd'hui ?",
 "Je voudrais un verre d'eau.",
 "Tu travailles beaucoup le lundi.",
 "Ma famille mange à la maison le dimanche.",
 "Mon voisin habite à Bilbao.",
 "Je ne parle pas allemand, mais je comprends quelques mots.",
 "Lis-tu habituellement ? Oui, je lis d'habitude avant de dormir.",
 "Le concert commence à sept heures.",
 "Nous nous levons tôt.",
 "Je me lave les mains avant de manger.",
 "J'aime apprendre les langues.",
 "Ana aime les sports.",
 "Je veux réserver une table pour deux.",
 "Pourriez-vous m'apporter le menu, s'il vous plaît ?",
 "Combien coûtent ces billets ?",
 "Nous pouvons payer par carte.",
 "Les documents sont sur la table.",
 "Il y a deux pharmacies près d'ici.",
 "Marche tout droit jusqu'au pont.",
 "Demain, je vais au centre-ville en bus.",
 "Je m'entraîne pour être en meilleure santé.",
 "Aujourd'hui, nous allons à pied.",
 "Où est la pharmacie la plus proche ?",
 "En été, il fait chaud ici.",
 "La veste est trop chère.",
 "Je préfère le thé au café.",
 "Avez-vous une chambre libre ?",
 "Elle peut entrer maintenant.",
 "Aujourd'hui, je dois étudier pour l'examen.",
 "Cet après-midi, je vais appeler l'hôtel.",
 "Mon cousin joue au basket-ball.",
 "Je mange très rarement à l'extérieur en semaine.",
 "Je préfère regarder un film ce soir.",
 "Ça te dit de sortir dimanche ?",
 "Ce billet est plus cher que l'autre.",
 "Il y a beaucoup de monde à la gare.",
 "Aujourd'hui, je suis inquiet pour l'examen.",
 "Mon frère a mal aux pieds.",
 "J'ai rendez-vous chez la dentiste.",
 "Le magasin est ouvert.",
 "Tu dois boire plus d'eau.",
 "Mes amies sont fatiguées.",
 "Je viens pour te parler.",
 "Appelle le médecin si tu as de la fièvre.",
 "Ce matin, j'ai pris mon petit-déjeuner tôt.",
 "Ma sœur a beaucoup travaillé ce mois-ci.",
 "Hier, j'ai parlé avec Luis.",
 "Vendredi dernier, j'ai mangé à la maison.",
 "En 2020, j'ai habité à Grenade.",
 "Hier, je suis allé au marché.",
 "Après le travail, je suis sorti courir.",
 "Quand j'étais petit, j'habitais à la campagne.",
 "Pendant que nous marchions, il faisait froid.",
 "D'abord, nous avons étudié, puis nous nous sommes reposés.",
 "Je ne suis pas allé au parc parce qu'il pleuvait.",
 "J'ai voulu sortir, mais j'étais malade.",
 "Le livre est intéressant. Je le lis chaque soir.",
 "J'envoie le rapport à mon chef.",
 "Je veux faire une réservation.",
 "Les vols sont retardés.",
 "Je trouve mon téléphone sous la table.",
 "Pourriez-vous m'indiquer la sortie, s'il vous plaît ?",
 "Il n'y a pas de connexion ici.",
 "Le musée se trouve devant la gare.",
 "Si j'ai le temps demain, je vais me promener.",
 "Je pense que nous avons raison.",
 "Je veux y aller avec toi.",
 "En juillet prochain, je voyagerai à Barcelone.",
 "J'aimerais étudier à Séville.",
 "S'il fait beau demain, j'irai au parc.",
 "Je travaille pour acquérir de l'expérience.",
 "Maintenant, je peux parler un peu espagnol."
];
const personalPairs=[
 [
  "Después del partido, nosotros estamos cansados.",
  "Après le match, nous sommes fatigués."
 ],
 [
  "El hotel está cerca de la estación.",
  "L'hôtel est près de la gare."
 ],
 [
  "Mi hermano es ingeniero.",
  "Mon frère est ingénieur."
 ],
 [
  "Estudio español para viajar.",
  "J'étudie l'espagnol pour voyager."
 ],
 [
  "Gracias por tu ayuda.",
  "Merci pour ton aide."
 ],
 [
  "Me gustan los partidos de fútbol.",
  "J'aime les matchs de football."
 ],
 [
  "Me gusta la comida española.",
  "J'aime la cuisine espagnole."
 ],
 [
  "Tengo que ahorrar dinero.",
  "Je dois économiser de l'argent."
 ],
 [
  "Mañana voy a correr.",
  "Demain, je vais courir."
 ],
 [
  "Hoy he trabajado mucho.",
  "Aujourd'hui, j'ai beaucoup travaillé."
 ],
 [
  "Las llaves están en la mesa.",
  "Les clés sont sur la table."
 ],
 [
  "La reunión es importante.",
  "La réunion est importante."
 ],
 [
  "El tren pasa por Madrid.",
  "Le train passe par Madrid."
 ],
 [
  "Nos gusta aprender idiomas.",
  "Nous aimons apprendre les langues."
 ],
 [
  "Ella tiene que estudiar.",
  "Elle doit étudier."
 ],
 [
  "Esta semana hemos corrido mucho.",
  "Cette semaine, nous avons beaucoup couru."
 ],
 [
  "Yo trabajo en una empresa.",
  "Je travaille dans une entreprise."
 ],
 [
  "Los mapas están aquí.",
  "Les cartes sont ici."
 ],
 [
  "Las casas son blancas.",
  "Les maisons sont blanches."
 ],
 [
  "Antes yo leía mucho.",
  "Avant, je lisais beaucoup."
 ]
];
const clean=s=>String(s||"").normalize("NFC").toLocaleLowerCase("es").replace(/[¿¡.,!?;:()]/g,"").replace(/\s+/g," ").trim();
const text=s=>String(s||"").trim();
function describe(q,lessons=[],rows=[],extras=[]){
 if(!q||!Array.isArray(q.options))return null;
 const correct=text(q.options[q.answer]),prompt=text(q.question);
 if(!correct)return null;
 const exact=new Map(personalPairs.map(([es,fr])=>[clean(es),fr]));
 for(const r of rows||[])if(Array.isArray(r)&&r[1]&&r[2])exact.set(clean(r[1]),r[2]);
 for(const x of extras||[])if(Array.isArray(x)&&x[0]&&x[1])exact.set(clean(x[0]),x[1]);
 for(const l of lessons||[])if(l?.example&&l?.translation)exact.set(clean(l.example),l.translation);
 const pair=(es,fr)=>es&&fr?{spanish:text(es),french:text(fr)}:null;
 if(q.transfer){
  const n=Number(String(q.lessonId||"").match(/^[ad](\d+)$/)?.[1]);
  if(Number.isInteger(n)&&n>=1&&n<=transferFrench.length){
   // Annotation parentheticals in some historic cloze prompts are French hints, not Spanish.
   const phrase=text(q.sourcePhrase).replace(/\s*\((?:usted|conditionnel|devant|avec toi|j'aimerais)\)\s*$/i,"");
   return pair(phrase,transferFrench[n-1]);
  }
 }
 let m;
 if(q.kind==="translation"&&(m=prompt.match(/^Traduis en espagnol\s*:\s*(.+)$/i)))return pair(correct,m[1]);
 if(q.kind==="order"&&(m=prompt.match(/^Reconstitue la phrase\s*:\s*(.+)$/i)))return pair(correct,m[1]);
 if(q.kind==="vocab"&&(m=prompt.match(/^Écris en espagnol\s*:\s*(.+)$/i)))return pair(correct,m[1]);
 if((m=prompt.match(/^Comment dit-on\s*[«"]([^»"]+)[»"]\s*en espagnol\s*\?/i)))return pair(correct,m[1]);
 if((m=prompt.match(/^(?:Que signifie|Dans cette situation, que signifie)\s*[«"]([^»"]+)[»"]\s*\?/i)))return pair(m[1],correct);
 if((m=prompt.match(/^Quelle phrase signifie\s*:\s*(.+?)\s*\?\s*$/i)))return pair(correct,m[1]);
 if((m=prompt.match(/^Traduis\s*:\s*(.+)$/i)))return pair(m[1],correct);
 if(q.kind==="gap"&&(m=prompt.match(/^Complète\s*:\s*(.*?)\s*·\s*(.+)$/i)))return pair(m[1].replace("___",correct),m[2]);
 if(q.dailyKind==="comprehension"&&q.sourcePhrase&&q.kind!=="translation")return pair(q.sourcePhrase,correct);
 if(q.dailyKind==="listening"&&q.audio&&q.kind!=="dictation")return pair(q.audio,correct);
 if(q.kind==="dictation"&&q.audio){
  const spanish=text(q.audio);
  const french=exact.get(clean(spanish))||(clean(q.example)===clean(spanish)?text(q.translation):"");
  return pair(spanish,french);
 }
 if((m=prompt.match(/^(?:Mise en situation\s*:.*?\s+)?Complète\s*:\s*(.+)$/i))||prompt.includes("___")){
  const template=m?.[1]||prompt;
  const es=template.replace("___",correct).replace(/\s*·.*$/,"").trim();
  const fr=exact.get(clean(es));
  if(fr)return pair(es,fr);
 }
 if(q.audio&&exact.has(clean(q.audio)))return pair(q.audio,exact.get(clean(q.audio)));
 const source=text(q.sourcePhrase||q.example);
 if(source&&exact.has(clean(source)))return pair(source,exact.get(clean(source)));
 if(q.kind==="vocab"&&q.options.length===1&&q.explanation){
  const gloss=text(q.explanation).match(/^(.+?)\s*=\s*(.+)$/);
  if(gloss&&clean(gloss[1])===clean(correct))return pair(correct,gloss[2]);
 }
 return null; // No guessed or unrelated French text.
}
globalThis.MarabouTranslation=Object.freeze({describe,transferCount:transferFrench.length});
})();
