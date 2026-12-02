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

test('premium animation has a deliberate duration and unlocks',async({page})=>{
 await page.goto('/',{waitUntil:'domcontentloaded'});
 // Check configured minimum rather than sampling after a potentially slow WebKit scheduling interval.
 const minimum=await page.evaluate(()=>window.MarabouSplash.minimumDuration);
 expect(minimum).toBe(2600);
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:7500});
 await expect(page.locator('#marabou-splash-meter')).toHaveAttribute('aria-valuenow','100');
});


test('splash only contains the app logo and progress bar, without walker',async({page})=>{
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#marabou-splash .mar-splash-icon')).toHaveCount(1);
 await expect(page.locator('#marabou-splash-meter')).toHaveCount(1);
 await expect(page.locator('#marabou-splash-walker, #marabou-splash .mar-splash-character')).toHaveCount(0);
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:7500});
 await expect(page.locator('#home')).toHaveClass(/active/);
});

test('splash completes if optional assets fail and navigation remains available',async({page})=>{
 await page.route('**/splash.js',route=>route.abort());
 await page.goto('/');
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:7500});
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('splash does not reappear after background tab restoration',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:7500});
 await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
 await expect(page.locator('#marabou-splash')).toBeHidden();
});
