const {test,expect}=require("@playwright/test");
test.beforeEach(async({page})=>page.goto("/"));

test("new intelligent engine is loaded without erasing any progress",async({page})=>{
 const result=await page.evaluate(()=>{
  const before=state.schemaVersion,keys=Object.keys(state).sort();
  const result=MarabouIntelligence.model(state.attempts);
  return {ready:typeof MarabouIntelligence.diagnosis==="function",before,after:state.schemaVersion,keys,focus:result.focus.length};
 });
 expect(result.ready).toBe(true);
 expect(result.before).toBe(3);expect(result.after).toBe(3);
 expect(result.focus).toBe(0);
 await expect(page.locator("#dailyAdvice")).toContainText("Commence quelques exercices");
});

test("persistent errors lead to a visible tailored recommendation",async({page})=>{
 await page.evaluate(()=>{
  const l=lessons[0];
  state.attempts.unshift(
   {lesson:l.title,question:"phrase 1",correct:false,date:dayKey(),format:"choice",exerciseId:"err-1",category:"Conjugaison"},
   {lesson:l.title,question:"phrase 2",correct:false,date:dayKey(),format:"translation",exerciseId:"err-2",category:"Conjugaison"}
  );
  save();
 });
 await expect(page.locator("#dailyAdvice")).toContainText("Mon prochain axe de progrès");
 await expect(page.locator("#dailyAdvice")).toContainText("réponse(s) à corriger");
 const prioritised=await page.evaluate(()=>{
  const l=lessons[0],focus=MarabouIntelligence.model(state.attempts);
  const old={title:l.title,kind:"choice",question:"phrase 1",identity:"err-1"};
  const fresh={title:l.title,kind:"choice",question:"phrase 3",identity:"new"};
  return {focus:focus.focus[0]?.title,novel:focus.priority(fresh),repeated:focus.priority(old),daily:dailyPlan()};
 });
 expect(prioritised.novel).toBeGreaterThan(prioritised.repeated);
 expect(prioritised.daily.some(x=>x.kind==="mixed")).toBe(true);
 await page.reload();
 await expect(page.locator("#dailyAdvice")).toContainText("Mon prochain axe de progrès");
});

test("correcting an error updates focus and keeps the previous record",async({page})=>{
 const r=await page.evaluate(()=>{
  const l=lessons[0],id="lesson-corrected";
  state.attempts.unshift({lesson:l.title,question:"Une phrase",correct:false,date:dayKey(),format:"choice",exerciseId:id});
  const first=MarabouIntelligence.model(state.attempts).focus[0]?.unresolved;
  state.attempts.unshift({lesson:l.title,question:"Une phrase",correct:true,date:dayKey(),format:"choice",exerciseId:id});
  const after=MarabouIntelligence.model(state.attempts).focus.length;
  return {first,after,count:state.attempts.length};
 });
 expect(r.first).toBe(1);expect(r.after).toBe(0);expect(r.count).toBe(2);
});

test("written errors produce contextual language feedback",async({page})=>{
 await page.evaluate(()=>{
  showScreen("practice","writing");
  quiz=[{title:lessons[0].title,kind:"translation",question:"Traduisez : je travaille demain",options:["Yo trabajo mañana"],answer:0,key:"coach-test"}];
  quizIndex=0;renderQuestion();
 });
 await page.locator("#exerciseText").fill("Yo trabajo");
 await page.locator("#exerciseControls .primary").click();
 await expect(page.locator("#quizFeedback")).toContainText("manque");
 const result=await page.evaluate(()=>({explanation:state.attempts[0].explanation,correct:state.attempts[0].correct}));
 expect(result.correct).toBe(false);
 expect(result.explanation).toContain("Il manque");
 expect(result.explanation).toContain("Yo trabajo mañana");
});

test("fifteen-minute plan reserves targeted practice without adding minutes",async({page})=>{
 const r=await page.evaluate(()=>({
  plan:MarabouDaily.plan({seconds:600,remainingLessons:true,due:2,weak:true,focus:2}),
  noFocus:MarabouDaily.plan({seconds:600,remainingLessons:true,due:2,weak:true})
 }));
 expect(r.plan.reduce((n,x)=>n+x.seconds,0)).toBe(300);
 expect(r.plan.some(x=>x.kind==="mixed")).toBe(true);
 expect(r.plan[0].kind).toBe("review");
 expect(r.noFocus.reduce((n,x)=>n+x.seconds,0)).toBe(300);
});
