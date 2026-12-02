const {test,expect}=require('@playwright/test');
test('premium loading screen contains official icon, walking character, real progress',async({page})=>{
 await page.route('**/icons/apple-glass-180.png',async route=>{await new Promise(r=>setTimeout(r,350));await route.continue();});
 await page.goto('/');
 await expect(page.locator('#marabou-splash-meter')).toHaveAttribute('role','progressbar');
 await expect(page.locator('.mar-splash-character')).toHaveCount(1);
 await expect(page.locator('.mar-splash-icon')).toHaveAttribute('src','icons/apple-glass-180.png');
 await expect(page.locator('#marabou-splash')).toBeHidden({timeout:6000});
 await expect(page.locator('#home')).toHaveClass(/active/);
});
test('loading overlay does not change stored learning progress',async({page})=>{
 await page.goto('/'); await page.evaluate(()=>{state.done.push('a1');save();});
 await page.reload();await expect(page.locator('#marabou-splash')).toBeHidden({timeout:6000});
 expect(await page.evaluate(()=>state.done.includes('a1'))).toBe(true);
});
test('loading screen honors reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await expect(page.locator('#marabou-splash')).toBeHidden({timeout:6000});
});
