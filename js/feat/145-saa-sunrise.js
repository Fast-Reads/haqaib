/* «إلّا ما سعى» (b14): شكل «شروق» من القالب ١: شمسٌ تطلع من أسفل الشاشة كلّما تقدّمتَ، و«خطوة كذا من ٨». */
(()=>{const D=document.documentElement;
const SUN=`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="40" r="12" fill="#EE8B5A"/><path d="M8 52h48M14 44h4M46 44h4M32 16v6M17 23l4 4M47 23l-4 4" stroke="#4A2622" stroke-width="3" stroke-linecap="round" fill="none"/><rect x="0" y="52" width="64" height="12" fill="#FBEFE2"/></svg>`;
const is=i=>{const b=BAGS[i];return b&&b.id==='b14'};
const off=()=>{if(D.dataset.bk==='b14')delete D.dataset.bk;document.querySelectorAll('.sasun').forEach(x=>x.remove())};
const _b=bag;bag=function(i){if(is(i))D.dataset.bk='b14';else off();const r=_b.apply(this,arguments);
 if(is(i)){const s=document.querySelector('#app>section.scr.open');if(s&&!s.querySelector('.sabg')){const d=document.createElement('div');d.className='sabg';d.setAttribute('aria-hidden','true');s.prepend(d)}}return r};
const _h=home;home=function(){off();return _h.apply(this,arguments)};
const _r=run;run=function(t,o){const ok=o&&o.bi!=null&&is(o.bi);if(ok)D.dataset.bk='b14';else off();const r=_r.apply(this,arguments);
 if(ok){const b=BAGS[o.bi],k=b.titles.indexOf(t);
  document.querySelectorAll('#feed .sl .rsc').forEach(x=>{x.innerHTML=SUN});
  const ttl=document.querySelector('.top .ttl');if(ttl&&k>=0)ttl.dataset.step=`خطوة ${ar(k+1)} من ${ar(b.titles.length)}`;
  document.querySelectorAll('.sasun').forEach(x=>x.remove());const s=document.createElement('div');s.className='sasun';s.setAttribute('aria-hidden','true');s.innerHTML='<i></i><i></i><i></i>';document.body.appendChild(s);
  const f=document.getElementById('feed');const up=()=>{if(!f)return;const n=f.querySelectorAll('.sl').length||1,j=Math.round(f.scrollTop/Math.max(1,f.clientHeight));s.style.setProperty('--p',Math.min(1,j/Math.max(1,n-1)).toFixed(3))};
  if(f){f.addEventListener('scroll',up,{passive:true});up()}}
 return r};
const mo=new MutationObserver(()=>{const a=document.getElementById('app');if(a&&!a.querySelector('#feed'))document.querySelectorAll('.sasun').forEach(x=>x.remove())});
const st=()=>{const a=document.getElementById('app');if(a)mo.observe(a,{childList:true})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',st);else st();
})();
