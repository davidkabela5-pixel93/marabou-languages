const {test,expect}=require("@playwright/test");
test("lesson exposes six teaching phases without a time cutoff",async({page})=>{
 await page.goto("/");await page.evaluate(()=>openLesson(0));
 await expect(page.locator("#lessonContent")).toContainText("Objectif de communication");
 await expect(page.locator("#lessonContent")).toContainText("Critère de réussite");
 await expect(page.locator("#lessonContent")).toContainText("Les durées guident la séance ; elles ne bloquent pas la leçon.");
 await expect(page.locator("#lessonContent .lesson-phase")).toHaveCount(6);
 expect(await page.locator("#lessonContent .lesson-phase").evaluateAll(xs=>xs.map(x=>x.getAttribute("data-phase")))).toEqual(["0","1","2","3","4","5"]);
 await page.reload();expect(await page.evaluate(()=>state.schemaVersion)).toBe(3);expect(await page.evaluate(()=>Array.isArray(state.done)&&Array.isArray(state.attempts))).toBe(true);
});
