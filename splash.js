/* Marabou Languages — premium startup screen.
 * Progress reflects DOM readiness and optional cached assets, never a fake countdown.
 * The application remains usable if optional resources fail. */
(function(){
  'use strict';
  const splash=document.getElementById('marabou-splash');
  if(!splash)return;
  const meter=document.getElementById('marabou-splash-meter');
  const fill=document.getElementById('marabou-splash-fill');
  const walker=document.getElementById('marabou-splash-walker');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let progress=0,finished=false;
  const started=performance.now();
  function update(value){
    if(finished)return;
    progress=Math.max(progress,Math.min(100,value));
    meter.setAttribute('aria-valuenow',String(Math.round(progress)));
    fill.style.width=progress+'%';
    walker.style.left=progress+'%';
  }
  function finish(){
    if(finished)return;
    update(100);
    finished=true;
    splash.classList.add('is-complete');
    const remove=()=>{splash.hidden=true;splash.setAttribute('aria-hidden','true');};
    if(reduce){remove();return;}
    splash.addEventListener('transitionend',e=>{if(e.target===splash)remove();},{once:true});
    // Fallback when transitions are suppressed, without delaying access to the page.
    setTimeout(remove,650);
  }
  const required=[...document.querySelectorAll('script[src]')].map(e=>e.getAttribute('src'));
  update(15);
  function ready(){
    update(65);
    const images=['icons/apple-glass-180.png'];
    const tasks=images.map(src=>new Promise(resolve=>{
      const img=new Image();
      img.onload=img.onerror=resolve;
      img.src=src;
      if(img.complete)resolve();
    }));
    Promise.all(tasks).then(()=>{update(95);finish();}).catch(finish);
  }
  // All synchronous application scripts have already executed by the time this file loads.
  if(document.readyState==='complete'||document.readyState==='interactive')ready();
  else document.addEventListener('DOMContentLoaded',ready,{once:true});
  // No network operation can trap the user on the startup screen.
  setTimeout(finish,4500);
})();
