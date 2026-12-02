/* V1.0.2 — optional visual feedback, deliberately independent of app boot.
 * Never gates navigation, local storage, sync, or service-worker activation. */
(function(){
  'use strict';
  var el=document.getElementById('marabou-loading');
  if(!el)return;
  var bar=document.getElementById('marabou-loading-fill');
  var meter=document.getElementById('marabou-loading-meter');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ended=false, last=0, start=Date.now();
  function hide(){
    if(ended)return;
    ended=true;
    el.hidden=true;
    el.setAttribute('aria-hidden','true');
    el.style.display='none';
  }
  // Emergency exit independent of load, fetch, animation, or storage.
  var watchdog=window.setTimeout(hide,3200);
  function paint(value){
    if(ended)return;
    last=Math.max(last,Math.min(100,Math.round(value)));
    if(bar)bar.style.width=last+'%';
    if(meter)meter.setAttribute('aria-valuenow',String(last));
  }
  window.MarabouLoading={dismiss:hide,progress:function(){return last;}};
  if(reduce){hide();window.clearTimeout(watchdog);return;}
  // CSS cannot cover or intercept the app; the indicator is visual only.
  paint(12);
  function frame(){
    if(ended)return;
    var elapsed=Date.now()-start;
    paint(12+88*Math.min(elapsed/2400,1));
    if(elapsed>=2400){hide();return;}
    window.requestAnimationFrame(frame);
  }
  var raf=window.requestAnimationFrame||function(fn){return window.setTimeout(fn,32);};
  raf(frame);
  window.addEventListener('pagehide',hide,{once:true});
  window.addEventListener('pageshow',function(event){if(event.persisted)hide();});
  document.addEventListener('pointerdown',hide,{once:true,capture:true});
  document.addEventListener('keydown',hide,{once:true,capture:true});
})();
