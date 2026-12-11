const CACHE="marabou-languages-v81";
const ASSETS=["./","./index.html","./style.css","./loading-visual.js","./app.js","./pedagogy.js","./ai-client.js","./ai-ui.js","./ai-learning.js","./personal-engine.js","./intelligence-engine.js","./quiz-translation.js","./daily-engine.js","./pedagogy-advanced.js","./assessment.js","./pedagogical-curriculum.js","./sync-ui.js","./progress-merge.js","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-glass-180.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(path,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("marabou-languages-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
// Serve fresh HTML navigation rather than reviving old full-screen splash pages.
self.addEventListener("fetch",event=>{
 const req=event.request, url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin)return;
 const scope=new URL(self.registration.scope);
 if(!url.pathname.startsWith(scope.pathname))return;
 const isNavigate=req.mode==="navigate"||url.pathname===scope.pathname||url.pathname===scope.pathname+"index.html";
 if(isNavigate){
  event.respondWith((async()=>{
   try{const response=await fetch(req,{cache:"no-store"});if(response.ok)return response;}catch(e){}
   // Critical: do not fall back to an old cached splash page.
   return new Response(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Marabou Languages</title><style>body{margin:0;padding:3rem 1.4rem;background:#151116;color:#fff;font:16px system-ui}a{color:#ffd86b}</style></head><body><h1>Connexion indisponible</h1><p>Marabou Languages nécessite une connexion pour actualiser cette version. Réessaie lorsque le réseau est disponible.</p><a href="./">Réessayer</a></body></html>`,{status:503,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}});
  })());
  return;
 }
 const allowed=ASSETS.some(path=>new URL(path,self.registration.scope).pathname===url.pathname);
 if(!allowed)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const response=await fetch(req,{cache:"no-cache"});
   if(response.ok){try{await cache.put(req,response.clone());}catch(e){}return response;}
  }catch(e){}
  return await cache.match(req,{ignoreSearch:true})||Response.error();
 })());
});
