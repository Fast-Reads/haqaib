/*SURA-MERGE*/(function(){
/* حقيبة واحدة «١١٤» في الرئيسيّة، وفيها أربعة أبواب: «تعرّف على السور» (حقيبة b4) و«آياتٌ في الصدور» (حقيبة b15: القراءة والحفظ) و«ورتِّل» (حقيبة b11: التجويد) و«نحن نقصُّ عليك» (حقيبة b12: قصص الأنبياء).
   الحقائب تبقى كما هي في البيانات (المعرّفات والتقدّم المحفوظ والحفظ والمراجعة)، ويتغيّر العرض فقط.
   «آياتٌ في الصدور» من قوله تعالى: ﴿بَلۡ هُوَ ءَايَٰتُۢ بَيِّنَٰتࣱ فِي صُدُورِ ٱلَّذِينَ أُوتُواْ ٱلۡعِلۡمَۚ﴾ (العنكبوت: ٤٩). */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iK=()=>BAGS.findIndex(b=>b.id==='b4'),iQ=()=>BAGS.findIndex(b=>b.id==='b15'),iR=()=>BAGS.findIndex(b=>b.id==='b11'),iN=()=>BAGS.findIndex(b=>b.id==='b12');
if(iK()<0||iQ()<0)return;
const T='١١٤',NK='تعرّف على السور',NQ='آياتٌ في الصدور';
BAGS[iQ()].name=NQ;
if(typeof LEARN!=='undefined'&&LEARN.b15)LEARN.b15='سورٌ كاملة (الحجر والسجدة): تقرؤها صفحةً صفحة مع معاني كلماتها، وتحفظها خطوةً خطوة مع التفسير الميسّر.';
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cnt=(n,one,two,pl,sg)=>n===1?one:n===2?two:(n%100>=3&&n%100<=10)?ar(n)+' '+pl:ar(n)+' '+sg;
function qLine(){const b=BAGS[iQ()];let a=0,n=0;try{if(typeof hfProg==='function')b.titles.forEach(t=>{const x=hfProg(t);if(x){a+=x.ay;n+=x.n}})}catch(e){}
 return a?`حفظتَ ${ar(a)} من ${ar(n)} آية`:b.titles.map(t=>t.name).join(' · ')}
function rLine(){const b=BAGS[iR()],n=b.titles.length;let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}
 return d?`أتممتَ ${ar(d)} من ${cnt(n,'درس واحد','درسين','دروس','درسًا')}`:cnt(n,'درس واحد','درسان','دروس','درسًا')}
function nLine(){const b=BAGS[iN()],n=b.titles.length;let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}
 return d?`أتممتَ ${ar(d)} من ${cnt(n,'قصّة واحدة','قصّتين','قصص','قصّة')}`:cnt(n,'قصّة واحدة','قصّتان','قصص','قصّة')}
function hub(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}try{if(typeof setAc==='function')setAc(null)}catch(e){}
 const K=BAGS[iK()],Q=BAGS[iQ()],R=iR()>=0?BAGS[iR()]:null,N=iN()>=0?BAGS[iN()]:null,app=document.getElementById('app');
 app.innerHTML=`<section class="scr open pop nbs sbs"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${K.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${T}</h2><p class="sub">سور القرآن وقصصه… تعرّفها، وتقرؤها، وترتّلها، وتحفظها</p>
 <div class="nbc">
 <button class="nbd" data-bag="${iK()}" style="--c:${K.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="28" cy="28" r="14"/><path d="M38 38l14 14"/><path d="M22 28h12M28 22v12"/></svg></span><span class="nt"><b>${NK}</b><span>مقصد كلّ سورة، وموضعها في المصحف، وما تتميّز به</span><small>${cnt(K.titles.length,'سورة واحدة','سورتان','سور','سورة')}</small></span><i aria-hidden="true">‹</i></button>
 <button class="nbd" data-bag="${iQ()}" style="--c:${Q.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 18c-6-5-14-6-22-5v34c8-1 16 0 22 5 6-5 14-6 22-5V13c-8-1-16 0-22 5z"/><path d="M32 18v34"/></svg></span><span class="nt"><b>${NQ}</b><span>سورٌ كاملة تقرؤها صفحةً صفحة، وتحفظها خطوةً خطوة</span><small>${qLine()}</small></span><i aria-hidden="true">‹</i></button>
 ${R?`<button class="nbd" data-bag="${iR()}" style="--c:${R.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 34c6 0 6-10 12-10s6 20 12 20 6-20 12-20 6 10 12 10"/><path d="M8 50h48"/></svg></span><span class="nt"><b>${R.name}</b><span>أحكام التجويد، وكيف تقرأ علامات الضبط في المصحف</span><small>${rLine()}</small></span><i aria-hidden="true">‹</i></button>`:''}
 ${N?`<button class="nbd" data-bag="${iN()}" style="--c:${N.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 12h28l8 8v32H14z"/><path d="M42 12v8h8M22 28h20M22 36h20M22 44h12"/></svg></span><span class="nt"><b>${N.name}</b><span>قصص الأنبياء عليهم السلام كما جاءت في القرآن</span><small>${nLine()}</small></span><i aria-hidden="true">‹</i></button>`:''}
 </div><p class="nbn">ابدأ بأيّها شئت، ويُحفظ ما تتمّه في كلٍّ منها.</p></section>`;
 window.scrollTo(0,0)}
window.SURA={open:hub};
function patchHome(sec){const g=sec.querySelector('.bags');if(!g||g.dataset.sb)return;g.dataset.sb=1;
 const q=g.querySelector(`[data-bag="${iQ()}"]`);if(q)q.remove();[iR(),iN()].forEach(k=>{if(k<0)return;const r=g.querySelector(`[data-bag="${k}"]`);if(r)r.remove()})
 const a=g.querySelector(`[data-bag="${iK()}"]`);if(!a)return;
 a.removeAttribute('data-bag');a.setAttribute('data-sura','');a.setAttribute('aria-label',T);
 let sb=a.querySelector('.bsub');if(!sb){sb=document.createElement('small');sb.className='bsub';a.appendChild(sb)}sb.textContent='تعرّفها، ورتّلها، واحفظها'}
function patchBag(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x)return;
 const nm=h.textContent.trim();if(nm!==BAGS[iK()].name&&nm!==BAGS[iQ()].name&&!(iR()>=0&&nm===BAGS[iR()].name)&&!(iN()>=0&&nm===BAGS[iN()].name))return;
 if(nm===BAGS[iK()].name)h.textContent=NK;
 x.removeAttribute('data-home');x.setAttribute('data-sura','');x.setAttribute('aria-label','رجوع إلى «'+T+'»')}
function scan(){const sec=document.querySelector('#app>section');if(!sec)return;if(sec.classList.contains('home'))patchHome(sec);else if(!sec.classList.contains('sbs'))patchBag(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-sura]');if(!t)return;e.stopPropagation();e.preventDefault();hub()},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();
