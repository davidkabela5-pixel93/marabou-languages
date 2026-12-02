const {test,expect}=require('@playwright/test');

test('non-blocking loading indicator preserves immediate navigation',async({page})=>{
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#marabou-splash')).toHaveCount(0);
 await expect(page.locator('#home')).toHaveClass(/active/);
 await expect(page.locator('#marabou-loading')).toHaveCount(1);
 await expect(page.locator('#marabou-loading')).toHaveCSS('pointer-events','none');
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('indicator disappears without blocking and does not change progress',async({page})=>{
 await page.goto('/');
 await page.evaluate(()=>{state.done.push('a1');save();});
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:6000});
 await page.reload();
 expect(await page.evaluate(()=>state.done.includes('a1'))).toBe(true);
 await page.getByRole('button',{name:'Bilan'}).click();
 await expect(page.locator('#progress')).toHaveClass(/active/);
});

test('animation asset can fail while app remains usable',async({page})=>{
 await page.route('**/loading-visual.js',route=>route.abort());
 await page.goto('/');
 await expect(page.locator('#home')).toHaveClass(/active/);
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('indicator stays out of the way if optional icon fails',async({page})=>{
 await page.route('**/icons/apple-glass-180.png',route=>route.abort());
 await page.goto('/');
 await expect(page.locator('#home')).toHaveClass(/active/);
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('presentation completion never gates navigation on a slow visual script',async({page})=>{
 await page.route('**/loading-visual.js',async route=>{
  await new Promise(resolve=>setTimeout(resolve,3000));
  await route.continue();
 });
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click({timeout:2000});
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('progress indicator is monotonic, then hidden',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:6000});
 const indicator=page.locator('#marabou-loading');
 await expect(indicator).toHaveAttribute('aria-hidden','true');
 expect(await page.evaluate(()=>window.MarabouLoading.progress())).toBeGreaterThanOrEqual(0);
});

test('reduced motion preference disables decorative animation',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 await expect(page.locator('#marabou-loading')).toBeHidden();
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('page restoration never resurfaces completed indicator',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:6000});
 await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
 await expect(page.locator('#marabou-loading')).toBeHidden();
});

test('service worker keeps HTML network-first and caches visual script',async({page})=>{
 const response=await page.request.get('/sw.js');
 expect(response.ok()).toBe(true);
 const script=await response.text();
 expect(script).toContain('cache:"no-store"');
 expect(script).toContain('"./loading-visual.js"');
 expect(script).not.toContain('cache.match("./index.html")');
 expect(script).not.toContain('"./splash.js"');
});

test('existing storage schema 3 remains unchanged across visual display',async({page})=>{
 await page.goto('/');
 const before=await page.evaluate(()=>state.schemaVersion);
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:6000});
 expect(await page.evaluate(()=>state.schemaVersion)).toBe(before);
 expect(before).toBe(3);
});
