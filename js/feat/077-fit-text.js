/*FIT-TEXT*/(function(){
/* نصّ «اختر نهايتك» لا يُقصّ في الشاشات القصيرة: إن لم يتّسع الصندوق نصغّر الخطّ قليلًا حتى يظهر كلّه */
let q=0;
function fx(el){if(!el.isConnected||!el.clientHeight)return;
 if(el.dataset.fs0===undefined)el.dataset.fs0=el.style.getPropertyValue('--fs')||'';
 if(el.dataset.fs0)el.style.setProperty('--fs',el.dataset.fs0);
 let fs=parseFloat(getComputedStyle(el).getPropertyValue('--fs'))||24;
 while(el.scrollHeight>el.clientHeight+1&&fs>15){fs-=1;el.style.setProperty('--fs',fs+'px')}}
function fit(){q=0;document.querySelectorAll('.stx').forEach(fx)}
function soon(){if(!q)q=requestAnimationFrame(fit)}
new MutationObserver(soon).observe(document.body,{childList:true,subtree:true});
addEventListener('resize',soon);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);
})();