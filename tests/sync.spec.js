const {test,expect}=require("@playwright/test");
test("pairing UI persists device token without storing admin secret",async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem("marabouSyncAuto","off");const original=window.fetch;window.fetch=async (url,opts)=>{if(!String(url).includes("marabou-languages-sync.marabou.workers.dev"))return original(url,opts);const p=String(url);return new Response(JSON.stringify(p.endsWith("/pairings")?{code:"048271",expiresAt:Date.now()+300000}:{device:{id:"pc",label:"PC"},token:"b".repeat(64)}),{status:200,headers:{"Content-Type":"application/json"}});};});
 await page.goto("/");await page.getByRole("button",{name:"Paramètres",exact:true}).click();await page.locator("#syncLabel").fill("PC");await page.locator("#syncPanel summary").click();await page.locator("#syncAdmin").fill("a".repeat(64));await page.locator("#syncBootstrap").click();await expect(page.locator("#syncStatus")).toContainText("Appareil associé : PC");await expect(page.locator("#syncAdmin")).toHaveValue("");await page.locator("#syncPair").click();await expect(page.locator("#syncGenerated")).toHaveText("048271");await page.reload();await page.getByRole("button",{name:"Paramètres",exact:true}).click();await expect(page.locator("#syncConnected")).toBeVisible();expect(await page.evaluate(()=>localStorage.getItem("marabouSyncDevice"))).not.toContain("a".repeat(64));
});
test("manual sync merges remote progression and keeps local backup",async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem("marabouSyncAuto","off");localStorage.setItem("marabouSyncDevice",JSON.stringify({device:{id:"pc",label:"PC"},token:"b".repeat(64)}));const original=window.fetch;window.fetch=async(url,opts)=>{if(!String(url).endsWith("/v1/progression"))return original(url,opts);const p=JSON.parse(opts.body);p.done=[...new Set([...p.done,"a2"])];return new Response(JSON.stringify({revision:1,progress:p}),{status:200});};});
 await page.goto("/");await page.evaluate(()=>{state.done=["a1"];save();});await page.getByRole("button",{name:"Paramètres",exact:true}).click();await page.locator("#syncNow").click();await expect(page.locator("#syncStatus")).toContainText("Progression synchronisée");const result=await page.evaluate(()=>({current:JSON.parse(localStorage.getItem("marabouState")).done,backup:JSON.parse(localStorage.getItem("marabouPreSyncBackup")).done}));expect(result.current).toEqual(["a1","a2"]);expect(result.backup).toEqual(["a1"]);
});

test("unpaired installed app exposes sync and explains separate association",async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,"standalone",{value:true,configurable:true}));
 await page.goto("/");await page.getByRole("button",{name:"Paramètres",exact:true}).click();
 await expect(page.locator("#syncContext")).toContainText("Application installée");
 await expect(page.locator("#syncNow")).toBeVisible();await page.locator("#syncNow").click();
 await expect(page.locator("#syncStatus")).toContainText("Associe cette application");
 await expect(page.locator("#syncLabel")).toBeFocused();await expect(page.locator("#syncRefresh")).toBeVisible();
});

test("automatic sync on launch with associated device",async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem("marabouSyncDevice",JSON.stringify({device:{id:"pc",label:"PC"},token:"b".repeat(64)}));const original=window.fetch;window.fetch=async(url,opts)=>{if(!String(url).endsWith("/v1/progression"))return original(url,opts);const p=JSON.parse(opts.body);p.done=["a2"];return new Response(JSON.stringify({revision:1,progress:p}),{status:200});};});
 await page.goto("/");await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem("marabouState")||"{}").done||[]),{timeout:12000}).toContain("a2");
 await page.getByRole("button",{name:"Paramètres",exact:true}).click();await page.locator("#syncAuto").uncheck();expect(await page.evaluate(()=>localStorage.getItem("marabouSyncAuto"))).toBe("off");
});

for(const code of [401,503])test("sync failure "+code+" preserves local progression",async({page})=>{
 await page.addInitScript(status=>{localStorage.setItem("marabouSyncAuto","off");localStorage.setItem("marabouSyncDevice",JSON.stringify({device:{id:"pc",label:"PC"},token:"b".repeat(64)}));const original=window.fetch;window.fetch=async(url,opts)=>String(url).endsWith("/v1/progression")?new Response(JSON.stringify({error:status===401?"auth":"unavailable"}),{status}):original(url,opts);},code);
 await page.goto("/");await page.evaluate(()=>{state.done=["a1"];save();});await page.getByRole("button",{name:"Paramètres",exact:true}).click();await page.locator("#syncNow").click();await expect(page.locator("#syncStatus")).toContainText(code===401?"Accès refusé":"Service indisponible");expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("marabouState")).done)).toEqual(["a1"]);expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("marabouPreSyncBackup")).done)).toEqual(["a1"]);
});
