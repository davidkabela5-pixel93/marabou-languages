(()=>{"use strict";
const $=id=>document.getElementById(id),key="marabouSyncDevice",base="https://marabou-languages-sync.marabou.workers.dev/v1";
let saved=null,busy=false,timer=null;
try{const v=JSON.parse(localStorage.getItem(key));if(v&&/^[a-f0-9]{64}$/.test(v.token)&&typeof v.device?.label==="string")saved=v;}catch{}
const status=s=>{$("syncStatus").textContent=s;};
const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function render(){ $("syncContext").textContent=standalone()?"Application installée · stockage propre à cette application":"Navigateur · stockage propre à ce navigateur";$("syncHelp").textContent=saved?"":"Pour récupérer ta progression, synchronise d’abord l’appareil qui la contient, puis génère un code depuis cet appareil et saisis-le ici."; $("syncSetup").hidden=!!saved;$("syncConnected").hidden=!saved;status(saved?"Appareil associé : "+saved.device.label+" (connexion à vérifier)":"Appareil non associé");}
async function request(path,token,data){const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),12000);try{const r=await fetch(base+path,{method:data===undefined?"GET":"POST",headers:{...(token?{Authorization:"Bearer "+token}:{}),...(data!==undefined?{"Content-Type":"application/json"}:{})},...(data!==undefined?{body:JSON.stringify(data)}:{}),signal:ctrl.signal,cache:"no-store",credentials:"omit",redirect:"error"});if(!r.ok){const e=await r.json().catch(()=>({}));throw Error(({auth:"Accès refusé",invalid_code:"Code invalide, expiré ou déjà utilisé",already_initialized:"Premier appareil déjà configuré",rate_limit:"Trop de tentatives. Réessaie dans quelques minutes.",too_large:"Progression trop volumineuse. Tes données locales sont conservées.",conflict:"Synchronisation concurrente. Réessaie.",invalid_progress:"Progression incompatible. Tes données locales sont conservées."})[e.error]||"Service indisponible");}return await r.json();}finally{clearTimeout(timeout);}}
async function run(fn){if(busy)return;busy=true;const buttons=$("syncPanel").querySelectorAll("button");buttons.forEach(b=>b.disabled=true);try{await fn();}catch(e){status(e.message==="Failed to fetch"||e.name==="AbortError"?"Connexion indisponible. Réessaie en ligne.":e.message);}finally{busy=false;buttons.forEach(b=>b.disabled=false);}}
function label(){const v=$("syncLabel").value.trim();if(!v)throw Error("Renseigne le nom de cet appareil.");return v;}
function store(v){if(!/^[a-f0-9]{64}$/.test(v.token)||typeof v.device?.label!=="string")throw Error("Réponse invalide");saved=v;render();try{localStorage.setItem(key,JSON.stringify(v));status("Appareil associé : "+v.device.label);}catch{status("Appareil associé, mais stockage local indisponible. Ne ferme pas cette page.");}}
$("syncBootstrap").onclick=()=>run(async()=>{const name=label(),token=$("syncAdmin").value.trim();$("syncAdmin").value="";if(!/^[a-f0-9]{64}$/.test(token))throw Error("Jeton administrateur invalide.");store(await request("/devices/bootstrap",token,{label:name}));});
$("syncRedeem").onclick=()=>run(async()=>{const name=label(),code=$("syncCode").value.trim();if(!/^[0-9]{6}$/.test(code))throw Error("Saisis exactement six chiffres.");store(await request("/pairings/redeem",null,{label:name,code}));$("syncCode").value="";});
$("syncCheck").onclick=()=>run(async()=>{const r=await request("/devices/me",saved.token);status("Connecté : "+r.device.label);});
$("syncPair").onclick=()=>run(async()=>{const r=await request("/pairings",saved.token,{});if(!/^[0-9]{6}$/.test(r.code)||!Number.isFinite(r.expiresAt))throw Error("Réponse invalide");clearInterval(timer);$("syncGenerated").textContent=r.code;$("syncCodeBox").hidden=false;function tick(){const n=Math.max(0,Math.ceil((r.expiresAt-Date.now())/1000));$("syncExpiry").textContent=n?"Expire dans "+Math.floor(n/60)+":"+String(n%60).padStart(2,"0"):"Code expiré";if(!n){clearInterval(timer);$("syncGenerated").textContent="";}}tick();timer=setInterval(tick,1000);});
$("syncNow").onclick=()=>run(async()=>{
 if(!saved){$("syncLabel").focus();throw Error("Associe cette application avec un code généré depuis Safari ou ton PC.");}
 const bridge=window.MarabouProgressSync;
 if(!bridge||!window.MarabouProgressMerge)throw Error("Actualise l’application.");
 bridge.backup();
 const snapshot=bridge.snapshot();
 status("Synchronisation en cours…");
 const r=await request("/progression",saved.token,snapshot);
 if(!Number.isSafeInteger(r.revision)||r.revision<1)throw Error("Réponse invalide");
 window.MarabouProgressMerge.validateProgress(r.progress);
 const local=bridge.apply(r.progress);
 const pending=JSON.stringify(window.MarabouProgressMerge.mergeProgress(r.progress,local))!==JSON.stringify(window.MarabouProgressMerge.mergeProgress(r.progress,r.progress));
 status(pending?"Progression récupérée. Des changements locaux restent à synchroniser.":"Progression synchronisée · révision "+r.revision);
 $("syncLast").textContent="Dernière synchronisation : "+new Date().toLocaleString("fr-FR");
 try{localStorage.setItem("marabouLastSync",String(Date.now()));}catch{}
});
try{const last=Number(localStorage.getItem("marabouLastSync"));if(last>0&&Number.isFinite(last))$("syncLast").textContent="Dernière synchronisation : "+new Date(last).toLocaleString("fr-FR");}catch{}
$("syncRefresh").onclick=()=>run(async()=>{
 if(!navigator.onLine)throw Error("Connecte-toi à Internet pour actualiser.");
 if("serviceWorker" in navigator){const reg=await navigator.serviceWorker.getRegistration();if(reg)await reg.update();}
 const url=new URL(location.href);url.searchParams.set("refresh",String(Date.now()));location.replace(url.href);
});
render();
})();