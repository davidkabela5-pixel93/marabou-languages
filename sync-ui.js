(()=>{"use strict";
const $=id=>document.getElementById(id),key="marabouSyncDevice",base="https://marabou-languages-sync.marabou.workers.dev/v1";
let blocked=false;let saved=null,busy=false,timer=null,autoTimer=null,lastAttempt=0,queued=false,failures=0;
const autoKey="marabouSyncAuto",installCookie="marabouInstallOnce",installPath=new URL("./",location.href).pathname;
let recovering=false;
function clearInstallCookie(){document.cookie=installCookie+"=; Max-Age=0; Path="+installPath+"; SameSite=Strict"+(location.protocol==="https:"?"; Secure":"");}
function readInstallCookie(){
 const raw=document.cookie.split(";").map(x=>x.trim()).find(x=>x.startsWith(installCookie+"="));
 if(!raw)return null;
 const match=/^([0-9]{6})\.([0-9]{13})$/.exec(raw.slice(installCookie.length+1));
 if(!match||Number(match[2])<=Date.now()){clearInstallCookie();return null;}
 return {code:match[1],expiresAt:Number(match[2])};
}
function writeInstallCookie(r){
 const life=Math.min(300,Math.max(1,Math.floor((r.expiresAt-Date.now())/1000)));
 document.cookie=installCookie+"="+r.code+"."+r.expiresAt+"; Max-Age="+life+"; Path="+installPath+"; SameSite=Strict"+(location.protocol==="https:"?"; Secure":"");
 return readInstallCookie()?.code===r.code;
}
function notice(s){const root=$("installRecoveryStatus");if(root){root.hidden=!s;root.textContent=s;}}
let auto=true;try{auto=localStorage.getItem(autoKey)!=="off";}catch{}
try{const v=JSON.parse(localStorage.getItem(key));if(v&&/^[a-f0-9]{64}$/.test(v.token)&&typeof v.device?.label==="string")saved=v;}catch{}
const status=s=>{$("syncStatus").textContent=s;};
const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function render(){
 $("syncContext").textContent=standalone()?"Application installée · stockage propre à cette application":"Navigateur · stockage propre à ce navigateur";
 $("syncHelp").textContent=saved?"":standalone()?"Si tu as préparé l'installation dans Safari, la récupération se lance automatiquement. Sinon, colle le code d'association généré dans Safari ou depuis ton PC.":"Pour récupérer ta progression, synchronise d’abord l’appareil qui la contient, puis génère un code depuis cet appareil et saisis-le ici.";
 $("syncSetup").hidden=!!saved;$("syncConnected").hidden=!saved;
 $("syncPrepareInstallWrap").hidden=!saved||standalone();
 $("syncPasteCode").hidden=!standalone();
 if(standalone()&&!$("syncLabel").value)$("syncLabel").value="iPhone · Application";
 status(saved?"Appareil associé : "+saved.device.label+" (connexion à vérifier)":"Appareil non associé");
}
async function request(path,token,data){const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),12000);try{const r=await fetch(base+path,{method:data===undefined?"GET":"POST",headers:{...(token?{Authorization:"Bearer "+token}:{}),...(data!==undefined?{"Content-Type":"application/json"}:{})},...(data!==undefined?{body:JSON.stringify(data)}:{}),signal:ctrl.signal,cache:"no-store",credentials:"omit",redirect:"error"});if(!r.ok){const e=await r.json().catch(()=>({}));throw Object.assign(Error(({auth:"Accès refusé",self_revoke:"Utilise un autre appareil pour révoquer celui-ci.",not_found:"Appareil introuvable",input:"Informations invalides",invalid_code:"Code invalide, expiré ou déjà utilisé",already_initialized:"Premier appareil déjà configuré",rate_limit:"Trop de tentatives. Réessaie dans quelques minutes.",too_large:"Progression trop volumineuse. Tes données locales sont conservées.",conflict:"Synchronisation concurrente. Réessaie.",restore_required:"Une restauration cloud est disponible. Récupère la version restaurée dans les paramètres.",invalid_progress:"Progression incompatible. Tes données locales sont conservées."})[e.error]||"Service indisponible"),{code:e.error,httpStatus:r.status});}return await r.json();}finally{clearTimeout(timeout);}}
async function run(fn){if(busy)return;busy=true;const buttons=$("syncPanel").querySelectorAll("button");buttons.forEach(b=>b.disabled=true);try{await fn();}catch(e){if(e.code==="restore_required"){blocked=true;queued=false;clearTimeout(autoTimer);$("syncAutoStatus").textContent="Restauration cloud en attente";}if(e.httpStatus===401&&saved){blocked=true;queued=false;clearTimeout(autoTimer);$("syncAutoStatus").textContent="Accès refusé · déconnecte puis associe cet appareil.";}status(e.message==="Failed to fetch"||e.name==="AbortError"?"Connexion indisponible. Réessaie en ligne.":e.message);}finally{busy=false;buttons.forEach(b=>b.disabled=false);}}
function label(){const v=$("syncLabel").value.trim();if(!v)throw Error("Renseigne le nom de cet appareil.");return v;}
function store(v){if(!/^[a-f0-9]{64}$/.test(v.token)||typeof v.device?.label!=="string")throw Error("Réponse invalide");saved=v;blocked=false;render();try{localStorage.setItem(key,JSON.stringify(v));window.dispatchEvent(new Event("marabou-device-changed"));status("Appareil associé : "+v.device.label);}catch{status("Appareil associé, mais stockage local indisponible. Ne ferme pas cette page.");}}
$("syncBootstrap").onclick=()=>run(async()=>{const name=label(),token=$("syncAdmin").value.trim();$("syncAdmin").value="";if(!/^[a-f0-9]{64}$/.test(token))throw Error("Jeton administrateur invalide.");store(await request("/devices/bootstrap",token,{label:name}));});
async function redeem(code){
 const name=label();
 if(!/^[0-9]{6}$/.test(code))throw Error("Saisis exactement six chiffres.");
 store(await request("/pairings/redeem",null,{label:name,code}));
 $("syncCode").value="";
 await synchronize();
}
$("syncRedeem").onclick=()=>run(async()=>redeem($("syncCode").value.trim()));
$("syncPasteCode").onclick=()=>run(async()=>{
 if(!navigator.clipboard?.readText)throw Error("Le presse-papiers n'est pas accessible. Colle le code manuellement.");
 const code=(await navigator.clipboard.readText()).trim();
 if(!/^[0-9]{6}$/.test(code))throw Error("Le presse-papiers ne contient pas un code à six chiffres.");
 await redeem(code);
});
$("syncCheck").onclick=()=>run(async()=>{const r=await request("/devices/me",saved.token);status("Connecté : "+r.device.label);});
function displayPairing(r){
 if(!/^[0-9]{6}$/.test(r.code)||!Number.isFinite(r.expiresAt)||r.expiresAt<=Date.now()||r.expiresAt>Date.now()+305000)throw Error("Réponse invalide");
 clearInterval(timer);$("syncGenerated").textContent=r.code;$("syncCodeBox").hidden=false;
 function tick(){
  const n=Math.max(0,Math.ceil((r.expiresAt-Date.now())/1000));
  $("syncExpiry").textContent=n?"Expire dans "+Math.floor(n/60)+":"+String(n%60).padStart(2,"0"):"Code expiré";
  if(!n){clearInterval(timer);$("syncGenerated").textContent="";}
 }
 tick();timer=setInterval(tick,1000);
}
$("syncPair").onclick=()=>run(async()=>displayPairing(await request("/pairings",saved.token,{})));
$("syncPrepareInstall").onclick=()=>run(async()=>{
 if(standalone())throw Error("Ouvre Marabou Languages dans Safari avant d'ajouter l'icône.");
 if(!saved)throw Error("Associe d'abord Safari au cloud.");
 // Upload and merge Safari's local learning data BEFORE issuing the one-time transfer.
 await synchronize();
 const r=await request("/pairings",saved.token,{});
 displayPairing(r);
 const copied=writeInstallCookie(r);
 status(copied?"Transfert préparé. Ajoute maintenant Marabou à l'écran d'accueil depuis Safari (moins de 5 minutes).":"Impossible d'enregistrer le transfert automatique. Utilise le code affiché.");
 $("syncInstallGuide").textContent=copied?"Dans Safari : Partager → Sur l'écran d'accueil → Ajouter. À la première ouverture, la nouvelle icône récupérera automatiquement ta progression. Si iOS ne transfère pas le cookie, colle le code ci-dessous dans Paramètres.":"Le code ci-dessous reste utilisable manuellement dans la nouvelle icône.";
});
$("syncCopyCode").onclick=async()=>{
 const code=$("syncGenerated").textContent;
 if(!/^[0-9]{6}$/.test(code))return;
 try{await navigator.clipboard.writeText(code);status("Code copié. Il peut être collé dans la nouvelle application.");}
 catch{status("Copie manuellement les six chiffres affichés.");}
};
async function synchronize(){
 if(!saved){$("syncLabel").focus();throw Error("Associe cette application avec un code généré depuis Safari ou ton PC.");}
 const bridge=window.MarabouProgressSync;
 if(!bridge||!window.MarabouProgressMerge)throw Error("Actualise l’application.");
 bridge.backup();
 const snapshot=bridge.snapshot();
 const bytes=new TextEncoder().encode(JSON.stringify({...snapshot,syncEpoch:bridge.epoch()})).length;
 const volume=$("syncVolume");if(volume)volume.textContent="Progression : "+Math.round(bytes/1000)+" / 750 Ko"+(bytes>=600000?" · Attention : limite proche. Exporte ta progression.":"");
 lastAttempt=Date.now();status("Synchronisation en cours…");
 const r=await request("/progression",saved.token,{...snapshot,syncEpoch:bridge.epoch()});
 if(!Number.isSafeInteger(r.revision)||r.revision<1)throw Error("Réponse invalide");
 window.MarabouProgressMerge.validateProgress(r.progress);
 const local=bridge.apply(r.progress);
 const pending=JSON.stringify(window.MarabouProgressMerge.mergeProgress(r.progress,local))!==JSON.stringify(window.MarabouProgressMerge.mergeProgress(r.progress,r.progress));
 status(pending?"Progression récupérée. Des changements locaux restent à synchroniser.":"Progression synchronisée · révision "+r.revision);
 $("syncLast").textContent="Dernière synchronisation : "+new Date().toLocaleString("fr-FR");
 try{localStorage.setItem("marabouLastSync",String(Date.now()));}catch{}
 blocked=false;failures=0;$("syncAutoStatus").textContent=pending?"Modifications locales en attente":"Progression à jour";if(pending)schedule();
}
$("syncNow").onclick=()=>run(synchronize);
try{const last=Number(localStorage.getItem("marabouLastSync"));if(last>0&&Number.isFinite(last))$("syncLast").textContent="Dernière synchronisation : "+new Date(last).toLocaleString("fr-FR");}catch{}
$("syncRefresh").onclick=()=>run(async()=>{
 if(!navigator.onLine)throw Error("Connecte-toi à Internet pour actualiser.");
 if("serviceWorker" in navigator){const reg=await navigator.serviceWorker.getRegistration();if(reg)await reg.update();}
 const url=new URL(location.href);url.searchParams.set("refresh",String(Date.now()));location.replace(url.href);
});
async function listDevices(){
 const r=await request("/devices",saved.token);if(!Array.isArray(r.devices))throw Error("Réponse invalide");
 const root=$("syncDeviceList");root.replaceChildren();
 for(const d of r.devices){
 const current=d.id===r.currentId,box=document.createElement("div"),title=document.createElement("strong"),date=document.createElement("p");
 title.textContent=d.label+(current?" · Cet appareil":"");date.className="muted";date.textContent=d.last_sync_at?"Dernière synchronisation : "+new Date(d.last_sync_at).toLocaleString("fr-FR"):"Dernière synchronisation non enregistrée";
 const name=document.createElement("input");name.value=d.label;name.maxLength=60;name.setAttribute("aria-label","Nouveau nom de "+d.label);
 const rename=document.createElement("button");rename.className="secondary full";rename.textContent="Renommer";rename.onclick=()=>run(async()=>{await request("/devices/rename",saved.token,{id:d.id,label:name.value.trim()});if(current){saved.device.label=name.value.trim();localStorage.setItem(key,JSON.stringify(saved));render();}await listDevices();});
 box.append(title,date,name,rename);
 if(!current){const revoke=document.createElement("button");revoke.className="secondary full";revoke.textContent="Révoquer";revoke.onclick=()=>{if(confirm("Révoquer "+d.label+" ? Sa progression locale sera conservée."))run(async()=>{await request("/devices/revoke",saved.token,{id:d.id});await listDevices();});};box.append(revoke);}
 root.append(box);
 }
}
$("syncDevices").onclick=()=>run(listDevices);
$("syncDisconnect").onclick=()=>run(async()=>{
 if(!confirm("Déconnecter localement ? La progression reste sur cet appareil. Pour invalider son accès serveur, révoque-le depuis un autre appareil."))return;
 localStorage.removeItem(key);window.dispatchEvent(new Event("marabou-device-changed"));localStorage.removeItem("marabouLastSync");saved=null;blocked=false;queued=false;clearTimeout(autoTimer);clearInterval(timer);$("syncDeviceList").replaceChildren();$("syncCodeBox").hidden=true;$("syncGenerated").textContent="";$("syncLast").textContent="";$("syncAutoStatus").textContent="";render();
});
async function adoptCloud(){
 const bridge=window.MarabouProgressSync;const r=await request("/progression",saved.token);
 if(!Number.isSafeInteger(r.epoch)||r.epoch<1)throw Error("Aucune restauration cloud disponible.");
 bridge.backup();localStorage.setItem("marabouPreRestoreBackup",JSON.stringify(bridge.snapshot()));bridge.replace(r.progress,r.epoch);blocked=false;status("Version cloud restaurée · révision "+r.revision);$("syncAutoStatus").textContent="Progression à jour";
}
$("syncAdopt").onclick=()=>run(async()=>{if(confirm("Remplacer la progression locale par la version cloud ? Une copie locale sera conservée."))await adoptCloud();});
async function listBackups(){
 const r=await request("/backups",saved.token),root=$("syncBackupList");root.replaceChildren();
 if(!Array.isArray(r.backups))throw Error("Réponse invalide");
 for(const b of r.backups){
 const box=document.createElement("div"),title=document.createElement("p"),btn=document.createElement("button");
 title.textContent="Version "+b.revision+" · "+new Date(b.created_at).toLocaleString("fr-FR");
 btn.className="secondary full";btn.textContent="Consulter / restaurer";btn.onclick=()=>run(async()=>{
 const preview=await request("/backups/"+b.revision,saved.token);window.MarabouProgressMerge.validateProgress(preview.progress);
 if(!confirm("Version "+b.revision+" : "+preview.progress.done.length+" leçons terminées, "+preview.progress.sessions.length+" sessions. Restaurer cette version sur le cloud ? Les autres appareils devront accepter la restauration."))return;
 const bridge=window.MarabouProgressSync;bridge.backup();localStorage.setItem("marabouPreRestoreBackup",JSON.stringify(bridge.snapshot()));
 await request("/backups/restore",saved.token,{revision:b.revision,expectedRevision:r.currentRevision});await adoptCloud();await listBackups();
 });box.append(title,btn);root.append(box);
 }
 if(!r.backups.length)root.textContent="Aucune sauvegarde disponible.";
}
$("syncBackups").onclick=()=>run(listBackups);
async function recoverInstallation(){
 if(recovering||saved||!standalone())return;
 const transfer=readInstallCookie();if(!transfer)return;
 if(!navigator.onLine){notice("Connexion nécessaire pour récupérer la progression Safari. Tes données locales sont conservées.");return;}
 recovering=true;notice("Récupération sécurisée de ta progression Safari…");
 try{
  const result=await request("/pairings/redeem",null,{label:"iPhone · Application",code:transfer.code});
  // Persist the new device before fetching data: if sync fails, pairing is not lost.
  store(result);clearInstallCookie();
  await synchronize();
  notice("Progression Safari récupérée. Tu peux reprendre ton apprentissage.");
 }catch(e){
  if(e.code==="invalid_code"||e.httpStatus===409)clearInstallCookie();
  const message=saved?"Appareil associé, mais synchronisation à reprendre dans Paramètres.":"Transfert automatique indisponible. Dans Paramètres, associe l'appareil avec le code Safari.";
  notice(message);
  status(e.message==="Failed to fetch"||e.name==="AbortError"?"Connexion indisponible. Réessaie en ligne.":e.message);
  if(saved&&auto)schedule(30000);
 }finally{recovering=false;}
}
function schedule(delay=2500){
 if(!auto||!saved||blocked)return;
 queued=true;clearTimeout(autoTimer);
 if(!navigator.onLine){$("syncAutoStatus").textContent="Hors connexion · progression conservée";return;}
 if(document.hidden)return;
 autoTimer=setTimeout(()=>{
 if(!auto||!saved||blocked||document.hidden||!navigator.onLine)return;
 if(busy){schedule(2000);return;}
 queued=false;
 run(async()=>{try{await synchronize();}catch(e){failures++;$("syncAutoStatus").textContent="Synchronisation en attente · données locales conservées";if(failures<=3&&e.httpStatus!==401&&e.httpStatus!==400&&e.httpStatus!==413)schedule(Math.min(120000,30000*failures));throw e;}});
 },Math.max(delay,15000-(Date.now()-lastAttempt)));
}
$("syncAuto").checked=auto;
$("syncAuto").onchange=()=>{auto=$("syncAuto").checked;try{localStorage.setItem(autoKey,auto?"on":"off");}catch{}if(auto){failures=0;schedule();}else{clearTimeout(autoTimer);queued=false;$("syncAutoStatus").textContent="Synchronisation automatique désactivée";}};
window.addEventListener("marabou-progress-changed",()=>{failures=0;schedule();});
window.addEventListener("online",()=>{failures=0;if(!saved&&standalone())recoverInstallation();schedule();});
window.addEventListener("offline",()=>{if(auto&&saved)$("syncAutoStatus").textContent="Hors connexion · progression conservée";});
document.addEventListener("visibilitychange",()=>{if(!document.hidden){failures=0;schedule();}});
render();if(!saved&&standalone())recoverInstallation();if(auto&&saved)schedule();
})();