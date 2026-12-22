/* «المحطّة الأخيرة»: مشهد ليليّ حيّ للمحطّة، وبابا «اقتربت الساعة» بسماءٍ ورمل.
   - صفحة المحطّة (‎.lbs من 075-last-merge): نجوم وهلال وطريقٌ ينزل إلى بوّابتين: ساعةٌ رمليّة تجري، وباب جنّةٍ يشعّ.
   - داخل «اقتربت الساعة» (b3): ساعة رمليّة صغيرة فوق تمتلئ كلّما تقدّمتَ في البطاقات. */
(()=>{const D=document.documentElement,app=()=>document.getElementById('app');
const HG=(c='')=>`<svg class="hg ${c}" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="hgT${c}"><path d="M21 10h22c0 10-11 14-11 22c0-8-11-12-11-22z"/></clipPath><clipPath id="hgB${c}"><path d="M32 32c0 8 11 12 11 22H21c0-10 11-14 11-22z"/></clipPath></defs><g clip-path="url(#hgT${c})"><rect class="hs-t" x="18" y="10" width="28" height="22"/></g><g clip-path="url(#hgB${c})"><rect class="hs-b" x="18" y="32" width="28" height="22"/></g><line class="hs-s" x1="32" y1="31" x2="32" y2="53"/><path class="hg-f" d="M16 8h32M16 56h32M20 8c0 14 24 14 24 24S20 42 20 56M44 8c0 14-24 14-24 24s24 10 24 24"/></svg>`;
const GATE=`<svg class="gate" viewBox="0 0 64 64" aria-hidden="true"><path class="g-glow" d="M16 58V30a16 16 0 0 1 32 0v28z"/><path class="g-f" d="M12 58V29a20 20 0 0 1 40 0v29M16 58V30a16 16 0 0 1 32 0v28M32 14v44M8 58h48"/><path class="g-l" d="M24 50c-4-2-6-6-5-10 4 1 6 5 5 10zM40 50c4-2 6-6 5-10-4 1-6 5-5 10z"/></svg>`;
const isB3=i=>{const b=BAGS[i];return b&&b.id==='b3'};
const off=()=>{if(D.dataset.bk==='b3')delete D.dataset.bk;document.querySelectorAll('.lwhg').forEach(x=>x.remove())};
function stars(n){let s='';for(let k=0;k<n;k++){const x=(k*37.7)%100,y=(k*53.3)%100,d=(k%7)*.6,z=k%5===0?3:k%3===0?2:1.4;s+=`<i style="left:${x}%;top:${y}%;width:${z}px;height:${z}px;animation-delay:${d}s"></i>`}return s}
/* صفحة المحطّة */
function hubFx(){const sec=app()&&app().querySelector('section.lbs');if(!sec){delete D.dataset.lw;return}
 D.dataset.lw='1';if(sec.dataset.lwx)return;sec.dataset.lwx='1';
 const sky=document.createElement('div');sky.className='lwsky';sky.setAttribute('aria-hidden','true');sky.innerHTML=`<div class="lwst">${stars(46)}</div><div class="lwmoon"></div><div class="lwdune"></div>`;sec.prepend(sky);
 const bs=sec.querySelectorAll('.nbd');if(bs[0]){const ni=bs[0].querySelector('.ni');if(ni)ni.innerHTML=HG('big')}
 if(bs[1]){const ni=bs[1].querySelector('.ni');if(ni)ni.innerHTML=GATE}
 const road=document.createElement('div');road.className='lwroad';road.setAttribute('aria-hidden','true');const c=sec.querySelector('.nbc');if(c)c.prepend(road)}
const mo=new MutationObserver(()=>{hubFx();if(!app().querySelector('#feed'))document.querySelectorAll('.lwhg').forEach(x=>x.remove())});
const start=()=>{if(app())mo.observe(app(),{childList:true})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
/* داخل «اقتربت الساعة» */
const _b=bag;bag=function(i){if(isB3(i))D.dataset.bk='b3';else off();return _b.apply(this,arguments)};
const _h=home;home=function(){off();delete D.dataset.lw;return _h.apply(this,arguments)};
const _r=run;run=function(t,o){const b3=o&&o.bi!=null&&isB3(o.bi);if(b3)D.dataset.bk='b3';else off();const r=_r.apply(this,arguments);
 if(b3){document.querySelectorAll('#feed .sl .rsc').forEach(x=>{x.innerHTML=HG('sm')});
  const f=document.getElementById('feed');document.querySelectorAll('.lwhg').forEach(x=>x.remove());
  const h=document.createElement('div');h.className='lwhg';h.innerHTML=HG('pg');document.body.appendChild(h);
  const up=()=>{if(!f)return;const n=f.querySelectorAll('.sl').length||1,k=Math.round(f.scrollTop/Math.max(1,f.clientHeight));h.style.setProperty('--p',Math.min(1,(k)/(Math.max(1,n-1))).toFixed(3))};
  if(f){f.addEventListener('scroll',up,{passive:true});up()}}
 return r};
})();
