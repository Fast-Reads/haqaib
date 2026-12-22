/*HIFZ-B7*/(function(){
/* «الصُّحُف المكرّمة» (حقيبة b15: القراءة والحفظ) تُفتح من داخل «طمأنينة» (b7)، لأنّ الحفظ وِردٌ يومي كالأذكار.
   صفٌّ أخير في صفحة طمأنينة يفتح الحقيبة كما هي، والرجوع منها يعود إلى طمأنينة.
   البيانات والمعرّفات والتقدّم المحفوظ (S.hf) كما هي؛ يتغيّر المدخل فقط. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const i7=()=>BAGS.findIndex(b=>b.id==='b7'),iQ=()=>BAGS.findIndex(b=>b.id==='b15');
if(i7()<0||iQ()<0)return;
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function line(){const b=BAGS[iQ()];let a=0,n=0;try{if(typeof hfProg==='function')b.titles.forEach(t=>{const x=hfProg(t);if(x){a+=x.ay;n+=x.n}})}catch(e){}
 return a?`حفظتَ ${ar(a)} من ${ar(n)} آية`:'حفظ السور: '+b.titles.map(t=>t.name).join(' · ')}
function patch7(sec){if(sec.querySelector('[data-hfb7]'))return;const ts=sec.querySelectorAll(`.ti[data-play^="${i7()}."]`);if(!ts.length)return;
 const B=BAGS[i7()],Q=BAGS[iQ()];
 ts[ts.length-1].insertAdjacentHTML('afterend',`<button class="ti" data-bag="${iQ()}" data-hfb7><span class="n" style="background:${B.color}">${ar(B.titles.length+1)}</span><span><h3>${Q.name}</h3><p>${line()}</p></span></button>`)}
function patchQ(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x||h.textContent.trim()!==BAGS[iQ()].name)return;
 x.removeAttribute('data-home');x.setAttribute('data-hfb7back','')}
function scan(){const sec=document.querySelector('#app>section');if(!sec||sec.classList.contains('home'))return;patch7(sec);patchQ(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-hfb7back]');if(!t)return;e.stopPropagation();e.preventDefault();bag(i7());window.scrollTo(0,0)},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();
