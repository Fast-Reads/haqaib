/*B8-GARDEN*/(function(){
const FL='<svg viewBox="0 0 24 24"><g fill="currentColor"><circle cx="12" cy="6.5" r="3.6"/><circle cx="17" cy="10.2" r="3.6"/><circle cx="15.1" cy="16" r="3.6"/><circle cx="8.9" cy="16" r="3.6"/><circle cx="7" cy="10.2" r="3.6"/></g><circle cx="12" cy="11.6" r="2.6" fill="#F7D774"/></svg>';
const LF='<svg viewBox="0 0 24 24" fill="#fff"><path d="M5 19C5 10 11 5 20 4c-.5 9-5.5 15-14 15zm1.3-1.3c3-3 6-6.2 9.2-10.2-3.8 3.2-7 6.4-9.2 10.2z"/></svg>';
const on=()=>document.documentElement.dataset.bk==='b8';
const D=n=>{try{return ar(n)}catch(e){return String(n)}};
const _t=taleHTML;
taleHTML=function(c,i){const h=_t.apply(this,arguments);if(!on()||!G||!G.t)return h;
 try{const w=document.createElement('div');w.innerHTML=h;const tl=w.querySelector('.tale');if(!tl)return h;
  const L=G.t.cards.filter(x=>x.t==='tale'),n=L.indexOf(c);
  return `<div class="gdin"><div class="gd-top">${FL}<span>${BAGS.find(b=>b.id==='b8').name}</span></div><h2 class="gd-title">${G.t.name}</h2>
  <div class="gd-card"><span class="gd-q" aria-hidden="true">${LF}</span>${tl.outerHTML}</div>
  <div class="gd-foot"><span>${G.t.name}  <b>${n>=0?D(n+1)+' من '+D(L.length):''}</b></span><button class="gd-nx" data-gdnx>يتبع ↓</button></div></div>`}catch(e){return h}};
function fits(sl){const inn=sl.querySelector('.in'),x=sl.querySelector('.gd-card .tale');if(!inn||!x)return true;
 return x.scrollHeight<=x.clientHeight+1&&inn.scrollHeight<=inn.clientHeight+1&&inn.getBoundingClientRect().bottom<=sl.getBoundingClientRect().bottom+1}
function grow(sl){const x=sl.querySelector('.gd-card .tale');if(!x)return 0;let lo=12,hi=21;x.style.fontSize=lo+'px';
 while(hi-lo>.25){const m=(lo+hi)/2;x.style.fontSize=m+'px';if(fits(sl))lo=m;else hi=m}lo=Math.floor(lo*4)/4;x.style.fontSize=lo+'px';return lo}
function ttl(sl){const t=sl.querySelector('.gd-title');if(!t)return;t.style.fontSize='';let f=parseFloat(getComputedStyle(t).fontSize);while(t.scrollWidth>t.clientWidth+1&&f>18){f-=1;t.style.fontSize=f+'px'}}
function all(){if(!on())return;try{document.querySelectorAll('#feed .sl[data-t="tale"]').forEach(sl=>{if(!sl.querySelector('.gdin'))return;const inn=sl.querySelector('.in');if(inn)inn.style.zoom='';
  sl.classList.remove('gd1','gd2');ttl(sl);let f=grow(sl);if(f<15.5){sl.classList.add('gd1');ttl(sl);f=grow(sl)}if(f<14){sl.classList.add('gd2');grow(sl)}})}catch(e){}}
const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);all();return r};
if(document.fonts)document.fonts.addEventListener('loadingdone',()=>{clearTimeout(all.t);all.t=setTimeout(all,60)});
let lw=0,lh=0;addEventListener('resize',()=>{if(innerWidth===lw&&innerHeight===lh)return;lw=innerWidth;lh=innerHeight;clearTimeout(all.r);all.r=setTimeout(all,200)});
const _r=run;
run=function(t,o){const b=o&&o.bi!=null&&BAGS[o.bi];if(b&&b.id==='b8'){document.documentElement.dataset.bk='b8';document.documentElement.dataset.gd=(t&&/^f[1-6]$/.test(t.id))?t.id:'f1'}else if(document.documentElement.dataset.bk==='b8')delete document.documentElement.dataset.bk;
 const r=_r.apply(this,arguments);if(on())setTimeout(all,30);return r};
const _b=bag;bag=function(){if(document.documentElement.dataset.bk==='b8')delete document.documentElement.dataset.bk;return _b.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gdnx]');if(!b)return;e.stopPropagation();const f=document.getElementById('feed');if(f)f.scrollBy({top:f.clientHeight,behavior:'smooth'})},true);
})();