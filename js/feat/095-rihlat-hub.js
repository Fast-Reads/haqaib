/*RIHLAT-HUB*/(function(){
/* «رحلات» في الرئيسيّة: حقيبةٌ تجمع حقائب المستوى الثاني. فيها الآن «بينَ الدفّتين» (b17)، و«أصلُها ثابت» [data-asl] ويفتحه 154-bd-book. البيانات والتقدّم كما هما، ويتغيّر العرض فقط. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iB=()=>BAGS.findIndex(b=>b.id==='b17');
if(iB()<0)return;
const T='رحلات',TC='#e0603f';
/* «رحلات» مقفلة حتّى يجتاز المسافر الامتحان الكامل. عند النجاح: localStorage.hqRihlatOpen='1' */
const LOCK_ON=false;/* القفل جاهز، ويُشغَّل حين يُبنى الامتحان: اجعلها true */
const OPEN=()=>{if(!LOCK_ON)return true;try{return localStorage.getItem('hqRihlatOpen')==='1'}catch(e){return false}};
const LOCK='<svg class="rlk" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.6"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/><circle cx="12" cy="15.2" r="1.3"/></svg>';
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cnt=(n,one,two,pl,sg)=>n===1?one:n===2?two:(n%100>=3&&n%100<=10)?ar(n)+' '+pl:ar(n)+' '+sg;
function line(i){const b=BAGS[i],n=b.titles.length;let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}
 return cnt(n,'باب واحد','بابان','أبواب','بابًا')}
function hub(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}try{if(typeof setAc==='function')setAc(null)}catch(e){}
 const B=BAGS[iB()],app=document.getElementById('app');
 app.innerHTML=`<section class="scr open pop nbs rhs"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${TC}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${T}</h2><p class="sub">رحلاتٌ أعمق من الحقائب</p>
 <div class="nbc">
 <button class="nbd${OPEN()?'':' rlkd'}" ${OPEN()?`data-bag="${iB()}"`:'disabled aria-disabled="true"'} style="--c:${B.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 18c-6-5-14-6-22-5v34c8-1 16 0 22 5 6-5 14-6 22-5V13c-8-1-16 0-22 5z"/><path d="M32 18v34"/></svg></span><span class="nt"><b>${B.name}</b><span>علوم القرآن: كيف نزل، وكيف جُمع وكُتب، وكيف نفهمه</span><small>${OPEN()?line(iB()):'مقفلة'}</small></span><i aria-hidden="true">‹</i></button>
 <button class="nbd${OPEN()?'':' rlkd'}" ${OPEN()?'data-asl':'disabled aria-disabled="true"'} style="--c:#2f7a54"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 56V26M32 40c-9 0-14-5-14-13 9 0 14 5 14 13zM32 32c0-10 5-16 15-17 0 11-5 17-15 17zM20 56h24"/></svg></span><span class="nt"><b>أصلُها ثابت</b><span>التوحيد وأركان الإيمان، من «توحيد ربّ العبيد»</span><small>${OPEN()?'٧ أبواب، والباقي لاحقًا':'مقفلة'}</small></span><i aria-hidden="true">‹</i></button>
 </div>${OPEN()?'<p class="nbn">ويُحفظ ما تتمّه من أبوابهما.</p>':`<div class="rlkb">${LOCK}<b>مقفلة</b><span>تُفتح بعد أن تجتاز الامتحان الكامل.</span></div>`}</section>`;
 window.scrollTo(0,0)}
window.RIHLAT={open:hub};
function patchHome(sec){const g=sec.querySelector('.bags');if(!g||g.dataset.rh)return;g.dataset.rh=1;
 const a=g.querySelector(`[data-bag="${iB()}"]`);if(!a)return;
 a.removeAttribute('data-bag');a.setAttribute('data-rihlat','');a.setAttribute('aria-label',T);a.style.setProperty('--c',TC);
 const n=a.querySelector('.bn');if(n)n.textContent=T;
 let s=a.querySelector('.bsub');if(OPEN()){if(s)s.remove()}else{if(!s){s=document.createElement('small');s.className='bsub';a.appendChild(s)}s.innerHTML=LOCK+' مقفلة'}a.classList.toggle('rlkh',!OPEN())}
function patchBag(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x)return;
 if(h.textContent.trim()!==BAGS[iB()].name)return;
 x.removeAttribute('data-home');x.setAttribute('data-rihlat','');x.setAttribute('aria-label','رجوع إلى «'+T+'»');
 /* معنى الاسم، تحت العنوان */
 if(!sec.querySelector('.rnm')){const sub=h.nextElementSibling&&h.nextElementSibling.tagName==='P'?h.nextElementSibling:h;
  sub.insertAdjacentHTML('afterend',`<div class="rnm"><b>لماذا «بينَ الدفّتين»؟</b><span>الدفّتان: غلافا المصحف، من أوّله ومن آخره. وما بينهما هو القرآن كلّه، من الفاتحة إلى الناس، لا يخالطه غيره.</span></div>`)}}
