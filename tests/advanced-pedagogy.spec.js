const {test,expect}=require('@playwright/test');
test.beforeEach(async({page})=>page.goto('/'));
test("all 84 lessons teach and test grammar in a new situation",async({page})=>{
 const data=await page.evaluate(()=>lessons.map(l=>{
  const pool=beginnerCourseQuestions(l),transfer=pool.find(q=>q.transfer),practice=selectLessonPractice(pool);
  return {day:l.day,transfer:!!transfer,source:transfer?.sourcePhrase,example:l.example,count:practice.length,
   kinds:practice.map(q=>q.dailyKind),unique:new Set(practice.map(q=>q.sourcePhrase)).size,
   correct:transfer?.options[transfer.answer],valid:pool.every(q=>q.options[q.answer])};
 }));
 expect(data.length).toBe(84);
 for(const d of data){
  expect(d.transfer).toBe(true);expect(d.count).toBe(5);expect(d.unique).toBe(5);
  expect(d.kinds).toEqual(["grammar","vocabulary","comprehension","listening","writing"]);
  expect(d.source).not.toBe(d.example);expect(d.correct).toBeTruthy();expect(d.valid).toBe(true);
 }
});
test("an incorrect transfer explains the rule and preserves error for targeted practice",async({page})=>{
 await page.evaluate(()=>openLesson(0));
 await expect(page.locator("#lessonExercise")).toContainText("Mise en situation");
 const result=await page.evaluate(()=>{
  const q=lessonQuestions[0],incorrect=q.options.findIndex((v,i)=>i!==q.answer);
  submitExercise("lesson",incorrect);
  return {explanation:state.attempts[0].explanation,transfer:state.attempts[0].transfer,correct:state.attempts[0].correct,
   saved:JSON.parse(localStorage.getItem("marabouState")).attempts[0].transfer};
 });
 expect(result.transfer).toBe(true);expect(result.correct).toBe(false);expect(result.saved).toBe(true);
 expect(result.explanation).toContain("Usted");expect(result.explanation.length).toBeGreaterThan(45);
 await expect(page.locator("#lessonFeedback")).toContainText("Avec tú");
});
test("daily selection revisits a weak concept with distinct situations",async({page})=>{
 const result=await page.evaluate(()=>{
  const l=lessons[0],transfer=beginnerCourseQuestions(l).find(q=>q.transfer);
  state.attempts.unshift({lesson:l.title,question:transfer.question,exerciseId:exerciseIdentity(transfer,l.title),correct:false,date:dayKey(),format:"choice"});
  const pool=lessons.slice(0,7).flatMap(l=>beginnerCourseQuestions(l).map((q,i)=>({...q,title:l.title,key:l.id+"|"+i,identity:exerciseIdentity(q,l.title)})));
  const selected=MarabouDaily.select(pool,state.attempts,[],10);
  return {count:selected.length,unique:new Set(selected.map(q=>q.sourcePhrase||q.question)).size,
   transfer:selected.filter(q=>q.transfer).length,writing:selected.some(q=>q.dailyKind==="writing"),
   concepts:new Set(selected.map(q=>q.title)).size};
 });
 expect(result.count).toBe(10);expect(result.unique).toBe(result.count);
 expect(result.transfer).toBeGreaterThanOrEqual(1);expect(result.writing).toBe(true);expect(result.concepts).toBeGreaterThanOrEqual(5);
});
test("schema 3 state and iPhone progress survive the new module",async({page})=>{
 await page.evaluate(()=>{state.done.push("a1");state.knownCards.push("v1");save()});
 await page.reload();
 const data=await page.evaluate(()=>({schema:state.schemaVersion,done:state.done,known:state.knownCards,engine:MarabouAdvanced.count}));
 expect(data.schema).toBe(3);expect(data.done).toContain("a1");expect(data.known).toContain("v1");expect(data.engine).toBe(84);
});