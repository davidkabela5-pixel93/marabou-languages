/* Presentation completion is controlled by the inline bootloader.
 * Loading completion never depends on this optional external file. */
(function(){
 'use strict';
 var api=window.MarabouSplash;
 if(!api)return;
 var splash=document.getElementById('marabou-splash');
 if(!splash)return;
 api.progress(30);
 if(document.readyState==='complete')api.finish();
 else window.addEventListener('load',function(){api.finish();},{once:true});
})();