/*HQNAV*/(function(){
/* ١) تنبيهٌ لطيف بأنّ في الشاشة تتمّة للأسفل.  ٢) دليلٌ قصير لكلّ حقيبة عند أوّل فتحٍ لها، ويُعاد بزرّ «؟». */
if(typeof bag!=='function'||typeof BAGS==='undefined')return;
const css=`@supports not selector(::-webkit-scrollbar){html{scrollbar-color:rgba(var(--k-acr),.75) rgba(var(--k-acr),.12)}}
::-webkit-scrollbar{width:12px;height:7px}
::-webkit-scrollbar-track{background:rgba(var(--k-acr),.10);border-radius:12px}
::-webkit-scrollbar-thumb{background:rgba(var(--k-acr),.72);border-radius:12px;border:2px solid transparent;background-clip:padding-box;min-height:48px}
::-webkit-scrollbar-thumb:active{background:rgba(var(--k-acr),.9);background-clip:padding-box}
.hqmore{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));z-index:30;margin-left:-17px;pointer-events:none;opacity:0;transform:translateY(10px);transition:opacity .3s,transform .3s}
.hqmore.on{opacity:1;transform:none}
.hqmore button{pointer-events:auto;width:34px;height:34px;padding:0;border-radius:50%;display:grid;place-items:center;background:rgba(var(--k-paperr),.9);border:1px solid rgba(var(--k-acr),.4);color:rgb(var(--k-acr));box-shadow:0 2px 10px rgba(var(--k-inkr),.14)}
.hqmore.on button{animation:hqb 1.4s ease-in-out infinite}
.hqmore svg{width:18px;height:18px}
@keyframes hqb{0%,100%{transform:translateY(0);box-shadow:0 0 0 0 rgba(var(--k-acr),.35)}50%{transform:translateY(4px);box-shadow:0 0 0 8px rgba(var(--k-acr),0)}}
.hqq{width:40px;height:40px;border-radius:50%;border:1px solid var(--k-e2d8c4);background:var(--k-fbf7ee);color:var(--ac);font:700 19px/1 "Noto Naskh Arabic",serif;display:grid;place-items:center;margin-inline-start:auto}
.bar .hqq+.hic{margin-inline-start:8px}
.hqgd{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(var(--k-inkr),.38);opacity:0;transition:opacity .25s}
.hqgd.on{opacity:1}
.hqgd>div{width:min(520px,100%);max-height:88dvh;overflow:auto;background:var(--k-f5efe3);color:var(--k-2a241c);border-radius:26px 26px 0 0;padding:22px 20px max(20px,env(safe-area-inset-bottom));box-shadow:0 -10px 30px rgba(var(--k-inkr),.18);transform:translateY(30px);transition:transform .3s}
.hqgd.on>div{transform:none}
.hqgd .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px}
.hqgd h3{margin:0;font:700 22px/1.4 "Amiri",serif}
.hqgd .cl{width:36px;height:36px;border-radius:50%;color:var(--k-7a6e5c);font-size:18px}
.hqgd p.s{margin:0 0 14px;color:var(--k-7a6e5c);font-size:14px}
.hqgd ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.hqgd li{display:flex;gap:12px;align-items:flex-start;background:var(--k-fffaf2);border:1px solid var(--k-e2d8c4);border-radius:16px;padding:12px 14px;font-size:15.5px;line-height:1.75}
.hqgd li i{flex:0 0 34px;height:34px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:17px;background:rgba(var(--acr),.12);color:var(--ac)}
.hqgd .ok{display:block;width:100%;margin-top:16px;padding:13px;border-radius:16px;background:var(--ac);color:var(--k-fffaf2);font:700 17px "Noto Naskh Arabic",serif}
.hqgd .nt{text-align:center;margin:10px 0 0;font-size:13px;color:var(--k-7a6e5c)}
@media (prefers-reduced-motion:reduce){.hqmore.on button{animation:none}.hqgd,.hqgd>div,.hqmore{transition:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const $app=()=>document.getElementById('app');
const dlg=()=>[...document.querySelectorAll('[role=dialog]')].some(d=>d.offsetParent!==null||getComputedStyle(d).position==='fixed');

/* ===== ١) «في الأسفل المزيد» ===== */
const more=document.createElement('div');more.className='hqmore';more.setAttribute('aria-hidden','true');
more.innerHTML='<button type="button" tabindex="-1" aria-label="في الأسفل المزيد"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg></button>';
document.body.appendChild(more);
let used=false,tm=0;
const left=()=>{const se=document.scrollingElement;return se.scrollHeight-(scrollY+innerHeight)};
function check(){const show=!used&&!dlg()&&!document.querySelector('.hqgd')&&left()>90&&scrollY<40;more.classList.toggle('on',show)}
more.querySelector('button').addEventListener('click',()=>{used=true;check();scrollBy({top:Math.round(innerHeight*.6),behavior:'smooth'})});
addEventListener('scroll',()=>{if(scrollY>40||left()<40){used=true}check()},{passive:true});
addEventListener('resize',check);
const later=()=>{clearTimeout(tm);more.classList.remove('on');tm=setTimeout(check,900)};
new MutationObserver(()=>{used=false;later()}).observe($app(),{childList:true});
new MutationObserver(later).observe(document.body,{childList:true});
later();

/* ===== ٢) دليل كلّ حقيبة ===== */
const GK='hqGuide';
const seen=()=>{try{return JSON.parse(localStorage.getItem(GK)||'{}')}catch(e){return{}}};
const mark=id=>{try{const o=seen();o[id]=1;localStorage.setItem(GK,JSON.stringify(o))}catch(e){}};
const UP='↑',LR='⇄',X='✕',TAP='👆',DOWN='↓',LOCK='🔒';
const back=['›','للرجوع إلى الرئيسيّة اضغط › في الأعلى.'];
function steps(b){const id=b.id,k=b.kind||'';
 if(id==='bs')return{s:'السيرة محطّةً بعد محطّة، بالترتيب.',l:[[TAP,'اختر محطّة لتبدأ قصّتها، من مكّة إلى الحديبية.'],['١','كلّ قصّة أجزاءٌ مرقّمة، وفي أعلاها رقم الجزء الذي أنت فيه.'],[LR,'داخل القصّة: اسحب يمينًا للبطاقة التالية، ويسارًا للرجوع.'],[X,'للخروج من القصّة اضغط ✕ أو «رجوع إلى الحقيبة»، ويُحفظ مكانك.'],[DOWN,'انزل في هذه الصفحة لترى كلّ المحطّات.'],['›','زرّ الرجوع في الأعلى يعيدك إلى «مع النبي ﷺ».']]};
 if(k==='prizes')return{s:'أعمالٌ يسيرة… وجوائزها عظيمة.',l:[[TAP,'اضغط أيّ عمل لترى دليله وجائزته.'],['⇅','رتّب القائمة «حسب الجائزة» أو «حسب الوقت».'],[DOWN,'انزل للأسفل لترى بقيّة الأعمال.'],back]};
 if(k==='mix')return{s:'أسئلةٌ من السور التي تختارها.',l:[[TAP,'اختر السور التي تريدها، أو ألغِ اختيار ما لا تريده.'],[DOWN,'انزل للأسفل، ثم اضغط «ابدأ بالسور المختارة».'],[UP,'في الأسئلة: اسحب للأعلى للبطاقة التالية، وللأسفل للرجوع.'],[X,'للخروج من الأسئلة اضغط ✕ في الأعلى.']]};
 if(k==='random')return{s:'وقفةٌ قصيرة مع آيةٍ أو حديث.',l:[[TAP,'اقرأ، وخمّن الجواب بالضغط على اختيارك.'],[UP,'اسحب للأعلى لتكمل الوقفة.'],[X,'للخروج اضغط ✕ في الأعلى.']]};
 if(k==='puzzle')return{s:'ألعابٌ من زادك… لتبقى معك.',l:[[TAP,'اختر لعبة. تحت اسم كلّ لعبة طريقتُها.'],[TAP,'«الأسئلة من»: اختر حقيبةً واحدة لتلعب بما فيها، أو كلّ الحقائب.'],back]};
 if(id==='b15')return{s:'سورٌ تقرؤها وتحفظها.',l:[[TAP,'اختر «قراءة» أو «حفظ» من الأعلى، ثم اضغط السورة.'],[UP,'في القراءة اسحب للأعلى صفحةً بعد صفحة، واضغط الكلمة المنقّط تحتها لمعناها.'],[TAP,'في الحفظ مقطعٌ صغير كلّ يوم، وتعود إليك المراجعة في وقتها.'],[X,'داخل القراءة اضغط ✕ للخروج.'],back]};
 const L=[];
 L.push([TAP,'اختر عنوانًا لتبدأ.']);
 L.push([UP,'داخل العنوان: اسحب للأعلى للبطاقة التالية، وللأسفل للرجوع.']);
 if(id!=='b7')L.push([TAP,'في بعض البطاقات سؤال أو ترتيب: اضغط اختيارك لترى الجواب.']);/* طمأنينة بلا أسئلة */
 L.push([X,'للخروج اضغط ✕ في الأعلى، ويُحفظ ما أتممته.']);
 if(id==='b7')L.splice(1,0,['📿','في آخر الصفحة مسبحة: اضغط لتسبّح، واختر العدد من الزرّ تحت الرقم.']);if(id==='b7')L.splice(1,0,['🗺','في الأذكار خريطة: اضغط أيّ ذكر فيها لتنتقل إليه مباشرة.']);if(id==='b7')L.splice(2,0,[TAP,'اضغط في أيّ مكان على بطاقة الذكر لتعدّ، وبعد آخر مرّة تنتقل وحدها إلى الذكر التالي. أيقونة الكتاب فيها المصدر.']);if(id==='b7')L.splice(3,0,['⚙','أيقونة الحقيبة في الأعلى فيها الإعدادات: طريقة عرض الأذكار، والصحيح أو الصحيح + المختلف فيه، وترتيب أذكار الصباح والمساء كما تحبّ، وتصميم البطاقات (ملوّن أو هادئ).']);
 if(id==='b11')L.splice(3,0,['🎙','في بعض البطاقات زرّ «جرّب بصوتك» لتتدرّب بصوتك.']);
 return{s:'كيف تتنقّل فيها؟',l:L}}
function guide(i,first){const b=BAGS[i];if(!b)return;close(true);
 const g=steps(b);const el=document.createElement('div');el.className='hqgd';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','دليل الحقيبة');
 el.innerHTML=`<div><div class="hd"><h3>${b.name}</h3><button class="cl" data-hqgx aria-label="إغلاق">✕</button></div><p class="s">${g.s}</p>
 <ol>${g.l.map(([ic,t])=>`<li><i aria-hidden="true">${ic}</i><span>${t}</span></li>`).join('')}</ol>
 <button class="ok" data-hqgx>فهمت</button>${first?'<p class="nt">تجد هذا الدليل متى شئت بزرّ «؟» في أعلى الحقيبة.</p>':''}</div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));mark(b.id);
}
function close(now){document.querySelectorAll('.hqgd').forEach(e=>{if(now)e.remove();else{e.classList.remove('on');setTimeout(()=>e.remove(),250)}})}
let cur=-1;
function addQ(i){const bar=document.querySelector('#app .bar');if(!bar||bar.querySelector('.hqq'))return;
 const x=bar.querySelector('.x');const q=document.createElement('button');q.className='hqq';q.dataset.hqg=i;q.setAttribute('aria-label','كيف تتنقّل في هذه الحقيبة؟');q.textContent='؟';
 if(x)x.after(q);else bar.prepend(q)}
const B0=bag;
bag=function(i){close(true);const r=B0.apply(this,arguments);cur=i;
 setTimeout(()=>{addQ(i);const b=BAGS[i];if(b&&!seen()[b.id])guide(i,true)},350);return r};
window.bag=bag;
document.addEventListener('click',e=>{
 const q=e.target.closest('[data-hqg]');if(q){guide(+q.dataset.hqg,false);return}
 if(e.target.closest('[data-hqgx]')||e.target.classList.contains('hqgd')){close();check()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.hqgd'))close()});
/* «؟» يبقى في الحقيبة بعد الرجوع إليها من عنوان */
new MutationObserver(()=>{if(cur>=0&&document.querySelector('#app .bar [data-home],#app .bar [data-nabi]')&&!document.querySelector('#app .home,#app .nbs'))setTimeout(()=>{if(!document.querySelector('#app .home,#app .nbs'))addQ(cur)},0);if(document.querySelector('#app .home,#app .nbs'))cur=-1}).observe($app(),{childList:true});
})();
