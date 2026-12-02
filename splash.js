/* Safari-safe splash progress controller.
 * Never block app access and never depend on an external image request. */
(function(){
 'use strict';
 var api=window.MarabouSplash;
 if(!api)return;
 var splash=document.getElementById('marabou-splash');
 if(!splash)return;
 api.progress(75);
 // The global bootstrap already owns page load and a hard timeout.
 // Allow the walking animation to finish as soon as the app scripts execute.
 if(document.readyState==='complete')api.finish();
 else window.addEventListener('load',function(){api.finish();},{once:true});
})();