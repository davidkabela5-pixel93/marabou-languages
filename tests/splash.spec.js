const {test,expect}=require('@playwright/test');

test('restored startup opens home immediately without a blocking splash',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#marabou-splash')).toHaveCount(0);
 await expect(page.locator('#home')).toHaveClass(/active/);
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('app navigation remains accessible on mobile with preserved progress',async({page})=>{
 await page.goto('/');
 await page.evaluate(()=>{state.done.push('a1');save();});
 await page.reload();
 await expect(page.locator('#marabou-splash')).toHaveCount(0);
 expect(await page.evaluate(()=>state.done.includes('a1'))).toBe(true);
 await page.getByRole('button',{name:'Bilan'}).click();
 await expect(page.locator('#progress')).toHaveClass(/active/);
});

test('home stays interactive even when former splash asset fails',async({page})=>{
 await page.route('**/splash.js',route=>route.abort());
 await page.goto('/');
 await expect(page.locator('#home')).toHaveClass(/active/);
 await expect(page.locator('#marabou-splash')).toHaveCount(0);
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('restored startup honors reduced motion and can navigate',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 await expect(page.locator('#marabou-splash')).toHaveCount(0);
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('service worker no longer serves an old cached splash document',async({page})=>{
 const sw=await page.request.get('/sw.js');
 expect(sw.ok()).toBe(true);
 const content=await sw.text();
 expect(content).toContain('cache:"no-store"');
 expect(content).not.toContain('cache.match("./index.html")');
 expect(content).not.toContain('"./splash.js"');
});
