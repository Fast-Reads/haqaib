/*NABI-MERGE*/(function(){
/* حقيبة واحدة «مع النبي ﷺ» في الرئيسيّة، وفيها ثلاثة أبواب: «على خُطاه» و«كأنّك معه» و«سنّةٌ تعود» (حقيبة b6).
   الحقيبتان تبقيان كما هما في البيانات (الأسماء والمعرّفات والتقدّم المحفوظ والطريق والجوائز)، ويتغيّر العرض فقط. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iA=()=>BAGS.findIndex(b=>b.id==='b1'),iS=()=>BAGS.findIndex(b=>b.id==='bs'),iU=()=>BAGS.findIndex(b=>b.id==='b6');
if(iA()<0||iS()<0)return;
const T='مع النبي ﷺ';
const css=`.nbc{display:flex;flex-direction:column;gap:14px;margin-top:6px}
.nbd{position:relative;display:flex;align-items:center;gap:16px;width:100%;text-align:start;padding:20px 18px;border-radius:22px;background:var(--k-fbf7ee,#fbf7ee);border:1px solid rgba(var(--k-inkr,42,36,28),.1);color:var(--k-2a241c,#2a241c);box-shadow:0 6px 18px rgba(var(--k-inkr,42,36,28),.06);overflow:hidden;transition:transform .15s}
.nbd:active{transform:scale(.985)}
.nbd{border:1.5px solid color-mix(in srgb,var(--c) 32%,transparent)!important;background:color-mix(in srgb,var(--c) 6%,var(--k-fbf7ee,#fbf7ee))!important} .nbd::before{content:'';position:absolute;top:-46px;inset-inline-end:-38px;width:128px;height:128px;border-radius:50%;background:color-mix(in srgb,var(--c) 11%,transparent);pointer-events:none} .nbd::after{content:'';position:absolute;bottom:-30px;inset-inline-end:44px;width:60px;height:60px;border-radius:50%;border:1.5px dashed color-mix(in srgb,var(--c) 30%,transparent);pointer-events:none} .nbd>*{position:relative}
.nbd .ni{flex:0 0 58px;height:58px;border-radius:18px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 13%,transparent);color:var(--c)}
.nbd .ni svg{width:34px;height:34px;fill:none;stroke:currentColor;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.nbd .nt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.nbd b{font:700 25px/1.35 "Amiri",serif;color:var(--k-2a241c,#2a241c)}
.nbd span{font:400 15px/1.7 "Noto Naskh Arabic",serif;color:var(--k-6b5e4a,#6b5e4a)}
.nbd small{font:600 12.5px "Noto Naskh Arabic",serif;color:var(--c)}
.nbd i{font-style:normal;font-size:22px;color:var(--k-8a7d68,#8a7d68)}
.nbn{margin:22px 0 0;text-align:center;font:400 13.5px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68,#8a7d68)}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cnt=(n,one,two,pl,sg)=>n===1?one:n===2?two:(n%100>=3&&n%100<=10)?ar(n)+' '+pl:ar(n)+' '+sg;
const STO=['MAKKA','HIJRA','MADINA','BADR','UHUD','AHZAB','HUDAYBIYA'];
function aDone(){const b=BAGS[iA()];let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}return [d,b.titles.length]}
function nabi(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}try{if(typeof setAc==='function')setAc(null)}catch(e){}
 const A=BAGS[iA()],S=BAGS[iS()],U=iU()>=0?BAGS[iU()]:null,[d,n]=aDone(),ns=STO.filter(k=>window[k]&&window[k].open).length;
 const app=document.getElementById('app');
 app.innerHTML=`<section class="scr open pop nbs"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${A.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${T}</h2><p class="sub">سيرتُه وهديُه… في حقيبةٍ واحدة</p>
 <div class="nbc">
 <button class="nbd" data-bag="${iA()}" style="--c:${A.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="24" cy="22" r="8"/><circle cx="42" cy="24" r="7"/><path d="M10 52c2-12 8-18 14-18s12 6 14 18M32 52c2-10 6-15 10-15s9 5 11 15"/></svg></span><span class="nt"><b>كأنّك معه ﷺ</b><span>هديُه في يومك: كيف كان يعامل الناس</span><small>${d?`أتممتَ ${ar(d)} من ${cnt(n,'عنوان واحد','عنوانين','عناوين','عنوانًا')}`:cnt(n,'عنوان واحد','عنوانان','عناوين','عنوانًا')}</small></span><i aria-hidden="true">‹</i></button>
 <button class="nbd" data-bag="${iS()}" style="--c:${S.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 52c10-4 14-16 24-20s16-14 20-24"/><circle cx="10" cy="52" r="3.5"/><circle cx="54" cy="8" r="3.5"/><path d="M30 34l-3-5"/></svg></span><span class="nt"><b>على خُطاه ﷺ</b><span>قصّة حياته بالترتيب، محطّةً بعد محطّة</span><small>${cnt(ns,'محطّة واحدة','محطّتان','محطّات','محطّة')} من السيرة</small></span><i aria-hidden="true">‹</i></button>
 ${U?`<button class="nbd" data-bag="${iU()}" style="--c:${U.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="9"/><path d="M32 9v7M32 48v7M9 32h7M48 32h7M16 16l5 5M43 43l5 5M16 48l5-5M43 21l5-5"/></svg></span><span class="nt"><b>${U.name}</b><span>سننه في يومك، من الاستيقاظ إلى النوم</span><small>${cnt(U.titles.length,'عنوان واحد','عنوانان','عناوين','عنوانًا')}</small></span><i aria-hidden="true">‹</i></button>`:''}
 </div><p class="nbn">ابدأ بأيّها شئت، ويُحفظ ما تتمّه في كلٍّ منها.</p></section>`;
 window.scrollTo(0,0)}
window.NABI={open:nabi};
function patchHome(sec){const g=sec.querySelector('.bags');if(!g||g.dataset.nb)return;g.dataset.nb=1;
 const bs=g.querySelector(`[data-bag="${iS()}"]`);if(bs)bs.remove();if(iU()>=0){const u=g.querySelector(`[data-bag="${iU()}"]`);if(u)u.remove()}
 const a=g.querySelector(`[data-bag="${iA()}"]`);if(!a)return;
 a.removeAttribute('data-bag');a.setAttribute('data-nabi','');a.setAttribute('aria-label',T);
 const bn=a.querySelector('.bn');if(bn)bn.textContent=T;
 let sb=a.querySelector('.bsub');if(!sb){sb=document.createElement('small');sb.className='bsub';a.appendChild(sb)}sb.textContent='سيرتُه وهديُه'}
function patchBag(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x)return;
 const nm=h.textContent.trim();if(nm!==BAGS[iA()].name&&nm!==BAGS[iS()].name&&!(iU()>=0&&nm===BAGS[iU()].name))return;
 x.removeAttribute('data-home');x.setAttribute('data-nabi','');x.setAttribute('aria-label','رجوع إلى «'+T+'»')}
function scan(){const sec=document.querySelector('#app>section');if(!sec)return;if(sec.classList.contains('home'))patchHome(sec);else if(!sec.classList.contains('nbs'))patchBag(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-nabi]');if(!t)return;e.stopPropagation();e.preventDefault();nabi()},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();
