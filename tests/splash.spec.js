const {test,expect}=require('@playwright/test');
test('startup progresses and becomes accessible in WebKit and Chromium',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:6500});
 await expect(page.locator('#marabou-splash-meter')).toHaveAttribute('aria-valuenow','100');
 await expect(page.locator('#home')).toHaveClass(/active/);
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});
test('existing progress survives reload',async({page})=>{
 await page.goto('/');
 await page.evaluate(()=>{state.done.push('a1');save();});
 await page.reload();
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:6500});
 expect(await page.evaluate(()=>state.done.includes('a1'))).toBe(true);
});
test('startup unblocks when splash.js fails to load',async({page})=>{
 await page.route('**/splash.js',route=>route.abort());
 await page.goto('/');
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:6500});
 await expect(page.locator('#home')).toHaveClass(/active/);
});
test('inline watchdog unblocks even when DOM load waits on a stuck resource',async({page})=>{
 await page.route('**/splash.js',async route=>{await new Promise(r=>setTimeout(r,7000));await route.abort();});
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:6500});
});
test('reduced motion is respected',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:6500});
});

test('premium animation is visible and progresses naturally before opening',async({page})=>{
 await page.goto('/');
 const meter=page.locator('#marabou-splash-meter');
 await expect(page.locator('#marabou-splash')).toBeVisible();
 const initial=Number(await meter.getAttribute('aria-valuenow'));
 await page.waitForTimeout(700);
 const intermediate=Number(await meter.getAttribute('aria-valuenow'));
 expect(intermediate).toBeGreaterThan(initial);
 expect(intermediate).toBeLessThan(100);
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:6500});
 await expect(meter).toHaveAttribute('aria-valuenow','100');
});
