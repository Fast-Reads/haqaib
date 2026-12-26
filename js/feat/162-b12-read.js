/* «نحن نقصُّ عليك» (b12): لا يُصغَّر الخطّ ليتّسع؛ الأحجام من 161-b12-read.css، والبطاقة الطويلة تنزل لتحت. */
(()=>{if(typeof fitAll!=='function')return;const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);
 if(document.documentElement.dataset.wd==='b12')document.querySelectorAll('#feed .sl').forEach(sl=>{const inn=sl.querySelector('.in');if(inn)inn.style.zoom='';sl.querySelectorAll('.tale,.lines,.stx,.gq,.sum').forEach(e=>{e.style.fontSize='';e.style.lineHeight=''})});return r}})();