function mark(on,t){const d=document.documentElement;if(on){d.setAttribute('data-f17','');d.setAttribute('data-bdd',(t&&t.id)||'')}else{d.removeAttribute('data-f17');d.removeAttribute('data-bdd')}}
if(typeof run==='function'){const _run=run;run=function(t,o){mark(!!(o&&o.bi!=null&&BAGS[o.bi]&&BAGS[o.bi].id==='b17'),t);return _run.apply(this,arguments)}}
/* لا تكملة قبل الجواب: ما بعد أوّل سؤالٍ لم يُجَب يختفي حتّى يُجاب عنه */
const RQT={game:1,num:1,order:1,match:1,build:1,sort:1,spot:1};
const rqSet=(el,c,on)=>{if(el.classList.contains(c)!==on)el.classList.toggle(c,on)};
function rqGate(){const f=document.getElementById('feed');if(!f)return;const on=document.documentElement.hasAttribute('data-f17');let lock=false;
 let shown=0;f.querySelectorAll(':scope>.sl').forEach(s=>{const q=on&&!lock&&RQT[s.dataset.t]&&!s.classList.contains('fin');if(s.classList.contains('rqh')&&!(on&&lock))shown++;rqSet(s,'rqh',on&&lock);rqSet(s,'rqlk',!!q);if(q)lock=true});
 if(shown&&typeof fitAll==='function'){fitAll();clearTimeout(rqGate.t);rqGate.t=setTimeout(fitAll,300)}}
if(typeof run==='function'){const _rq=run;run=function(){const r=_rq.apply(this,arguments);rqGate();const f=document.getElementById('feed');if(f&&document.documentElement.hasAttribute('data-f17'))new MutationObserver(rqGate).observe(f,{subtree:true,attributes:true,attributeFilter:['class']});return r}}
/* أشكال للبطاقات: نقاطٌ مرقّمة {pts}، ومقارنة {cmp}، وكلماتٌ في كبسولات {chips} */
const RX={pts:x=>`<ol class="rpts">${x.pts.map(p=>`<li><span>${Array.isArray(p)?`<b>${p[0]}</b>${p[1]?' '+p[1]:''}`:p}</span></li>`).join('')}</ol>`,
 cmp:x=>`<div class="rcmp">${x.cmp.map(p=>`<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>`,
 chips:x=>`<div class="rchips">${x.chips.map(p=>`<span>${p}</span>`).join('')}</div>`,
 rows:x=>`<div class="rrows">${x.rows.map(p=>`<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>`,
 tiles:x=>`<div class="rtiles">${x.tiles.map(p=>`<span>${p}</span>`).join('<i></i>')}</div>`,
 stat:x=>`<div class="rstat">${x.stat.map(p=>`<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>`,
 flow:x=>`<div class="rflow">${x.flow.map(p=>`<span>${p}</span>`).join('<i>←</i>')}</div>`,
 ex:x=>`<div class="rex"><b>${x.k||'بعبارةٍ أبسط'}</b><span>${x.ex}</span></div>`};
const RK=['pts','cmp','chips','rows','tiles','stat','flow','ex'];
const rk=x=>x&&typeof x==='object'?(RK.find(k=>x[k])||''):'';
const BK='عن كتاب «المفيد في علوم الكتاب المجيد»';
try{if(!document.getElementById('bdfont'))document.head.insertAdjacentHTML('beforeend','<link id="bdfont" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Scheherazade+New:wght@700&display=swap">')}catch(e){}
if(typeof taleHTML==='function'){const _t0=taleHTML;taleHTML=function(c){
 const f17=document.documentElement.hasAttribute('data-f17');
 if(!f17||!c||!c.l)return _t0.apply(this,arguments);
 const ex=[],l=c.l.filter(x=>!(x&&x.sm===BK)).map(x=>{const k=rk(x);if(!k)return x;ex.push(RX[k](x));return '§R'+(ex.length-1)+'§'});
 const c2=Object.assign({},c,{l});const a=[...arguments];a[0]=c2;
 const i=G.t.cards.indexOf(c);if(i>=0)G.t.cards[i]=c2;let h;try{h=_t0.apply(this,a)}finally{if(i>=0)G.t.cards[i]=c}
 h=h.replace(/<p class="tlp">§R(\d+)§<\/p>/g,(m,n)=>ex[+n]);
 const ti=G.t.cards.filter(x=>x.t==='tale'),k=ti.indexOf(c),dk=k%2===1;
 h=h.replace(/<span class="kind">([^<]+?) \/ ([^<]+?)<\/span>/,'<span class="kind rkd"><b>$1</b><i></i>$2</span>');
 h=h.replace('<div class="tale"',`<div class="tale${dk?' bdk':''}"`);
 if(c.tag)h=h.replace('<h3 class="tlh">',`<span class="rtag">${c.tag}</span><h3 class="tlh">`);
 if(k===0)h=h.replace(/(<span class="rtag">|<h3 class="tlh">)/,'<span class="bdem" aria-hidden="true"></span>$1');
 let nx='';h=h.replace(/<button class="tlnx"[^>]*>[\s\S]*?<\/button>/,m=>{nx=m;return ''});
 const end=h.lastIndexOf('</div>');h=h.slice(0,end)+`<div class="rft"><span>${BK}</span>${nx}</div>`+h.slice(end);
 return h}}
if(typeof taleHTML==='function'){const _tale=taleHTML;taleHTML=function(){const h=_tale.apply(this,arguments);return document.documentElement.hasAttribute('data-f17')?h.replace(/(class="tale[^"]*" style="font-size:)([\d.]+)px/,(m,a,f)=>a+(+f+2.5)+'px'):h}}
function scan(){if(!document.getElementById('feed'))mark(false);
 const sec=document.querySelector('#app>section');if(!sec)return;if(sec.classList.contains('home'))patchHome(sec);else if(!sec.classList.contains('rhs'))patchBag(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-rihlat]');if(!t)return;e.stopPropagation();e.preventDefault();hub()},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();
