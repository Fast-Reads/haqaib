/* «المُضغة» (b13): خيوطُ ضوءٍ رفيعة تخرج من النور ويمرّ فيها بريقٌ هادئ. الكلام ثابت. ومن أوقف الحركة في جهازه يرى الخيوط ساكنة. */
(()=>{const D=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)');
/* الخيوط: منحنياتٌ تبدأ عند النور وتنساب إلى الأسفل، متناظرةٌ تقريبًا كعروقٍ دقيقة */
const strands=()=>{let base='',gl='';const T=[[-1,172,300,640],[-1,184,360,760],[-1,193,250,520],[-1,178,430,844],[1,174,320,700],[1,185,280,560],[1,193,390,790],[1,179,450,844]];
 T.forEach(([s,w,m,e],i)=>{const x=195,y=148,d=`M${x} ${y}C${x+s*w*.42} ${y+6+i%4*11} ${x+s*w*(.86+i%3*.06)} ${y+34+i%4*20} ${x+s*w} ${m}S${x+s*(w-7+i%3*7)} ${e-90} ${x+s*(w+3)} ${e}`;
  base+=`<path d="${d}"/>`;gl+=`<path pathLength="100" style="--i:${i}" d="${d}"/>`});
 return `<svg class="wst2" viewBox="0 0 390 844" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs><linearGradient id="mgF" gradientUnits="userSpaceOnUse" x1="0" y1="140" x2="0" y2="800"><stop offset="0" stop-color="#FFD9BC" stop-opacity=".62"/><stop offset=".45" stop-color="#F3B08F" stop-opacity=".22"/><stop offset="1" stop-color="#F3B08F" stop-opacity="0"/></linearGradient></defs><g class="b">${base}</g><g class="g">${gl}</g></svg>`};
let io=null;
const _r=run;run=function(){if(io){io.disconnect();io=null}const r=_r.apply(this,arguments);
 if(D.dataset.wd==='b13'){const f=document.getElementById('feed');if(!f)return r;
  f.querySelectorAll('.sl .bgx').forEach(b=>b.insertAdjacentHTML('beforeend',strands()));
  if(!still.matches){D.dataset.mg='1';   io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('mgo',e.isIntersecting&&e.intersectionRatio>.3?true:e.target.classList.contains('mgo')&&e.intersectionRatio>0)}),{root:f,threshold:[0,.31]});
   f.querySelectorAll('.sl').forEach(s=>io.observe(s))}else delete D.dataset.mg}
 return r};
})();
