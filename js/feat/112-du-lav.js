/*DU-LAV*/(function(){
const Q='<svg viewBox="0 0 24 24"><path d="M10 7H6.5A2.5 2.5 0 0 0 4 9.5V13a2 2 0 0 0 2 2h2.2c-.2 1.5-1 2.6-2.7 3.3l.6 1.4C9.2 18.6 10 16.3 10 13.5V7zm10 0h-3.5A2.5 2.5 0 0 0 14 9.5V13a2 2 0 0 0 2 2h2.2c-.2 1.5-1 2.6-2.7 3.3l.6 1.4c3.1-1.1 3.9-3.4 3.9-6.2V7z"/></svg>';
const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3.5l.6 1.4 1.4.6-1.4.6L17 7.5l-.6-1.4-1.4-.6 1.4-.6z" fill="currentColor" stroke="none"/></svg>';
const on=()=>!!document.documentElement.dataset.du;
const D=n=>{try{return ar(n)}catch(e){return String(n)}};
const _d=window.duaHTML;
window.duaHTML=function(c,i){const h=_d.apply(this,arguments);if(!on()||!G||!G.t)return h;
 try{const w=document.createElement('div');w.innerHTML=h;const p=w.querySelector('.dux'),fr=w.querySelector('.frm');
  const L=G.t.cards.filter(x=>x.t==='dua'),n=L.indexOf(c);
  return `<div class="dlin"><div class="dl-top">${MOON}<span>${BAGS.find(b=>b.id==='b5').name}</span></div><h2 class="dl-title">${G.t.name}</h2>
  <div class="dl-card"><span class="dl-q" aria-hidden="true">${Q}</span>${fr?`<p class="dl-h">${fr.textContent}</p>`:''}${p.outerHTML}
  <div class="dl-chips"><span class="dl-n">دعاء</span><span class="dl-s">${c.s}</span></div><button class="dl-sh" data-dush="${i}">شارك الدعاء ↗</button></div>
  <div class="dl-foot"><span>${G.t.name}  <b>${n>=0?D(n+1)+' من '+D(L.length):''}</b></span><button class="dl-nx" data-dlnx>يتبع ↓</button></div></div>`}catch(e){return h}};
function fits(sl){const inn=sl.querySelector('.in'),x=sl.querySelector('.dlin .dux'),w=x&&x.querySelector('.duw');if(!inn||!x)return true;
 return (w?w.scrollHeight<=x.clientHeight+1:x.scrollHeight<=x.clientHeight+1)&&inn.scrollHeight<=inn.clientHeight+1&&inn.getBoundingClientRect().bottom<=sl.getBoundingClientRect().bottom+1}
function grow(sl){const x=sl.querySelector('.dlin .dux');if(!x)return 0;let lo=13,hi=34;x.style.fontSize=lo+'px';x.style.lineHeight='';
 while(hi-lo>.5){const m=(lo+hi)/2;x.style.fontSize=m+'px';if(fits(sl))lo=m;else hi=m}lo=Math.floor(lo*2)/2;x.style.fontSize=lo+'px';return lo}
function ttl(sl){const t=sl.querySelector('.dl-title');if(!t)return;t.style.fontSize='';t.style.whiteSpace='nowrap';let f=parseFloat(getComputedStyle(t).fontSize);while(t.scrollWidth>t.clientWidth+1&&f>20){f-=1;t.style.fontSize=f+'px'}}
function all(){if(!on())return;try{document.querySelectorAll('#feed .sl[data-t="dua"]').forEach(sl=>{if(!sl.querySelector('.dlin'))return;const inn=sl.querySelector('.in');if(inn)inn.style.zoom='';
  sl.classList.remove('dl1','dl2','dlj');ttl(sl);let f=grow(sl);if(f<21){sl.classList.add('dl1');f=grow(sl)}if(f<17){sl.classList.add('dl2');f=grow(sl)}
  const x=sl.querySelector('.dlin .dux'),w=x&&x.querySelector('.duw');if(w&&w.offsetHeight/(f*1.95)>5.5){sl.classList.add('dlj');grow(sl)}})}catch(e){}}
const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);all();return r};
if(document.fonts)document.fonts.addEventListener('loadingdone',()=>{clearTimeout(all.t);all.t=setTimeout(all,60)});
let lw=0,lh=0;addEventListener('resize',()=>{if(innerWidth===lw&&innerHeight===lh)return;lw=innerWidth;lh=innerHeight;clearTimeout(all.r);all.r=setTimeout(all,200)});
const _r=run;
run=function(t,o){const b=o&&o.bi!=null&&BAGS[o.bi],k=b&&b.id==='b5'&&t&&/^d\d+$/.test(t.id||'');if(k)document.documentElement.dataset.du=t.id;else delete document.documentElement.dataset.du;
 const r=_r.apply(this,arguments);if(k)setTimeout(all,30);return r};
const _b=bag;bag=function(){delete document.documentElement.dataset.du;return _b.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dlnx]');if(!b)return;e.stopPropagation();const f=document.getElementById('feed');if(f)f.scrollBy({top:f.clientHeight,behavior:'smooth'})},true);
})();