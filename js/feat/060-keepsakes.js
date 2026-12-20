/*KEEPSAKES*/(function(){
/* تذكارات القصص في «رحلتي»: ما جمعه القارئ في «طريق الهجرة» و«الحياة في المدينة»، بترتيبه في كلّ قصّة. */
if(typeof trip!=='function')return;
const ST=()=>[['makka','في مكّة','hqMakka',window.MAKKA,'#6b4e8a'],['hijra','طريق الهجرة','hqHijra',window.HIJRA,'#c4486f'],['madina','الحياة في المدينة','hqMadina',window.MADINA,'#2f7d6b'],['badr','بدر الكبرى','hqBadr',window.BADR,'#3b5b92'],['uhud','أُحد','hqUhud',window.UHUD,'#8a5a2b'],['ahzab','الأحزاب','hqAhzab',window.AHZAB,'#8c3b3b'],['hudaybiya','الحديبية','hqHudaybiya',window.HUDAYBIYA,'#5e4f99']].filter(x=>x[3]&&x[3].G);
const got=k=>{try{return (JSON.parse(localStorage.getItem(k))||{}).g||[]}catch(e){return []}};
const css=`.kpset .kprow{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 2px}
.kpset .kprow svg,.kpl svg{width:30px;height:30px;flex:none;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.kpsub{margin:-4px 0 14px;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.kph{display:flex;justify-content:space-between;align-items:baseline;margin:22px 0 6px;font:700 21px "Amiri",serif;color:var(--k-2a241c)}.kph span{font:600 13px "Noto Naskh Arabic",serif;color:var(--k)}
.kpl{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.kpl li{display:grid;grid-template-columns:22px 34px 1fr;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.kpl .kpi{font:600 13px "Noto Naskh Arabic",serif;color:var(--k-9a8b70);text-align:center}
.kpl b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.kpl small{display:block;font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.kpl li.lk{opacity:.5}.kpl li.lk svg{stroke:var(--k-b9a687)!important}
.kpgo{margin:10px 0 0}
.kp{padding-bottom:90px}.kpbk{position:fixed;right:max(16px,calc(50% - 210px));bottom:max(18px,env(safe-area-inset-bottom));min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif;backdrop-filter:blur(6px)} .kpg{display:grid;grid-template-columns:repeat(10,1fr);gap:8px;max-width:420px;margin:0 auto;padding:20px 0 40px}
.kpic{display:block;aspect-ratio:1}.kpic svg{display:block;width:100%;height:100%;fill:none;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const ic=(g,c,dim)=>`<svg viewBox="0 0 100 100" aria-hidden="true" style="stroke:${dim?'var(--k-cdbb9c)':c}">${g.ic}</svg>`;
function block(){if(window.RW){const t=RW.tripBlock();if(t!==null)return t}const L=ST();if(!L.length)return '';let n=0,N=0,row='';
 L.forEach(([,,k,S,c])=>{const g=got(k);Object.keys(S.G).forEach(id=>{N++;if(g.includes(id)){n++;row+=ic(S.G[id],c)}})});
 return `<div class="tpset kpset"><h4>تذكارات القصص</h4><p>${n?`جمعتَ ${ar(n)} من ${ar(N)} تذكارًا من القصص.`:`تجمع هنا التذكارات التي تلقاها في القصص، واحدًا بعد واحد.`}</p>${row?`<div class="kprow">${row}</div>`:''}${n?'<button class="rvp tprv" data-kp>افتحها كلّها</button>':''}</div>`}
let BY=0;function page(){BY=window.scrollY;if(typeof stop==='function')stop();const L=ST();let items='';
 L.forEach(([,,k,S,c])=>{const g=got(k);Object.keys(S.G).forEach(x=>{if(g.includes(x))items+=`<span class="kpic" role="img" aria-label="${S.G[x].n}">${ic(S.G[x],c)}</span>`})});
 app.innerHTML=`<section class="scr open pop trp kp" aria-label="تذكاراتي"><div class="bar"><button class="x" data-kpb aria-label="رجوع">›</button></div><div class="kpg">${items}</div><button class="kpbk" data-kpb>› رجوع</button></section>`;window.scrollTo(0,0)}
const _trip=trip;
trip=function(){const r=_trip.apply(this,arguments);const at=document.querySelector('.trp .tpset');if(at)at.insertAdjacentHTML('beforebegin',block());return r};
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('[data-kp]'))return page();  if(t.closest('[data-kpb]')){trip();window.scrollTo(0,BY);return}
 const o=t.closest('[data-kpopen]');if(o){const S={makka:window.MAKKA,hijra:window.HIJRA,madina:window.MADINA,badr:window.BADR,uhud:window.UHUD,ahzab:window.AHZAB,hudaybiya:window.HUDAYBIYA}[o.dataset.kpopen];if(S&&S.open)S.open()}});
window.KEEPSAKES={page};
})();