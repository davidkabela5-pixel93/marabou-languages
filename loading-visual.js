/* V1.0.3 — mobile-only, decorative full-screen progress. Never gates app boot. */
(function(){
 'use strict';
 var el=document.getElementById('marabou-loading');
 var boot=window.MarabouLoadingBoot;
 if(!el)return;
 var meter=document.getElementById('marabou-loading-meter');
 var fill=document.getElementById('marabou-loading-fill');
 var value=document.getElementById('marabou-loading-value');
 var mobile=window.matchMedia&&window.matchMedia('(max-width: 649px)').matches;
 var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 var finished=false,percent=0,frameId=0;
 function progress(n){
   if(finished)return;
   percent=Math.max(percent,Math.min(100,Math.round(n)));
   if(meter)meter.setAttribute('aria-valuenow',String(percent));
   if(fill)fill.style.width=percent+'%';
   if(value)value.textContent=percent+' %';
 }
 function finish(){
   if(finished)return;
   progress(100);
   finished=true;
   if(frameId&&window.cancelAnimationFrame)window.cancelAnimationFrame(frameId);
   if(boot)boot.dismiss();
   else{el.hidden=true;el.style.display='none';el.setAttribute('aria-hidden','true');}
 }
 window.MarabouLoading={dismiss:finish,progress:function(){return percent;}};
 if(!mobile||reduced||(boot&&boot.dismissed)){finish();return;}
 var started=boot?boot.started:Date.now();
 // Purely visual (2.4 s), independent of network and app readiness.
 // The early in-head 3.2 s fail-open guard works even if this file fails to load.
 function animate(){
   if(finished||(boot&&boot.dismissed)){finish();return;}
   var elapsed=Math.max(0,Date.now()-started);
   var fraction=Math.min(elapsed/2400,1);
   progress(100*(1-Math.pow(1-fraction,1.55)));
   if(fraction>=1){finish();return;}
   if(window.requestAnimationFrame)frameId=window.requestAnimationFrame(animate);
   else frameId=window.setTimeout(animate,40);
 }
 animate();
 window.addEventListener('pagehide',finish,{once:true});
 window.addEventListener('pageshow',function(event){if(event.persisted)finish();});
})();
