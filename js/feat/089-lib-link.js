/*LIB-LINK*/(function(){
/* «مكتبتي» رابطٌ بجانب «ماذا في الحقائب؟» بدل البطاقة الكبيرة */
if(typeof home!=='function')return;
function mv(){if(window.HQ_LIB_OFF)return;const h=document.querySelector('.home');if(!h)return;h.querySelectorAll('.rwh,.rwpair').forEach(e=>e.remove());
 const L=h.querySelector('.hlinks [data-learn]');if(L&&!h.querySelector('.hlinks [data-rwpg]'))L.insertAdjacentHTML('afterend','<button class="hlk" data-rwpg>مكتبتي</button>')}
const H=home;home=function(){const r=H.apply(this,arguments);mv();return r};window.home=home;mv();
})();