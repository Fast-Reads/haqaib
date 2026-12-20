
/* «زاد اليوم» مخفيّ مؤقّتًا (طلب إسماعيل، ٢٠ كانون الأول ٢٠٢٦): لا يبدأ وحده عند الفتح، وزرّه في الرئيسية مخفيّ.
   لإعادته: اجعل HQ_DAILY_OFF=false هنا. الكود والمحتوى لم يُحذف منهما شيء. */
window.HQ_DAILY_OFF=true;
if(HQ_DAILY_OFF){document.documentElement.dataset.nodaily='';document.head.insertAdjacentHTML('beforeend','<style id="nodailycss">html[data-nodaily] .home .dly{display:none!important}</style>')}
srsReg();if(!HQ_DAILY_OFF&&S.daily!==today())startDaily();else home();
/*NEWDAY*/(()=>{const chk=()=>{if(document.visibilityState==='hidden')return;if(!HQ_DAILY_OFF&&S.daily!==today()&&document.querySelector('#app .scr.home'))startDaily()};document.addEventListener('visibilitychange',chk);addEventListener('focus',chk);addEventListener('pageshow',chk)})();
