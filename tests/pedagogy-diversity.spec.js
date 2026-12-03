const {test,expect}=require('@playwright/test');
test.beforeEach(async({page})=>page.goto('/'));
test('each lesson offers distinct listening, comprehension and production stimuli',async({page})=>{
 const result=await page.evaluate(()=>lessons.map(l=>{const q=beginnerCourseQuestions(l),selection=selectLessonPractice(q);return {total:q.length,unique:new Set(selection.map(x=>x.sourcePhrase)).size,practice:selection.length,audio:q.find(x=>x.dailyKind==='listening'&&!x.kind)?.sourcePhrase,meaning:q.find(x=>x.dailyKind==='comprehension')?.sourcePhrase,primary:l.example,valid:q.every(x=>x.options[x.answer]&&new Set(x.options).size===x.options.length)}}));
 expect(result).toHaveLength(84);
 for(const l of result){expect(l.total).toBeGreaterThanOrEqual(5);expect(l.practice).toBe(5);expect(l.unique).toBe(l.practice);expect(l.audio).not.toBe(l.primary);expect(l.meaning).not.toBe(l.primary);expect(l.audio).not.toBe(l.meaning);expect(l.valid).toBe(true)}
});
test('daily series avoids duplicated Spanish source phrases',async({page})=>{
 const result=await page.evaluate(()=>{startDailyMixed();return quiz.map(q=>({source:q.sourcePhrase||q.audio||q.example||q.question,key:q.key}))});
 expect(result.length).toBeGreaterThanOrEqual(3);
 expect(new Set(result.map(q=>q.source))).toHaveProperty('size',result.length);
 expect(new Set(result.map(q=>q.key))).toHaveProperty('size',result.length);
});
test('adaptive quiz avoids repeated situations and persists progress',async({page})=>{
 const result=await page.evaluate(()=>{startQuiz('adaptive');return quiz.map(q=>({source:q.sourcePhrase||q.audio||q.example||q.question,key:q.key}))});
 expect(result.length).toBeGreaterThanOrEqual(3);
 expect(new Set(result.map(q=>q.source)).size).toBe(result.length);
 await page.evaluate(()=>{state.done.push('a1');save()});await page.reload();
 expect(await page.evaluate(()=>state.done.includes('a1'))).toBe(true);
});
