const {test,expect}=require("@playwright/test");
test.beforeEach(async({page})=>page.goto("/"));

test("missing acute accents count as correct with targeted word feedback",async({page})=>{
 const checks=await page.evaluate(()=>{
  const q={kind:"translation"};
  return {
   camion:acceptedExercise(q,"el camion llegara pronto","El camión llegará pronto"),
   nino:acceptedExercise(q,"el nino","el niño"),
   unrelated:acceptedExercise(q,"el coche llegara pronto","el camión llegará pronto"),
   diff:accentDiffWords("el camion llegara pronto","el camión llegará pronto")
  };
 });
 expect(checks.camion).toBe(true);
 expect(checks.nino).toBe(false);expect(checks.unrelated).toBe(false);
 expect(checks.diff).toEqual([{written:"camion",expected:"camión"},{written:"llegara",expected:"llegará"}]);
 await page.evaluate(()=>{
  showScreen("practice","writing");
  quiz=[{title:lessons[0].title,kind:"translation",question:"Traduis : le camion arrivera bientôt",options:["El camión llegará pronto"],answer:0,key:"test-accents"}];
  quizIndex=0;renderQuestion();
 });
 await page.locator("#exerciseText").fill("El camion llegara pronto");
 await page.locator("#exerciseControls .primary").click();
 await expect(page.locator("#quizFeedback")).toContainText("Bonne réponse, accents à revoir !");
 await expect(page.locator("#quizFeedback")).toContainText("camion");
 const answer=await page.evaluate(()=>({correct:state.attempts[0].correct,accentWarning:state.attempts[0].accentWarning,words:state.attempts[0].accentWords}));
 expect(answer.correct).toBe(true);expect(answer.accentWarning).toBe(true);expect(answer.words).toHaveLength(2);
});

test("passive study and reading count even without clicking controls",async({page})=>{
 await page.evaluate(()=>openLesson(0));
 await page.waitForTimeout(1450);
 await page.evaluate(()=>showScreen("home"));
 const first=await page.evaluate(()=>({seconds:state.daily[dayKey()]||0,lesson:state.sessions.find(s=>s.trackedStudy&&s.type==="Leçon")}));
 expect(first.seconds).toBeGreaterThanOrEqual(1);
 expect(first.lesson.seconds).toBeGreaterThanOrEqual(1);
 expect(first.lesson.interrupted).toBe(true);
 await page.reload();
 const persisted=await page.evaluate(()=>({seconds:state.daily[dayKey()]||0,exists:state.sessions.some(s=>s.trackedStudy&&s.type==="Leçon"&&s.seconds>=1)}));
 expect(persisted.seconds).toBeGreaterThanOrEqual(first.seconds);
 expect(persisted.exists).toBe(true);
});

test("writing quiz time survives leaving early and reloading",async({page})=>{
 await page.evaluate(()=>showScreen("practice","writing"));
 await page.waitForTimeout(1450);
 await page.evaluate(()=>showScreen("training"));
 let result=await page.evaluate(()=>{
  const x=state.sessions.find(s=>s.trackedStudy&&s.training==="writing");
  return {seconds:x?.seconds,interrupted:x?.interrupted,score:x?.score,daily:state.daily[dayKey()]};
 });
 expect(result.seconds).toBeGreaterThanOrEqual(1);
 expect(result.interrupted).toBe(true);
 expect(result.score).toBe(null);
 expect(result.daily).toBeGreaterThanOrEqual(1);
 await page.reload();
 const recovered=await page.evaluate(()=>state.sessions.find(s=>s.trackedStudy&&s.training==="writing"));
 expect(recovered.seconds).toBeGreaterThanOrEqual(1);
 expect(recovered.interrupted).toBe(true);
});

test("hidden tab does not count background minutes as learning",async({page})=>{
 await page.evaluate(()=>showScreen("practice","writing"));
 await page.evaluate(()=>{
  Object.defineProperty(document,"hidden",{configurable:true,value:true});
  document.dispatchEvent(new Event("visibilitychange"));
 });
 const before=await page.evaluate(()=>state.daily[dayKey()]||0);
 await page.waitForTimeout(1350);
 const during=await page.evaluate(()=>state.daily[dayKey()]||0);
 expect(during).toBe(before);
 await page.evaluate(()=>{
  delete document.hidden;document.dispatchEvent(new Event("visibilitychange"));
  showScreen("home");
 });
 const after=await page.evaluate(()=>state.daily[dayKey()]||0);
 expect(after).toBe(before);
});

test("completed quiz accounts the active time once",async({page})=>{
 await page.evaluate(()=>{
  showScreen("practice","writing");
  quiz=[{title:lessons[0].title,kind:"translation",question:"Écris hola",options:["hola"],answer:0,key:"test-timer"}];
  quizIndex=0;quizScore=0;quizAnswers=[];renderQuestion();
 });
 await page.waitForTimeout(1400);
 await page.locator("#exerciseText").fill("hola");
 await page.locator("#exerciseControls .primary").click();
 await page.locator("#nextQuestion").click();
 const result=await page.evaluate(()=>{
  const s=state.sessions.find(x=>x.trackedStudy&&x.training==="writing");
  return {seconds:s?.seconds,completed:s?.incomplete===false,score:s?.score,total:state.daily[dayKey()]||0};
 });
 expect(result.seconds).toBeGreaterThanOrEqual(1);
 expect(result.completed).toBe(true);expect(result.score).toBe(100);
 expect(result.total).toBe(result.seconds);
});