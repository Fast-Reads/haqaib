/*DU-FLOW*/(function(){
/* «فإنّي قريب»: بعد بطاقة النهاية بطاقةٌ تمهّد للباب التالي (اسمه ورقمه بألوانه)،
   فإذا سحبتَ إليها أو ضغطتَ «أكمل» دخلتَ الباب التالي مباشرة بلا قفزة.
   ولا زرّ «رجوع إلى الحقيبة» في نهاية الباب (✕ في الأعلى يكفي). */
const isDu=()=>G&&!G.daily&&!G.mix&&!G.rev&&BAGS[G.bi]&&BAGS[G.bi].id==='b5'&&G.t&&/^d\d+$/.test(G.t.id||'');
const D=n=>{try{return ar(n)}catch(e){return String(n)}};
let ob=null,go=false,fin=false;
function next(){const b=BAGS[G.bi];return b&&b.titles[G.ti+1]}
function add(){if(ob){ob.disconnect();ob=null}go=false;if(!isDu())return;const nx=next(),f=document.getElementById('feed');if(!nx||!f)return;
 const b=BAGS[G.bi],ti=G.ti,cur=G.t.id,n=nx.cards.filter(c=>c.t==='dua').length;
 const mo=(document.querySelector('#feed .dl-top svg')||{}).outerHTML||'';
 f.insertAdjacentHTML('beforeend',`<section class="sl dunx" data-i="dunx" data-t="dunx"><div class="bgx"></div><div class="in"><div class="dlin"><div class="dl-top">${mo}<span>${b.name}</span></div><h2 class="dl-title">${nx.name}</h2>
 <div class="dunx-mid"><p class="dunx-k">الباب ${D(ti+2)} من ${D(b.titles.length)}</p>${n?`<p class="dunx-n">${cnt(n,['دعاءٌ واحد','دعاءان','أدعية','دعاءً'])}</p>`:''}<div class="dunx-dots" aria-hidden="true"><i></i><i></i><i></i></div></div></div></div></section>`);
 const s=f.lastElementChild,h=document.documentElement;
 ob=new IntersectionObserver(es=>es.forEach(e=>{if(go)return;const r=e.intersectionRatio;
  if(r>=.15)h.dataset.du=nx.id;else if(G&&G.t&&G.t.id===cur)h.dataset.du=cur;
  if(r>=.6){go=true;ob.disconnect();ob=null;setTimeout(()=>{fin=true;play(G.bi,ti+1)},380)}}),{root:f,threshold:[0,.15,.3,.6]});
 ob.observe(s)}
const _r=run;run=function(){if(ob){ob.disconnect();ob=null}const r=_r.apply(this,arguments);
 if(fin){fin=false;const f=document.getElementById('feed');if(f&&isDu())f.classList.add('dufin')}
 add();return r};
const _e=end;end=function(){const r=_e.apply(this,arguments);if(!isDu())return r;const e=document.querySelector('#endin .endc');if(!e)return r;
 e.querySelectorAll('[data-bag]').forEach(x=>x.remove());
 if(next()&&!e.querySelector('.dunx-h'))e.insertAdjacentHTML('beforeend','<p class="dunx-h">أو اسحب للأعلى ↑</p>');return r};
/* «أكمل»: انزل إلى بطاقة التمهيد بنفس حركة السحب */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-nxt]');if(!b||!isDu())return;const f=document.getElementById('feed'),s=f&&f.querySelector('.sl.dunx');if(!s)return;
 e.stopImmediatePropagation();e.preventDefault();s.scrollIntoView({behavior:'smooth',block:'start'})},true);
})();
