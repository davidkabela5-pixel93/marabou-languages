const {test,expect}=require("@playwright/test");
test.beforeEach(async({page})=>page.goto("/"));

test("every curated transfer exercise displays its own French translation",async({page})=>{
 const result=await page.evaluate(()=>lessons.map(l=>{
  const q=MarabouAdvanced.question(l),t=MarabouTranslation.describe(q,lessons,beginnerRows,lessonExtras);
  return {day:l.day,spanish:t?.spanish,french:t?.french,scenario:q?.translation,correct:q?.options[q.answer]};
 }));
 expect(result).toHaveLength(84);
 for(const r of result){
  expect(r.french, "missing translation day "+r.day).toBeTruthy();
  expect(r.spanish).toContain(r.correct);
  expect(r.french).not.toBe(r.scenario);
 }
});

test("grammar answer feedback contains French translation and the existing pedagogical explanation",async({page})=>{
 await page.evaluate(()=>{
  showScreen("practice","grammar");
  const q=MarabouAdvanced.question(lessons[0]);
  quiz=[{...q,title:lessons[0].title}];quizIndex=0;quizScore=0;quizAnswers=[];renderQuestion();
 });
 await page.locator("#quizArea .answer").nth(1).click();
 const feedback=page.locator("#quizFeedback");
 await expect(feedback).toContainText("Traduction française");
 await expect(feedback).toContainText("Bonjour, comment allez-vous ?");
 await expect(feedback).toContainText("troisième personne");
 await expect(feedback).toContainText("Phrase en espagnol");
});

test("typed quiz correction keeps the existing diagnostic and adds the French meaning",async({page})=>{
 await page.evaluate(()=>{
  showScreen("practice","writing");
  quiz=[{title:lessons[0].title,kind:"translation",question:"Traduis en espagnol : Je travaille demain.",options:["Yo trabajo mañana"],answer:0,key:"translation-test"}];
  quizIndex=0;quizScore=0;quizAnswers=[];renderQuestion();
 });
 await page.locator("#exerciseText").fill("Yo trabajo");
 await page.locator("#exerciseControls .primary").click();
 await expect(page.locator("#quizFeedback")).toContainText("Il manque");
 await expect(page.locator("#quizFeedback")).toContainText("Traduction française : Je travaille demain.");
 await expect(page.locator("#quizFeedback")).toContainText("Yo trabajo mañana");
});

test("correct answer and absent accents preserve success feedback and show French translation",async({page})=>{
 await page.evaluate(()=>{
  showScreen("practice","writing");
  quiz=[{title:lessons[0].title,kind:"translation",question:"Traduis en espagnol : Le camion arrivera bientôt.",options:["El camión llegará pronto"],answer:0,key:"accent-translation"}];
  quizIndex=0;quizScore=0;quizAnswers=[];renderQuestion();
 });
 await page.locator("#exerciseText").fill("El camion llegara pronto");
 await page.locator("#exerciseControls .primary").click();
 await expect(page.locator("#quizFeedback")).toContainText("Bonne réponse, accents à revoir !");
 await expect(page.locator("#quizFeedback")).toContainText("Le camion arrivera bientôt.");
 const attempts=await page.evaluate(()=>({correct:state.attempts[0].correct,accent:state.attempts[0].accentWarning}));
 expect(attempts).toEqual({correct:true,accent:true});
});

test("audio comprehension shows Spanish original, not an unrelated lesson phrase",async({page})=>{
 const result=await page.evaluate(()=>{
  const q=beginnerCourseQuestions(lessons[0]).find(x=>x.dailyKind==="listening"&&!x.kind);
  return {q,detail:MarabouTranslation.describe(q,lessons,beginnerRows,lessonExtras)};
 });
 expect(result.detail.spanish).toBe(result.q.audio);
 expect(result.detail.french).toBe(result.q.options[result.q.answer]);
});

test("navigation and reload preserve the existing progress schema after bilingual feedback",async({page})=>{
 await page.evaluate(()=>{state.done.push("test-bilingual-persistence");save()});
 await page.reload();
 const result=await page.evaluate(()=>({schemaVersion:state.schemaVersion,preserved:state.done.includes("test-bilingual-persistence")}));
 expect(result).toEqual({schemaVersion:3,preserved:true});
});
