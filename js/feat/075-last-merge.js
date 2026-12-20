/*LAST-MERGE*/(function(){
/* حقيبة واحدة «المحطّة الأخيرة» في الرئيسيّة، وفيها بابان: «اقتربت الساعة» (حقيبة b3) و«فيها ما تشتهي الأنفس» (حقيبة b8).
   الحقيبتان تبقيان كما هما في البيانات (الأسماء والمعرّفات والتقدّم المحفوظ)، ويتغيّر العرض فقط. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iH=()=>BAGS.findIndex(b=>b.id==='b3'),iJ=()=>BAGS.findIndex(b=>b.id==='b8');
if(iH()<0||iJ()<0)return;
const T='المحطّة الأخيرة';
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cnt=(n,one,two,pl,sg)=>n===1?one:n===2?two:(n%100>=3&&n%100<=10)?ar(n)+' '+pl:ar(n)+' '+sg;
function line(i){const b=BAGS[i],n=b.titles.length;let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}
 return d?`أتممتَ ${ar(d)} من ${cnt(n,'عنوان واحد','عنوانين','عناوين','عنوانًا')}`:cnt(n,'عنوان واحد','عنوانان','عناوين','عنوانًا')}
function hub(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}try{if(typeof setAc==='function')setAc(null)}catch(e){}
 const H=BAGS[iH()],J=BAGS[iJ()],app=document.getElementById('app');
 app.innerHTML=`<section class="scr open pop nbs lbs"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${H.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${T}</h2><p class="sub">آخر ما يصل إليه المسافر… فماذا أعددتَ له؟</p>
 <div class="nbc">
 <button class="nbd" data-bag="${iH()}" style="--c:${H.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 10h28M18 54h28M20 10c0 14 24 14 24 22S20 40 20 54M44 10c0 14-24 14-24 22s24 8 24 22"/></svg></span><span class="nt"><b>${H.name}</b><span>علامات الساعة كما صحّت، وماذا أعددتَ لها</span><small>${line(iH())}</small></span><i aria-hidden="true">‹</i></button>
 <button class="nbd" data-bag="${iJ()}" style="--c:${J.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54V28"/><path d="M32 30c-12 0-18-8-18-16 10 0 18 6 18 16zM32 30c12 0 18-8 18-16-10 0-18 6-18 16z"/><path d="M14 54h36"/></svg></span><span class="nt"><b>${J.name}</b><span>الجنّة كما وصفها القرآن والسنّة الصحيحة، والطريق إليها</span><small>${line(iJ())}</small></span><i aria-hidden="true">‹</i></button>
 </div><p class="nbn">ابدأ بأيّهما شئت، ويُحفظ ما تتمّه في كلٍّ منهما.</p></section>`;
 window.scrollTo(0,0)}
window.LASTSTOP={open:hub};
function patchHome(sec){const g=sec.querySelector('.bags');if(!g||g.dataset.ls)return;g.dataset.ls=1;
 const j=g.querySelector(`[data-bag="${iJ()}"]`);if(j)j.remove();
 const a=g.querySelector(`[data-bag="${iH()}"]`);if(!a)return;
 a.removeAttribute('data-bag');a.setAttribute('data-laststop','');a.setAttribute('aria-label',T);
 const bn=a.querySelector('.bn');if(bn)bn.textContent=T;
 let sb=a.querySelector('.bsub');if(!sb){sb=document.createElement('small');sb.className='bsub';a.appendChild(sb)}sb.textContent='الساعة، والجنّة'}
function patchBag(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x)return;
 const nm=h.textContent.trim();if(nm!==BAGS[iH()].name&&nm!==BAGS[iJ()].name)return;
 x.removeAttribute('data-home');x.setAttribute('data-laststop','');x.setAttribute('aria-label','رجوع إلى «'+T+'»')}
function scan(){const sec=document.querySelector('#app>section');if(!sec)return;if(sec.classList.contains('home'))patchHome(sec);else if(!sec.classList.contains('lbs'))patchBag(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-laststop]');if(!t)return;e.stopPropagation();e.preventDefault();hub()},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();
