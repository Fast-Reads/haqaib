/*SURA-READ*/(function(){
/* «الصُّحُف المكرّمة» (b15): صفحات القراءة أريح للعين.
   رقم الآية يلتصق بآخر كلمة فيها (لا يبدأ به سطر)، وسطر «الآيات ٦–١٥ · ١/٢» يُكتب «الآيات ٦–١٥ (١ من ٢)».
   نصّ الآيات لا يتغيّر، وخطّها يبقى خطّ القرآن الموحّد في التطبيق. */
if(typeof musHTML!=='function')return;
const _m=musHTML;
musHTML=function(c,i){let h=_m(c,i);
 h=h.replace(/<\/span> <span class="mn">/g,'</span>\u00a0<span class="mn">');
 /* «·» بجانب الأرقام العربيّة يشبه الصفر «٠»، فيُكتب الجزء بين قوسين */
 if(c.sub){const p=c.sub.split(' · '),m=p[1]&&p[1].match(/^([٠-٩]+)\/([٠-٩]+)$/);
  const s='<bdi>'+p[0]+'</bdi>'+(m?' <bdi>('+m[1]+' من '+m[2]+')</bdi>':p[1]?'، <bdi>'+p.slice(1).join('، ')+'</bdi>':'');
  h=h.replace('<small>'+c.sub+'</small>','<small>'+s+'</small>')}
 if(c.meta)h=h.replace('<p class="mum">'+c.meta+'</p>','<p class="mum">'+c.meta.split(' · ').join('، ')+'</p>');
 return h.replace('<div class="mus" style="font-size:25px">','<div class="mus sr" style="font-size:27px">')};
/* كان التصغير ليتّسع النصّ يجري قبل أن يصل خطّ القرآن، فيُحسب على خطّ بديل أعرض فتصغر الآيات أكثر من اللازم.
   بعد وصول الخطّ (وعند تغيّر حجم الشاشة) تُعاد الصفحات إلى حجمها الأوّل ثمّ تُصغَّر بقدر ما يلزم فقط. */
const BASE='27px';
function refit(){const m=document.querySelectorAll('#feed .sl[data-t=mus] .mus.sr');if(!m.length||typeof fitAll!=='function')return;
 m.forEach(x=>{x.style.fontSize=BASE;x.style.lineHeight='';const n=x.closest('.in');if(n)n.style.zoom=''});try{fitAll()}catch(e){}}
function later(){const v=document.querySelector('#feed .sl[data-t=mus] .muv');if(!v)return;
 const ff=getComputedStyle(v).fontFamily,go=()=>setTimeout(refit,80);
 try{document.fonts.load('400 27px '+ff,'بسم الله').then(go,go)}catch(e){go()}
 try{document.fonts.ready.then(go)}catch(e){}}
if(typeof run==='function'){const _r=run;run=function(){const x=_r.apply(this,arguments);try{later()}catch(e){}return x}}
addEventListener('resize',()=>{clearTimeout(refit.t);refit.t=setTimeout(refit,260)});
})();
