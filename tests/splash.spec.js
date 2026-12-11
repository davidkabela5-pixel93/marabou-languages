const {test,expect}=require('@playwright/test');
const isMobile=info=>info.project.name==='webkit-mobile';
const isDesktop=info=>info.project.name==='chromium';

test('desktop has NO splash or progress banner and navigation works',async({page},info)=>{
 test.skip(!isDesktop(info),'Desktop-only validation');
 await page.goto('/');
 const element=page.locator('#marabou-loading');
 await expect(element).toBeHidden();
 await expect(element).toHaveCSS('display','none');
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('mobile renders a full viewport page rather than a compact banner',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only validation');
 await page.goto('/',{waitUntil:'commit'});
 const element=page.locator('#marabou-loading');
 await expect(element).toBeVisible({timeout:2500});
 await expect(element).toHaveCSS('position','fixed');
 await expect(element).toHaveCSS('pointer-events','none');
 const bounds=await page.evaluate(()=>{
   const r=document.querySelector('#marabou-loading').getBoundingClientRect();
   return {width:r.width,height:r.height,innerWidth:innerWidth,innerHeight:innerHeight};
 });
 expect(bounds.width).toBeGreaterThanOrEqual(bounds.innerWidth-2);
 expect(bounds.height).toBeGreaterThanOrEqual(bounds.innerHeight-2);
 await expect(page.locator('.marabou-loading-logo')).toBeVisible();
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
});

test('mobile progress is rendered and automatically dismisses',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only validation');
 await page.goto('/',{waitUntil:'commit'});
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
 await expect(page.locator('#marabou-loading-meter')).toHaveAttribute('aria-valuenow','100');
 expect(await page.evaluate(()=>window.MarabouLoading.progress())).toBe(100);
});

test('mobile navigation instantly dismisses full-screen page, never blocks',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only validation');
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click({timeout:10000});
 await expect(page.locator('#courses')).toHaveClass(/active/);
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
});

test('mobile persisted learning progress survives page reload',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only validation');
 await page.goto('/');
 await page.evaluate(()=>{if(!state.done.includes('a1'))state.done.push('a1');save();});
 await page.reload();
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
 expect(await page.evaluate(()=>state.done.includes('a1'))).toBe(true);
 await page.getByRole('button',{name:'Bilan'}).click();
 await expect(page.locator('#progress')).toHaveClass(/active/);
});

test('mobile animation script unavailable still unblocks through early watchdog',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only validation');
 await page.route('**/loading-visual.js',route=>route.abort());
 await page.goto('/');
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('mobile delayed optional script does not postpone navigation or fail-open',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only validation');
 await page.route('**/loading-visual.js',async route=>{
   await new Promise(resolve=>setTimeout(resolve,4100));
   await route.continue();
 });
 await page.goto('/',{waitUntil:'commit'});
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click({timeout:6000});
 await expect(page.locator('#courses')).toHaveClass(/active/);
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
});

test('mobile missing optional logo does not block navigation',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only validation');
 await page.route('**/icons/apple-glass-180.png',route=>route.abort());
 await page.goto('/');
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
});

test('reduced motion bypasses full-screen presentation',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only validation');
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 await expect(page.locator('#marabou-loading')).toBeHidden();
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
});

test('restoring an iOS PWA tab cannot revive a dismissed loading page',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only validation');
 await page.goto('/');
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
 await page.evaluate(()=>window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));
 await expect(page.locator('#marabou-loading')).toBeHidden();
});

test('service worker keeps HTML network-first and caches the presentation',async({page})=>{
 const response=await page.request.get('/sw.js');
 expect(response.ok()).toBe(true);
 const script=await response.text();
 expect(script).toContain('cache:"no-store"');
 expect(script).toContain('"./loading-visual.js"');
 expect(script).not.toContain('cache.match("./index.html")');
 expect(script).not.toContain('"./splash.js"');
});

test('existing storage schema stays unchanged by the display',async({page})=>{
 await page.goto('/');
 const before=await page.evaluate(()=>state.schemaVersion);
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
 expect(await page.evaluate(()=>state.schemaVersion)).toBe(before);
 expect(before).toBe(3);
});

test('mobile night-cloud splash contains only official icon and progress meter',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only presentation');
 await page.goto('/',{waitUntil:'commit'});
 const splash=page.locator('#marabou-loading');
 await expect(splash).toBeVisible({timeout:2500});
 await expect(splash.locator('img')).toHaveCount(1);
 await expect(splash.locator('.marabou-loading-logo')).toHaveAttribute('src','icons/apple-glass-180.png');
 await expect(splash.locator('.marabou-loading-brand')).toHaveCount(0);
 await expect(splash.locator('.marabou-loading-subtitle')).toHaveCount(0);
 await expect(splash.locator('.marabou-loading-caption')).toHaveCount(0);
 await expect(splash.locator('.marabou-loading-value')).toHaveCount(0);
 expect((await splash.innerText()).trim()).toBe('');
 await expect(splash.locator('.marabou-loading-nebula')).toHaveCount(3);
 await expect(splash.locator('#marabou-loading-meter')).toHaveCount(1);
 await expect(splash).toHaveCSS('pointer-events','none');
 await expect(splash).toBeHidden({timeout:5500});
});

test('night-cloud artwork is CSS-only, has no external image dependencies or extra fetches',async({page})=>{
 const response=await page.request.get('/style.css');
 expect(response.ok()).toBe(true);
 const css=await response.text();
 expect(css).toContain('.marabou-loading-nebula-red');
 expect(css).toContain('.marabou-loading-nebula-gold');
 expect(css).toContain('.marabou-loading-nebula-ember');
 expect(css).toContain('radial-gradient(');
 expect(css).not.toContain('night-cloud-splash.png');
});

test('mobile night-cloud splash preserves app and local saved state when presentation script is missing',async({page},info)=>{
 test.skip(!isMobile(info),'Mobile-only fail-open');
 await page.route('**/loading-visual.js',route=>route.abort());
 await page.goto('/');
 await expect(page.locator('#marabou-loading')).toBeHidden({timeout:5500});
 await page.getByRole('button',{name:/Commencer une leçon du jour/}).click();
 await expect(page.locator('#courses')).toHaveClass(/active/);
 expect(await page.evaluate(()=>state.schemaVersion)).toBe(3);
});
