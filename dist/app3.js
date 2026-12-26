/* ==== js/feat/049-hifz.js ==== */
/*HIFZ*/
/* ============ وضع الحفظ ============
   يقرأ نصّ الآيات من صفحات المصحف في suwar.js كما هو، دون أيّ تعديل.
   مقاطع صغيرة ← قراءة بصوتٍ مسموع ← استرجاع بالحرف الأوّل ← استرجاع بلا دليل ← ربط ← «ما بعدها؟» ← مراجعة متباعدة */
(function(){
if(typeof BAGS==='undefined')return;
const GAPS=[1,2,4,7,15,30,60];
const AN=s=>+String(s).replace(/[٠-٩]/g,d=>AR.indexOf(d));
const MK='[ؐ-ًؚ-ٰٟۖ-ۜ۟-۪ۨ-ࣰۭ-ࣲ]';
const FIRST=new RegExp('^([۞۩]?)(.'+MK+'*)');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const HD={};
function hasMus(t){return t&&t.cards&&t.cards.some(c=>c.t==='mus')}
function hfData(t){if(HD[t.id])return HD[t.id];
 const ay=[],tp=[];
 t.cards.filter(c=>c.t==='mus').forEach(c=>{if(!tp.length||tp[tp.length-1].h!==c.h)tp.push({h:c.h,a:[]});const k=tp.length-1;
  c.v.forEach(v=>{const i=ay.length;ay.push({n:AN(v[0]),no:v[0],x:v[1],w:v[1].split(' '),tp:k});tp[k].a.push(i)})});
 const parts=[];
 tp.forEach((T,k)=>{const n=T.a.length,m=Math.ceil(n/5),base=Math.floor(n/m),extra=n%m;let s=0;T.p=[];
  for(let j=0;j<m;j++){const len=base+(j<extra?1:0);T.p.push(parts.length);parts.push({tp:k,a:T.a.slice(s,s+len)});s+=len}});
 const ok=ay.every((a,i)=>a.n===i+1);
 return HD[t.id]={t,ay,tp,parts,ok,meta:(t.cards[0]&&t.cards[0].meta)||''}}
function hst(t){S.hf=S.hf||{};return S.hf[t.id]||(S.hf[t.id]={p:{}})}
const pRange=(D,pi)=>{const P=D.parts[pi];return D.ay[P.a[0]].no+(P.a.length>1?'–'+D.ay[P.a[P.a.length-1]].no:'')};
const tRange=(D,k)=>{const a=D.tp[k].a;return D.ay[a[0]].no+'–'+D.ay[a[a.length-1]].no};
function sum(D){const st=hst(D.t),n=dayN();let ay=0,strong=0,due=[],learned=0;
 D.parts.forEach((P,pi)=>{const r=st.p[pi];if(!r)return;learned++;ay+=P.a.length;if(r.b>=3)strong+=P.a.length;if(r.d<=n)due.push(pi)});
 due.sort((x,y)=>st.p[x].d-st.p[y].d||x-y);
 const nx=D.parts.findIndex((_,pi)=>!st.p[pi]);
 return{ay,strong,due,learned,nx}}
function lastP(D){const p=hst(D.t).p;let b=-1,bs=-1;for(const k in p){const r=p[k];if(!r||(r.c&&!r.n))continue;const sc=(r.t||r.w*864e5)+(+k);if(sc>bs){bs=sc;b=+k}}return b}
window.hfProg=t=>{try{const D=hfData(t);return{ay:sum(D).ay,n:D.ay.length}}catch(e){return null}};
function whenTxt(d){const k=d-dayN();return k<=0?'تحتاج مراجعة اليوم':k===1?'المراجعة غدًا':k===2?'المراجعة بعد يومين':k<=10?'المراجعة بعد '+ar(k)+' أيّام':'المراجعة بعد '+ar(k)+' يومًا'}
function firstSplit(w){const m=w.match(FIRST);if(!m)return[w,''];return[m[0],w.slice(m[0].length)]}
function wordH(w,m){if(m==='v')return `<span class="hw">${w}</span>`;
 if(m==='f'){const[a,b]=firstSplit(w);return `<span class="hw h" data-hf="w"><b>${a}</b>${b}</span>`}
 return `<span class="hw h" data-hf="w">${w}</span>`}
function ayH(D,a,mode){const A=D.ay[a];
 if(mode==='read')return `<p class="hfa"><span class="mv">${A.x}</span> <span class="mn">﴿${A.no}﴾</span></p>`;
 return `<p class="hfa">${A.w.map((w,j)=>wordH(w,mode==='w1'?(j===0?'v':'b'):mode)).join(' ')} <span class="mn">﴿${A.no}﴾</span></p>`}
const pl=n=>n===1?'مقطع':n===2?'مقطعان':n<=10?'مقاطع':'مقطعًا';
const plA=n=>n===1?'مقطعًا':n===2?'مقطعين':n<=10?'مقاطع':'مقطعًا';
const fsOf=len=>len<110?27:len<220?24.5:len<360?22:len<520?20:18.5;

/* ---------- القائمة داخل حقيبة السور ---------- */
const _bag=bag;
bag=function(i){const b=BAGS[i];if(!b||!(b.titles||[]).some(hasMus))return _bag(i);
 stop();ROAD=null;
 const m=srMode();
 app.innerHTML=`<section class="scr open pop srl"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${b.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${b.name}</h2>
 <div class="srseg" role="group" aria-label="قراءة أو حفظ">${[['r','قراءة'],['h','حفظ']].map(x=>`<button data-srm="${x[0]}.${i}" class="${m===x[0]?'on':''}" aria-pressed="${m===x[0]}">${x[1]}</button>`).join('')}</div>
 <p class="sub">${m==='h'?'مقطعًا مقطعًا، ويعود إليك للمراجعة في وقته':'صفحةً صفحة، مع معاني الكلمات'}</p>
 ${b.titles.map((t,j)=>{const n=`<span class="n">${ar(j+1)}</span>`;if(!hasMus(t))return `<button class="ti" data-play="${i}.${j}">${n}<span><h3>${t.name}</h3></span></button>`;
  const D=hfData(t),s=sum(D),N=D.ay.length,k=D.parts.length,g=D.t.cards.filter(c=>c.t==='mus').length,h=m==='h'&&D.ok;
  const sub=h?(s.learned?`حفظتَ ${ar(s.ay)} من ${ar(N)} آية${s.due.length?` · <b>${s.due.length===1?'مقطعٌ':s.due.length===2?'مقطعان':ar(s.due.length)+' '+pl(s.due.length)} للمراجعة اليوم</b>`:''}`:`${ar(N)} آية · ${k>2?ar(k)+' ':''}${pl(k)}`):`${D.meta} · ${ar(g)} ${g<=10?'صفحات':'صفحة'}`;
  return `<button class="ti" ${h?`data-hf="open.${i}.${j}"`:`data-play="${i}.${j}"`}>${n}<span><h3>سورة ${t.name}</h3><p>${sub}</p></span></button>`}).join('')}
 </section>`};
/* «قراءة» أو «حفظ»: اختيار واحد فوق القائمة لكلّ السور، ويُحفظ */
function srMode(){try{return localStorage.getItem('hqSurM')==='h'?'h':'r'}catch(e){return 'r'}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-srm]');if(!t)return;const v=t.dataset.srm.split('.');try{localStorage.setItem('hqSurM',v[0])}catch(x){}
 const y=window.scrollY;bag(+v[1]);const sec=document.querySelector('#app>.srl');if(sec)sec.classList.remove('pop');window.scrollTo(0,y);const f=document.querySelector(`[data-srm="${t.dataset.srm}"]`);if(f)f.focus({preventScroll:true})});

/* ---------- زرّ في الصفحة الرئيسة بعد أن يبدأ الحفظ ---------- */
function homeBtn(){const h=document.querySelector('.home');if(!S.showHf||!h||h.querySelector('.hfhb'))return;
 let out='';BAGS.forEach((b,bi)=>(b.titles||[]).forEach((t,ti)=>{if(!hasMus(t)||!S.hf||!S.hf[t.id])return;const D=hfData(t),s=sum(D);if(!s.learned)return;
  out+=`<button class="rdb hfhb" data-hf="open.${bi}.${ti}"><span><b>حفظ سورة ${t.name}</b><small>${s.due.length?(s.due.length===1?'مقطعٌ':s.due.length===2?'مقطعان':ar(s.due.length)+' '+pl(s.due.length))+' للمراجعة اليوم':'حفظتَ '+ar(s.ay)+' من '+ar(D.ay.length)+' آية'}</small></span><i style="--p:${s.ay/D.ay.length*100}%"></i></button>`}));
 if(!out)return;const r=h.querySelector('.rdb');if(r)r.insertAdjacentHTML('afterend',out);else{const g=h.querySelector('.bags');if(g)g.insertAdjacentHTML('beforebegin',out)}}
const _home=home;home=function(){_home();homeBtn()};
homeBtn();

/* ---------- صفحة الحفظ ---------- */
let CUR=null,OPEN=-1,RST=0;
function hfHome(bi,ti){stop();ROAD=null;const b=BAGS[bi],t=b.titles[ti],D=hfData(t),st=hst(t),s=sum(D),N=D.ay.length,n=dayN();CUR={bi,ti,D};HS=null;RST=0;
 const nxP=s.nx>=0?D.parts[s.nx]:null;const LP=lastP(D),LK=LP>=0?D.parts[LP].tp:-1;if(OPEN<0&&LK>=0)OPEN=LK;
 const state=pi=>{const r=st.p[pi];return !r?'nw':r.d<=n?'du':r.b>=3?'sg':'ln'};
 app.innerHTML=`<section class="scr open pop hfh"><div class="bar"><button class="x" data-bag="${bi}" aria-label="رجوع">›</button><span class="hic" style="--c:${b.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">احفظ سورة ${t.name}</h2><p class="sub">مقطعٌ صغير كلّ يوم… ومراجعةٌ في وقتها</p>
 <div class="hfst"><div class="hfsn2"><b>${ar(s.ay)}</b><span>من ${ar(N)} آية</span></div><div class="slbar hfbar"><i style="width:${s.ay/N*100}%"></i><em style="width:${s.strong/N*100}%"></em></div>
 <p>${s.learned?`ثابتة: ${ar(s.strong)} آية · ${s.due.length?`<b>${s.due.length===1?'مقطعٌ':s.due.length===2?'مقطعان':ar(s.due.length)+' '+pl(s.due.length)} للمراجعة اليوم</b>`:'لا مراجعة اليوم'}`:'ابدأ بالمقطع الأوّل… خمس دقائق تكفي'}</p></div>
 ${LP>=0?`<div class="hflast"><span><small>آخر ما حفظتَ</small><b>الآيات ${pRange(D,LP)}</b><em>${D.tp[LK].h} · ${whenTxt(st.p[LP].d)}</em></span><button data-hf="one.${LP}">راجِعها</button></div>`:''}
 <div class="hftd">
 ${s.due.length?`<button class="cta" data-hf="rev">ابدأ مراجعة اليوم <small>${s.due.length>4?ar(4)+' مقاطع الآن، من '+ar(s.due.length):s.due.length===1?'مقطعٌ واحد':s.due.length===2?'مقطعان':ar(s.due.length)+' مقاطع'}</small></button>`:''}
 ${nxP?`<button class="${s.due.length?'ghost':'cta'}" data-hf="new.${s.nx}">${s.learned?'مقطعٌ جديد':'ابدأ الحفظ'} · الآيات ${pRange(D,s.nx)} <small>${D.tp[nxP.tp].h}</small></button>`:''}
 ${!nxP&&!s.due.length?`<p class="hfdone">أتممتَ حفظ السورة كلّها، ما شاء الله. ستعود إليك المقاطع في مواعيد مراجعتها.</p>`:''}
 ${s.due.length&&nxP?'<p class="hfnote">ابدأ بالمراجعة، ثم الجديد إن بقي عندك وقت.</p>':''}
 </div>
 <h3 class="hfmh">محطّات السورة</h3>
 <div class="hfmap">${D.tp.map((T,k)=>{const ps=T.p.map(state),dn=ps.filter(x=>x!=='nw').length,f=D.ay[T.a[0]];
  return `<div class="hfn${OPEN===k?' open':''}${LK===k?' last':''}" id="hfn${k}"><button class="hfnh" data-hf="tp.${k}"><span class="hfdot" style="--p:${dn/T.p.length*100}%">${ar(k+1)}</span>
  <span class="hfnt"><b>${T.h}</b>${LK===k?'<i class="hflk">هنا وصلتَ</i>':''}<small>الآيات ${tRange(D,k)} · تبدأ: ${f.w.slice(0,2).join(' ')}…</small></span><span class="hfps">${ps.map(x=>`<i class="${x}"></i>`).join('')}</span></button>
  <div class="hfnb">${T.p.map(pi=>{const r=st.p[pi],x=state(pi);return `<div class="hfpr ${x}${pi===LP?' last':''}"><span><b>${pi===LP?'<i class="hflk">آخر ما حفظتَ</i> ':''}الآيات ${pRange(D,pi)}</b><small>${!r?'لم تبدأ بعد':x==='sg'?'ثابتة ✓ · '+whenTxt(r.d):whenTxt(r.d)}</small></span>
   <button data-hf="${!r?'new.'+pi:'one.'+pi}">${!r?'احفظ':'راجِع'}</button></div>`}).join('')}
   ${ps.includes('nw')?`<button class="hfkn" data-hf="kn.${k}">أحفظ هذه المحطّة من قبل… اختبرني فيها</button>`:''}</div></div>`}).join('')}</div>
 <details class="hfhow"><summary>لماذا هذه الطريقة؟</summary>
 <p>كلّ خطوة هنا مأخوذة من أبحاث التعلّم ومن طريقة الحُفّاظ. لا شيء مضمون، لكنّها أنجع من تكرار القراءة وحده:</p>
 <ul>
 <li><b>مقاطع صغيرة (٣–٥ آيات):</b> الذاكرة العاملة تحمل وحداتٍ قليلة في المرّة الواحدة (Cowan، ٢٠٠١).</li>
 <li><b>اقرأ بصوتك:</b> ما يُنطق بصوتٍ مسموع يُحفظ أكثر ممّا يُقرأ بالعين (MacLeod وزملاؤه، ٢٠١٠).</li>
 <li><b>سمّع قبل أن تنظر:</b> محاولة التذكّر ثمّ التحقّق تثبّت الحفظ أكثر من إعادة القراءة. هذا من أقوى ما ثبت في أبحاث التعلّم (Roediger وKarpicke، ٢٠٠٦؛ Dunlosky وزملاؤه، ٢٠١٣).</li>
 <li><b>دليلٌ يتلاشى:</b> الحرف الأوّل من كلّ كلمة، ثمّ أوّل كلمة من الآية، ثمّ لا شيء.</li>
 <li><b>الربط:</b> تُسمّع كلّ آية مع ما قبلها، ويسألك «ما بعدها؟» عند حدود المقاطع والمحطّات، لأنّ الانتقال بين الآيات أكثر موضعٍ يُنسى.</li>
 <li><b>مراجعة متباعدة:</b> يعود إليك المقطع بعد يوم، ثمّ يومين، ثمّ ٤، ثمّ ٧، ثمّ ١٥، ثمّ ٣٠. وإن تعثّرتَ عاد قريبًا (Cepeda وزملاؤه، ٢٠٠٦).</li>
 <li><b>افهم ما تحفظ:</b> المعنى يربط الكلمات ببعضها، فاضغط الكلمات المنقَّط تحتها.</li>
 </ul><p>والأهمّ: الدوام. «أحبُّ الأعمال إلى الله أدومُها وإن قلّ».</p></details>
 ${s.learned?`<button class="hfrst" data-hf="reset">ابدأ الحفظ من جديد</button>`:''}
 </section>`;window.scrollTo(0,0)}

document.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('hftf')&&e.target.open)setTimeout(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:'smooth'}),60)},true);
function tafH(D,a){const T=window.XTAF&&XTAF[D.t.id],A=D.ay[a],x=T&&T[A.n-1];if(!x)return '';return `<details class="hftf"><summary>ما معنى الآية؟</summary><p>${esc(x)}</p><small>التفسير الميسّر — مجمع الملك فهد</small></details>`}
/* ---------- الجلسة ---------- */
let HS=null;
function shuffle2(a){return shuffle(a)}
function learnSteps(D,pi){const P=D.parts[pi],st=[];
 P.a.forEach((a,j)=>{st.push({k:'read',a,pi},{k:'cue',a,pi},{k:'blank',a,pi});if(j>0)st.push({k:'chain',a0:P.a[0],a,pi})});
 const qs=[];if(P.a[0]>0)qs.push(P.a[0]-1);shuffle2(P.a.slice(0,-1)).slice(0,qs.length?2:3).sort((x,y)=>x-y).forEach(a=>qs.push(a));
 qs.forEach(a=>st.push({k:'next',a,pi}));return st}
function revSteps(D,pis){const st=[],r=hst(D.t).p;
 pis.forEach(pi=>{const P=D.parts[pi],b=r[pi].b,m=b<=0?'f':b<=2?'w1':'b';
  if(P.a[0]>0)st.push({k:'next',a:P.a[0]-1,pi,br:1});
  P.a.forEach((a,j)=>st.push({k:'rv',a,pi,m,last:j===P.a.length-1}))});return st}
function startSess(kind,pis){const D=CUR.D;HS={kind,pis,D,i:0,err:{},res:{},tries:{},steps:kind==='learn'?learnSteps(D,pis[0]):revSteps(D,pis)};pis.forEach(p=>HS.err[p]=0);draw()}
const TAGS={read:'اقرأ وافهم',cue:'بالحرف الأوّل',blank:'من ذاكرتك',chain:'اربط',next:'ما بعدها؟',rv:'مراجعة'};
function draw(){const D=HS.D,s=HS.steps[HS.i];if(!s)return fin();
 const tot=HS.steps.length,pct=HS.i/tot*100;let tag=TAGS[s.k],q='',box='',act='',len=0;
 HS.rev=0;HS.cnt=0;HS.ans=null;HS.bv=null;
 if(s.k==='read'){q='اقرأها بصوتك ٣ مرّات وأنت تنظر إليها';box=ayH(D,s.a,'read');len=D.ay[s.a].x.length;
  act=`<div class="zb"><button class="zc" data-hf="cnt"><span>٠</span><small>من ٣</small></button></div><button class="cta" data-hf="go" disabled>التالي</button>`}
 else if(s.k==='cue'||s.k==='blank'||s.k==='rv'){const m=s.k==='cue'?'f':s.k==='blank'?'b':s.m;len=D.ay[s.a].x.length;
  q=s.k==='cue'?'سمّعها من ذاكرتك… الحرف الأوّل من كلّ كلمة دليلُك':s.k==='blank'?'الآن بلا دليل… سمّعها ثمّ تحقّق':m==='f'?'سمّع الآية '+D.ay[s.a].no+' بمساعدة الحرف الأوّل':m==='w1'?'سمّع الآية '+D.ay[s.a].no+'… أمامك أوّل كلمة منها':'سمّع الآية '+D.ay[s.a].no+' من ذاكرتك';
  if(s.k==='rv')tag='مراجعة · الآيات '+pRange(D,s.pi);if(s.re)tag+=' · مرّة ثانية';
  box=ayH(D,s.a,m);act=revAct(m!=='w1'||D.ay[s.a].w.length>1)}
 else if(s.k==='chain'){const P=D.parts[s.pi],from=P.a.indexOf(s.a0),to=P.a.indexOf(s.a),A=P.a.slice(from,to+1);
  q=`سمّع الآيات ${D.ay[s.a0].no}–${D.ay[s.a].no} متّصلةً… أمامك أوّل كلمة من كلّ آية`;if(s.re)tag+=' · مرّة ثانية';
  box=A.map(a=>ayH(D,a,'w1')).join('');len=A.reduce((x,a)=>x+D.ay[a].x.length,0);act=revAct(true)}
 else if(s.k==='next'){const A=D.ay[s.a],nb=D.ay[s.a+1],bridge=A.tp!==nb.tp;tag=bridge?'ربطٌ بين محطّتين':s.br?'ربطٌ بما قبلها':'ما بعدها؟';
  const ew=A.w.length>4?'… '+A.w.slice(-3).join(' '):A.x;q=bridge?`تنتهي محطّة «${D.tp[A.tp].h}» بهذه الآية… فبماذا تبدأ «${D.tp[nb.tp].h}»؟`:'هذه نهاية آية… فما الآية التي بعدها؟';
  box=`<p class="hfa">${ew} <span class="mn">﴿${A.no}﴾</span></p>`;len=60;const o=nextOpts(D,s.a);HS.ans=o;
  act=`<div class="hfop">${o.map((x,j)=>`<button class="op hfo" data-hf="o.${j}">${x.t} …</button>`).join('')}</div><button class="cta" data-hf="go" hidden>التالي</button>`}
 app.innerHTML=`<section class="scr hfs pop"><div class="hft"><button class="x" data-hf="quit" aria-label="خروج">✕</button><div class="hfpb"><i style="width:${pct}%"></i></div><span class="hfc">${ar(HS.i+1)}/${ar(tot)}</span></div>
 <p class="hfk">${tag}</p><h3 class="hfq">${q}</h3>
 <div class="hfbx" style="font-size:${fsOf(len)}px">${box}</div>
 ${s.k==='read'&&typeof GLS!=='undefined'&&GLS[gNorm(D.ay[s.a].x)]?'<p class="gwh">الكلمات المنقَّط تحتها… اضغطها لمعناها</p>':''}
 ${s.k==='read'?tafH(D,s.a):''}
 <div class="hfact">${act}</div></section>`;window.scrollTo(0,0)}
function revAct(word){return `<div class="hfrw" id="hfrw">${word?'<button class="ghost hfw1" data-hf="w1">كلمة كلمة</button>':''}<button class="cta" data-hf="all">أظهر الآية وتحقّق</button></div>
 <div class="hfrt" id="hfrt" hidden><p>كيف كان تسميعك؟</p><div><button class="hfr ok" data-hf="r.1">✓ صحيح</button><button class="hfr no" data-hf="r.0">✗ تعثّرتُ</button></div></div>`}
function nextOpts(D,a){const ok=a+1,st=i=>D.ay[i].w.slice(0,3).join(' '),key=i=>gNorm(st(i)),k0=key(ok),f0=gNorm(D.ay[ok].w[0]);
 const used=new Set([k0]),cand=shuffle(D.ay.map((_,i)=>i).filter(i=>i!==ok&&i!==a)).map(i=>({i,s:(gNorm(D.ay[i].w[0])===f0?0:D.ay[i].tp===D.ay[ok].tp?1:2)+Math.random()*.9})).sort((x,y)=>x.s-y.s);
 const o=[{t:st(ok),ok:1}];for(const c of cand){if(o.length>=3)break;const k=key(c.i);if(used.has(k))continue;used.add(k);o.push({t:st(c.i),ok:0})}return shuffle(o)}
function revealAll(){document.querySelectorAll('.hfbx .hw.h').forEach(w=>{w.classList.remove('h');w.classList.add('rv')});
 const rw=document.getElementById('hfrw'),rt=document.getElementById('hfrt');if(rw)rw.hidden=true;if(rt)rt.hidden=false}
function rate(ok){const s=HS.steps[HS.i],key=s.k+':'+(s.a0!=null?s.a0+'-':'')+s.a;
 if(!ok&&(s.k==='blank'||s.k==='chain'||s.k==='rv'||s.k==='cue')){if(!s.re&&s.k!=='cue')HS.err[s.pi]=(HS.err[s.pi]||0)+1;
  const t=HS.tries[key]=(HS.tries[key]||0)+1;
  if(t<=2&&s.k!=='cue'){const at=Math.min(HS.i+(s.k==='rv'?2:3),HS.steps.length-(HS.kind==='learn'?0:0));
   HS.steps.splice(at,0,{...s,re:1,last:false})}}
 if(s.k==='rv'&&s.last&&!s.re)partDone(s.pi);
 HS.i++;draw()}
function partDone(pi){const r=hst(HS.D.t).p[pi],e=HS.err[pi]||0,n=dayN();
 r.b=e===0?Math.min((r.b||0)+1,GAPS.length-1):e===1?Math.max(r.b||0,0):0;r.d=n+GAPS[r.b];r.w=n;r.t=Date.now();r.n=(r.n||0)+1;r.e=e;HS.res[pi]=r.b;save()}
function fin(){const D=HS.D,st=hst(D.t),n=dayN();let h='',p='';
 if(HS.kind==='learn'){const pi=HS.pis[0];if(!st.p[pi]||st.p[pi].c)st.p[pi]={b:0,d:n+1,w:n,t:Date.now(),n:0,e:HS.err[pi]||0};save();
  const s=sum(D);h='حفظتَ الآيات '+pRange(D,pi);
  p=`${HS.err[pi]?'تعثّرتَ '+ar(HS.err[pi])+(HS.err[pi]===1?' مرّة':' مرّات')+'، وأعدناها لك. هذا جزءٌ من الحفظ لا عيبٌ فيه.':'سمّعتَها كلّها دون تعثّر.'}<br>ستعود إليك غدًا للمراجعة.`;
  HS.mbox=`<div class="m"><b>${ar(s.ay)} من ${ar(D.ay.length)}</b>آيةً حفظتَها من سورة ${D.t.name}</div>`}
 else{const k=Object.keys(HS.res),up=k.filter(pi=>HS.err[pi]===0).length;h='تمّت مراجعة اليوم';
  p=`راجعتَ ${k.length===1?'مقطعًا واحدًا':k.length===2?'مقطعين':ar(k.length)+' '+plA(k.length)}. ${up?'ثبت منها '+ar(up)+'، فتعود بعد مدّةٍ أطول.':''} ${k.length-up?'وما تعثّرتَ فيه يعود قريبًا.':''}`}
 try{dayMark()}catch(e){}
 const s=sum(D),more=s.due.length,nx=s.nx;
 app.innerHTML=`<section class="scr hfs pop"><div class="endc"><span class="big">${FLW}</span><h2>${h}</h2><p>${p}</p>${HS.mbox||''}
 ${more?`<button class="cta" data-hf="rev">راجِع ${more===1?'المقطع الباقي':more===2?'المقطعين الباقيين':ar(Math.min(more,4))+' مقاطع أخرى'}</button>`:''}
 ${!more&&nx>=0&&HS.kind==='rev'?`<button class="cta" data-hf="new.${nx}">مقطعٌ جديد · الآيات ${pRange(D,nx)}</button>`:''}
 <button class="ghost" data-hf="back">إلى محطّات السورة</button></div></section>`;window.scrollTo(0,0)}

/* ---------- الضغطات ---------- */
document.addEventListener('click',e=>{const el=e.target.closest('[data-hf]');if(!el)return;const v=el.dataset.hf,[c,x,y]=v.split('.');
 if(c==='w'){if(el.classList.contains('h')){el.classList.remove('h');el.classList.add('rv','hint')}return}
 if(c==='open'){OPEN=-1;return hfHome(+x,+y)}
 if(!CUR)return;
 if(c==='back'||c==='quit')return hfHome(CUR.bi,CUR.ti);
 if(c==='tp'){const k=+x,n=document.getElementById('hfn'+k),o=!n.classList.contains('open');document.querySelectorAll('.hfn.open').forEach(z=>z.classList.remove('open'));if(o){n.classList.add('open');OPEN=k}else OPEN=-1;return}
 if(c==='new')return startSess('learn',[+x]);
 if(c==='one')return startSess('rev',[+x]);
 if(c==='rev'){const s=sum(CUR.D);if(!s.due.length)return hfHome(CUR.bi,CUR.ti);return startSess('rev',s.due.slice(0,4))}
 if(c==='kn'){const st=hst(CUR.D.t),n=dayN();CUR.D.tp[+x].p.forEach(pi=>{if(!st.p[pi])st.p[pi]={b:1,d:n,w:n,n:0,c:1}});save();toast('ستختبرك الآن في مراجعة اليوم');OPEN=+x;return hfHome(CUR.bi,CUR.ti)}
 if(c==='reset'){if(!RST){RST=1;el.textContent='اضغط مرّة ثانية لمسح تقدّمك في هذه السورة';setTimeout(()=>{RST=0;if(el.isConnected)el.textContent='ابدأ الحفظ من جديد'},4000);return}
  delete S.hf[CUR.D.t.id];save();OPEN=-1;return hfHome(CUR.bi,CUR.ti)}
 if(!HS)return;
 if(c==='cnt'){HS.cnt++;const sp=el.querySelector('span');sp.textContent=ar(Math.min(HS.cnt,3));el.classList.remove('pulse');void el.offsetWidth;el.classList.add('pulse');if(HS.cnt>=3){el.classList.add('done');document.querySelector('[data-hf="go"]').disabled=false}return}
 if(c==='go'){HS.i++;return draw()}
 if(c==='bk')return draw();
 if(c==='bf')return brGo(+x,0);
 if(c==='w1'){const w=document.querySelector('.hfbx .hw.h');if(w){w.classList.remove('h');w.classList.add('rv','hint')}if(!document.querySelector('.hfbx .hw.h'))revealAll();return}
 if(c==='all')return revealAll();
 if(c==='r')return rate(x==='1');
 if(c==='o'){if(HS.done1===HS.i)return;HS.done1=HS.i;const s=HS.steps[HS.i],o=HS.ans,j=+x,ok=o[j].ok;
  document.querySelectorAll('.hfo').forEach((b,k)=>{b.disabled=true;if(o[k].ok)b.classList.add('ok');else if(k===j)b.classList.add('bad');else b.classList.add('dim')});
  if(!ok&&!s.re)HS.err[s.pi]=(HS.err[s.pi]||0)+1;
  const g=document.querySelector('[data-hf="go"]');g.hidden=false;g.textContent='التالي';return}
});
/* ---------- سحبٌ أفقيّ بين الآيات أثناء الحفظ ---------- */
function sesA(){const z=new Set();HS.pis.forEach(pi=>HS.D.parts[pi].a.forEach(a=>z.add(a)));return z}
function nope(){const b=document.querySelector('.hfbx');if(b){b.classList.remove('hfnope');void b.offsetWidth;b.classList.add('hfnope')}}
function drawBr(){const D=HS.D,a=HS.bv,A=D.ay[a],N=D.ay.length,tot=HS.steps.length,c=HS.steps[HS.i];
 app.innerHTML=`<section class="scr hfs hfbr pop"><div class="hft"><button class="x" data-hf="quit" aria-label="خروج">✕</button><div class="hfpb"><i style="width:${HS.i/tot*100}%"></i></div><span class="hfc">${ar(HS.i+1)}/${ar(tot)}</span></div>
 <p class="hfk">تصفّح السورة · خارج مقطعك</p><h3 class="hfq">الآية ${A.no} من ${ar(N)}</h3>
 <div class="hfbx" style="font-size:${fsOf(A.x.length)}px">${ayH(D,a,'read')}</div>
 ${tafH(D,a)}
 <div class="hfact"><div class="hfbn"><button class="ghost" data-hf="bf.0"${a===0?' disabled':''}>أوّل السورة</button><button class="ghost" data-hf="bf.${N-1}"${a===N-1?' disabled':''}>آخر السورة</button></div>
 <button class="cta" data-hf="bk">عُد إلى مقطعك · الآية ${D.ay[c.a].no}</button><p class="hfbh">اسحب يمينًا أو يسارًا لتنتقل بين الآيات</p></div></section>`;window.scrollTo(0,0)}
function brGo(t,d){const N=HS.D.ay.length;if(t<0||t>=N)return nope();if(sesA().has(t)){HS.bv=null;draw()}else{HS.bv=t;drawBr()}
 const b=document.querySelector('.hfbx');if(b&&d)b.classList.add(d>0?'hfin1':'hfin0')}
function hfJump(d){if(!HS||!document.querySelector('.hfs'))return;if(HS.bv!=null)return brGo(HS.bv+d,d);const St=HS.steps,i=HS.i,cur=St[i];if(!cur)return;let j=-1;
 if(d>0){for(let k=i+1;k<St.length;k++)if(St[k].a!==cur.a){j=k;break}}
 else{let i0=i;while(i0>0&&St[i0-1].a===cur.a)i0--;if(i0>0){const pa=St[i0-1].a;j=i0-1;while(j>0&&St[j-1].a===pa)j--}}
 if(j<0){const z=[...sesA()];return brGo(d>0?Math.max(...z)+1:Math.min(...z)-1,d)}
 HS.i=j;draw();const b=document.querySelector('.hfbx');if(b)b.classList.add(d>0?'hfin1':'hfin0')}
let HP=null;
app.addEventListener('touchstart',e=>{if(!HS||!e.target.closest||!e.target.closest('.hfs')||e.target.closest('.hftf,.hfact,.hft'))return HP=null;const t=e.touches[0];HP={x:t.clientX,y:t.clientY}},{passive:true});
app.addEventListener('touchend',e=>{if(!HP)return;const t=e.changedTouches[0],dx=t.clientX-HP.x,dy=t.clientY-HP.y;HP=null;
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4)hfJump(dx>0?1:-1)},{passive:true});
let HM=null;
app.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||!HS||!e.target.closest('.hfs')||e.target.closest('.hftf,.hfact,.hft'))return HM=null;HM={x:e.clientX,y:e.clientY}});
app.addEventListener('pointerup',e=>{if(!HM)return;const dx=e.clientX-HM.x,dy=e.clientY-HM.y;HM=null;
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4){const sl=getSelection&&getSelection();if(sl&&String(sl).length)sl.removeAllRanges();hfJump(dx>0?1:-1)}});
window.HF={hfData,hfHome,sum};
})();


;
/* ==== js/feat/050-story-yusuf.js ==== */
/*STORY-YUSUF*/(function(){
/* قصّة يوسف… مشهدًا مشهدًا (تجربة)
   كلّ مشهد شاشة، وبين المشاهد وقفاتٌ «توقّع» قبل أن تكمل.
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟]. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqStoryYusuf';
const IC={
 stars:'<path d="M70 18a16 16 0 1 0 12 26 13 13 0 1 1-12-26z"/><circle cx="22" cy="20" r="2"/><circle cx="40" cy="12" r="1.6"/><circle cx="14" cy="44" r="1.6"/><circle cx="34" cy="36" r="2.2"/><circle cx="88" cy="62" r="1.6"/><circle cx="56" cy="50" r="1.4"/>',
 well:'<ellipse cx="50" cy="72" rx="30" ry="9"/><path d="M20 72v14c0 5 13 9 30 9s30-4 30-9V72M26 30h48M30 30v42M70 30v42M50 30v26"/><path d="M45 56h10v8H45z"/>',
 shirt:'<path d="M36 18l-18 12 8 14 8-5v44h32V39l8 5 8-14-18-12c-3 6-8 9-14 9s-11-3-14-9z"/>',
 door:'<path d="M28 92V40a22 22 0 0 1 44 0v52zM50 18v74M44 58h-4M60 58h-4"/>',
 bars:'<path d="M20 18h60v74H20zM32 18v74M44 18v74M56 18v74M68 18v74"/>',
 wheat:'<path d="M50 94V20M50 30c-8-2-12 2-12 2s4 6 12 4M50 30c8-2 12 2 12 2s-4 6-12 4M50 46c-8-2-12 2-12 2s4 6 12 4M50 46c8-2 12 2 12 2s-4 6-12 4M50 62c-8-2-12 2-12 2s4 6 12 4M50 62c8-2 12 2 12 2s-4 6-12 4"/>',
 crown:'<path d="M18 72l6-36 16 18 10-26 10 26 16-18 6 36zM18 82h64"/>',
 road:'<path d="M10 90c20-10 30-30 40-40s30-20 40-40"/><circle cx="20" cy="84" r="3"/><circle cx="50" cy="50" r="3"/><circle cx="84" cy="16" r="3"/>',
 sun:'<circle cx="50" cy="50" r="16"/><path d="M50 14v10M50 76v10M14 50h10M76 50h10M25 25l7 7M68 68l7 7M75 25l-7 7M32 68l-7 7"/>'};
const SC=[
 {k:'n',ic:'stars',h:'رؤيا',x:'ليلةٌ عادية… وفتًى صغير يستيقظ من حلمٍ عجيب، فيركض إلى أبيه يعقوب:',v:[4,'يَـٰٓأَبَتِ إِنِّي رَأَيۡتُ أَحَدَ عَشَرَ كَوۡكَبࣰا وَٱلشَّمۡسَ وَٱلۡقَمَرَ رَأَيۡتُهُمۡ لِي سَٰجِدِينَ',1,0]},
 {k:'p',ic:'stars',q:'لو كنتَ مكان أبيه… بماذا تنصحه؟',o:['احكِها لإخوتك','لا تحكِها لإخوتك','انسَها، مجرّد حلم'],a:1,x:'عرف يعقوب أنّ لابنه شأنًا… وخاف عليه من أقرب الناس إليه:',rv:[5,'يَٰبُنَيَّ لَا تَقۡصُصۡ رُءۡيَاكَ عَلَىٰٓ إِخۡوَتِكَ فَيَكِيدُواْ لَكَ كَيۡدًاۖ',1,1]},
 {k:'n',ic:'road',h:'الغَيرة',x:'لكنّ الإخوة كانوا يرون شيئًا آخر:',v:[8,'لَيُوسُفُ وَأَخُوهُ أَحَبُّ إِلَىٰٓ أَبِينَا مِنَّا وَنَحۡنُ عُصۡبَةٌ',1,1]},
 {k:'n',ic:'road',x:'ثمّ صار الكلام خطّة:',v:[9,'ٱقۡتُلُواْ يُوسُفَ أَوِ ٱطۡرَحُوهُ أَرۡضࣰا يَخۡلُ لَكُمۡ وَجۡهُ أَبِيكُمۡ',0,1]},
 {k:'p',ic:'well',q:'ماذا فعلوا به في النهاية؟',o:['قتلوه','ألقوه في البئر','تركوه في الصحراء'],a:1,x:'قال واحدٌ منهم: لا تقتلوه…',rv:[10,'وَأَلۡقُوهُ فِي غَيَٰبَتِ ٱلۡجُبِّ يَلۡتَقِطۡهُ بَعۡضُ ٱلسَّيَّارَةِ',1,1]},
 {k:'n',ic:'well',h:'في قاع البئر',x:'غلامٌ وحده في بئرٍ مظلمة… والذين ألقوه إخوته. وفي تلك الظلمة جاءه ما يثبّته:',v:[15,'وَأَوۡحَيۡنَآ إِلَيۡهِ لَتُنَبِّئَنَّهُم بِأَمۡرِهِمۡ هَٰذَا وَهُمۡ لَا يَشۡعُرُونَ',1,0]},
 {k:'n',ic:'shirt',h:'قميصٌ ودمع',x:'وفي المساء عادوا إلى أبيهم يبكون، ومعهم قصّة الذئب… ودليلٌ مصنوع:',v:[18,'وَجَآءُو عَلَىٰ قَمِيصِهِۦ بِدَمࣲ كَذِبࣲۚ',0,1]},
 {k:'p',ic:'shirt',q:'لم يصدّقهم يعقوب. ماذا قال؟',o:['«فصبرٌ جميل»','«سأعاقبكم»','«لن أكلّمكم أبدًا»'],a:0,x:'لم يصرخ، ولم ييأس:',rv:[18,'فَصَبۡرࣱ جَمِيلࣱۖ وَٱللَّهُ ٱلۡمُسۡتَعَانُ عَلَىٰ مَا تَصِفُونَ',1,0]},
 {k:'n',ic:'road',h:'دراهم معدودة',x:'مرّت قافلة، فأخرجوه من البئر… ثمّ بِيع بلا ثمنٍ يُذكر:',v:[20,'وَشَرَوۡهُ بِثَمَنِۭ بَخۡسࣲ دَرَٰهِمَ مَعۡدُودَةࣲ وَكَانُواْ فِيهِ مِنَ ٱلزَّـٰهِدِينَ',0,0],y:'ووصل إلى مصر… إلى بيت العزيز.'},
 {k:'n',ic:'door',h:'الأبواب المغلّقة',x:'كبر يوسف في ذلك البيت. ثمّ جاء الامتحان الأصعب: امرأة العزيز أغلقت الأبواب ودعته إلى نفسها.'},
 {k:'p',ic:'door',q:'ماذا قال يوسف؟',o:['«معاذ الله»','«أخاف أن يرانا أحد»','سكت ولم يقل شيئًا'],a:0,x:'قالها فورًا:',rv:[23,'وَرَٰوَدَتۡهُ ٱلَّتِي هُوَ فِي بَيۡتِهَا عَن نَّفۡسِهِۦ وَغَلَّقَتِ ٱلۡأَبۡوَٰبَ وَقَالَتۡ هَيۡتَ لَكَۚ قَالَ مَعَاذَ ٱللَّهِۖ',0,1]},
 {k:'n',ic:'bars',h:'السجن أحبّ',x:'ثمّ جاء التهديد صريحًا: إمّا أن يطيع، أو السجن. فاختار:',v:[33,'قَالَ رَبِّ ٱلسِّجۡنُ أَحَبُّ إِلَيَّ مِمَّا يَدۡعُونَنِيٓ إِلَيۡهِۖ',0,1]},
 {k:'n',ic:'bars',h:'صاحبا السجن',x:'في السجن سأله صاحباه عن رؤياهما. وقبل أن يفسّر… بدأ بما هو أهمّ:',v:[39,'يَٰصَٰحِبَيِ ٱلسِّجۡنِ ءَأَرۡبَابࣱ مُّتَفَرِّقُونَ خَيۡرٌ أَمِ ٱللَّهُ ٱلۡوَٰحِدُ ٱلۡقَهَّارُ',0,0],y:'ثمّ طلب من الناجي أن يذكره عند الملك… فنسي. ولبث يوسف في السجن بضع سنين.'},
 {k:'n',ic:'wheat',h:'رؤيا الملك',x:'ثمّ رأى الملك رؤيا حيّرت الجميع:',v:[43,'إِنِّيٓ أَرَىٰ سَبۡعَ بَقَرَٰتࣲ سِمَانࣲ يَأۡكُلُهُنَّ سَبۡعٌ عِجَافࣱ',1,1],y:'وهنا فقط تذكّر الناجي صاحبه في السجن.'},
 {k:'p',ic:'wheat',q:'فسّرها يوسف. ماذا تتوقّع أن تعني؟',o:['سنين خيرٍ ثمّ سنين قحط','حربٌ قادمة','ملكٌ جديد'],a:0,x:'سبع سنين خير، ثمّ سبعٌ شداد… ومعها الحلّ:',rv:[47,'تَزۡرَعُونَ سَبۡعَ سِنِينَ دَأَبࣰا فَمَا حَصَدتُّمۡ فَذَرُوهُ فِي سُنۢبُلِهِۦٓ',1,1]},
 {k:'p',ic:'bars',q:'أرسل الملك يطلبه. ماذا فعل يوسف؟',o:['خرج من السجن فورًا','رفض أن يخرج قبل أن تظهر براءته','طلب مالًا'],a:1,x:'قال لرسول الملك:',rv:[50,'ٱرۡجِعۡ إِلَىٰ رَبِّكَ فَسۡـَٔلۡهُ مَا بَالُ ٱلنِّسۡوَةِ ٱلَّـٰتِي قَطَّعۡنَ أَيۡدِيَهُنَّۚ',1,1]},
 {k:'n',ic:'sun',x:'فسُئلن… وظهر الحقّ على لسان امرأة العزيز نفسها:',v:[51,'ٱلۡـَٰٔنَ حَصۡحَصَ ٱلۡحَقُّ أَنَا۠ رَٰوَدتُّهُۥ عَن نَّفۡسِهِۦ وَإِنَّهُۥ لَمِنَ ٱلصَّـٰدِقِينَ',1,0]},
 {k:'n',ic:'crown',h:'خزائن الأرض',x:'ومن السجن… إلى خزائن مصر كلّها:',v:[56,'وَكَذَٰلِكَ مَكَّنَّا لِيُوسُفَ فِي ٱلۡأَرۡضِ يَتَبَوَّأُ مِنۡهَا حَيۡثُ يَشَآءُۚ',0,1]},
 {k:'n',ic:'wheat',h:'الإخوة من جديد',x:'وجاءت سنوات القحط، وجاء إخوته يطلبون الطعام:',v:[58,'وَجَآءَ إِخۡوَةُ يُوسُفَ فَدَخَلُواْ عَلَيۡهِ فَعَرَفَهُمۡ وَهُمۡ لَهُۥ مُنكِرُونَ',0,0]},
 {k:'n',ic:'stars',h:'أبٌ لا ييأس',x:'وفي البعيد، ابيضّت عينا يعقوب من الحزن… لكنّه قال لأبنائه:',v:[87,'يَٰبَنِيَّ ٱذۡهَبُواْ فَتَحَسَّسُواْ مِن يُوسُفَ وَأَخِيهِ وَلَا تَاْيۡـَٔسُواْ مِن رَّوۡحِ ٱللَّهِۖ',0,1]},
 {k:'n',ic:'crown',x:'وعاد الإخوة إليه منكسرين، فسألهم:',v:[89,'هَلۡ عَلِمۡتُم مَّا فَعَلۡتُم بِيُوسُفَ وَأَخِيهِ',1,1]},
 {k:'n',ic:'crown',x:'فعرفوه أخيرًا:',v:[90,'قَالُوٓاْ أَءِنَّكَ لَأَنتَ يُوسُفُۖ قَالَ أَنَا۠ يُوسُفُ وَهَٰذَآ أَخِيۖ قَدۡ مَنَّ ٱللَّهُ عَلَيۡنَآۖ',0,1]},
 {k:'p',ic:'crown',q:'صار بيده أن ينتقم منهم. ماذا فعل؟',o:['سجنهم','عفا عنهم','طردهم من مصر'],a:1,x:'بلا عتاب:',rv:[92,'لَا تَثۡرِيبَ عَلَيۡكُمُ ٱلۡيَوۡمَۖ يَغۡفِرُ ٱللَّهُ لَكُمۡۖ وَهُوَ أَرۡحَمُ ٱلرَّـٰحِمِينَ',1,0]},
 {k:'n',ic:'sun',h:'تأويل الرؤيا',x:'وارتدّ يعقوب بصيرًا، واجتمعت العائلة كلّها… وتحقّقت الرؤيا التي بدأت بها القصّة:',v:[100,'وَخَرُّواْ لَهُۥ سُجَّدࣰاۖ وَقَالَ يَـٰٓأَبَتِ هَٰذَا تَأۡوِيلُ رُءۡيَٰيَ مِن قَبۡلُ قَدۡ جَعَلَهَا رَبِّي حَقࣰّاۖ',1,1]},
 {k:'e',ic:'road',h:'من البئر… إلى العرش',x:'الصبر والتقوى لا يضيعان، ولو طال الطريق.',q:'بماذا ردّ يعقوب حين جاؤوه بالقميص؟',o:['«فصبرٌ جميل»','«يا ليتني»','«لا عليكم»'],a:0}];

const css=`.sty{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain}
.sty:focus{outline:none}
.sty .sttop{display:grid;grid-template-columns:42px 1fr 42px;align-items:center;gap:10px;width:100%;max-width:520px;margin:0 auto;padding:max(20px,calc(env(safe-area-inset-top) + 8px)) 20px 0}
.sty .stx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.sty .stt{text-align:center;font:700 19px/1.3 "Amiri",serif;color:var(--k-2a241c)}
.sty .stw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:520px;margin:0 auto;padding:12px 24px max(16px,env(safe-area-inset-bottom))}
.stbar{display:flex;gap:3px}.stbar i{flex:1;height:2px;border-radius:2px;background:var(--k-e2d8c4)}.stbar i.on{background:var(--ac)}
.stn{align-self:center;display:flex;align-items:center;gap:10px;margin:10px 0 0;font:600 13px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.stn::before,.stn::after{content:"";width:28px;height:1px;background:var(--k-e2d8c4)}
.stc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;position:relative;scrollbar-width:none;padding:6px 2px}
.stc::-webkit-scrollbar{display:none}
.stin:not(.in){margin:auto 0;display:flex;flex-direction:column;gap:14px;padding:10px 0}
.stin.fw{animation:stfw .45s cubic-bezier(.2,.8,.3,1) both}.stin.bk{animation:stbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes stfw{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes stbk{from{opacity:0;transform:translateY(-28px)}to{opacity:1;transform:none}}
.stic{position:absolute;top:0;left:50%;width:min(52vw,220px);transform:translateX(-50%);opacity:.09;fill:none;stroke:var(--ac);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.sth{margin:0;text-align:center;font:700 30px/1.3 "Amiri",serif;color:var(--ac)}
.stp{margin:0;text-align:center;font:400 19px/1.9 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.stv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,6vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.stv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.stv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.stv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.stk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.stq{margin:0;text-align:center;font:700 clamp(23px,6.4vw,28px)/1.6 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.sty .opts{margin:4px 0 0;padding:0}
.sty .op:disabled{cursor:default}
.sty .rev{margin:0}
.stl{margin:0;text-align:center;font:700 23px/1.8 "Amiri",serif;color:var(--k-2a241c)}
.stend{display:grid;gap:0}
.stnav{display:none!important} .stbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .sty:has(.stend) .stbk{display:none}
.stnav .cta,.stnav .ghost{margin:0}
.stnav .ghost{flex:0 0 34%}.stnav .cta{flex:1}
.stnav .cta.off{opacity:.35}
.stnav [hidden],.stnav[hidden]{display:none!important}
.sthint{margin:8px 0 0;min-height:20px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.sthint.sh{animation:shake .4s}
.stban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.stban:active{transform:scale(.98)}
.stban svg{width:40px;height:40px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.stban span{flex:1}
.stban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.stban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.stban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const icon=k=>`<svg class="stic" viewBox="0 0 100 100" aria-hidden="true">${IC[k]||''}</svg>`;
/* الآية كما في صفحات السور: النصّ العثمانيّ ثمّ رقمها */
const aya=v=>`<p class="stv">${v[2]?'…\u00a0':''}${v[1]}${v[3]?'\u00a0…':''}\u00a0<span class="mn">﴿${ar(v[0])}﴾</span><small>سورة يوسف</small></p>`;
const locked=()=>SC[cur].k!=='n'&&ans[cur]==null;
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-sto="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function body(c,i){
 if(c.k==='n')return `${c.h?`<h3 class="sth">${c.h}</h3>`:''}${c.x?`<p class="stp">${c.x}</p>`:''}${c.v?aya(c.v):''}${c.y?`<p class="stp">${c.y}</p>`:''}`;
 const a=ans[i],E=c.k==='e',res=a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':(E?'ليس هذا… الجواب الصحيح بالأخضر':'ليس هذا… بل:')}</b></div>`;
 if(c.k==='p')return `<span class="stk">توقّع</span><p class="stq">${c.q}</p>${opts(c,i)}${a==null?'':`${res}${c.x?`<p class="stp">${c.x}</p>`:''}${aya(c.rv)}`}`;
 return `<h3 class="sth">${c.h}</h3><p class="stl">${c.x}</p><span class="stk">تذكّر</span><p class="stq">${c.q}</p>${opts(c,i)}${a==null?'':`${res}<div class="stend"><button class="cta" data-stgo>اقرأها من جديد ↺</button><button class="ghost" data-stx>رجوع إلى الحقيبة</button></div>`}`}
function hint(t,shake){const h=ov.querySelector('.sthint');h.textContent=t;h.classList.remove('sh');if(shake){void h.offsetWidth;h.classList.add('sh')}}
function draw(){const c=SC[cur],L=locked();
 ov.querySelector('.stbar').innerHTML=SC.map((_,k)=>`<i class="${k<=cur?'on':''}"></i>`).join('');
 ov.querySelector('.stn').textContent=ar(cur+1)+' / '+ar(SC.length);
 const box=ov.querySelector('.stc');box.innerHTML=icon(c.ic)+`<div class="stin ${dir}">${body(c,cur)}</div>`;box.scrollTop=0;
 const nx=ov.querySelector('.stnx'),pv=ov.querySelector('.stpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||(c.k==='e'&&ans[cur]!=null);ov.querySelector('.stnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?'اختر جوابًا لتكمل':'');
 const s=ld();s.i=cur;if(c.k==='e'&&ans[cur]!=null)s.done=1;sv(s)}
function go(d){if(d>0&&locked()){hint('اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw();}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id==='b12');if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 if(k==='Escape')close();
 else if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
/* هل يمكن للمحتوى أن يتحرّك في هذا الاتجاه؟ (لا نقلب المشهد قبل أن يُقرأ آخره) */
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
/* k: هل كان المحتوى قابلًا للتمرير لحظة بدء السحب؟ حتى لا يقلب سحبٌ واحد المشهدَ بعد أن مرّره إلى آخره */
const edge=()=>{const box=ov.querySelector('.stc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){
 if(Math.abs(dy)>50&&Math.abs(dy)>Math.abs(dx)*1.2){const d=dy<0?1:-1;if(!k[d])go(d)}
 else if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx<0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};dir='fw';
 setAc(null);
 ov=document.createElement('section');ov.className='sty';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','قصّة يوسف');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="sttop"><button class="x stx" data-stx aria-label="إغلاق">✕</button><span class="stt">قصّة يوسف</span><span></span></div>
 <div class="stw"><div class="stbar" aria-hidden="true"></div><span class="stn"></span><div class="stc" aria-live="polite"></div>
 <div class="stnav"><button class="ghost stpv" data-stpv>→ السابق</button><button class="cta stnx" data-stnx>التالي ←</button></div><p class="sthint"></p><button class="stbk" data-stx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchend',e=>{if(!p0)return;const t=e.changedTouches[0];swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0){const dx=e.clientX-m0.x,dy=e.clientY-m0.y,sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dy)>50&&Math.abs(dy)>Math.abs(dx)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{const box=ov.querySelector('.stc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-stx]'))return close();
  if(t.closest('[data-stnx]'))return go(1);
  if(t.closest('[data-stpv]'))return go(-1);
  if(t.closest('[data-stgo]')){ans={};cur=0;dir='fw';const s=ld();s.done=0;sv(s);draw();return}
  const o=t.closest('[data-sto]');if(o&&ans[cur]==null){ans[cur]=+o.dataset.sto;dir='';draw();const b=ov.querySelector('.stc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!=='b12')return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld();
 sub.insertAdjacentHTML('afterend',`<button class="stban" data-story><svg viewBox="0 0 100 100" aria-hidden="true">${IC.stars}</svg><span><b>قصّة يوسف… مشهدًا مشهدًا</b><small>${s.done?'أتممتَها · اقرأها من جديد':ar(SC.length)+' مشهدًا قصيرًا، تتوقّع فيها ماذا حدث'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-story]'))open()});
window.STORY={open,SC};
})();
;
/* ==== js/feat/051-sysback.js ==== */
/*SYSBACK*/(function(){
/* زرّ الرجوع في الهاتف (أندرويد، وسحبة الرجوع في آيفون داخل المتصفّح):
   يفعل ما يفعله زرّ الرجوع الظاهر في الشاشة، خطوةً واحدة كلّ مرّة.
   في الرئيسية لا يُمسك شيئًا، فيخرج الرجوع من التطبيق كالعادة. */
if(!window.history||!history.pushState)return;
try{history.scrollRestoration='manual'}catch(e){}
const vis=e=>!!e&&e.getClientRects().length>0;
function act(){
 const g=document.getElementById('gwp');if(g&&g.classList.contains('s'))return()=>g.classList.remove('s');
 const L=['.mksheet [data-mkshx]','body>.mk [data-mkx]','.hjsheet [data-hjshx]','.mdsheet [data-mdshx]','.bdsheet [data-bdshx]','.uhsheet [data-uhshx]','.azsheet [data-azshx]','.hbsheet [data-hbshx]','body>.hj [data-hjx]','body>.md [data-mdx]','body>.bd [data-bdx]','body>.uh [data-uhx]','body>.az [data-azx]','body>.hb [data-hbx]','body>.sty [data-stx]','[data-pzclose]'];
 for(const s of L){const e=[...document.querySelectorAll(s)].find(vis);if(e)return()=>e.click()}
 const e=[...document.querySelectorAll('#app [aria-label="رجوع"],#app [aria-label="خروج"]')].find(vis);
 return e?()=>e.click():null}
const armed=()=>!!(history.state&&history.state.hqb===1);
let skip=false;
function sync(){try{const need=!!act();
 if(need&&!armed())history.pushState({hqb:1},'');
 else if(!need&&armed()){skip=true;history.back()}}catch(e){}}
addEventListener('popstate',()=>{if(skip){skip=false;return}const f=act();if(f){f();setTimeout(sync,60)}});
document.addEventListener('click',()=>setTimeout(sync,60));
document.addEventListener('keyup',()=>setTimeout(sync,60));
window.SYSBACK={sync};setTimeout(sync,300);
})();
;
/* ==== js/feat/052-sw-register.js ==== */
if('serviceWorker' in navigator){let REG=null;
addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{REG=r}).catch(()=>{}));
/* SW-UPDATE: الصفحة تفتح من المخزن فورًا، والنسخة الجديدة تنزل في الخلفية.
   حين تجهز: إن كان المستخدم ما زال في الرئيسيّة ولم يلمس شيئًا بعد، نعيد الفتح بالنسخة الجديدة؛
   وإلّا يظهر في الرئيسيّة زرّ صغير «نسخةٌ أحدث جاهزة» يحدّث بلمسة. */
/* عند الرجوع إلى التطبيق من الخلفية (الهاتف لا يعيد فتحه): نفحص إن كانت هناك نسخة أحدث */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&REG)REG.update().catch(()=>{})});
(()=>{let touched=false,ready=false;const t=()=>{touched=true};addEventListener('pointerdown',t,{capture:true,once:true});addEventListener('keydown',t,{capture:true,once:true});
 const st=document.createElement('style');st.textContent='#hqupd{position:fixed;z-index:9998;left:50%;transform:translateX(-50%);bottom:calc(18px + env(safe-area-inset-bottom));max-width:calc(100% - 32px);white-space:nowrap;background:#fffaf2;color:var(--ink,#2a241c);border:1px solid rgba(139,94,60,.35);border-radius:14px;padding:10px 18px;font:500 15px "Noto Naskh Arabic",serif;box-shadow:0 6px 24px rgba(60,40,20,.14)}';document.head.appendChild(st);
 const home=()=>!!document.querySelector('#app .scr.home')&&!document.querySelector('body>section[role=dialog]');
 const sync=()=>{const b=document.getElementById('hqupd');if(ready&&home()){if(!b){const x=document.createElement('button');x.id='hqupd';x.type='button';x.textContent='نسخةٌ أحدث جاهزة · اضغط للتحديث';x.onclick=()=>location.reload();document.body.appendChild(x)}}else if(b)b.remove()};
 navigator.serviceWorker.addEventListener('message',e=>{const d=e.data;if(!d||d.t!=='hq-v')return;const me=document.querySelector('meta[name="hq-v"]');
  if(!me||'haqaib-v'+me.content===d.v)return;
  if(!touched&&document.visibilityState==='visible'&&home()){location.reload();return}
  ready=true;sync();const a=document.getElementById('app');if(a)new MutationObserver(sync).observe(a,{childList:true,subtree:true})})})()}

;
/* ==== js/feat/053-seerah-hijra.js ==== */
/*SEERAH-HIJRA*/(function(){
/* طريق الهجرة: من «الرحيق المختوم» (تجربة)
   كلّ محطّة شاشة: خريطةٌ صغيرة تتقدّم عليها القافلة، وتاريخٌ يتقدّم معها، ووقفاتُ «توقّع»، وتذكاراتٌ تُجمع في «حقيبة الهجرة».
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت، ٢٠٠٢)، بصياغتنا.
   s: الصفحة في المطبوع، r: من يعزو إليه الكتابُ الخبرَ.
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟]. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqHijra',HOST='bs',BOOK='الرحيق المختوم';
const A830=[`الأنفال`,30,`وَإِذۡ يَمۡكُرُ بِكَ ٱلَّذِينَ كَفَرُواْ لِيُثۡبِتُوكَ أَوۡ يَقۡتُلُوكَ أَوۡ يُخۡرِجُوكَۚ وَيَمۡكُرُونَ وَيَمۡكُرُ ٱللَّهُۖ وَٱللَّهُ خَيۡرُ ٱلۡمَٰكِرِينَ`,0,0],A369=[`يس`,9,`وَجَعَلۡنَا مِنۢ بَيۡنِ أَيۡدِيهِمۡ سَدࣰّا وَمِنۡ خَلۡفِهِمۡ سَدࣰّا فَأَغۡشَيۡنَٰهُمۡ فَهُمۡ لَا يُبۡصِرُونَ`,0,0],A940=[`التوبة`,40,`لَا تَحۡزَنۡ إِنَّ ٱللَّهَ مَعَنَاۖ`,1,1];
/* الخريطة: الشمال إلى أعلى، والبحر الأحمر إلى اليسار */
const P=[[214,104,'مكّة'],[222,128,'غار ثور'],[218,148,''],[100,148,''],[86,112,''],[90,70,''],[198,40,'قباء'],[222,20,'المدينة']];
const G={
 burd:{n:'البُرد الأخضر',w:'نام فيه عليّ في فراش النبيّ ﷺ ليلة الحصار',s:147,ic:'<path d="M30 20h40l10 14-10 6v42H30V40l-10-6z"/><path d="M40 20c2 6 18 6 20 0"/>'},
 izar:{n:'شِقّ الإزار',w:'سدّ به أبو بكر ثقبًا في غار ثور',s:149,ic:'<path d="M22 30c10-6 46-6 56 0l-6 44c-12 6-32 6-44 0z"/><path d="M50 26v50" stroke-dasharray="4 5"/>'},
 ghanam:{n:'غنم عامر',w:'محت آثار الأقدام عن طريق الغار',s:149,ic:'<ellipse cx="50" cy="52" rx="24" ry="15"/><circle cx="78" cy="44" r="8"/><path d="M36 66v14M48 67v14M60 67v14M68 64v14"/>'},
 nitaq:{n:'النطاقان',w:'شقّت أسماء نطاقها نصفين، فعلّقت بأحدهما الزاد',s:151,ic:'<path d="M18 40c20 10 44 10 64 0M18 58c20 10 44 10 64 0"/><path d="M40 46v20M60 46v20"/>'},
 aman:{n:'كتاب الأمان',w:'كتبه عامر بن فهيرة لسراقة في رقعةٍ من جلد',s:153,ic:'<path d="M28 16h44v68H28z"/><path d="M36 32h28M36 44h28M36 56h18"/><path d="M72 16c6 0 8 4 8 8H72"/>'},
 inaa:{n:'إناء أمّ معبد',w:'امتلأ لبنًا من شاةٍ هزيلة، وتُرك عندها ممتلئًا',s:153,ic:'<path d="M22 38h56l-6 34c-2 8-10 12-22 12s-20-4-22-12z"/><path d="M30 38c4-10 36-10 40 0"/>'},
 raya:{n:'عمامةٌ صارت راية',w:'عقدها أبو بريدة على رمحه بعد أن أسلم',s:154,ic:'<path d="M30 90V12"/><path d="M30 14c14 6 30-6 44 0v30c-14-6-30 6-44 0z"/>'},
 thiyab:{n:'الثياب البيضاء',w:'كسا بها الزبيرُ النبيَّ ﷺ وأبا بكر في الطريق',s:154,ic:'<path d="M36 18l-18 12 8 14 8-5v44h32V39l8 5 8-14-18-12c-3 6-8 9-14 9s-11-3-14-9z"/>'},
 zimam:{n:'زمام الناقة',w:'«خلّوا سبيلها فإنّها مأمورة»',s:156,ic:'<path d="M20 80c10-30 30-50 60-60"/><circle cx="80" cy="20" r="6"/><path d="M20 80l-6 8"/>'}};
const GK=Object.keys(G);
const SC=[
 {m:0,pl:1,h:'من مكّة… إلى المدينة',x:'بعد بيعة العقبة الثانية صار للإسلام وطنٌ ينتظره في يثرب. فأذن النبيّ ﷺ لأصحابه أن يهاجروا إليه.',y:'لم تكن الهجرة سفرًا عاديًّا: كان المهاجر يترك ماله ومصالحه، ويمضي إلى مستقبلٍ لا يدري ما فيه. وكانت قريش تحاول أن تمنع من يخرج.',s:140},
 {m:0,h:'أمّ سلمة',x:'هاجر أبو سلمة قبل بيعة العقبة الكبرى. فلمّا عزم على الخروج بزوجته وابنه، أخذ أهلُ زوجته أمَّ سلمة منه، وأخذ أهلُه ابنَه منها، فمضى إلى المدينة وحده.',y:'وبقيت أمّ سلمة نحو سنة تخرج كلّ صباح إلى الأبطح تبكي حتى المساء، حتى رقّ لها رجلٌ من أهلها، فتركوها تلحق بزوجها، واستردّت ابنها.',s:140,r:'ابن هشام'},
 {m:0,k:'p',q:'استردّت أمّ سلمة ابنها، وخرجت تريد المدينة وليس معها أحد، في رحلةٍ يقدّرها الكتاب بخمسمئة كيلومتر. ماذا تتوقّع أن حدث؟',o:['رجعت إلى مكّة خائفة','رافقها رجلٌ لقيته في الطريق حتى أوصلها','انتظرت قافلةً من المسلمين'],a:1,x:'لقيها عثمان بن طلحة عند التنعيم، فلمّا عرف حالها رافقها حتى أوصلها. ولمّا أشرفا على قباء قال لها: زوجك في هذه القرية، ثم رجع إلى مكّة.',s:140,r:'ابن هشام'},
 {m:0,k:'p',q:'قال المشركون لصُهيب: جئتنا فقيرًا وكثر مالك عندنا، ولن تخرج بنفسك ومالك. ماذا اختار؟',o:['بقي في مكّة ليحفظ ماله','ترك لهم ماله كلّه ومضى','أخذ نصف ماله وهرب'],a:1,x:'ترك لهم ماله ليخلّوا سبيله. فلمّا بلغ النبيَّ ﷺ ذلك قال:',hd:'ربح صهيب، ربح صهيب',s:141,r:'ابن هشام'},
 {m:0,h:'خدعة الأمّ',x:'تواعد عمر بن الخطّاب وعيّاش بن أبي ربيعة وهشام بن العاص على الهجرة معًا، فحُبس هشام، ووصل عمر وعيّاش إلى قباء.',y:'فلحق أبو جهل وأخوه الحارث بعيّاش، وقالا إنّ أمّه نذرت ألّا تمشط رأسها ولا تستظلّ حتى تراه. حذّره عمر، فأبى إلّا أن يرجع، فأعطاه عمر ناقته. وفي الطريق أوثقاه، وأدخلاه مكّة مقيّدًا في وضح النهار.',z:'وبقي أسيرًا مع هشام، حتى قال النبيّ ﷺ بعد هجرته: من لي بعيّاش وهشام؟ فدخل الوليد بن الوليد مكّة مستخفيًا، وتسوّر عليهما الجدار حين أمسى، فقطع قيديهما وحملهما على بعيره إلى المدينة.',s:141,r:'ابن هشام'},
 {m:0,k:'p',q:'خرج المسلمون جماعاتٍ يتبع بعضها بعضًا. وتجهّز أبو بكر للهجرة. فماذا قال له النبيّ ﷺ؟',o:['اسبقني إلى المدينة','تمهّل، فإنّي أرجو أن يُؤذن لي','ابقَ في مكّة لتحمي أهلنا'],a:1,x:'قال له: «على رِسْلك»، فإنّه يرجو أن يُؤذن له. فحبس أبو بكر نفسه ليصحبه، وعلف راحلتين عنده أربعة أشهر.',y:'وبعد شهرين وبضعة أيّام من بيعة العقبة، لم يبقَ في مكّة من المسلمين إلّا النبيّ ﷺ وأبو بكر وعليّ، ومن حبسه المشركون كرهًا.',s:[141,142],r:'صحيح البخاري، وزاد المعاد'},
 {m:0,d:'الخميس ٢٦ صفر · ١٤ من النبوّة',h:'دار الندوة',x:'رأت قريش أصحاب محمّدٍ ﷺ يخرجون بأهلهم وأموالهم إلى الأوس والخزرج، فخافت على دينها، وعلى تجارتها؛ فليثرب موقعٌ مهمّ على طريق التجارة الذي يمرّ بساحل البحر الأحمر من اليمن إلى الشام، ويذكر الكتاب أنّ تجارة أهل مكّة إلى الشام كانت تبلغ نحو ربع مليون دينار ذهبًا في السنة.',y:'فاجتمع زعماء قبائلها في دار الندوة، في أوّل النهار، يوم الخميس ٢٦ صفر من السنة الرابعة عشرة للنبوّة (١٢ سبتمبر ٦٢٢م).',z:'وعلى الباب وقف رجلٌ في هيئة شيخٍ جليل، قال إنّه شيخٌ من أهل نجد، فأدخلوه معهم. يقول الكتاب: كان إبليس.',s:[143,144],r:'رحمة للعالمين، وابن هشام'},
 {m:0,k:'p',q:'اقترح أحدهم أن يُنفى من مكّة، واقترح آخر أن يُسجن حتى يموت. فرفض الشيخ النجديّ الرأيين. على أيّ رأيٍ اتّفقوا؟',o:['أن يتركوه وشأنه','أن يقتله شبّانٌ من كلّ القبائل معًا','أن يعرضوا عليه المُلك'],a:1,x:'قال أبو جهل: تختار كلّ قبيلة شابًّا قويًّا بسيفه، فيضربونه ضربة رجلٍ واحد، فيتفرّق دمه في القبائل، ولا يقدر بنو عبد مناف على حربهم جميعًا. فأقرّوه بالإجماع.',v:A830,s:[144,145,147],r:'ابن هشام'},
 {m:0,h:'خبرٌ من السماء',x:'نزل جبريل عليه السلام بخبر المؤامرة، وبإذن الله لنبيّه ﷺ بالهجرة، وأمره ألّا يبيت تلك الليلة في فراشه.',y:'وفي الظهيرة جاء ﷺ إلى أبي بكر يرتّب معه الرحلة. سأله أبو بكر أن يصحبه، فقال: نعم. ثم رجع إلى بيته ينتظر الليل.',s:146,r:'ابن هشام، وزاد المعاد، وصحيح البخاري'},
 {m:0,h:'أحد عشر على الباب',x:'مع ظلام الليل اجتمع أحد عشر رجلًا من زعماء قريش على باب بيته، منهم أبو جهل وأبو لهب وأميّة بن خلف، ينتظرون أن ينام فيثبوا عليه. وكان موعدهم بعد منتصف الليل.',y:'وفي الداخل، أمر النبيّ ﷺ عليًّا رضي الله عنه أن ينام في فراشه، ويتغطّى ببُرده الحضرميّ الأخضر الذي كان ينام فيه.',g:'burd',s:[146,147],r:'ابن هشام، وزاد المعاد'},
 {m:0,k:'p',q:'البيت محاصر، والرجال مجتمعون على بابه يرصدونه. كيف خرج النبيّ ﷺ؟',o:['من نفقٍ تحت الأرض','خرج من بينهم وهم لا يرونه','انتظر حتى ناموا'],a:1,x:'خرج من بينهم وقد أخذ الله أبصارهم، فوضع على رؤوسهم التراب وهو يتلو:',v:A369,s:148,r:'ابن هشام، وزاد المعاد'},
 {m:0,d:'ليلة ٢٧ صفر · ١٢/١٣ سبتمبر ٦٢٢م',h:'نائمٌ في البُرد',x:'بقي المحاصرون ينتظرون، حتى مرّ بهم رجلٌ لم يكن معهم فأخبرهم أنّه خرج، ووضع التراب على رؤوسهم! نظروا من شقّ الباب فرأوا رجلًا نائمًا في البُرد، فظنّوه هو.',y:'وبقوا كذلك حتى الصباح، فقام عليٌّ من الفراش. سألوه عنه، فقال: لا علم لي به.',s:148,r:'ابن هشام، وزاد المعاد، ورحمة للعالمين'},
 {m:0,k:'p',q:'خرج ﷺ إلى بيت أبي بكر، فخرجا من بابٍ خلفيّ قبل الفجر. وقريش ستبحث أوّلًا في طريق المدينة شمالًا. أيّ طريقٍ سلكا؟',o:['طريق المدينة شمالًا بأقصى سرعة','عكسه تمامًا: جنوبًا نحو اليمن','شرقًا نحو نجد'],a:1,x:'سلكا الطريق المعاكس، جنوبًا نحو اليمن، نحو خمسة أميال، حتى بلغا جبل ثور: جبلٌ عالٍ، وعر الطريق، كثير الحجارة.',s:148,r:'رحمة للعالمين، ومختصر سيرة الرسول لعبد الله النجدي'},
 {k:'mv',f:0,t:1,h:'من مكّة… إلى غار ثور',x:'جنوبًا نحو اليمن، نحو خمسة أميال.'},
 {m:1,h:'إلى الغار',x:'كان الطريق وعرًا كثير الحجارة، فحفيت قدماه ﷺ، فحمله أبو بكر حين بلغا الجبل، حتى انتهى به إلى غارٍ في قمّته.',y:'وأصرّ أبو بكر أن يدخل قبله، وقال: «فإن كان فيه شيء أصابني دونك». كنس الغار، ووجد في جانبه ثقوبًا، فشقّ إزاره وسدّها به، وبقي منها اثنان فسدّهما برجليه.',g:'izar',s:[148,149],r:'رحمة للعالمين، ومختصر سيرة الرسول لعبد الله النجدي، ورزين عن عمر بن الخطّاب'},
 {m:1,k:'p',q:'نام النبيّ ﷺ ورأسه في حِجر أبي بكر، فلُدغت رِجل أبي بكر من أحد الثقوب. ماذا فعل؟',o:['سحب رجله فاستيقظ النبيّ ﷺ','لم يتحرّك حتى لا يوقظه','صرخ من الألم'],a:1,x:'لم يتحرّك، حتى سقطت دموعه على وجه النبيّ ﷺ، فسأله: ما لك؟ قال: «لُدغتُ، فداك أبي وأمّي». فتفل ﷺ، فذهب ما يجده.',s:149,r:'رزين عن عمر بن الخطّاب'},
 {m:1,d:'ليالي الجمعة والسبت والأحد',h:'ثلاث ليال',x:'مكثا في الغار ثلاث ليال. كان عبد الله بن أبي بكر، الشابّ الذكيّ، يبيت عندهما، ثم يعود قبل الفجر فيصبح بين قريش كأنّه نام في مكّة، يسمع ما يدبّرون، ويأتيهما بالخبر مع الظلام.',y:'وكان عامر بن فهيرة مولى أبي بكر يرعى غنمًا قربهما فيسقيهما من لبنها، ثم يسوقها على أثر عبد الله لتمحو آثار قدميه.',g:'ghanam',s:149,r:'صحيح البخاري، وابن هشام، وفتح الباري'},
 {m:1,h:'مئة ناقة',x:'جنّ جنون قريش: ضربوا عليًّا وحبسوه ساعة عند الكعبة. ثم قرعوا باب أبي بكر، فلمّا قالت أسماء إنّها لا تدري أين أبوها، لطمها أبو جهل لطمةً أسقطت قرطها.',y:'ووضعوا الطرق كلّها تحت حراسة مسلّحة، وجعلوا لمن يأتي بهما حيَّين أو ميّتَين مكافأة: مئة ناقة عن كلّ واحدٍ منهما.',st:['١٠٠','ناقة عن كلّ واحد'],s:[149,150],r:'رحمة للعالمين، وابن هشام، وصحيح البخاري'},
 {m:1,k:'p',q:'وصل المطاردون إلى باب الغار نفسه. قال أبو بكر: «يا نبيّ الله، لو أنّ بعضهم طأطأ بصره رآنا». بماذا ردّ عليه؟',o:['«اسكت يا أبا بكر، اثنان الله ثالثهما»','«اخرج إليهم قبل أن يدخلوا»','«لنخرج من الغار الآن»'],a:0,x:'ورجعوا، وما بينهم وبينه إلّا خطواتٌ معدودة. ولم يكن خوف أبي بكر على نفسه؛ فقد رُوي أنّه حين رأى من يتتبّعون الأثر اشتدّ حزنه على النبيّ ﷺ وقال: إن قُتلتُ فإنّما أنا رجلٌ واحد، وإن قُتلتَ أنت هلكت الأمّة. فقال له ﷺ:',v:A940,s:150,r:'صحيح البخاري، ومختصر سيرة الرسول لعبد الله النجدي'},
 {m:1,h:'الدليل',x:'بعد ثلاثة أيّام هدأ الطلب، وتوقّف التفتيش. وكانا قد استأجرا دليلًا ماهرًا بالطرق: عبد الله بن أريقط الليثي.',y:'كان على دين قريش، لكنّهما وثقا به، فسلّماه راحلتيهما، وواعداه عند غار ثور بعد ثلاث ليال.',s:[150,151],r:'صحيح البخاري، وابن هشام'},
 {m:1,k:'p',d:'ليلة الإثنين ١ ربيع الأوّل · ١٦ سبتمبر ٦٢٢م',q:'جاء الدليل بالراحلتين، فقدّم أبو بكر أفضلهما للنبيّ ﷺ. هل أخذها؟',o:['نعم، هديّةً من صاحبه','لا، إلّا بثمنها','لا، وركب مع أبي بكر'],a:1,x:'قال ﷺ: «بالثمن».',s:151,r:'صحيح البخاري، وابن هشام'},
 {m:1,h:'ذات النطاقين',x:'جاءت أسماء بنت أبي بكر بالزاد، ونسيت أن تجعل له ما يُعلَّق به. فشقّت نطاقها نصفين: علّقت الزاد بأحدهما، وشدّت الآخر على وسطها.',y:'فسُمّيت: «ذات النطاقين».',g:'nitaq',s:151,r:'صحيح البخاري، وابن هشام'},
 {k:'mv',f:1,t:3,h:'من غار ثور… إلى الساحل',x:'بعد ثلاث ليالٍ في الغار، أخذ بهم الدليل جنوبًا، ثم غربًا نحو الساحل.'},
 {m:2,h:'طريق الساحل',x:'انطلق الركب: النبيّ ﷺ وأبو بكر وعامر بن فهيرة، وأخذ بهم الدليل على طريق السواحل. اتّجه جنوبًا أوّلًا، ثم غربًا نحو الساحل، ثم شمالًا قرب شاطئ البحر الأحمر، في طريقٍ لا يكاد يسلكه أحد.',y:'ويعدّد ابن إسحاق المواضع التي مرّوا بها: أسفل عسفان، وأسفل أمج، وقُدَيد، والخرّار، وثنيّة المرّة، ولَقْف… والعَرْج، وبطن رئم، حتى قباء.',s:151,r:'ابن هشام'},
 {m:3,h:'ظلّ الصخرة',x:'ساروا ليلتهم ومن الغد حتى انتصف النهار، وخلا الطريق فلا يمرّ فيه أحد، فرأوا صخرةً طويلة لها ظلّ، فنزلوا عندها. سوّى أبو بكر للنبيّ ﷺ مكانًا ينام فيه، ثم خرج يتفقّد ما حوله.',y:'وأقبل راعٍ بغنمه إلى الصخرة يريد منها مثل ما أرادوا، فحلب لهما لبنًا. انتظر أبو بكر حتى استيقظ النبيّ ﷺ، وصبّ على اللبن شيئًا من الماء حتى برد، ثم سقاه.',z:'وكان أبو بكر معروفًا عند الناس، فإذا سأله أحدٌ عمّن معه قال: هذا يهديني الطريق. فيظنّ السائل أنّه يعني طريق السفر، وهو يعني طريق الخير.',s:[151,152],r:'صحيح البخاري'},
 {m:4,h:'سُراقة',x:'في بني مُدلج، قرب رابغ، جاء رجلٌ إلى مجلس سراقة بن مالك فقال: رأيت أشخاصًا على الساحل، أظنّهم محمّدًا وأصحابه.',y:'عرف سراقة أنّهم هم، لكنّه قال: ليسوا هم. ثم قام إلى بيته، وأخرج فرسه خفية، وانطلق في أثرهم. فلمّا دنا منهم عثرت به فرسه فسقط، فاستقسم بالأزلام: أيضرّهم أم لا؟ فخرج ما يكره، فعصاها وركب.',s:[152,153],r:'صحيح البخاري، وزاد المعاد'},
 {m:4,k:'p',q:'اقترب سراقة حتى سمع النبيّ ﷺ يقرأ، وهو لا يلتفت، وأبو بكر يكثر الالتفات. ماذا حدث؟',o:['أمسك بهما وعاد بهما إلى مكّة','غاصت يدا فرسه في الأرض','هربا منه في الرمال'],a:1,x:'غاصت يدا فرسه في الأرض حتى الركبتين، فسقط. فلمّا استوت قائمةً ارتفع من موضع يديها غبارٌ كالدخان. فناداهم سراقة بالأمان فوقفوا، وأخبرهم أنّ قريشًا جعلت فيهما الدية، وبما يريد الناس بهم، وعرض عليهم الزاد فلم يأخذا منه شيئًا، وقال له ﷺ: أَخفِ عنّا.',s:[152,153],r:'صحيح البخاري'},
 {m:4,h:'كتاب الأمان',x:'طلب سراقة أن يُكتب له كتاب أمان، فأمر النبيّ ﷺ عامر بن فهيرة فكتبه له في رقعةٍ من جلد.',y:'ورجع سراقة يقول لكلّ من يطلبهم: قد كفيتكم هذه الناحية. كان في أوّل النهار يطاردهما… وفي آخره يحرسهما.',g:'aman',s:153,r:'صحيح البخاري، وزاد المعاد'},
 {m:5,k:'p',q:'مرّوا بخيمة أمّ معبد الخزاعية. كانت سنة قحط، والغنم بعيدة في المرعى، وفي الخيمة شاةٌ هزيلة لا لبن فيها. ماذا حدث؟',o:['ذبحت لهم الشاة','مسح ﷺ ضرعها ودعا، فامتلأ لبنًا','لم يجدوا شيئًا فمضوا'],a:1,x:'استأذنها، فمسح ضرعها وسمّى الله ودعا، فدرّت. حلب في إناءٍ كبير، فسقاها حتى رويت، وسقى أصحابه، ثم شرب. ثم حلب مرّة أخرى، وترك الإناء ممتلئًا عندها.',y:'عاد زوجها أبو معبد فتعجّب من اللبن، فأخبرته أنّ رجلًا مباركًا مرّ بهم. فقال: أراه والله صاحبَ قريش الذي تطلبه! صِفيه لي. فلمّا وصفته قال: لقد هممتُ أن أصحبه.',g:'inaa',s:[153,154],r:'زاد المعاد'},
 {m:5,h:'صوتٌ في مكّة',x:'تقول أسماء: لم نكن ندري أين توجّه، حتى سمع الناس في مكّة صوتًا لا يرون صاحبه، ينشد أبياتًا عن الرفيقين اللذين نزلا خيمة أمّ معبد… فعرفنا أنّه يتّجه إلى المدينة.',s:154,r:'زاد المعاد'},
 {m:5,h:'رايةٌ وثياب',x:'في الطريق لقيه أبو بُريدة، سيّد قومه، وقد خرج يطلبه طمعًا في جائزة قريش. فلمّا كلّمه النبيّ ﷺ أسلم في مكانه مع سبعين رجلًا من قومه، ونزع عمامته فعقدها على رمحه رايةً.',y:'ولقيه الزبير في ركبٍ من المسلمين عائدين بتجارةٍ من الشام، فكسا النبيّ ﷺ وأبا بكر ثيابًا بيضاء.',g:['raya','thiyab'],s:154,r:'رحمة للعالمين، وصحيح البخاري'},
 {k:'mv',f:3,t:6,d:'الإثنين ٨ ربيع الأوّل · ٢٣ سبتمبر ٦٢٢م',h:'على طريق الساحل… إلى قباء',x:'شمالًا قرب شاطئ البحر الأحمر، حتى هبط بهم الدليل بطن رئم، ثم قدم بهم قباء.'},
 {m:6,k:'p',q:'كان المسلمون في المدينة يخرجون كلّ صباح إلى الحرّة ينتظرونه حتى يردّهم حرّ الظهيرة. وفي أحد الأيّام، بعد أن رجعوا… من رآه أوّلًا؟',o:['رجلٌ من اليهود فوق بناءٍ عالٍ من أبنيتهم','فتاةٌ من الأنصار','أبو أيّوب الأنصاري'],a:0,x:'صعد يهوديٌّ على أُطُمٍ لأمرٍ له، فرآهم بثيابهم البيض يلوح بهم السراب، فصاح بأعلى صوته: يا معشر العرب، هذا جَدُّكم الذي تنتظرون! فهبّ المسلمون إلى سلاحهم يستقبلونه.',s:155,r:'صحيح البخاري'},
 {m:6,k:'p',d:'الإثنين ٨ ربيع الأوّل · ٢٣ سبتمبر ٦٢٢م',q:'نزل ﷺ في قباء، عند بني عمرو بن عوف. وكان من الأنصار من لم يره من قبل. كيف عرفوه من بين الرجلين؟',o:['من ثيابه','حين قام أبو بكر يظلّله بردائه','عرّفهم به الدليل'],a:1,x:'جلس ﷺ صامتًا، وقام أبو بكر يستقبل الناس، فكان من لم يره يحيّي أبا بكر. حتى أصابت الشمسُ النبيَّ ﷺ، فقام أبو بكر يظلّله بردائه… فعرفه الناس.',y:'وكان ﷺ في ذلك اليوم قد أتمّ ثلاثًا وخمسين سنة.',s:[154,155],r:'صحيح البخاري، ورحمة للعالمين'},
 {m:6,h:'أوّل مسجد',x:'أقام ﷺ في قباء أيّامًا، وأسّس مسجد قباء وصلّى فيه، وهو أوّل مسجدٍ أُسّس على التقوى بعد النبوّة.',y:'وأقام عليٌّ في مكّة ثلاثة أيّام يردّ الودائع التي كانت عند النبيّ ﷺ إلى أصحابها، ثم هاجر ماشيًا على قدميه حتى لحق به في قباء.',s:[155,156],r:'ابن هشام، ورحمة للعالمين'},
 {k:'mv',f:6,t:7,d:'الجمعة',h:'من قباء… إلى المدينة',x:'أقام في قباء أربعة أيام، ثم سار يوم الجمعة نحو المدينة.'},
 {m:7,d:'الجمعة',h:'الجمعة الأولى',x:'يوم الجمعة ركب ﷺ وأبو بكر خلفه، وأرسل إلى أخواله بني النجّار فجاؤوا متقلّدين سيوفهم. وأدركته الجمعة في بني سالم بن عوف، فصلّى بهم الجمعة في المسجد الذي في بطن الوادي، وكانوا مئة رجل.',y:'ثم دخل المدينة. ومن ذلك اليوم سُمّيت يثرب: «مدينة الرسول» ﷺ، واختُصر الاسم إلى «المدينة».',st:['١٠٠','رجل في أوّل جمعة'],s:156,r:'صحيح البخاري، وزاد المعاد'},
 {m:7,k:'p',q:'كلّما مرّ بدارٍ من دور الأنصار أمسك أهلها بزمام ناقته: انزل عندنا! بماذا كان يجيبهم؟',o:['«خلّوا سبيلها فإنّها مأمورة»','نزل عند أوّل من دعاه','اختار أقربهم إلى المسجد'],a:0,x:'سارت حتى بركت في موضع المسجد النبويّ اليوم، ثم قامت ومشت قليلًا، ثم رجعت فبركت في مكانها الأوّل، في بني النجّار، أخواله ﷺ.',g:'zimam',s:[156,157],r:'رحمة للعالمين، وزاد المعاد'},
 {m:7,h:'المرء مع رحله',x:'تسابق الناس يدعونه إلى بيوتهم، فبادر أبو أيّوب الأنصاريّ فحمل رحله إلى داره، فقال ﷺ:',hd:'المرء مع رحله',y:'وأخذ أسعد بن زرارة بزمام ناقته فكانت عنده. وبعد أيّام لحقت به زوجته سودة، وابنتاه فاطمة وأمّ كلثوم، وأسامة بن زيد، وأمّ أيمن، وجاء عبد الله بن أبي بكر بأهل أبيه، ومنهم عائشة.',s:157,r:'رحمة للعالمين، وزاد المعاد، وصحيح البخاري'},
 {m:7,h:'حبُّ المدينة',x:'أصابت الحمّى أبا بكر وبلالًا بعد وصولهم، وكان بلال يحنّ في أبياته إلى وادٍ ومياهٍ كان يعرفها. فلمّا أخبرت عائشةُ النبيَّ ﷺ دعا:',hd:'اللهمّ حبّب إلينا المدينة كحبّنا مكّة أو أشدّ حبًّا',y:'ودعا أن يصحّحها الله ويبارك في صاعها ومدّها، وأن ينقل حمّاها إلى الجحفة. وبهذا يختم الكتاب الدور المكّيّ من السيرة.',s:157,r:'صحيح البخاري'},
 {m:7,k:'o',h:'رتّب الرحلة',q:'اضغط المحطّات بترتيبها، من الأولى إلى الأخيرة:',o:['دار الندوة','غار ثور','ذات النطاقين','سراقة','خيمة أمّ معبد','قباء','الجمعة في بني سالم']},
 {m:7,k:'e',h:'من مكّة… إلى المدينة'}];

const PARTS=[[1,'هجرة الصحابة','بدأ الصحابة يهاجرون، ولم يكن الخروج سهلًا:'],
 [6,'مؤامرة قريش','خرج الصحابة إلى المدينة… فماذا فعلت قريش؟'],
 [10,'الخروج من مكّة','قريشٌ على الباب، والإذن بالهجرة قد نزل:'],
 [13,'في غار ثور','خرجا من مكّة قبل الفجر:'],
 [22,'طريق الساحل','هدأ الطلب، وجاء الدليل بالراحلتين:'],
 [31,'قباء','بعد الطريق الطويل على الساحل:'],
 [35,'المدينة','وجاء يوم الجمعة:']];
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="hjparts">${PARTS.map((p,k)=>`<li><b>${ar(k+1)}</b>${p[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="hjbr">${p[2]}</p>`:''};
const css=`.hj .hjgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.hj .hjgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.hj .hjgwh{margin:14px 0 0}
.hj{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#c4486f;--acr:196,72,111}
.hj:focus{outline:none}
.hj .hjtop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.hj .hjx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.hjt{text-align:center;font:700 19px/1.3 "Amiri",serif}
.hjpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.hjpt:empty{display:none}
.hjbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.hjbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.hjparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.hjparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.hjparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.hjbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.hjbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.hjbagb.bump{animation:hjbump .5s}
@keyframes hjbump{40%{transform:scale(1.15)}}
.hjw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.hjmap{position:relative;margin:2px 0}
.hjmap svg{direction:ltr;display:block;width:100%;height:auto;max-height:42vh;margin:0 auto}
.hjmap .rt{fill:none;stroke:var(--k-cdbb9c);stroke-width:2;stroke-dasharray:3 5;stroke-linecap:round}
.hjmap .dn{fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round}
.hjmap .pt{fill:var(--k-f5efe3);stroke:var(--k-b9a687);stroke-width:1.5}.hjmap .pt.on{fill:var(--ac);stroke:var(--ac)}
.hjmap .lb{font:600 11px "Noto Naskh Arabic",serif;fill:var(--k-8a7d68)}
.hjmap .sea{font:500 10px "Noto Naskh Arabic",serif;fill:#9fb3bf}
.hjmap .wv{fill:none;stroke:#bccbd3;stroke-width:1.2;stroke-linecap:round}
.hjmap .me circle{fill:var(--ac)}.hjmap .me .rg{fill:none;stroke:var(--ac);stroke-width:1.5;opacity:.5;transform-box:fill-box;transform-origin:center;animation:hjrg 1.8s infinite}
@keyframes hjrg{from{transform:scale(.6);opacity:.7}to{transform:scale(1.8);opacity:0}}
.hjmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.hjd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.hjd:empty{visibility:hidden}
.hjn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.hjbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.hjbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.hjc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.hjc::-webkit-scrollbar{display:none}
.hjin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.hj .hjc{touch-action:pan-y}.hjin.drag{transition:none}.hjin.snap{transition:transform .2s}
.hjin.fw{animation:hjfw .45s cubic-bezier(.2,.8,.3,1) both}.hjin.bk{animation:hjbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes hjfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes hjbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.hjh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.hjp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.hjp.sm{font-size:16px;color:var(--k-5a4f40)}
.hjnote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.hjv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.hjv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.hjv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.hjv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.hjhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.hjst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.hjst b{font:700 40px/1 "Amiri",serif}.hjst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.hjq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.hj .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.hj .op{margin:0}.hj .op:disabled{cursor:default}
.hj .rev{margin:0}
.hjsrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.hjsrc span{border:0!important}.hjsrc button,.hjsrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.hjsrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.hjsrc small[hidden]{display:none}
.hjg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:hjgin .6s cubic-bezier(.2,.8,.3,1) both}
.hjg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hjg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.hjg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes hjgin{from{opacity:0;transform:scale(.85)}}
.hjord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.hjord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.hjord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.hjord button.bad{animation:shake .4s;border-color:#e08a8a}
.hjord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.hjend{display:grid;gap:10px}.hjend .cta,.hjend .ghost{margin:0}
.hjstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.hjstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.hjstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.hjstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjnav{display:none!important} .hjbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .hj:has(.hjend) .hjbk{display:none}
.hjnav .cta,.hjnav .ghost{margin:0}
.hjnav .ghost{flex:0 0 34%}.hjnav .cta{flex:1}
.hjnav .cta.off{opacity:.35}
.hjnav [hidden],.hjnav[hidden]{display:none!important}
.hjhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.hjhint.sh{animation:shake .4s}.hjhint:empty{display:none}
.hjsheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:hjfade .25s both}
@keyframes hjfade{from{opacity:0}}
.hjsheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:hjup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes hjup{from{transform:translateY(40px)}}
.hjsheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.hjsheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjitems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.hjitem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.hjitem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hjitem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.hjitem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjitem.lk{opacity:.45}.hjitem.lk svg{stroke:var(--k-b9a687)}
.hjsheet .ghost{margin-top:14px}
.hjban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.hjban:active{transform:scale(.98)}
.hjban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hjban span{flex:1}
.hjban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.hjban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
@media (max-height:640px){.hjmap svg{max-height:36vh}.hjh{font-size:25px}.hjp{font-size:17.5px;line-height:1.85}.hjin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
/* الطريق كلّه منحنًى واحد يمرّ بالمحطّات */
const rpath=n=>P.slice(0,n+1).map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ');
function mapSvg(){return `<svg viewBox="0 0 300 160" aria-hidden="true">
 <path class="wv" d="M30 40q6-4 12 0t12 0M26 76q6-4 12 0t12 0M32 112q6-4 12 0t12 0M28 146q6-4 12 0t12 0"/>
 <text class="sea" x="12" y="94" text-anchor="middle" transform="rotate(-90 12 94)">البحر الأحمر</text>
 <path class="rt" d="${rpath(P.length-1)}"/><path class="dn" d="${rpath(P.length-1)}"/>
 ${P.map((p,i)=>p[2]?`<circle class="pt" data-p="${i}" cx="${p[0]}" cy="${p[1]}" r="4"/>${p[2]?`<text class="lb" x="${i===6?p[0]:p[0]+(i===1?-10:10)}" y="${i===6?p[1]+20:p[1]+4}" text-anchor="${i===6?'middle':i===1?'end':'start'}">${p[2]}</text>`:''}`:'').join('')}
 <g class="me"><circle class="rg" cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="5.5"/></g></svg>`}
function mapRun(box,c){const svg=box.querySelector('.hjmapc svg');if(!svg)return;const dn=svg.querySelector('.dn'),me=svg.querySelector('.me'),T=dn.getTotalLength();
 const at=k=>{let L=0;for(let i=1;i<=k;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L};
 const a=at(c.f),b=at(c.t);dn.style.strokeDasharray=T;
 const put=l=>{dn.style.strokeDashoffset=T-l;const q=dn.getPointAtLength(l);me.setAttribute('transform',`translate(${q.x} ${q.y})`)};
 svg.querySelectorAll('.pt').forEach(e=>e.classList.toggle('on',+e.dataset.p<=c.f));
 put(a);if(matchMedia('(prefers-reduced-motion: reduce)').matches){put(b);svg.querySelectorAll('.pt').forEach(e=>e.classList.toggle('on',+e.dataset.p<=c.t));return}
 const t0=performance.now()+350,D=1700;const step=t=>{if(!svg.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/D)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;put(a+(b-a)*e);
  if(u>=1)svg.querySelectorAll('.pt').forEach(x=>x.classList.toggle('on',+x.dataset.p<=c.t));else requestAnimationFrame(step)};requestAnimationFrame(step)}
const dateAt=i=>{for(let k=i;k>=0;k--)if(SC[k].d)return SC[k].d;return ''};
const aya=v=>`<p class="hjv">${v[3]?'… ':''}${v[2]}${v[4]?' …':''} <span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('hijra',gl(c)):gl(c).map(k=>`<div class="hjg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.hjbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-hjo="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["الأبطح", "الأبطح", "مَسيلُ وادي مكّة", "النهاية لابن الأثير ١/ ١٣٤"], ["التنعيم", "التنعيم", "موضعٌ بمكة في الحِلّ بين مكة وسَرِف، يُحرِم منه المكّيون بالعمرة", "معجم البلدان لياقوت ٢/ ٤٩"], ["على رِسْلك", "على رِسْلك", "تمهَّلْ واتَّئِدْ", "النهاية لابن الأثير ٢/ ٢٢٢"], ["راحلتين", "راحلتين", "بعيرين قويَّين على الأسفار والأحمال", "النهاية لابن الأثير ٢/ ٢٠٩"], ["دار الندوة", "دار الندوة", "دارٌ بمكة كانت قريش تجتمع فيها وتتشاور", "النهاية لابن الأثير ٥/ ٣٧"], ["تسوّر", "تسوّر", "علا الجدارَ", "النهاية لابن الأثير ٢/ ٤٢٠"], ["بُرده", "بُرده", "نوعٌ من الثياب", "مختار الصحاح للرازي، ص٣٢"], ["حفيت", "حفيت", "رقّت قدماه من كثرة المشي", "مختار الصحاح للرازي، ص٧٧"], ["إزاره", "إزاره", "ثوبُه المعروف، وهو المِلْحَفة", "لسان العرب لابن منظور ٤/ ١٦"], ["حِجر", "حِجر", "الحِضْن", "النهاية لابن الأثير ١/ ٣٤٢"], ["الأزلام", "الأزلام", "قِداحٌ كُتب عليها في الجاهلية: افعلْ، لا تفعلْ", "النهاية لابن الأثير ٢/ ٣١١"], ["نطاقها", "نطاقها", "ما تشدّ به المرأة وسطها فوق ثوبها", "النهاية لابن الأثير ٥/ ٧٥"], ["أُطُمٍ", "أُطُم", "بناءٌ مرتفع كالحِصن", "النهاية لابن الأثير ١/ ٥٤"], ["جَدُّكم", "جَدُّكم", "حظُّكم وسعادتكم", "النهاية لابن الأثير ١/ ٢٤٤"], ["الحرّة", "الحرّة", "أرضٌ بظاهر المدينة ذاتُ حجارة سود كثيرة", "النهاية لابن الأثير ١/ ٣٦٥"], ["السراب", "السراب", "ما يُرى نصفَ النهار كأنه ماء", "مختار الصحاح للرازي، ص١٤٥"], ["زمام", "زمام", "ما تُقاد به الناقة", "النهاية لابن الأثير ٢/ ٣١٤"], ["رحله", "رحله", "مسكن الرجل وما يستصحبه من الأثاث", "مختار الصحاح للرازي، ص١٢٠"], ["صاعها ومدّها", "الصاع والمدّ", "مكيالان؛ الصاع يسع أربعة أمداد", "النهاية لابن الأثير ٣/ ٦٠"], ["الجحفة", "الجحفة", "كانت قرية كبيرة على طريق المدينة من مكة، وهي ميقات أهل مصر والشام", "معجم البلدان لياقوت ٢/ ١١١"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.hjp,.hjhd,.hjq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='hjgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="hjp">${c.y}</p>`:''}${c.z?`<p class="hjp sm">${c.z}</p>`:''}${c.n?`<p class="hjnote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="hjh">${c.h}</h3><p class="hjp">${c.x}</p>${c.hd?`<p class="hjhd">«${c.hd}»</p>`:''}${c.st?`<div class="hjst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="hjp sm">تمرّ الرحلة بسبعة أقسام، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;
 if(c.k==='mv')return `${br}<span class="hjk">على الطريق</span><h3 class="hjh">${c.h}</h3><div class="hjmap hjmapc">${mapSvg()}</div><p class="hjp">${c.x}</p>`;
 if(c.k==='p'){const a=ans[i];return `${br}<span class="hjk">توقّع</span><p class="hjq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="hjp">${c.x}</p>${c.hd?`<p class="hjhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="hjh">${c.h}</h3><p class="hjq">${c.q}</p><div class="hjord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-hjord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="hjh">${c.h}</h3><p class="hjp">من ليلة ٢٧ صفر إلى يوم الإثنين ٨ ربيع الأوّل: ثلاث ليالٍ في الغار، ثم طريقٌ طويل على الساحل… حتى قباء، ثم المدينة.</p>
 <div class="hjstats"><div><b>٣</b><span>ليالٍ في غار ثور</span></div><div><b>١٠٠</b><span>ناقة جائزة قريش عن كلّ واحد</span></div><div><b>٤</b><span>أيّام في قباء</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="hjnote">كلّ ما في هذه الرحلة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص١٤٠–١٥٧، بصياغتنا.</p>
 <div class="hjend"><button class="ghost" data-hjbag>افتح حقيبة الهجرة</button><button class="cta" data-hjagain>سافر معها من جديد ↺</button><button class="ghost" data-hjx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.hjhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.hjbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=partAt(cur);ov.querySelector('.hjpt').textContent=k<0?'':ar(k+1)+' · '+PARTS[k][1]}
 ov.querySelector('.hjd').textContent=dateAt(cur);
 ov.querySelector('.hjn').textContent=ar(cur+1)+' / '+ar(SC.length);ov.querySelector('.hjbar i').style.width=((cur+1)/SC.length*100)+'%';
 const box=ov.querySelector('.hjc');box.innerHTML=`<div class="hjin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;if(c.k==='mv')mapRun(box,c);
 if(!c.k)give(c);bagCount();
 const nx=ov.querySelector('.hjnx'),pv=ov.querySelector('.hjpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.hjnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('hijra',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='hjsheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة الهجرة"><h3>حقيبة الهجرة</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من الطريق'}</p>
 <div class="hjitems">${GK.map(k=>/*SHOWALL*/true?`<div class="hjitem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="hjitem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-hjshx>متابعة الطريق</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.hjsheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('hjgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.hjc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.hjsheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='hj';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','طريق الهجرة');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="hjtop"><button class="x hjx" data-hjx aria-label="إغلاق">✕</button><span class="hjt">طريق الهجرة<small class="hjpt"></small></span><button class="hjbagb" data-hjbag aria-label="حقيبة الهجرة">${BAGI}<span></span></button></div>
 <div class="hjw"><div class="hjmeta"><span class="hjd"></span><span class="hjn"></span></div><div class="hjbar"><i></i></div><div class="hjc" aria-live="polite"></div>
 <div class="hjnav"><button class="ghost hjpv" data-hjpv>→ السابق</button><button class="cta hjnx" data-hjnx>التالي ←</button></div><p class="hjhint"></p><button class="hjbk" data-hjx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.hjsheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.hjin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.hjin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.hjsheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,mdrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(mdrag){mdrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.hjsheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;mdrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>mdrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.hjsheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.hjc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.hjgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.hjsheet');
  if(sh){if(t.closest('[data-hjshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-hjx]'))return close();
  if(t.closest('[data-hjbag]'))return sheet();
  if(t.closest('[data-hjnx]'))return go(1);
  if(t.closest('[data-hjpv]'))return go(-1);
  if(t.closest('[data-hjagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-hjsrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-hjo]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.hjo;give(SC[cur]);dir='';draw();const b=ov.querySelector('.hjc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-hjord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.hjord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.hjc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 sub.insertAdjacentHTML('afterend',`<button class="hjban" data-hijra><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 80c18-6 22-26 40-30s26-24 32-36"/><circle cx="14" cy="80" r="4"/><circle cx="86" cy="14" r="4"/><path d="M54 50l-4-6"/></svg><span><b>طريق الهجرة</b><small>${s.done?'وصلتَ المدينة · سافر معها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'من مكّة إلى المدينة، محطّةً محطّة'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-hijra]'))open()});
window.HIJRA={open,SC,G};
})();
;
/* ==== js/feat/054-seerah-madina.js ==== */
/*SEERAH-MADINA*/(function(){
/* الحياة في المدينة: من «الرحيق المختوم» (تجربة)
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت)، ص١٥٨–١٧٤، بصياغتنا.
   s: الصفحة في المطبوع، r: من يعزو إليه الكتابُ الخبرَ.
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟]. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqMadina',HOST='bs',BOOK='الرحيق المختوم';
const A622=[`الجمعة`,2,`هُوَ ٱلَّذِي بَعَثَ فِي ٱلۡأُمِّيِّـۧنَ رَسُولࣰا مِّنۡهُمۡ يَتۡلُواْ عَلَيۡهِمۡ ءَايَٰتِهِۦ وَيُزَكِّيهِمۡ وَيُعَلِّمُهُمُ ٱلۡكِتَٰبَ وَٱلۡحِكۡمَةَ`,0,1],A875=[`الأنفال`,75,`وَأُوْلُواْ ٱلۡأَرۡحَامِ بَعۡضُهُمۡ أَوۡلَىٰ بِبَعۡضࣲ`,1,1];
const G={
 labin:{n:'لَبِنة',w:'كان ﷺ ينقل اللَّبِن بنفسه في بناء المسجد',s:166,ic:'<path d="M18 40l40-12 24 12-40 12z"/><path d="M18 40v18l24 12V52M82 40v18L42 70"/>'},
 jarid:{n:'جريد النخل',w:'منه سقف المسجد، وأعمدته من الجذوع',s:166,ic:'<path d="M50 90V20"/><path d="M50 30c-10-8-22-8-32-2M50 30c10-8 22-8 32-2M50 46c-10-8-22-8-32-2M50 46c10-8 22-8 32-2M50 62c-8-6-18-6-26-2M50 62c8-6 18-6 26-2"/>'},
 aqit:{n:'أقِطٌ وسمن',w:'أوّل ما رجع به عبد الرحمن من السوق',s:168,ic:'<path d="M24 46h52l-4 30c-1 6-8 10-22 10s-21-4-22-10z"/><path d="M30 46c2-10 38-10 40 0"/><circle cx="50" cy="30" r="6"/>'},
 nawat:{n:'نواةٌ من ذهب',w:'مهرُ عبد الرحمن حين تزوّج',s:168,ic:'<ellipse cx="50" cy="52" rx="16" ry="26"/><path d="M50 30c-4 14-4 30 0 44"/>'},
 thamar:{n:'ثمر النخل',w:'«تكفوننا المؤونة، ونَشركُكم في الثمرة»',s:168,ic:'<path d="M50 14v22"/><circle cx="40" cy="50" r="8"/><circle cx="60" cy="50" r="8"/><circle cx="50" cy="66" r="8"/><circle cx="34" cy="68" r="7"/><circle cx="66" cy="68" r="7"/>'},
 sahifa:{n:'الصحيفة',w:'ميثاقٌ جعل المؤمنين «أمّةً واحدةً من دون الناس»',s:168,ic:'<path d="M28 16h44v68H28z"/><path d="M36 30h28M36 42h28M36 54h28M36 66h16"/>'},
 tamra:{n:'شِقّ تمرة',w:'«اتّقوا النار ولو بشقّ تمرة»',s:171,ic:'<path d="M50 18c16 0 24 16 24 32S66 82 50 82"/><path d="M50 18c-16 0-24 16-24 32s8 32 24 32" stroke-dasharray="4 5"/><path d="M50 18v64"/>'}};
const GK=Object.keys(G);
const SC=[
 {pl:1,h:'الحياة في المدينة',x:'وصل النبيّ ﷺ إلى المدينة، وصار المسلمون لأوّل مرّةٍ أصحابَ أمرهم. فبدأ بناءُ مجتمعٍ جديد.',y:'يقسم الكتاب العهد المدنيّ ثلاث مراحل، آخرها تمتدّ إلى وفاته ﷺ في ربيع الأوّل سنة ١١ من الهجرة. وهذه القصّة من أوّل المرحلة الأولى.',s:158},
 {h:'ليست فرارًا فقط',x:'لم تكن الهجرة خلاصًا من الأذى والسخرية فحسب، بل تعاونًا على إقامة مجتمعٍ جديد في بلدٍ آمن. فصار على كلّ مسلمٍ قادرٍ أن يسهم في بنائه.',y:'وكان النبيّ ﷺ إمامَ هذا البناء وقائدَه. وكان أمامه في المدينة ثلاثة أصنافٍ من الناس، لكلّ صنفٍ مسائله: أصحابه، والمشركون من قبائل المدينة، واليهود.',s:160},
 {k:'p',q:'في مكّة كان المسلمون متفرّقين مقهورين، والأمر بيد أعدائهم. فما الذي تغيّر في المدينة؟',o:['بقوا تحت سلطان غيرهم','صار أمرهم بأيديهم منذ أوّل يوم','رجعوا إلى مكّة بعد قليل'],a:1,x:'صار أمرهم بأيديهم منذ أوّل يوم، فجاء وقت مسائل العمران والمعيشة والسياسة والسلم والحرب والحلال والحرام.',y:'وبناء مجتمعٍ كهذا لا يتمّ في يومٍ ولا شهرٍ ولا سنة، بل يتكامل شيئًا فشيئًا: الله يشرّع، والنبيّ ﷺ ينفّذ ويعلّم ويربّي.',v:A622,s:[160,161]},
 {h:'أنصارٌ ومهاجرون',x:'كان المسلمون قسمين: الأنصار في أرضهم وديارهم وأموالهم، وبينهم عداءٌ قديم. والمهاجرون نجوا بأنفسهم، بلا مأوى ولا عملٍ ولا مال، وعددهم يزيد يومًا بعد يوم.',y:'ولم تكن المدينة غنيّة، فاهتزّ ميزانها الاقتصاديّ. وفي هذه الساعة الحرجة فرض أعداء الإسلام عليها شبه مقاطعة، فقلّ ما يرد إليها.',s:161},
 {h:'تاجٌ لم يكتمل',x:'ومن مشركي قبائل المدينة من كان متردّدًا ثم أسلم بعد مدّةٍ قصيرة. ومنهم من أخفى عداوةً شديدة، وعلى رأسهم عبد الله بن أُبيّ.',y:'كانت الأوس والخزرج قد اجتمعتا على سيادته بعد حرب بُعاث، ونظموا له الخَرَز ليتوّجوه ملكًا. فجاء النبيّ ﷺ وانصرف قومه إليه، فرأى أنّه سلبه ملكه.',z:'ثم أظهر الإسلام بعد بدر، وبقي يُبطن الكفر ويكيد للمسلمين.',s:162},
 {h:'ثلاث قبائل',x:'وكان في يثرب ثلاث قبائل مشهورة من اليهود: بنو قينقاع، حلفاء الخزرج، وديارهم داخل المدينة. وبنو النضير وبنو قريظة، حلفاء الأوس، وديارهم في ضواحيها.',y:'وكانت بأيديهم تجارة الحبوب والتمر والخمر والثياب. ويذكر الكتاب أنّهم شاركوا في حرب بعاث، كلٌّ مع حلفائه.',s:[162,163]},
 {k:'p',q:'لمّا نزل النبيّ ﷺ قباء، ذهب إليه حُييّ بن أخطب وأخوه أبو ياسر في الغَلَس، ولم يرجعا إلّا مع الغروب. فسأل أبو ياسر أخاه: أهو هو؟ فبماذا أجاب؟',o:['لا، ليس هو','نعم والله','لا أدري بعد'],a:1,x:'تروي ابنته صفيّة أنّهما رجعا متعبَين مهمومَين، لم يلتفت إليها أحدهما. وسمعت عمّها يسأل: أتعرفه وتُثبته؟ قال: نعم. قال: فما في نفسك منه؟ قال:',hd:'عداوته والله ما بقيت',s:164,r:'ابن هشام'},
 {h:'عبد الله بن سلام',x:'كان حَبرًا من كبار علماء اليهود. لمّا سمع بمقدم النبيّ ﷺ في بني النجّار جاءه مسرعًا، فسأله أسئلةً لا يعلمها إلّا نبيّ، فلمّا سمع جوابه آمن في ساعته.',y:'ثم قال: إنّ اليهود قومٌ بُهت، إن علموا بإسلامي قبل أن تسألهم بهتوني عندك.',s:164,r:'البخاري'},
 {k:'p',q:'أرسل النبيّ ﷺ إلى اليهود فجاؤوا، ودخل عبد الله البيت. فسألهم: أيّ رجلٍ فيكم عبد الله بن سلام؟ فماذا قالوا؟',o:['لا نعرفه','سيّدنا وابن سيّدنا','رجلٌ من عامّتنا'],a:1,x:'قالوا: سيّدنا وابن سيّدنا، وفي لفظٍ آخر: أعلمنا وابن أعلمنا. فقال: أفرأيتم إن أسلم عبد الله؟ قالوا: أعاذه الله من ذلك. فخرج إليهم وشهد أن لا إله إلّا الله وأنّ محمّدًا رسول الله.',y:'فقالوا: شرّنا وابن شرّنا. ويقول الكتاب إنّها أوّل تجربةٍ لقيها النبيّ ﷺ من اليهود، في أوّل يومٍ دخل فيه المدينة.',s:[164,165],r:'البخاري'},
 {h:'قريش من بعيد',x:'وكانت أشدّ قوّةٍ على الإسلام من الخارج قريش. صادرت أرض المهاجرين وديارهم وأموالهم، وحالت بينهم وبين أزواجهم وأولادهم، وتآمرت على قتل النبيّ ﷺ.',y:'وبعد أن نجا المسلمون إلى أرضٍ تبعد عنها نحو خمسمئة كيلومتر، أغرت مشركي الجزيرة بأهل المدينة، حتى صارت في شبه مقاطعةٍ شديدة.',s:165},
 {d:'الجمعة ١٢ ربيع الأوّل ١هـ · ٢٧ سبتمبر ٦٢٢م',h:'ههنا المنزل',x:'نزل النبيّ ﷺ في بني النجّار يوم الجمعة، في أرضٍ أمام دار أبي أيّوب، وقال:',hd:'ههنا المنزل إن شاء الله',y:'ثم انتقل إلى بيت أبي أيّوب.',s:166},
 {k:'p',q:'ما أوّل خطوةٍ خطاها النبيّ ﷺ بعد نزوله؟',o:['بنى بيتًا لنفسه','بنى المسجد','جمع جيشًا'],a:1,x:'أمر ببناء المسجد في المكان الذي بركت فيه ناقته، واشتراه من غلامين يتيمين كانا يملكانه.',s:166},
 {h:'ينقل اللَّبِن بنفسه',x:'وشارك ﷺ في البناء بيده، فكان ينقل اللَّبِن والحجارة ويقول:',hd:'اللهمّ لا عيش إلّا عيش الآخرة، فاغفر للأنصار والمهاجرة',y:'فزاد ذلك الصحابة نشاطًا، حتى قال أحدهم: لئن قعدنا والنبيّ يعمل، لذاك منّا العملُ المضلَّل.',g:'labin',s:166},
 {h:'مسجدٌ من طينٍ وجريد',x:'كانت في المكان قبورٌ للمشركين وخِرَبٌ ونخلٌ وشجرة غَرْقَد. فنُبشت القبور، وسُوّيت الخِرَب، وقُطع النخل وصُفّ في قبلة المسجد، وكانت القبلة يومئذٍ إلى بيت المقدس.',y:'وبُنيت حيطانه من اللبن والطين، وسقفه من جريد النخل، وأعمدته من الجذوع، وفُرشت أرضه بالرمل والحَصْباء، وجُعلت له ثلاثة أبواب.',st:['١٠٠','ذراع طوله، من جهة القبلة إلى مؤخّره'],g:'jarid',s:166},
 {h:'حُجراتٌ إلى جانبه',x:'وبنى إلى جانب المسجد حُجَرًا باللَّبِن، سقفها الجريد والجذوع، هي حُجرات أزواجه ﷺ.',y:'فلمّا اكتملت انتقل إليها من بيت أبي أيّوب.',s:166},
 {k:'p',q:'هل كان المسجد مكانًا للصلاة وحدها؟',o:['نعم، للصلاة وحدها','للصلاة، وللتعليم والشورى وإدارة الأمور، وسكنه فقراء المهاجرين','للصلاة ولحفظ الأموال'],a:1,x:'كان جامعةً يتعلّم فيها المسلمون، وملتقًى تتآلف فيه القبائل التي طالما تنافرت، ومقرًّا لإدارة الشؤون وعقد المجالس.',y:'وكان دارًا يسكنها عددٌ كبير من فقراء المهاجرين، ممّن لم يكن لهم هناك دارٌ ولا مالٌ ولا أهل.',s:167},
 {h:'الأذان',x:'وفي أوائل الهجرة شُرع الأذان، يُرفع كلّ يومٍ خمس مرّات.',st:['٥','مرّاتٍ كلّ يوم'],y:'ويذكر الكتاب أنّ قصّة رؤيا عبد الله بن زيد بن عبد ربّه في ذلك معروفة، رواها الترمذيّ وأبو داود وأحمد وابن خزيمة.',s:167},
 {h:'تسعون رجلًا',x:'ثم آخى النبيّ ﷺ بين المهاجرين والأنصار في دار أنس بن مالك، وكانوا تسعين رجلًا: نصفهم من المهاجرين، ونصفهم من الأنصار.',st:['٩٠','رجلًا: نصفٌ ونصف'],y:'آخى بينهم على المواساة، وكانوا يتوارثون بعد الموت دون ذوي الأرحام، إلى وقعة بدر.',s:167,r:'ابن القيّم'},
 {k:'p',q:'كان الأخوان يتوارثان إلى وقعة بدر. فما الذي غيّر ذلك؟',o:['خلافٌ وقع بينهم','نزلت آيةٌ في ذوي الأرحام','طلبه المهاجرون'],a:1,x:'فلمّا نزلت الآية رُدّ التوارث، وبقي عقد الأخوّة.',v:A875,s:167,r:'ابن القيّم'},
 {h:'عقدٌ لا كلام',x:'ومعنى هذا الإخاء، كما ينقل الكتاب عن محمّد الغزالي، أن تذوب عصبيّات الجاهليّة، وتسقط فوارق النسب واللون والوطن، فلا يتقدّم أحدٌ إلّا بمروءته وتقواه.',y:'وجعله النبيّ ﷺ عقدًا نافذًا يرتبط بالدماء والأموال، لا تحيّةً تقولها الألسنة ولا يبقى لها أثر.',s:167},
 {k:'p',q:'آخى النبيّ ﷺ بين عبد الرحمن وسعد بن الربيع. فقال سعد: أنا أكثر الأنصار مالًا، فأقسم مالي بيننا نصفين. فبماذا أجابه عبد الرحمن؟',o:['أخذ نصف المال شاكرًا','بارك الله لك في أهلك ومالك، أين سوقكم؟','رفض ورجع إلى مكّة'],a:1,x:'دلّوه على سوق بني قينقاع، فما رجع إلّا ومعه فضلٌ من أقِطٍ وسمن. ثم تابع الذهاب إلى السوق.',y:'ثم جاء يومًا وعليه أثر صُفرة، فقال له النبيّ ﷺ: «مَهْيَم؟» قال: تزوّجت. قال: «كم سقتَ إليها؟» قال: نواةً من ذهب.',g:['aqit','nawat'],s:168,r:'البخاري'},
 {h:'تكفوننا المؤونة',x:'وقالت الأنصار للنبيّ ﷺ: اقسم بيننا وبين إخواننا النخيل. قال: «لا». فقالوا: «تكفوننا المؤونة، ونَشركُكم في الثمرة». قالوا: «سمعنا وأطعنا».',y:'ويقول الكتاب إنّ هذا يدلّ على كرم الأنصار وإيثارهم، وعلى أنّ المهاجرين قدّروا هذا الكرم، فلم يأخذوا منه إلّا ما يقيم حياتهم.',g:'thamar',s:168,r:'البخاري'},
 {h:'أمّةٌ واحدة',x:'وكما آخى بين المؤمنين، عقد بينهم ميثاقًا أزال به حزازات الجاهليّة والنزعات القبليّة. يبدأ: «هذا كتابٌ من محمّدٍ النبيّ ﷺ، بين المؤمنين والمسلمين من قريشٍ ويثرب، ومن تبعهم فلحق بهم وجاهد معهم»:',hd:'أنّهم أمّةٌ واحدةٌ من دون الناس',st:['١٦','بندًا، يلخّصها الكتاب'],g:'sahifa',s:168,r:'ابن هشام'},
 {h:'من بنود الميثاق',x:'كلّ قبيلةٍ على حالها الأوّل في دفع الدية وفداء أسيرها، بالمعروف والعدل بين المؤمنين. والمؤمنون لا يتركون مُفرَحًا بينهم إلّا أعطوه بالمعروف، في فداءٍ أو دية.',y:'والمؤمنون المتّقون على من بغى عليهم، أو أراد ظلمًا أو إثمًا أو عدوانًا أو فسادًا بين المؤمنين، وأيديهم عليه جميعًا ولو كان ولدَ أحدهم. وذمّة الله واحدة، يُجير عليهم أدناهم.',s:[168,169],r:'ابن هشام'},
 {k:'p',q:'وإذا اختلف أهل هذا الميثاق في شيء، فإلى من يرجعون؟',o:['إلى شيوخ القبائل','إلى الله عزّ وجلّ وإلى محمّد ﷺ','إلى أعراف الجاهليّة'],a:1,x:'«وأنّكم مهما اختلفتم فيه من شيء، فإنّ مردّه إلى الله عزّ وجلّ وإلى محمّدٍ ﷺ».',y:'ومن بنوده أيضًا: لا ينصر مؤمنٌ كافرًا على مؤمن، ولا يُجير مشركٌ مالًا لقريشٍ ولا نفسًا.',s:169,r:'ابن هشام'},
 {h:'أوّل ما قال',x:'قال عبد الله بن سلام: لمّا قدم النبيّ ﷺ المدينة جئتُ، فلمّا تبيّنتُ وجهه عرفت أنّ وجهه ليس بوجه كذّاب. فكان أوّل ما قال:',hd:'أفشوا السلام، وأطعموا الطعام، وصِلوا الأرحام، وصلّوا بالليل والناس نيام، تدخلوا الجنّة بسلام',s:170,r:'الترمذيّ وابن ماجه والدارميّ'},
 {k:'p',q:'سأله رجل: أيّ الإسلام خير؟ فماذا قال؟',o:['أن تُكثر الصيام','تُطعم الطعام، وتُقرئ السلام على من عرفت ومن لم تعرف','أن تعتزل الناس'],a:1,x:'هكذا كان ﷺ يربّي أصحابه على الودّ والإخاء.',y:'وكان يقول: «المسلم من سلم المسلمون من لسانه ويده»، و«لا يؤمن أحدكم حتى يحبّ لأخيه ما يحبّ لنفسه».',s:170,r:'البخاري'},
 {h:'كالبنيان',x:'وكان يقول:',hd:'المؤمن للمؤمن كالبنيان يشدّ بعضه بعضًا',y:'ويقول: «لا تباغضوا، ولا تحاسدوا، ولا تدابروا، وكونوا عباد الله إخوانًا». و«ليس المؤمن بالذي يشبع وجاره جائعٌ إلى جانبه».',s:[170,171]},
 {k:'p',q:'وكان يحثّهم على الصدقة. أكمل قوله: «اتّقوا النار ولو…»',o:['…بنصف مالك','…بشقّ تمرة، فإن لم تجد فبكلمةٍ طيّبة','…بصيام يوم'],a:1,x:'وكان يقول: «الصدقة تطفئ الخطايا كما يطفئ الماءُ النار»، ويجعل إماطة الأذى عن الطريق صدقة.',y:'ومع ذلك كان يحثّ بشدّة على التعفّف عن سؤال الناس، إلّا لمضطرّ، ويذكر فضل الصبر والقناعة.',g:'tamra',s:171,r:'البخاري'},
 {h:'جيلٌ فريد',x:'وكان ﷺ من الفضائل ومكارم الأخلاق بحيث تهوي إليه القلوب، فما يتكلّم بكلمةٍ إلّا بادر أصحابه إلى امتثالها. ويقول عبد الله بن مسعود عنهم:',hd:'كانوا أفضل هذه الأمّة: أبرّها قلوبًا، وأعمقها علمًا، وأقلّها تكلّفًا',y:'وبمثل هذا بنى ﷺ في المدينة مجتمعًا جديدًا.',s:[171,172],r:'رزين'},
 {h:'الجيران',x:'بعد أن رسخت قواعد المجتمع الجديد، أراد ﷺ أن ينظّم علاقته بغير المسلمين، وأقربهم إلى المدينة اليهود. ولم يكونوا قد أظهروا يومئذٍ أيّ مقاومة.',y:'فعقد معهم معاهدةً ترك لهم فيها الحرّيّة في الدين والمال، ولم يتّجه إلى الإبعاد أو المصادرة. وجاءت ضمن الميثاق الذي عُقد بين المسلمين.',s:173},
 {k:'p',q:'ماذا قال أوّل بنود المعاهدة عن الدين؟',o:['على اليهود أن يتركوا دينهم','لليهود دينهم، وللمسلمين دينهم','يُمنعون من إظهار دينهم'],a:1,x:'«إنّ يهود بني عوف أمّةٌ مع المؤمنين، لليهود دينهم وللمسلمين دينهم». وكذلك لغير بني عوف من اليهود.',y:'وعلى اليهود نفقتهم، وعلى المسلمين نفقتهم، وبينهم النصح والبرّ، والنصر للمظلوم.',s:173,r:'ابن هشام'},
 {h:'على من دَهَم يثرب',x:'ومن بنودها: أنّ بينهم النصر على من حارب أهل هذه الصحيفة، وعلى من دَهَم يثرب، وأنّه لا تُجار قريشٌ ولا من نصرها.',y:'وما وقع بينهم من خلافٍ يُخاف فساده، فمردّه إلى الله عزّ وجلّ، وإلى محمّدٍ رسول الله ﷺ.',s:[173,174],r:'ابن هشام'},
 {h:'عاصمةٌ للإسلام',x:'وبهذه المعاهدة صارت المدينة وضواحيها دولةً متوافقة، عاصمتها المدينة، ورئيسها، «إن صحّ هذا التعبير» كما يقول الكتاب، رسولُ الله ﷺ.',y:'وبذلك أصبحت المدينة عاصمةً حقيقيّةً للإسلام. ثم عاهد ﷺ قبائل أخرى بمثل هذه المعاهدة، لتتّسع دائرة الأمن والسلام.',s:174},
 {k:'o',h:'رتّب البناء',q:'اضغطها بترتيبها، كما جاءت في الكتاب:',o:['النزول في بني النجّار','بناء المسجد','المؤاخاة','الميثاق','المعاهدة مع اليهود']},
 {k:'e',h:'الحياة في المدينة'}];

const PARTS=[[1,'حال المدينة','وصل النبيّ ﷺ… فماذا وجد في المدينة؟'],
 [10,'المسجد','تلك هي المسائل التي واجهها ﷺ في المدينة. فبماذا بدأ؟'],
 [17,'المؤاخاة','قام المسجد مكانًا يجمعهم. ثم قام بعملٍ آخر:'],
 [22,'الميثاق','صاروا إخوة. ثم جاء العهد المكتوب:'],
 [25,'أخلاق المجتمع','ولم يكن البناء بالعهود وحدها:'],
 [30,'المعاهدة مع اليهود','استقرّ المجتمع الجديد، وبقي جيرانه:']];
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="mdparts">${PARTS.map((p,k)=>`<li><b>${ar(k+1)}</b>${p[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="mdbr">${p[2]}</p>`:''};
const css=`.md .mdgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.md .mdgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.md .mdgwh{margin:14px 0 0}
.md{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#2f7d6b;--acr:47,125,107}
.md:focus{outline:none}
.md .mdtop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.md .mdx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.mdt{text-align:center;font:700 19px/1.3 "Amiri",serif}
.mdpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.mdpt:empty{display:none}
.mdbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.mdbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.mdparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.mdparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.mdparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.mdbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.mdbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.mdbagb.bump{animation:mdbump .5s}
@keyframes mdbump{40%{transform:scale(1.15)}}
.mdw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.mdmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.mdd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.mdd:empty{visibility:hidden}
.mdn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.mdbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.mdbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.mdc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.mdc::-webkit-scrollbar{display:none}
.mdin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.md .mdc{touch-action:pan-y}.mdin.drag{transition:none}.mdin.snap{transition:transform .2s}
.mdin.fw{animation:mdfw .45s cubic-bezier(.2,.8,.3,1) both}.mdin.bk{animation:mdbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes mdfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes mdbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.mdh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.mdp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.mdp.sm{font-size:16px;color:var(--k-5a4f40)}
.mdnote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.mdv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.mdv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.mdv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.mdv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.mdhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.mdst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.mdst b{font:700 40px/1 "Amiri",serif}.mdst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mdk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.mdq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.md .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.md .op{margin:0}.md .op:disabled{cursor:default}
.md .rev{margin:0}
.mdsrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.mdsrc span{border:0!important}.mdsrc button,.mdsrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.mdsrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.mdsrc small[hidden]{display:none}
.mdg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:mdgin .6s cubic-bezier(.2,.8,.3,1) both}
.mdg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mdg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.mdg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes mdgin{from{opacity:0;transform:scale(.85)}}
.mdord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.mdord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.mdord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.mdord button.bad{animation:shake .4s;border-color:#e08a8a}
.mdord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.mdend{display:grid;gap:10px}.mdend .cta,.mdend .ghost{margin:0}
.mdstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.mdstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.mdstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.mdstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mdnav{display:none!important} .mdbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .md:has(.mdend) .mdbk{display:none}
.mdnav .cta,.mdnav .ghost{margin:0}
.mdnav .ghost{flex:0 0 34%}.mdnav .cta{flex:1}
.mdnav .cta.off{opacity:.35}
.mdnav [hidden],.mdnav[hidden]{display:none!important}
.mdhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.mdhint.sh{animation:shake .4s}.mdhint:empty{display:none}
.mdsheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:mdfade .25s both}
@keyframes mdfade{from{opacity:0}}
.mdsheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:mdup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes mdup{from{transform:translateY(40px)}}
.mdsheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.mdsheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mditems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.mditem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.mditem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mditem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.mditem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mditem.lk{opacity:.45}.mditem.lk svg{stroke:var(--k-b9a687)}
.mdsheet .ghost{margin-top:14px}
.mdban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.mdban:active{transform:scale(.98)}
.mdban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mdban span{flex:1}
.mdban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.mdban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mdban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
@media (max-height:640px){.mdh{font-size:25px}.mdp{font-size:17.5px;line-height:1.85}.mdin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
const dateAt=i=>SC[i].d||'';
const aya=v=>`<p class="mdv">${v[3]?'… ':''}${v[2]}${v[4]?' …':''} <span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('madina',gl(c)):gl(c).map(k=>`<div class="mdg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.mdbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-mdo="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["الغَلَس", "الغَلَس", "ظلمة آخر الليل إذا اختلطت بضوء الصباح", "النهاية لابن الأثير ٣/ ٣٧٧"], ["حَبرًا", "حَبْر", "العالِم، وجمعه أحبار", "النهاية لابن الأثير ١/ ٣٢٨"], ["قومٌ بُهت", "بُهت", "جمع بَهوت: كثيرو الكذب والافتراء على غيرهم", "النهاية لابن الأثير ١/ ١٦٥"], ["بُعاث", "بُعاث", "يومٌ مشهور كانت فيه حرب بين الأوس والخزرج، وهو اسم حصن للأوس", "النهاية لابن الأثير ١/ ١٣٩"], ["اللَّبِن", "اللَّبِن", "ما يُبنى به الجدار، واحدته لَبِنة", "النهاية لابن الأثير ٤/ ٢٢٩"], ["غَرْقَد", "الغَرْقَد", "ضربٌ من شجر العِضاه وشجر الشوك، واحدته غَرْقَدة", "النهاية لابن الأثير ٣/ ٣٦٢"], ["الحَصْباء", "الحَصْباء", "الحصى الصغار", "النهاية لابن الأثير ١/ ٣٩٣"], ["جريد النخل", "الجريد", "السَّعَف، واحدته جَريدة", "النهاية لابن الأثير ١/ ٢٥٧"], ["أقِطٍ", "الأقِط", "لبنٌ مجفَّف يابس متحجّر يُطبخ به", "النهاية لابن الأثير ١/ ٥٧"], ["صُفرة", "أثر الصُّفرة", "لَطْخٌ من خَلوق أو طيبٍ له لون، من فعل العروس", "النهاية لابن الأثير ٥/ ١٩٦"], ["مَهْيَم", "مَهْيَم", "ما أمرُكم وما شأنُكم؟ وهي كلمة يمانية", "النهاية لابن الأثير ٤/ ٣٧٨"], ["نواةً من ذهب", "النواة من الذهب", "اسمٌ لخمسة دراهم", "النهاية لابن الأثير ٥/ ١٣١"], ["المؤونة", "المؤونة", "ما يُحمَل عن الغير؛ مانَه: حمل مؤونته وقام بكفايته", "مختار الصحاح للرازي، ص٣٠١"], ["يُجير", "يُجير", "يُؤمِّن غيرَه ويَخفِره فلا يُنقض جِواره وأمانه", "النهاية لابن الأثير ١/ ٣١٣"], ["دَهَم", "دَهَم", "فاجأ؛ والدَّهْم: الأمر العظيم يفجأ القوم", "النهاية لابن الأثير ٢/ ١٤٥"], ["تدابروا", "تدابروا", "أعطى كلٌّ أخاه دُبُرَه وقفاه فأعرض عنه وهجره", "النهاية لابن الأثير ٢/ ٩٧"], ["الخَرَز", "الخَرَز", "ما يُنظَم، واحدته خَرَزة", "مختار الصحاح للرازي، ص٨٩"], ["مُفرَحًا", "المُفرَح", "الذي أثقله الدَّين والغُرم", "النهاية لابن الأثير ٣/ ٤٢٤"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.mdp,.mdhd,.mdq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='mdgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="mdp">${c.y}</p>`:''}${c.z?`<p class="mdp sm">${c.z}</p>`:''}${c.n?`<p class="mdnote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="mdh">${c.h}</h3><p class="mdp">${c.x}</p>${c.hd?`<p class="mdhd">«${c.hd}»</p>`:''}${c.st?`<div class="mdst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="mdp sm">تمرّ القصّة بستّة أقسام، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;

 if(c.k==='p'){const a=ans[i];return `${br}<span class="mdk">توقّع</span><p class="mdq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="mdp">${c.x}</p>${c.hd?`<p class="mdhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="mdh">${c.h}</h3><p class="mdq">${c.q}</p><div class="mdord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-mdord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="mdh">${c.h}</h3><p class="mdp">من النزول في بني النجّار يوم الجمعة، إلى مسجدٍ ومؤاخاةٍ وميثاقٍ ومعاهدة… حتى صارت المدينة عاصمةً حقيقيّةً للإسلام.</p>
 <div class="mdstats"><div><b>١٠٠</b><span>ذراع طول المسجد</span></div><div><b>٩٠</b><span>رجلًا في المؤاخاة</span></div><div><b>١٦</b><span>بندًا في ملخّص الميثاق</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="mdnote">كلّ ما في هذه القصّة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص١٥٨–١٧٤، بصياغتنا.</p>
 <div class="mdend"><button class="ghost" data-mdbag>افتح حقيبة المدينة</button><button class="cta" data-mdagain>اقرأها من جديد ↺</button><button class="ghost" data-mdx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.mdhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.mdbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=partAt(cur);ov.querySelector('.mdpt').textContent=k<0?'':ar(k+1)+' · '+PARTS[k][1]}
 ov.querySelector('.mdd').textContent=dateAt(cur);
 ov.querySelector('.mdn').textContent=ar(cur+1)+' / '+ar(SC.length);ov.querySelector('.mdbar i').style.width=((cur+1)/SC.length*100)+'%';
 const box=ov.querySelector('.mdc');box.innerHTML=`<div class="mdin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;
 if(!c.k)give(c);bagCount();
 const nx=ov.querySelector('.mdnx'),pv=ov.querySelector('.mdpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.mdnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('madina',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='mdsheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة المدينة"><h3>حقيبة المدينة</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من المدينة'}</p>
 <div class="mditems">${GK.map(k=>/*SHOWALL*/true?`<div class="mditem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="mditem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-mdshx>متابعة القراءة</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.mdsheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('mdgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.mdc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.mdsheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='md';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','الحياة في المدينة');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="mdtop"><button class="x mdx" data-mdx aria-label="إغلاق">✕</button><span class="mdt">الحياة في المدينة<small class="mdpt"></small></span><button class="mdbagb" data-mdbag aria-label="حقيبة المدينة">${BAGI}<span></span></button></div>
 <div class="mdw"><div class="mdmeta"><span class="mdd"></span><span class="mdn"></span></div><div class="mdbar"><i></i></div><div class="mdc" aria-live="polite"></div>
 <div class="mdnav"><button class="ghost mdpv" data-mdpv>→ السابق</button><button class="cta mdnx" data-mdnx>التالي ←</button></div><p class="mdhint"></p><button class="mdbk" data-mdx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.mdsheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.mdin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.mdin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.mdsheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,mdrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(mdrag){mdrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.mdsheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;mdrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>mdrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.mdsheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.mdc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.mdgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.mdsheet');
  if(sh){if(t.closest('[data-mdshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-mdx]'))return close();
  if(t.closest('[data-mdbag]'))return sheet();
  if(t.closest('[data-mdnx]'))return go(1);
  if(t.closest('[data-mdpv]'))return go(-1);
  if(t.closest('[data-mdagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-mdsrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-mdo]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.mdo;give(SC[cur]);dir='';draw();const b=ov.querySelector('.mdc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-mdord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.mdord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.mdc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 const at=document.querySelector('.scr [data-hijra]')||sub;
 at.insertAdjacentHTML('afterend',`<button class="mdban" data-madina><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 84h68M24 84V46h52v38M40 84V64c0-6 20-6 20 0v20"/><path d="M30 46c0-14 40-14 40 0"/><path d="M50 32V18"/><path d="M80 84V30M76 30h8"/></svg><span><b>الحياة في المدينة</b><small>${s.done?'قرأتها كلّها · اقرأها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'مسجدٌ ومؤاخاةٌ وميثاق: كيف بُني المجتمع الجديد'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-madina]'))open()});
window.MADINA={open,SC,G};
})();
;
/* ==== js/feat/055-seerah-badr.js ==== */
/*SEERAH-BADR*/(function(){
/* بدر الكبرى: من «الرحيق المختوم» (تجربة)
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت)، ص١٧٥–٢١٠، بصياغتنا.
   الخريطة رسمٌ توضيحيّ: لا تظهر فيها إلّا أماكن وطرقٌ يذكرها الكتاب، وفي بطاقات الانتقال وحدها.
   s: الصفحة في المطبوع، r: من يعزو إليه الكتابُ الخبرَ.
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟]. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqBadr',HOST='bs',BOOK='الرحيق المختوم';
const G={
 liwa:{n:'اللواء الأبيض',w:'أوّل لواءٍ عقده النبيّ ﷺ، لحمزة',s:178,ic:'<path d="M30 90V12"/><path d="M30 16h44l-10 14 10 14H30"/>'},
 kitab:{n:'كتاب نخلة',w:'«لا ينظر فيه حتى يسير يومين»',s:180,ic:'<path d="M26 22h48v56H26z"/><path d="M26 22l24 22 24-22"/><path d="M34 60h32M34 68h20"/>'},
 nawa:{n:'نوى يثرب',w:'«هذا والله علائفُ يثرب»',s:187,ic:'<ellipse cx="38" cy="50" rx="9" ry="17" transform="rotate(-20 38 50)"/><ellipse cx="62" cy="52" rx="9" ry="17" transform="rotate(18 62 52)"/><path d="M35 36c-2 9-1 20 4 28M63 38c2 9 1 20-4 28"/>'},
 hawd:{n:'الحوض',w:'«فنشرب ولا يشربون»',s:191,ic:'<path d="M14 44h72l-8 32H22z"/><path d="M24 56c8 4 16-4 26 0s18 4 26 0"/><path d="M40 30c0-6 4-10 10-14 6 4 10 8 10 14a10 10 0 0 1-20 0z"/>'},
 hasba:{n:'حفنة الحصباء',w:'«شاهت الوجوه»',s:197,ic:'<circle cx="34" cy="58" r="7"/><circle cx="52" cy="50" r="8"/><circle cx="68" cy="62" r="6"/><circle cx="46" cy="70" r="6"/><circle cx="62" cy="40" r="5"/>'},
 tamarat:{n:'تمرات عُمير',w:'«إنّها لحياةٌ طويلة»',s:198,ic:'<ellipse cx="36" cy="54" rx="10" ry="16" transform="rotate(-25 36 54)"/><ellipse cx="60" cy="48" rx="10" ry="16" transform="rotate(15 60 48)"/><ellipse cx="54" cy="74" rx="10" ry="14" transform="rotate(80 54 74)"/>'},
 aun:{n:'العون',w:'جِذلٌ من حطب صار في يد عُكّاشة سيفًا',s:203,ic:'<path d="M28 84L72 20"/><path d="M62 30l10 8M24 76l10 10M30 70l-6 6"/>'},
 qilada:{n:'قلادة زينب',w:'كانت عند خديجة، فرقّ لها النبيّ ﷺ',s:209,ic:'<path d="M22 24c0 30 12 46 28 46s28-16 28-46"/><circle cx="50" cy="78" r="7"/><circle cx="30" cy="54" r="3"/><circle cx="70" cy="54" r="3"/><circle cx="40" cy="64" r="3"/><circle cx="60" cy="64" r="3"/>'}};
const GK=Object.keys(G);
const SC=[
 {pl:1,h:'بدر الكبرى',x:'فات المسلمون قريشًا، ووجدوا بالمدينة مأمنًا ومقرًّا، فزاد ذلك قريشًا غيظًا. ومن هنا يبدأ ما يسمّيه الكتاب «الكفاح الدامي».',y:'وهذه القصّة من أوّله: من تهديد قريش، إلى بدرٍ الكبرى، أوّلِ معركةٍ من معارك الإسلام الفاصلة، إلى أوّل عيد.',s:[175,184]},
 {h:'إنّكم آويتم صاحبنا',x:'كتب كفّار مكّة إلى عبد الله بن أُبيّ، وكان يومئذٍ مشركًا، وكان الأنصار قد اجتمعوا عليه قبل الهجرة، وكادوا يجعلونه ملكًا. كتبوا إليه وإلى أصحابه المشركين:',hd:'إنّكم آويتم صاحبنا، وإنّا نُقسم بالله لتقاتلُنّه أو لتُخرجُنّه، أو لنسيرنّ إليكم بأجمعنا',s:175},
 {k:'p',q:'فاجتمع ابن أُبيّ ومن معه من عبدة الأوثان لقتال النبيّ ﷺ. فماذا فعل ﷺ؟',o:['خرج إليهم بأصحابه فقاتلهم','لقيهم فكلّمهم، فتفرّقوا','ترك المدينة أيّامًا'],a:1,x:'لقيهم فقال: «لقد بلغ وعيدُ قريشٍ منكم المبالغ… تريدون أن تقاتلوا أبناءكم وإخوانكم». فلمّا سمعوا ذلك تفرّقوا.',y:'ويقول الكتاب: يبدو أنّ ابن أُبيّ بقي متواطئًا مع قريش، لا يجد فرصةً إلّا انتهزها ليوقع الشرّ، وحكمة النبيّ ﷺ تُطفئ نار شرّهم حينًا بعد حين.',s:175},
 {h:'طريقك على أهل المدينة',x:'ذهب سعد بن معاذ إلى مكّة معتمرًا، ونزل على أميّة بن خلف. فلقيهما أبو جهل فقال: أراك تطوف بمكّة آمنًا وقد آويتم الصُّباة؟ لولا أنّك مع أبي صفوان ما رجعتَ إلى أهلك سالمًا. فرفع سعدٌ صوته عليه:',hd:'أما والله لئن منعتني هذا لأمنعك ما هو أشدّ عليك منه: طريقك على أهل المدينة',s:176,r:'البخاري'},
 {h:'نُبيد خضراءكم',x:'ثم أرسلت قريشٌ إلى المسلمين:',hd:'لا يغرّنكم أنّكم أفلتمونا إلى يثرب، سنأتيكم فنستأصلكم ونُبيد خضراءكم في عُقر داركم',y:'ولم يكن هذا وعيدًا مجرّدًا، فقد صار النبيّ ﷺ لا يبيت إلّا ساهرًا، أو في حرسٍ من أصحابه.',s:176},
 {k:'p',q:'سهر النبيّ ﷺ ليلةً فقال: «ليت رجلًا صالحًا من أصحابي يحرسني الليلة». فسمعوا خشخشة سلاح. من كان؟',o:['سعد بن أبي وقّاص','عمر بن الخطّاب','حمزة بن عبد المطّلب'],a:0,x:'قال: «وقع في نفسي خوفٌ على رسول الله ﷺ، فجئتُ أحرسه». فدعا له ﷺ، ثم نام.',s:176,r:'مسلم، عن عائشة'},
 {h:'والله يعصمك',x:'ولم تكن الحراسة في بعض الليالي فقط، بل كانت أمرًا مستمرًّا، حتى نزل قوله تعالى، فأخرج ﷺ رأسه من القبّة وقال: «يا أيّها الناس انصرفوا عنّي، فقد عصمني الله عزّ وجلّ».',v:[`المائدة`,67,`وَٱللَّهُ يَعۡصِمُكَ مِنَ ٱلنَّاسِۗ`,1,1],y:'ولم يكن الخطر على النبيّ ﷺ وحده. يقول أُبيّ بن كعب: رمتهم العرب عن قوسٍ واحدة، وكانوا لا يبيتون إلّا بالسلاح، ولا يُصبحون إلّا فيه.',s:[176,177],r:'الترمذي'},
 {h:'أُذن للذين يُقاتَلون',x:'في هذه الظروف الخطيرة أنزل الله تعالى الإذن بالقتال للمسلمين، ولم يفرضه عليهم:',v:[`الحج`,39,`أُذِنَ لِلَّذِينَ يُقَٰتَلُونَ بِأَنَّهُمۡ ظُلِمُواْۚ وَإِنَّ ٱللَّهَ عَلَىٰ نَصۡرِهِمۡ لَقَدِيرٌ`,0,0],y:'ونزل هذا الإذن بالمدينة بعد الهجرة.',s:177},
 {h:'خطّتان',x:'وكان من الحكمة أن يبسط المسلمون سيطرتهم على طريق قريش التجاريّة من مكّة إلى الشام. فاختار النبيّ ﷺ خطّتين:',y:'الأولى: عقد معاهدات الحلف أو عدم الاعتداء مع القبائل المجاورة لهذا الطريق، ومنها جُهينة. والثانية: إرسال البعوث واحدًا بعد الآخر إلى هذا الطريق.',n:'ما خرج فيه النبيّ ﷺ بنفسه يسمّيه المؤرّخون غزوة، حارب فيها أم لم يحارب، وما خرج فيه أحد قادته سريّة.',s:177},
 {d:'رمضان ١هـ · مارس ٦٢٣م',h:'أوّل لواء',x:'بعث النبيّ ﷺ حمزة بن عبد المطّلب في ثلاثين رجلًا من المهاجرين، يعترض عيرًا لقريشٍ جاءت من الشام، فيها أبو جهل في ثلاثمئة رجل. فبلغوا سِيف البحر.',y:'فالتقوا واصطفّوا للقتال، فمشى مجديّ بن عمرو الجهنيّ بينهم، وكان حليفًا للفريقين، حتى حجز بينهم، فلم يقتتلوا.',z:'وكان لواء حمزة أوّل لواءٍ عقده النبيّ ﷺ، وكان أبيض، وحمله أبو مرثد كنّاز بن حصين الغنويّ.',g:'liwa',s:178},
 {k:'p',q:'وفي سريّة رابغ ترامى الفريقان بالنبل ولم يقع قتال. لكنّ رجلين من جيش مكّة فعلا شيئًا. ماذا؟',o:['فرّا إلى الشام','قتلا رجلًا من المسلمين','انضمّا إلى المسلمين'],a:2,x:'هما المقداد بن عمرو وعتبة بن غزوان، وكانا مسلمَين، خرجا مع الكفّار ليصلا بذلك إلى المسلمين.',y:'وكانت هذه السريّة في شوّال سنة ١هـ، بقيادة عبيدة بن الحارث في ستّين راكبًا، فلقي أبا سفيان وهو في مئتين.',s:178},
 {d:'صفر ٢هـ · أغسطس ٦٢٣م',h:'أوّل غزوة',x:'ثم خرج النبيّ ﷺ بنفسه في سبعين رجلًا من المهاجرين، يعترض عيرًا لقريش، حتى بلغ ودّان، فلم يلقَ كيدًا. وهي غزوة الأبواء أو ودّان، أوّل غزوةٍ غزاها.',y:'وفيها عقد حلفًا مع بني ضمرة، ونصّه: «هذا كتابٌ من محمّدٍ رسول الله لبني ضمرة، فإنّهم آمنون على أموالهم وأنفسهم، وإنّ لهم النصر على من رامهم، إلّا أن يحاربوا دين الله».',st:['١٥','ليلةً غاب فيها عن المدينة'],s:179},
 {h:'بدر الأولى',x:'أغار كُرز بن جابر الفهريّ في قوّاتٍ خفيفة على مراعي المدينة، ونهب بعض المواشي. فخرج النبيّ ﷺ في سبعين رجلًا لمطاردته، حتى بلغ واديًا يقال له سَفَوان من ناحية بدر.',y:'فلم يدركه، فرجع من دون حرب. وتسمّى هذه الغزوة بدرًا الأولى.',s:[179,180]},
 {k:'p',q:'وفي غزوة ذي العُشيرة خرج النبيّ ﷺ يعترض عيرًا لقريشٍ ذاهبةً إلى الشام، فوجدها قد فاتته بأيّام. فما شأن هذه العير؟',o:['خرج في طلبها حين رجعت من الشام، فصارت سببًا لبدر','أُخذت في طريقها إلى الشام','لم يُعرف لها خبر'],a:0,x:'هذه هي العير التي خرج في طلبها حين رجعت من الشام، فصارت سببًا لغزوة بدر الكبرى.',y:'خرج في جمعٍ من المهاجرين، لم يُكره أحدًا على الخروج، وكانوا يتعاقبون الإبل.',s:180},
 {d:'رجب ٢هـ · يناير ٦٢٤م',h:'لا تقرأه قبل يومين',x:'بعث النبيّ ﷺ عبد الله بن جحش في اثني عشر رجلًا من المهاجرين، وكتب له كتابًا، وأمره ألّا ينظر فيه حتى يسير يومين. فلمّا قرأه وجد فيه:',hd:'إذا نظرتَ في كتابي هذا فامضِ حتى تنزل نخلة، بين مكّة والطائف، فترصُد بها عير قريش، وتعلم لنا من أخبارهم',y:'فقال: سمعًا وطاعة. وأخبر أصحابه أنّه لا يستكرههم، فنهضوا كلّهم.',g:'kitab',s:180},
 {k:'p',q:'مرّت بهم عيرٌ لقريش في آخر يومٍ من رجب، الشهر الحرام. إن قاتلوهم انتهكوا الشهر الحرام، وإن تركوهم دخلوا الحرم الليلة. فماذا فعلوا؟',o:['تركوها تمضي','أرسلوا يستأذنون النبيّ ﷺ','اجتمعوا على لقائها'],a:2,x:'رمى أحدهم عمرو بن الحضرميّ فقتله، وأسروا رجلين، وأفلت ثالث، ثم قدموا بالعير والأسيرين إلى المدينة.',y:'فكان ذلك أوّل خُمسٍ في الإسلام، وأوّل قتيل، وأوّل أسيرين.',s:181},
 {h:'ما أمرتكم',x:'فأنكر النبيّ ﷺ ما فعلوه، وقال: «ما أمرتكم بقتالٍ في الشهر الحرام»، ووقف التصرّف في العير والأسيرين. ووجد المشركون فرصةً لاتّهام المسلمين، حتى نزل الوحي:',v:[`البقرة`,217,`يَسۡـَٔلُونَكَ عَنِ ٱلشَّهۡرِ ٱلۡحَرَامِ قِتَالࣲ فِيهِۖ قُلۡ قِتَالࣱ فِيهِ كَبِيرࣱۚ وَصَدٌّ عَن سَبِيلِ ٱللَّهِ وَكُفۡرُۢ بِهِۦ وَٱلۡمَسۡجِدِ ٱلۡحَرَامِ وَإِخۡرَاجُ أَهۡلِهِۦ مِنۡهُ أَكۡبَرُ عِندَ ٱللَّهِۚ وَٱلۡفِتۡنَةُ أَكۡبَرُ مِنَ ٱلۡقَتۡلِۗ`,0,1],y:'ثم أطلق ﷺ الأسيرين، وأدّى دية المقتول إلى أوليائه.',s:181},
 {h:'فُرض القتال',x:'بعد سريّة نخلة أدرك المشركون أنّ المسلمين يستطيعون أن يزحفوا نحو ثلاثمئة ميل، وأنّ تجارتهم إلى الشام أمام خطرٍ دائم. فازدادوا حقدًا، وصمّم كبراؤهم على إبادة المسلمين في عُقر دارهم.',y:'أمّا المسلمون ففرض الله عليهم القتال في شعبان سنة ٢هـ، وأنزل في ذلك آيات، منها:',v:[`البقرة`,190,`وَقَٰتِلُواْ فِي سَبِيلِ ٱللَّهِ ٱلَّذِينَ يُقَٰتِلُونَكُمۡ وَلَا تَعۡتَدُوٓاْۚ إِنَّ ٱللَّهَ لَا يُحِبُّ ٱلۡمُعۡتَدِينَ`,0,0],s:182},
 {d:'شعبان ٢هـ · فبراير ٦٢٤م',h:'القبلة',x:'وفي هذه الأيّام أمر الله تعالى بتحويل القبلة من بيت المقدس إلى المسجد الحرام.',y:'فانكشف ضعفاء ومنافقون من اليهود كانوا قد دخلوا في صفوف المسلمين لإثارة البلبلة، ورجعوا إلى ما كانوا عليه. ويرى الكتاب في تحويل القبلة إشارةً لطيفةً إلى بداية دورٍ جديد.',s:183},
 {h:'العير الراجعة',x:'لمّا قرب رجوع تلك العير من الشام، بعث النبيّ ﷺ طلحة بن عبيد الله وسعيد بن زيد إلى الشمال، فوصلا إلى الحوراء، ومكثا حتى مرّ بهما أبو سفيان بالعير، فأسرعا إلى المدينة بالخبر.',st:['١٠٠٠','بعيرٍ موقرةٍ بالأموال'],y:'أموالٌ لا تقلّ عن خمسين ألف دينارٍ ذهبيّ، ولم يكن معها من الحرس إلّا نحو أربعين رجلًا.',s:184},
 {k:'p',q:'قال ﷺ: «هذه عير قريش فيها أموالهم، فاخرجوا إليها لعلّ الله يُنفلكموها». فهل ألزم أحدًا بالخروج؟',o:['لا، ترك الأمر لرغبتهم','نعم، ألزم الجميع','ألزم المهاجرين وحدهم'],a:0,x:'لم يكن يتوقّع أنّه سيصطدم بجيش مكّة بدل العير، فتخلّف كثيرٌ من الصحابة، يحسبون أنّه لن يعدو ما ألفوه في السرايا الماضية، ولم يُنكر على أحدٍ تخلّفه.',s:184},
 {h:'ثلاثمئة وبضعة عشر',x:'خرج النبيّ ﷺ ومعه ثلاثمئة وبضعة عشر رجلًا: من المهاجرين ٨٢ أو ٨٣ أو ٨٦، ومن الأوس ٦١، ومن الخزرج ١٧٠.',st:['٣١٣','أو ٣١٤ أو ٣١٧ رجلًا'],y:'ولم يتّخذوا أهبتهم كاملة: فرسان فقط، للزبير بن العوّام وللمقداد، وسبعون بعيرًا، يتعاقب الرجلان والثلاثة على البعير. وكان النبيّ ﷺ وعليٌّ ومرثد بن أبي مرثد يتعاقبون بعيرًا واحدًا.',s:[184,185]},
 {h:'الألوية',x:'دفع النبيّ ﷺ لواء القيادة العامّة إلى مصعب بن عمير، وكان أبيض. وقسم الجيش كتيبتين: المهاجرين وعَلَمها مع عليّ بن أبي طالب، والأنصار وعَلَمها مع سعد بن معاذ.',y:'وجعل على الميمنة الزبير، وعلى الميسرة المقداد، وعلى الساقة قيس بن أبي صعصعة، وبقيت القيادة العامّة في يده ﷺ.',z:'واستخلف على المدينة ابن أمّ مكتوم، ثم ردّ أبا لبابة من الروحاء واستعمله عليها.',s:185},
 {k:'mv',h:'نحو بدر',r:['med','rwh','sfr'],x:'خرج من المدينة على الطريق الرئيسيّ إلى مكّة حتى بئر الروحاء. ثم ترك طريق مكّة بيساره، وانحرف ذات اليمين يريد بدرًا، حتى قرب من الصفراء.',y:'ومن هناك بعث رجلين من جهينة إلى بدر يتجسّسان له أخبار العير.',s:185},
 {h:'النذير',x:'وكان أبو سفيان على غاية الحذر، يسأل من لقي من الرُّكبان. فلمّا علم أنّ محمّدًا ﷺ استنفر أصحابه، استأجر ضمضم بن عمرو الغفاريّ إلى مكّة. فوقف ببطن الوادي على بعيره، وقد جدع أنفه، وحوّل رحله، وشقّ قميصه، وهو يصرخ:',hd:'يا معشر قريش، اللطيمة اللطيمة، أموالكم مع أبي سفيان قد عرض لها محمّدٌ في أصحابه… الغوثَ الغوث',s:[185,186]},
 {k:'p',q:'فخرج أشراف قريش كلّهم إلّا واحدًا. فماذا فعل أبو لهب؟',o:['بعث مكانه رجلًا كان له عليه دَين','خرج في مقدّمة الجيش','منع بني هاشم من الخروج'],a:0,x:'كانوا بين رجلين: إمّا خارج، وإمّا باعثٌ مكانه رجلًا، وقالوا: «أيظنّ محمّدٌ وأصحابه أن تكون كعير ابن الحضرميّ؟».',y:'ولم يتخلّف من بطون قريش إلّا بنو عديّ، فلم يخرج منهم أحد.',s:186},
 {h:'جيش مكّة',x:'كان نحو ألفٍ وثلاثمئة مقاتل في بداية سيره، معهم مئة فرسٍ وستّمئة درع، وجِمالٌ كثيرة لا يُعرف عددها، وقائده العامّ أبو جهل.',st:['١٣٠٠','مقاتلٍ في بداية مسيره'],y:'وكان يموّنه تسعةٌ من أشراف قريش، ينحرون يومًا تسعًا ويومًا عشرًا من الإبل.',s:186},
 {h:'أنا لكم جار',x:'ولمّا أجمعوا على المسير، ذكروا عداوتهم مع بني بكر، فخافوا أن يُضربوا من خلفهم، فكاد ذلك يثنيهم. فتبدّى لهم إبليس في صورة سُراقة بن مالك، سيّد بني كنانة، فقال:',hd:'أنا لكم جارٌ من أن تأتيكم كنانة من خلفكم بشيءٍ تكرهونه',s:186},
 {k:'mv',h:'جيش مكّة يتحرّك',r:['mak','usf','qud','jhf'],x:'تحرّكوا بسرعةٍ فائقة نحو الشمال في اتّجاه بدر، فسلكوا وادي عُسفان، ثم قُديدًا، ثم الجحفة.',y:'وهناك جاءتهم رسالةٌ من أبي سفيان: «إنّكم إنّما خرجتم لتُحرزوا عيركم ورجالكم وأموالكم، وقد نجّاها الله فارجعوا».',s:[186,187]},
 {k:'p',q:'اقترب أبو سفيان من بدر، فقال له مجديّ بن عمرو: رأيتُ راكبَين أناخا إلى هذا التلّ، ثم استقيا وانطلقا. فأخذ من أبعار بعيرهما ففتّه. فماذا وجد فيه؟',o:['شعيرًا','لا شيء','النوى'],a:2,x:'فقال:',hd:'هذا والله علائفُ يثرب',g:'nawa',s:187},
 {k:'mv',h:'العير تُفلت',r:['shm','cv1','cv2','cv3'],x:'فرجع إلى عيره سريعًا، وحوّل اتّجاهها نحو الساحل غربًا، تاركًا الطريق الرئيسيّ الذي يمرّ ببدر على اليسار.',y:'وبهذا نجا بالقافلة من قبضة جيش المدينة.',s:187},
 {h:'لا نرجع حتى نرد بدرًا',x:'همّ جيش مكّة بالرجوع، فقام أبو جهل في كبرياء:',hd:'والله لا نرجع حتى نرد بدرًا، فنقيم بها ثلاثًا… وتسمع بنا العرب وبمسيرنا وجمعنا، فلا يزالون يهابوننا أبدًا',y:'فأشار الأخنس بن شريق بالرجوع فعصوه، فرجع هو وبنو زُهرة، نحو ثلاثمئة رجل، فلم يشهد بدرًا زُهريٌّ واحد. وأرادت بنو هاشم الرجوع، فاشتدّ عليهم أبو جهل.',st:['١٠٠٠','مقاتلٍ بعد رجوع بني زُهرة'],s:187},
 {k:'mv',h:'إلى العدوة القصوى',r:['jhf','bdr'],x:'فواصل جيش مكّة سيره، وهو يقصد بدرًا، حتى نزل قريبًا منها، وراء كثيبٍ بالعدوة القصوى، على حدود وادي بدر.',s:187},
 {h:'لا مجال للاجتناب',x:'وبلغ النبيَّ ﷺ، وهو بوادي ذَفِران، خبرُ العير والنفير. فتأكّد لديه أنّه لم يبق مجالٌ لاجتناب لقاءٍ دامٍ.',y:'فلو ترك جيش مكّة يجوس في تلك المنطقة، لقوي سلطان قريش، وضعفت كلمة المسلمين، ومن يضمن ألّا يواصل جيش مكّة سيره حتى يغزوهم في عُقر دارهم؟',s:188},
 {h:'برك الغِماد',x:'فعقد ﷺ مجلسًا استشاريًّا، وخاف فريقٌ من الناس اللقاء. فقام أبو بكر فقال وأحسن، ثم عمر فقال وأحسن، ثم المقداد بن عمرو:',hd:'لا نقول لك كما قالت بنو إسرائيل لموسى: اذهب أنت وربّك فقاتلا إنّا ههنا قاعدون… فوالذي بعثك بالحقّ لو سرتَ بنا إلى بَرْك الغِماد لجالدنا معك من دونه حتى تبلغه',s:188},
 {k:'p',q:'تكلّم ثلاثةٌ من قادة المهاجرين. ثم قال ﷺ: «أشيروا عليّ أيّها الناس». فمن كان يريد؟',o:['المهاجرين','الأعراب الذين معه','الأنصار'],a:2,x:'كان الأنصار أغلبيّة الجيش، وعلى كواهلهم يدور ثقل المعركة، ونصوص العقبة لم تكن تُلزمهم بالقتال خارج ديارهم. ففطن لذلك سعد بن معاذ فقال: «والله لكأنّك تريدنا يا رسول الله؟» قال: «أجل».',s:[188,189]},
 {h:'لخُضناه معك',x:'فقال سعد:',hd:'فوالذي بعثك بالحقّ لو استعرضتَ بنا هذا البحر فخُضتَه لخُضناه معك، ما تخلّف منّا رجلٌ واحد… فسِر بنا على بركة الله',y:'فسُرّ النبيّ ﷺ بقول سعد، ونشّطه ذلك، ثم قال: «سيروا وأبشروا، فإنّ الله تعالى قد وعدني إحدى الطائفتين. والله لكأنّي الآن أنظر إلى مصارع القوم».',s:189},
 {k:'mv',h:'حتى قرب بدر',r:['dhf','bdr'],x:'ثم ارتحل من ذَفِران، فسلك ثنايا يقال لها الأصافر، ثم انحطّ منها إلى بلدٍ يقال له الدِّيّة، وترك الحَنّان بيمينه، وهو كثيبٌ عظيمٌ كالجبل، ثم نزل قريبًا من بدر.',s:189},
 {k:'p',q:'خرج ﷺ مع أبي بكرٍ يستكشف، فلقيا شيخًا من العرب، فسأله عن الجيشين، فأخبرهما بمكانيهما. ثم قال الشيخ: ممّن أنتما؟ فبماذا أجاب؟',o:['نحن من ماء','نحن من المدينة','نحن من قريش'],a:0,x:'ثم انصرف عنه، وبقي الشيخ يقول: ما «من ماء»؟ أمِن ماء العراق؟!',s:[189,190]},
 {h:'صدقا والله',x:'وفي المساء ذهب عليٌّ والزبير وسعد بن أبي وقّاص إلى ماء بدر، فوجدوا غلامين يستقيان لجيش مكّة، فجاؤوا بهما والنبيّ ﷺ يصلّي. قالا: نحن سُقاة قريش. فكره القوم ذلك، ورجوا أن يكونا لأبي سفيان، فضربوهما حتى قالا: نحن لأبي سفيان، فتركوهما.',y:'فلمّا فرغ من الصلاة قال: «إذا صدقاكم ضربتموهما، وإذا كذباكم تركتموهما! صدقا والله، إنّهما لقريش».',s:190},
 {k:'p',q:'سألهما: كم القوم؟ قالا: كثير، لا ندري عددهم. فسألهما سؤالًا عرف منه العدد. ما هو؟',o:['كم خيمةً نصبوا؟','كم ينحرون كلّ يوم؟','كم فرسًا معهم؟'],a:1,x:'قالا: يومًا تسعًا ويومًا عشرًا. فقال: «القوم فيما بين التسعمئة إلى الألف». ثم سألهما عمّن فيهم من أشراف قريش، فسمّيا له رجالًا، منهم عتبة وشيبة وأبو جهل وأميّة بن خلف. فقال للناس:',hd:'هذه مكّة قد ألقت إليكم أفلاذ كبدها',s:[190,191]},
 {h:'مطرٌ واحد',x:'وأنزل الله في تلك الليلة مطرًا واحدًا: كان على المشركين وابلًا شديدًا منعهم من التقدّم، وكان على المسلمين طلًّا طهّرهم به، ووطّأ به الأرض، وصلّب به الرمل، وثبّت الأقدام.',s:191},
 {k:'p',q:'نزل ﷺ عند أدنى ماءٍ من مياه بدر. فسأله الحُباب بن المنذر: «أمنزلًا أنزلكه الله… أم هو الرأي والحرب والمكيدة؟». فبماذا أجاب؟',o:['بل هو الرأي والحرب والمكيدة','بل أنزلنيه الله','ما ترى أنت؟'],a:0,x:'قال الحباب: فإنّ هذا ليس بمنزل، انهض بالناس حتى نأتي أدنى ماءٍ من القوم، فننزله، ونُغوّر ما وراءه من القُلُب، ثم نبني عليه حوضًا فنملؤه ماءً، ثم نقاتل القوم:',hd:'فنشرب ولا يشربون',y:'فقال ﷺ: «لقد أشرتَ بالرأي». فنزلوا على أقرب ماءٍ من العدوّ، وصنعوا الحياض.',g:'hawd',s:191},
 {h:'العريش',x:'واقترح سعد بن معاذ أن يبنوا للنبيّ ﷺ عريشًا يكون فيه، وتُعدّ عنده ركائبه: فإن نصرهم الله فذاك ما أحبّوا، وإن كانت الأخرى لحق بمن وراءهم من قومهم.',y:'فأثنى عليه ودعا له. وبنى المسلمون العريش على تلٍّ مرتفع في الشمال الشرقيّ لميدان القتال، يُشرف على ساحة المعركة، ويحرسه شبابٌ من الأنصار بقيادة سعد.',s:[191,192]},
 {d:'ليلة الجمعة ١٧ رمضان ٢هـ',h:'هذا مصرع فلان',x:'ثم عبّأ ﷺ جيشه، ومشى في موضع المعركة، وجعل يشير بيده:',hd:'هذا مصرع فلانٍ غدًا إن شاء الله، وهذا مصرع فلانٍ غدًا إن شاء الله',y:'ثم بات يصلّي إلى جذع شجرة، وبات المسلمون ليلهم هادئي الأنفاس، قد غمرت الثقة قلوبهم:',v:[`الأنفال`,11,`إِذۡ يُغَشِّيكُمُ ٱلنُّعَاسَ أَمَنَةࣰ مِّنۡهُ وَيُنَزِّلُ عَلَيۡكُم مِّنَ ٱلسَّمَآءِ مَآءࣰ لِّيُطَهِّرَكُم بِهِۦ وَيُذۡهِبَ عَنكُمۡ رِجۡزَ ٱلشَّيۡطَٰنِ وَلِيَرۡبِطَ عَلَىٰ قُلُوبِكُمۡ وَيُثَبِّتَ بِهِ ٱلۡأَقۡدَامَ`,0,0],s:192,r:'مسلم'},
 {h:'إلّا حكيم',x:'وأصبحت قريش، فنزلت من الكثيب إلى وادي بدر، وأقبل نفرٌ منهم إلى حوض المسلمين. فقال ﷺ: «دعوهم». فما شرب أحدٌ منهم يومئذٍ إلّا قُتل، سوى حكيم بن حزام.',y:'فإنّه لم يُقتل، وأسلم بعد ذلك وحسن إسلامه. وكان إذا اجتهد في اليمين قال: «لا والذي نجّاني من يوم بدر».',s:192},
 {h:'نواضح يثرب',x:'وبعثت قريش عمير بن وهب الجمحيّ يتعرّف قوّة المسلمين. فدار بفرسه حول العسكر، ثم رجع فقال: ثلاثمئة رجل، يزيدون قليلًا أو ينقصون. ثم ضرب في الوادي ينظر: أللقوم كمينٌ أو مدد؟ فلم يرَ شيئًا. فرجع فقال: ما وجدتُ شيئًا، ولكن:',hd:'رأيتُ يا معشر قريش البلايا تحمل المنايا، نواضح يثرب تحمل الموت الناقع… والله ما أرى أن يُقتل رجلٌ منهم حتى يقتل رجلًا منكم',s:[192,193]},
 {k:'p',q:'فمشى حكيم بن حزام إلى عتبة بن ربيعة يدعوه أن يرجع بالناس. فخطب عتبة يدعوهم إلى الرجوع. فماذا قال أبو جهل؟',o:['رأيُ عتبة هو الصواب','انتفخ والله سَحَره حين رأى محمّدًا وأصحابه','نستشير القوم غدًا'],a:1,x:'ثم بعث أبو جهل إلى عامر بن الحضرميّ، أخي المقتول في نخلة: «هذا حليفك يريد أن يرجع بالناس، وقد رأيتَ ثأرك بعينك». فصرخ عامر: واعمراه، واعمراه.',y:'فحمي القوم، وفسد على الناس الرأي الذي دعاهم إليه عتبة. ويقول الكتاب: هكذا تغلّب الطيش على الحكمة.',s:[193,195]},
 {h:'صاحب الجمل الأحمر',x:'ولمّا تراءى الجمعان قال ﷺ:',hd:'اللهمّ هذه قريشٌ قد أقبلت بخُيَلائها وفخرها، تُحادّك وتكذّب رسولك، اللهمّ فنصرك الذي وعدتني',y:'ورأى عتبة بن ربيعة على جملٍ له أحمر، فقال: «إن يكن في أحدٍ من القوم خيرٌ فعند صاحب الجمل الأحمر، إن يطيعوه يرشدوا».',s:195},
 {k:'p',q:'وبينما يعدّل الصفوف بقِدحٍ في يده، طعن سواد بن غزيّة في بطنه وقال: «استوِ يا سواد». قال: أوجعتني فأقِدني. فكشف ﷺ عن بطنه وقال: «استقِد». فماذا فعل سواد؟',o:['اعتنقه وقبّل بطنه','ضربه كما ضُرب','رجع إلى الصفّ ساكتًا'],a:0,x:'قال: «يا رسول الله، قد حضر ما ترى، فأردتُ أن يكون آخرَ العهد بك أن يمسّ جلدي جلدَك». فدعا له بخير.',s:195},
 {h:'لا تسلّوا السيوف',x:'وأمر جيشه ألّا يبدؤوا القتال حتى يتلقّوا منه الأوامر الأخيرة، ثم قال:',hd:'إذا أكثبوكم فارموهم، واستبقوا نبلكم، ولا تسلّوا السيوف حتى يغشوكم',y:'ويفسّر الكتاب «أكثبوكم» بـ«كثروكم». ثم رجع إلى العريش هو وأبو بكر، وقام سعد بن معاذ بالحراسة على بابه.',s:195},
 {h:'الاستفتاح',x:'وأمّا أبو جهل فاستفتح يومئذٍ فقال: «اللهمّ أقطعُنا للرحم، وآتانا بما لا نعرفه، فأحِنْه الغداة. اللهمّ أيّنا كان أحبّ إليك وأرضى عندك فانصره اليوم». وفي ذلك أنزل الله:',v:[`الأنفال`,19,`إِن تَسۡتَفۡتِحُواْ فَقَدۡ جَآءَكُمُ ٱلۡفَتۡحُۖ وَإِن تَنتَهُواْ فَهُوَ خَيۡرࣱ لَّكُمۡۖ وَإِن تَعُودُواْ نَعُدۡ وَلَن تُغۡنِيَ عَنكُمۡ فِئَتُكُمۡ شَيۡـࣰٔا وَلَوۡ كَثُرَتۡ وَأَنَّ ٱللَّهَ مَعَ ٱلۡمُؤۡمِنِينَ`,0,0],s:195},
 {h:'أوّل وقود المعركة',x:'خرج الأسود بن عبد الأسد المخزوميّ يقول: «أعاهد الله لأشربنّ من حوضهم، أو لأهدمنّه، أو لأموتنّ دونه». فخرج إليه حمزة فضربه، فأطنّ قدمه بنصف ساقه.',y:'فحبا إلى الحوض حتى اقتحم فيه، يريد أن تبرّ يمينه، فثنّى عليه حمزة بضربةٍ أتت عليه وهو داخل الحوض. وكان هذا أوّل قتلٍ أشعل نار المعركة.',s:196},
 {k:'p',q:'خرج عتبة وشيبة ابنا ربيعة، والوليد بن عتبة، يطلبون المبارزة. فخرج إليهم ثلاثةٌ من شباب الأنصار. فماذا قالوا لهم؟',o:['مرحبًا، هلمّوا','أكفاءٌ كرام، ما لنا بكم حاجة، نريد بني عمّنا','رجعوا إلى صفّهم صامتين'],a:1,x:'ثم نادى مناديهم: «يا محمّد، أخرج إلينا أكفاءنا من قومنا». فقال ﷺ: «قم يا عبيدة بن الحارث، وقم يا حمزة، وقم يا عليّ».',s:196},
 {h:'المبارزة',x:'خرج عبيدة وحمزة وعليّ إلى عتبة وشيبة والوليد، فقُتل الثلاثة من المشركين، وأُصيب عبيدة إصابةً بالغة.',y:'واحتمله حمزة وعليّ وقد قُطعت رجله، فمات بالصفراء والمسلمون في طريقهم إلى المدينة.',s:196},
 {h:'أحدٌ أحد',x:'فقد المشركون ثلاثةً من خيرة فرسانهم دفعةً واحدة، فاستشاطوا غضبًا، وكرّوا على المسلمين كرّة رجلٍ واحد.',y:'وتلقّى المسلمون هجماتهم المتوالية مرابطين في مواقعهم، يدافعون ويُلحقون بهم خسائر فادحة، وهم يقولون: أحدٌ أحد.',s:[196,197]},
 {h:'هذه العصابة',x:'وكان ﷺ يناشد ربّه ما وعده من النصر، حتى إذا حمي الوطيس قال:',hd:'اللهمّ إن تهلِك هذه العصابة اليوم لا تُعبد، اللهمّ إن شئتَ لم تُعبد بعد اليوم أبدًا',y:'وبالغ في الابتهال حتى سقط رداؤه عن منكبيه، فردّه عليه أبو بكر وقال: «حسبك يا رسول الله، ألححتَ على ربّك». وأوحى الله إليه:',v:[`الأنفال`,9,`أَنِّي مُمِدُّكُم بِأَلۡفࣲ مِّنَ ٱلۡمَلَـٰٓئِكَةِ مُرۡدِفِينَ`,1,0],s:197},
 {k:'p',q:'أغفى ﷺ إغفاءةً واحدة، ثم رفع رأسه. فماذا قال؟',o:['ارجعوا إلى المدينة','أبشر يا أبا بكر، هذا جبريل على ثناياه النقع','إنّ القوم أكثر منّا'],a:1,x:'و«النقع»: الغبار.',s:197},
 {h:'سيُهزم الجمع',x:'ثم خرج ﷺ من باب العريش، يثب في الدرع، ويقول:',v:[`القمر`,45,`سَيُهۡزَمُ ٱلۡجَمۡعُ وَيُوَلُّونَ ٱلدُّبُرَ`,0,0],s:197},
 {h:'شاهت الوجوه',x:'ثم أخذ حفنةً من الحصباء، فاستقبل بها قريشًا وقال: «شاهت الوجوه»، ورمى بها في وجوههم. فما من المشركين أحدٌ إلّا أصاب عينه ومنخريه وفمه من تلك القبضة. وفي ذلك أنزل الله:',v:[`الأنفال`,17,`وَمَا رَمَيۡتَ إِذۡ رَمَيۡتَ وَلَٰكِنَّ ٱللَّهَ رَمَىٰ`,1,1],g:'hasba',s:197},
 {h:'شُدّوا',x:'ثم أمر بالهجوم المضادّ فقال: «شُدّوا»، وحرّضهم قائلًا:',hd:'والذي نفس محمّدٍ بيده، لا يقاتلهم اليوم رجلٌ فيُقتل صابرًا محتسبًا مقبلًا غير مدبر، إلّا أدخله الله الجنّة',y:'وقال: «قوموا إلى جنّةٍ عرضها السماوات والأرض».',s:197},
 {k:'p',q:'قال عمير بن الحمام: بخٍ بخ، رجاء أن يكون من أهلها. قال ﷺ: «فإنّك من أهلها». فأخرج تمراتٍ من قَرَنه فجعل يأكل. ثم ماذا؟',o:['أكملها ثم قاتل','وزّعها على أصحابه','رمى بها وقاتل حتى قُتل'],a:2,x:'قال: «لئن أنا حييتُ حتى آكل تمراتي هذه، إنّها لحياةٌ طويلة»، فرمى بها، ثم قاتلهم حتى قُتل.',g:'tamarat',s:198,r:'مسلم'},
 {h:'حاسرًا',x:'وسأله عوف بن الحارث، ابن عفراء: «يا رسول الله، ما يُضحك الربَّ من عبده؟» قال: «غمسُه يدَه في العدوّ حاسرًا».',y:'فنزع درعًا كانت عليه فقذفها، ثم أخذ سيفه فقاتل القوم حتى قُتل.',s:198},
 {h:'أقدِم حيزوم',x:'وكانت حدّة هجمات العدوّ قد ذهبت، فقام المسلمون بهجومٍ كاسح، ونصرتهم الملائكة. قال ابن عبّاس: بينما رجلٌ من المسلمين يشتدّ في أثر مشرك، إذ سمع ضربةً بالسوط فوقه، وصوتَ الفارس يقول: «أقدِم حيزوم».',y:'فحدّث بذلك النبيَّ ﷺ، فقال: «صدقت، ذلك من مدد السماء الثالثة».',s:198},
 {k:'p',q:'جاء أنصاريٌّ بالعبّاس بن عبد المطّلب أسيرًا. فقال العبّاس: والله ما هذا أسرني! فمن قال إنّه أسره؟',o:['حمزة بن عبد المطّلب','رجلٌ أجلح، من أحسن الناس وجهًا، على فرسٍ أبلق','عمر بن الخطّاب'],a:1,x:'قال: «وما أراه في القوم». فقال الأنصاريّ: أنا أسرته يا رسول الله. فقال ﷺ:',hd:'اسكت، فقد أيّدك الله بملكٍ كريم',s:198},
 {h:'إنّي أرى ما لا ترون',x:'ولمّا رأى إبليس، وهو في صورة سراقة، ما يفعل الملائكة بالمشركين، نكص على عقبيه. فتشبّث به الحارث بن هشام، فوكزه في صدره فألقاه. فقالوا: إلى أين يا سراقة؟ ألم تقل إنّك جارٌ لنا؟ فقال:',hd:'إنّي أرى ما لا ترون، إنّي أخاف الله، والله شديد العقاب',y:'ثم فرّ حتى ألقى نفسه في البحر. وأخذت جموع المشركين في الفرار، والمسلمون يأسرون ويقتلون.',s:199},
 {k:'p',q:'قال عبد الرحمن بن عوف: كان عن يميني ويساري فتيان حديثا السنّ، فسألاني عن أبي جهل، فدللتهما عليه، فضرباه بسيفيهما. فقال كلٌّ منهما: أنا قتلته. فنظر ﷺ في السيفين. فماذا قال؟',o:['كلاكما قتله','أنت يا معاذ','لم يقتله أحدكما'],a:0,x:'قال أحدهما قبلها: «أُخبرتُ أنّه يسبّ رسول الله ﷺ. والذي نفسي بيده لئن رأيته لا يفارق سوادي سوادَه حتى يموت الأعجلُ منّا».',y:'والفتيان: معاذ بن عمرو بن الجموح، ومعوّذ بن عفراء. وقضى ﷺ بسلبه لمعاذ، لأنّ معوّذًا قُتل شهيدًا في المعركة نفسها.',s:[199,200],r:'البخاري'},
 {h:'يدٌ تُسحب',x:'قال معاذ: سمعتهم يقولون وأبو جهل في مثل الحَرَجة: «أبو الحكم لا يُخلص إليه»، فصمدتُ نحوه حتى ضربته، فأطننت قدمه بنصف ساقه.',y:'وضربني ابنه عكرمة على عاتقي فطرح يدي، فتعلّقت بجلدةٍ من جنبي، فقاتلتُ عامّة يومي وإنّي لأسحبها خلفي، فلمّا آذتني وضعت عليها قدمي ثم تمطّيت بها حتى طرحتها.',n:'والحَرَجة في الكتاب: الشجر الملتفّ، شبّه بها الرماح والسيوف حول أبي جهل. وبقي معاذ إلى زمن عثمان.',s:200,r:'ابن إسحاق'},
 {h:'رُويعي الغنم',x:'ولمّا انتهت المعركة قال ﷺ: «من ينظر ما صنع أبو جهل؟». فوجده عبد الله بن مسعود وبه آخر رمق، فوضع رجله على عنقه. فقال أبو جهل: «لمن الدائرة اليوم؟» قال: «لله ورسوله». فقال:',hd:'لقد ارتقيتَ مرتقًى صعبًا يا رُويعي الغنم',y:'وكان ابن مسعود من رعاة الغنم في مكّة. فلمّا جاء النبيَّ ﷺ بالخبر، قال: «الله أكبر، الحمد لله الذي صدق وعده، ونصر عبده، وهزم الأحزاب وحده»، ثم قال: «هذا فرعون هذه الأمّة».',s:[200,201]},
 {h:'إلّا العبّاس',x:'وفي هذه المعركة، كما يقول الكتاب، التقى الآباء بالأبناء، والإخوة بالإخوة، فرّقت بينهم المبادئ. وقال ﷺ: إنّ رجالًا من بني هاشم وغيرهم أُخرجوا كرهًا، فمن لقي أحدًا من بني هاشم، أو أبا البختريّ، أو العبّاس، فلا يقتله.',y:'فقال أبو حذيفة بن عتبة: أنقتل آباءنا وأبناءنا وإخواننا ونترك العبّاس؟ والله لئن لقيتُه لألحمنّه بالسيف. فبلغت رسول الله ﷺ، فقال لعمر: «يا أبا حفص، أيُضرب وجه عمّ رسول الله بالسيف؟!». فكان أبو حذيفة يقول: ما زلتُ منها خائفًا إلّا أن تكفّرها عنّي الشهادة. فقُتل يوم اليمامة شهيدًا.',s:201,r:'ابن إسحاق، عن ابن عبّاس'},
 {k:'p',q:'نُهي عن قتل أبي البختريّ، لأنّه كان أكفّ القوم عن النبيّ ﷺ بمكّة. فلقيه المجذّر بن زياد ومعه زميل، فأخبره بالنهي. فماذا قال أبو البختريّ؟',o:['وزميلي؟','أستسلم إذن','لا حاجة لي بذلك'],a:0,x:'قال المجذّر: لا والله ما نحن بتاركي زميلك. فقال: «والله إذن لأموتنّ أنا وهو جميعًا». ثم اقتتلا، فاضطرّ المجذّر إلى قتله.',s:201},
 {k:'p',q:'كان أميّة بن خلف يعذّب بلالًا بمكّة. فرآه بلالٌ يوم بدر أسيرًا مع عبد الرحمن بن عوف. فماذا قال؟',o:['دعه فهو أسيرك','رأسُ الكفر أميّة بن خلف، لا نجوتُ إن نجا','سأشكوه إلى رسول الله ﷺ'],a:1,x:'ثم صرخ: يا أنصار الله… فأحاطوا بهما حتى قتلوا أميّة وابنه، وعبد الرحمن يذبّ عنه.',y:'فكان عبد الرحمن يقول: «يرحم الله بلالًا، ذهبت أدراعي، وفجعني بأسيري».',s:202},
 {k:'p',q:'مرّ مصعب بن عمير بأخيه أبي عزيز أسيرًا، وأنصاريٌّ يشدّ يده. فماذا قال مصعب للأنصاريّ؟',o:['أطلقه، فهو أخي','شُدّ يديك به، فإنّ أمّه ذات متاع، لعلّها تفديه منك','دعه لي'],a:1,x:'فقال أبو عزيز: «أهذه وَصاتك بي؟» فقال مصعب: «إنّه أخي دونك».',y:'وقتل عمر بن الخطّاب يومئذٍ خاله العاص بن هشام.',s:[202,203]},
 {h:'العون',x:'وانقطع يومئذٍ سيف عكّاشة بن محصن، فأتى النبيَّ ﷺ، فأعطاه جِذلًا من حطب وقال: «قاتل بهذا يا عكّاشة». فلمّا هزّه عاد سيفًا في يده، طويل القامة، شديد المتن، أبيض الحديدة.',y:'فقاتل به حتى فتح الله للمسلمين، وكان يسمّى «العون»، وبقي عنده يشهد به المشاهد، حتى قُتل في حروب الردّة وهو عنده.',g:'aun',s:203},
 {h:'وجه أبي حذيفة',x:'ولمّا سُحب عتبة بن ربيعة إلى القليب، نظر ﷺ في وجه ابنه أبي حذيفة فإذا هو كئيب، فقال: «لعلّك قد دخلك من شأن أبيك شيء؟». فقال:',hd:'لا والله… ولكنّني كنتُ أعرف من أبي رأيًا وحلمًا وفضلًا، فكنتُ أرجو أن يهديه ذلك إلى الإسلام',y:'فلمّا رأى ما مات عليه أحزنه ذلك. فدعا له ﷺ بخير، وقال له خيرًا.',s:203},
 {h:'القتلى',x:'انتهت المعركة بهزيمةٍ ساحقة للمشركين، وبفتحٍ مبين للمسلمين.',st:['١٤','شهيدًا: ستّةٌ من المهاجرين وثمانيةٌ من الأنصار'],y:'وقُتل من المشركين سبعون، وأُسر سبعون، عامّتهم من القادة والزعماء.',s:203},
 {h:'بئس العشيرة',x:'ووقف ﷺ على القتلى فقال:',hd:'بئس العشيرة كنتم لنبيّكم: كذّبتموني وصدّقني الناس، وخذلتموني ونصرني الناس، وأخرجتموني وآواني الناس',y:'ثم أمر بأربعةٍ وعشرين رجلًا من صناديدهم فقُذفوا في بئرٍ من آبار بدر.',s:[203,204]},
 {k:'p',q:'وفي اليوم الثالث وقف على شَفة البئر يناديهم بأسمائهم: «فإنّا قد وجدنا ما وعدنا ربّنا حقًّا، فهل وجدتم ما وعد ربّكم حقًّا؟». فقال عمر: ما تكلّم من أجسادٍ لا أرواح لها؟ فبماذا أجاب؟',o:['ما أنتم بأسمع لما أقول منهم','إنّما أكلّم نفسي','إنّه دعاءٌ لهم'],a:0,x:'قال: «والذي نفس محمّدٍ بيده، ما أنتم بأسمع لما أقول منهم»، وفي رواية: «ولكن لا يجيبون».',s:204,r:'متّفق عليه، عن أبي طلحة'},
 {k:'p',q:'وصل إلى مكّة الحَيْسُمان الخزاعيّ، فجعل يعدّ القتلى من أشراف قريش. فقال صفوان بن أميّة: والله إن يعقل هذا! فاسألوه عنّي. فماذا قال؟',o:['قُتل صفوان أيضًا','لا أعرف صفوان','ها هو ذا جالسٌ في الحِجر، وقد رأيتُ أباه وأخاه حين قُتلا'],a:2,x:'وكان المشركون قد فرّوا من بدر متفرّقين في الوديان والشعاب، يتّجهون إلى مكّة مذعورين. هكذا تلقّت مكّة أنباء الهزيمة.',s:204,r:'ابن إسحاق'},
 {h:'أبو لهب',x:'قال أبو رافع: سأل أبو لهب أبا سفيان بن الحارث عن الخبر، فقال: «لقينا رجالًا بيضًا على خيلٍ بُلقٍ بين السماء والأرض». فقلت: تلك والله الملائكة. فضربني أبو لهب، فقامت أمّ الفضل إلى عمودٍ فضربته به، وقالت: «استضعفته أن غاب عنه سيّده».',y:'فما عاش أبو لهب إلّا سبع ليالٍ حتى رماه الله بالعدسة، وهي قرحةٌ تتشاءم بها العرب. ومنعت قريشٌ النياحة على القتلى، لئلّا يشمت بهم المسلمون.',s:[204,205]},
 {k:'p',q:'أرسل ﷺ بشيرين إلى المدينة: عبد الله بن رواحة وزيد بن حارثة. ورأى أحد المنافقين زيدًا على القصواء، ناقة النبيّ ﷺ. فماذا قال؟',o:['انتصر محمّد','لقد قُتل محمّد، وهذه ناقته نعرفها','هذه ناقةٌ ضلّت عن صاحبها'],a:1,x:'وكان اليهود والمنافقون قد أشاعوا خبر مقتله ﷺ. فلمّا بلغ الرسولان تأكّد الناس من الفتح، فاهتزّت المدينة تهليلًا وتكبيرًا.',y:'قال أسامة بن زيد: أتانا الخبر حين سوّينا التراب على رقيّة بنت رسول الله ﷺ، وكانت عند عثمان.',s:[205,206]},
 {h:'يسألونك عن الأنفال',x:'أقام ﷺ ببدر ثلاثة أيّام. واختلف الجيش في الغنائم: قال الذين جمعوها: نحن حويناها، وقال الذين طاردوا العدوّ: نحن نحّيناه عنها، وقال الذين أحاطوا بالنبيّ ﷺ: خفنا أن يصيب العدوّ منه غِرّة. فأنزل الله:',v:[`الأنفال`,1,`يَسۡـَٔلُونَكَ عَنِ ٱلۡأَنفَالِۖ قُلِ ٱلۡأَنفَالُ لِلَّهِ وَٱلرَّسُولِۖ فَٱتَّقُواْ ٱللَّهَ وَأَصۡلِحُواْ ذَاتَ بَيۡنِكُمۡۖ وَأَطِيعُواْ ٱللَّهَ وَرَسُولَهُۥٓ إِن كُنتُم مُّؤۡمِنِينَ`,0,0],y:'فقسمها ﷺ بين المسلمين.',s:206,r:'عبادة بن الصامت'},
 {k:'mv',h:'العودة',r:['bdr','sfr','irq','rwh','med'],x:'تحرّك ﷺ بجيشه نحو المدينة ومعه الأسرى، فلمّا خرج من مضيق الصفراء قسم الغنائم بالسواء بعد أن أخذ منها الخُمس.',y:'وفي الصفراء أمر بقتل النضر بن الحارث، وفي عِرق الظُّبية بقتل عقبة بن أبي معيط، وكانا من أشدّ الناس إيذاءً له.',s:207},
 {k:'p',q:'لقيه في الروحاء رؤوس المسلمين يهنّئونه. فقال سلمة بن سلامة: ما الذي تهنّئوننا به؟ فوالله إن لقينا إلّا عجائز صُلعًا كالبُدن! فتبسّم ﷺ. فماذا قال؟',o:['صدقت','يا ابن أخي، أولئك الملأ','بل كانوا أشدّ الناس'],a:1,x:'وقال أُسيد بن حضير: والله ما تخلّفتُ عن بدرٍ وأنا أظنّ أنّك تلقى عدوًّا، ولكن ظننتُ أنّها عير. فقال ﷺ: «صدقت».',y:'ثم دخل المدينة منصورًا، فأسلم بشرٌ كثير، ودخل عبد الله بن أُبيّ وأصحابه في الإسلام ظاهرًا.',s:207},
 {k:'p',q:'استشار ﷺ أصحابه في الأسرى. فرأى أبو بكرٍ أخذ الفدية، ورأى عمر قتلهم. فبأيّ الرأيين أخذ؟',o:['برأي عمر','برأي أبي بكر: الفداء','أطلقهم كلّهم بلا شيء'],a:1,x:'فلمّا كان الغد وجده عمر وأبا بكرٍ يبكيان. وأنزل الله:',v:[`الأنفال`,67,`مَا كَانَ لِنَبِيٍّ أَن يَكُونَ لَهُۥٓ أَسۡرَىٰ حَتَّىٰ يُثۡخِنَ فِي ٱلۡأَرۡضِۚ تُرِيدُونَ عَرَضَ ٱلدُّنۡيَا وَٱللَّهُ يُرِيدُ ٱلۡأٓخِرَةَۗ وَٱللَّهُ عَزِيزٌ حَكِيمࣱ`,0,0],y:'ويقول الكتاب إنّ الله أذن بالفداء من قبل، فلم يُعذَّبوا، وإنّما جاء العتاب لأنّهم أسروا قبل أن يُثخنوا في الأرض.',s:208},
 {k:'p',q:'كان الفداء من أربعة آلاف درهم إلى ألف. فمن لم يكن عنده فداء، فكيف يفدي نفسه؟',o:['يبقى أسيرًا','يعلّم عشرة غلمانٍ من المدينة الكتابة','يخدم في المدينة سنة'],a:1,x:'كان أهل مكّة يكتبون، وأهل المدينة لا يكتبون. فمن لم يكن عنده فداء دُفع إليه عشرة غلمان يعلّمهم، فإذا حذقوا فهو فداؤه.',y:'وكان الصحابة قبل ذلك يأكلون التمر، ويقدّمون لأسراهم الخبز، عملًا بوصيّة النبيّ ﷺ بهم.',s:[208,209]},
 {h:'القلادة',x:'وكان في الأسرى أبو العاص، زوج زينب بنت رسول الله ﷺ. فبعثت في فدائه بمال، وبعثت فيه بقلادةٍ كانت عند خديجة، أدخلتها بها على أبي العاص.',y:'فلمّا رآها ﷺ رقّ لها رقّةً شديدة، واستأذن أصحابه في إطلاقه ففعلوا، واشترط عليه أن يُخلّي سبيل زينب، فخلّاها فهاجرت.',g:'qilada',s:209},
 {h:'أوّل عيد',x:'وفي السنة الثانية فُرض صيام رمضان وزكاة الفطر. وكان أوّل عيدٍ عيّد به المسلمون في شوّال سنة ٢هـ، إثر الفتح في بدر.',y:'خرجوا يرفعون أصواتهم بالتكبير والتوحيد والتحميد، والله يذكّرهم:',v:[`الأنفال`,26,`وَٱذۡكُرُوٓاْ إِذۡ أَنتُمۡ قَلِيلࣱ مُّسۡتَضۡعَفُونَ فِي ٱلۡأَرۡضِ تَخَافُونَ أَن يَتَخَطَّفَكُمُ ٱلنَّاسُ فَـَٔاوَىٰكُمۡ وَأَيَّدَكُم بِنَصۡرِهِۦ وَرَزَقَكُم مِّنَ ٱلطَّيِّبَٰتِ لَعَلَّكُمۡ تَشۡكُرُونَ`,0,0],s:210},
 {k:'o',h:'رتّب الطريق إلى بدر',q:'اضغطها بترتيبها، كما جاءت في الكتاب:',o:['الإذن بالقتال','سريّة نخلة','العير تُفلت','الشورى في ذَفِران','المبارزة','أوّل عيد']},
 {k:'e',h:'بدر الكبرى'}];

const PARTS=[[1,'قريش تتوعّد','وجد المسلمون في المدينة مأمنًا… لكنّ قريشًا لم تكفّ عنهم:'],
 [7,'الإذن بالقتال والبعوث','في هذه الظروف الخطيرة نزل أمرٌ جديد:'],
 [19,'الخروج إلى العير','ثم رجعت من الشام العيرُ التي فاتتهم:'],
 [33,'الشورى','أفلتت العير، وجاء جيش مكّة. فماذا يفعل المسلمون؟'],
 [37,'ليلة بدر','عزموا على اللقاء، فساروا حتى نزلوا قريبًا من بدر:'],
 [45,'المعركة','وأصبحت قريش في وادي بدر:'],
 [69,'روائع الإيمان','ويذكر الكتاب من هذه المعركة مناظر تبرز فيها قوّة العقيدة:'],
 [75,'بعد المعركة','انتهت المعركة. فماذا بعدها؟']];
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="bdparts">${PARTS.map((p,k)=>`<li><b>${ar(k+1)}</b>${p[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="bdbr">${p[2]}</p>`:''};
const css=`.bd .bdgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.bd .bdgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.bd .bdgwh{margin:14px 0 0}
.bd{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#3b5b92;--acr:59,91,146}
.bd:focus{outline:none}
.bd .bdtop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.bd .bdx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.bdt{text-align:center;font:700 19px/1.3 "Amiri",serif}
.bdpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.bdpt:empty{display:none}
.bdbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.bdbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.bdparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.bdparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.bdparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.bdbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.bdbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.bdbagb.bump{animation:bdbump .5s}
@keyframes bdbump{40%{transform:scale(1.15)}}
.bdw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.bdmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.bdd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.bdd:empty{visibility:hidden}
.bdn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.bdbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.bdbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.bdc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.bdc::-webkit-scrollbar{display:none}
.bdin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.bd .bdc{touch-action:pan-y}.bdin.drag{transition:none}.bdin.snap{transition:transform .2s}
.bdin.fw{animation:bdfw .45s cubic-bezier(.2,.8,.3,1) both}.bdin.bk{animation:bdbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes bdfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes bdbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.bdh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.bdp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.bdp.sm{font-size:16px;color:var(--k-5a4f40)}
.bdnote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.bdv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.bdv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.bdv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.bdv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.bdhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.bdst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.bdst b{font:700 40px/1 "Amiri",serif}.bdst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.bdk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.bdq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.bd .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.bd .op{margin:0}.bd .op:disabled{cursor:default}
.bd .rev{margin:0}
.bdsrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.bdsrc span{border:0!important}.bdsrc button,.bdsrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.bdsrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.bdsrc small[hidden]{display:none}
.bdg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:bdgin .6s cubic-bezier(.2,.8,.3,1) both}
.bdg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.bdg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.bdg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes bdgin{from{opacity:0;transform:scale(.85)}}
.bdord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.bdord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.bdord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.bdord button.bad{animation:shake .4s;border-color:#e08a8a}
.bdord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.bdend{display:grid;gap:10px}.bdend .cta,.bdend .ghost{margin:0}
.bdstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.bdstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.bdstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.bdstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.bdnav{display:none!important} .bdbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .bd:has(.bdend) .bdbk{display:none}
.bdnav .cta,.bdnav .ghost{margin:0}
.bdnav .ghost{flex:0 0 34%}.bdnav .cta{flex:1}
.bdnav .cta.off{opacity:.35}
.bdnav [hidden],.bdnav[hidden]{display:none!important}
.bdhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.bdhint.sh{animation:shake .4s}.bdhint:empty{display:none}
.bdsheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:bdfade .25s both}
@keyframes bdfade{from{opacity:0}}
.bdsheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:bdup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes bdup{from{transform:translateY(40px)}}
.bdsheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.bdsheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.bditems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.bditem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.bditem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.bditem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.bditem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.bditem.lk{opacity:.45}.bditem.lk svg{stroke:var(--k-b9a687)}
.bdsheet .ghost{margin-top:14px}
.bdban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.bdban:active{transform:scale(.98)}
.bdban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.bdban span{flex:1}
.bdban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.bdban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.bdban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
.bdmap{position:relative;margin:2px 0}
.bdmap svg{direction:ltr;display:block;width:100%;height:auto;max-height:40vh;margin:0 auto}
.bdmap .rt{fill:none;stroke:var(--k-cdbb9c);stroke-width:2;stroke-dasharray:3 5;stroke-linecap:round;stroke-linejoin:round}
.bdmap .dn{fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.bdmap .pt{fill:var(--k-f5efe3);stroke:var(--k-b9a687);stroke-width:1.5}.bdmap .pt.on{fill:var(--ac);stroke:var(--ac)}.bdmap .pt.an{fill:var(--k-e8dfcd);stroke:var(--k-c9b99c)}
.bdmap .lb{font:600 11px "Noto Naskh Arabic",serif;fill:var(--k-6f6352)}.bdmap .lb.an{fill:var(--k-a89b84);font-weight:500}
.bdmap .sea{font:500 10px "Noto Naskh Arabic",serif;fill:#9fb3bf}
.bdmap .wv{fill:none;stroke:#bccbd3;stroke-width:1.2;stroke-linecap:round}
.bdmap .me circle{fill:var(--ac)}.bdmap .me .rg{fill:none;stroke:var(--ac);stroke-width:1.5;opacity:.5;transform-box:fill-box;transform-origin:center;animation:bdrg 1.8s infinite}
@keyframes bdrg{0%{transform:scale(.6);opacity:.7}100%{transform:scale(1.6);opacity:0}}
@media (max-height:640px){.bdh{font-size:25px}.bdp{font-size:17.5px;line-height:1.85}.bdin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
const P={med:[262,22,'المدينة',-8,4,'end'],rwh:[228,46,'الروحاء',0,16,'middle'],irq:[198,54,'عرق الظُّبية',0,-9,'middle'],sfr:[166,62,'الصفراء',0,16,'middle'],dhf:[138,70,'ذَفِران',0,-9,'middle'],bdr:[106,82,'بدر',-9,4,'end'],jhf:[92,122,'الجحفة',8,4,'start'],qud:[140,132,'قُديد',0,16,'middle'],usf:[196,140,'عُسفان',0,16,'middle'],mak:[252,146,'مكّة',-8,4,'end'],shm:[114,12,'من الشام',8,4,'start'],cv1:[110,64,'',0,0,'start'],cv2:[62,72,'',0,0,'start'],cv3:[58,148,'نحو الساحل',8,-2,'start']};
const ANC=['med','mak','bdr'];
function mapSvg(c){const R=c.r,ks=[...new Set(ANC.concat(R))],d='M'+R.map(k=>P[k][0]+' '+P[k][1]).join(' L');
 return `<svg viewBox="0 0 300 160" aria-hidden="true">
 <path class="wv" d="M14 40q6-4 12 0t12 0M10 76q6-4 12 0t12 0M16 112q6-4 12 0t12 0M12 146q6-4 12 0t12 0"/>
 <text class="sea" x="8" y="94" text-anchor="middle" transform="rotate(-90 8 94)">البحر الأحمر</text>
 <path class="rt" d="${d}"/><path class="dn" d="${d}"/>
 ${ks.map(k=>{const p=P[k],i=R.indexOf(k);return `${p[2]||i<0?`<circle class="pt${i<0?' an':''}" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="${i<0?3:4}"/>`:''}${p[2]?`<text class="lb${i<0?' an':''}" x="${p[0]+p[3]}" y="${p[1]+p[4]}" text-anchor="${p[5]}">${p[2]}</text>`:''}`}).join('')}
 <g class="me"><circle class="rg" cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="5.5"/></g></svg>`}
function mapRun(box,c){const svg=box.querySelector('.bdmap svg');if(!svg)return;const dn=svg.querySelector('.dn'),me=svg.querySelector('.me'),T=dn.getTotalLength(),R=c.r;
 const cum=[0];for(let i=1;i<R.length;i++)cum.push(cum[i-1]+Math.hypot(P[R[i]][0]-P[R[i-1]][0],P[R[i]][1]-P[R[i-1]][1]));const sc=T/(cum[cum.length-1]||1);
 dn.style.strokeDasharray=T;
 const put=l=>{dn.style.strokeDashoffset=T-l;const q=dn.getPointAtLength(l);me.setAttribute('transform',`translate(${q.x} ${q.y})`);svg.querySelectorAll('.pt').forEach(e=>{const i=+e.dataset.i;if(i>=0)e.classList.toggle('on',cum[i]*sc<=l+0.5)})};
 put(0);if(matchMedia('(prefers-reduced-motion: reduce)').matches){put(T);return}
 const t0=performance.now()+350,D=Math.min(2600,1300+R.length*300);const step=t=>{if(!svg.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/D)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;put(T*e);if(u<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
const dateAt=i=>SC[i].d||'';
const aya=v=>`<p class="bdv">${v[3]?'… ':''}${v[2]}${v[4]?' …':''} <span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('badr',gl(c)):gl(c).map(k=>`<div class="bdg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.bdbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-bdo="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["الصُّباة","الصُّباة","جمع صابئ: من خرج من دينٍ إلى دين، وكانت قريش تسمّي من أسلم صابئًا","النهاية لابن الأثير ٣/ ٣"],["خضراءكم","أباد خضراءهم","أهلك جماعتهم","النهاية لابن الأثير ٢/ ٤٢"],["سِيف البحر","سِيف البحر","ساحله","النهاية لابن الأثير ٢/ ٤٣٤"],["الساقة","الساقة","مؤخّرة الجيش","النهاية لابن الأثير ٢/ ٤٢٤"],["جدع أنفه","جدع أنفه","قطعه","النهاية لابن الأثير ١/ ٢٤٦"],["اللطيمة","اللطيمة","الإبل التي تحمل العِطر والبَزّ للتجارة","النهاية لابن الأثير ٤/ ٢٥١"],["علائفُ يثرب","علائف","جمع عَليفة: الدابّة تُحبَس وتُعلَف ولا تُرسَل للرعي؛ يريد إبل أهل يثرب المعلوفة بالنوى","لسان العرب لابن منظور ٩/ ٢٥٦"],["يجوس","يجوس","يتردّد ويطوف","مختار الصحاح للرازي ص٦٤"],["بَرْك الغِماد","بَرْك الغِماد","موضعٌ بعيد","النهاية لابن الأثير ١/ ١٢١"],["أفلاذ كبدها","أفلاذ كبدها","قطع كبدها، يريد: أشرافها ووجوهها","لسان العرب لابن منظور ٣/ ٥٠٣"],["نُغوّر","نُغوّر","نَدفن الآبار ونطمّها","النهاية لابن الأثير ٣/ ٣٢٠"],["القُلُب","القُلُب","جمع قليب: البئر","لسان العرب لابن منظور ١/ ٦٨٩"],["عريشًا","العريش","ما يُستظلّ به","النهاية لابن الأثير ٣/ ٢٠٧"],["نواضح يثرب","النواضح","الإبل التي يُستقى عليها الماء","النهاية لابن الأثير ٥/ ٦٩"],["بقِدحٍ","القِدح","السهم قبل أن يُراش ويُركَّب نصلُه","النهاية لابن الأثير ٤/ ٢٠"],["فأقِدني","أقِدني","اقتصّ لي","النهاية لابن الأثير ٤/ ١١٩"],["فأحِنْه","أحِنْه","أهلِكه","مختار الصحاح للرازي ص٨٦"],["الوطيس","حمي الوطيس","اشتدّت الحرب","النهاية لابن الأثير ٥/ ٢٠٤"],["قَرَنه","القَرَن","جَعبة النُّشّاب","لسان العرب لابن منظور ١٣/ ٣٣٩"],["حاسرًا","حاسرًا","لا دِرع عليه ولا مِغفر","النهاية لابن الأثير ١/ ٣٨٣"],["حيزوم","حيزوم","اسم فرس جبريل","لسان العرب لابن منظور ١٢/ ١٣٣"],["جِذلًا","الجِذل","أصل الشجرة وعودٌ منها","النهاية لابن الأثير ١/ ٢٥١"],["القليب","القليب","البئر","النهاية لابن الأثير ٤/ ٩٨"],["كالبُدن","البُدن","الإبل السِّمان، الواحدة بَدَنة","النهاية لابن الأثير ١/ ١٠٨"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.bdp,.bdhd,.bdq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='bdgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="bdp">${c.y}</p>`:''}${c.z?`<p class="bdp sm">${c.z}</p>`:''}${c.n?`<p class="bdnote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="bdh">${c.h}</h3><p class="bdp">${c.x}</p>${c.hd?`<p class="bdhd">«${c.hd}»</p>`:''}${c.st?`<div class="bdst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="bdp sm">تمرّ القصّة بثمانية أقسام، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;

 if(c.k==='mv')return `${br}<span class="bdk">على الطريق</span><h3 class="bdh">${c.h}</h3><div class="bdmap">${mapSvg(c)}</div><p class="bdp">${c.x}</p>${c.y?`<p class="bdp sm">${c.y}</p>`:''}`;
 if(c.k==='p'){const a=ans[i];return `${br}<span class="bdk">توقّع</span><p class="bdq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="bdp">${c.x}</p>${c.hd?`<p class="bdhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="bdh">${c.h}</h3><p class="bdq">${c.q}</p><div class="bdord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-bdord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="bdh">${c.h}</h3><p class="bdp">من وعيد قريش إلى أوّل عيد: خرجوا إلى عيرٍ فلقوا جيشًا، فكانت بدرٌ أوّلَ معركةٍ من معارك الإسلام الفاصلة.</p>
 <div class="bdstats"><div><b>٣١٣</b><span>رجلًا خرجوا معه ﷺ</span></div><div><b>١٠٠٠</b><span>مقاتلٍ مع قريش</span></div><div><b>١٤</b><span>شهيدًا</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="bdnote">كلّ ما في هذه القصّة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص١٧٥–٢١٠، بصياغتنا.</p>
 <div class="bdend"><button class="ghost" data-bdbag>افتح حقيبة بدر</button><button class="cta" data-bdagain>اقرأها من جديد ↺</button><button class="ghost" data-bdx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.bdhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.bdbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=partAt(cur);ov.querySelector('.bdpt').textContent=k<0?'':ar(k+1)+' · '+PARTS[k][1]}
 ov.querySelector('.bdd').textContent=dateAt(cur);
 ov.querySelector('.bdn').textContent=ar(cur+1)+' / '+ar(SC.length);ov.querySelector('.bdbar i').style.width=((cur+1)/SC.length*100)+'%';
 const box=ov.querySelector('.bdc');box.innerHTML=`<div class="bdin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;
 if(!c.k)give(c);if(c.k==='mv')mapRun(box,c);bagCount();
 const nx=ov.querySelector('.bdnx'),pv=ov.querySelector('.bdpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.bdnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('badr',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='bdsheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة بدر"><h3>حقيبة بدر</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من الطريق إلى بدر'}</p>
 <div class="bditems">${GK.map(k=>/*SHOWALL*/true?`<div class="bditem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="bditem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-bdshx>متابعة القراءة</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.bdsheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('bdgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.bdc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.bdsheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='bd';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','بدر الكبرى');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="bdtop"><button class="x bdx" data-bdx aria-label="إغلاق">✕</button><span class="bdt">بدر الكبرى<small class="bdpt"></small></span><button class="bdbagb" data-bdbag aria-label="حقيبة بدر">${BAGI}<span></span></button></div>
 <div class="bdw"><div class="bdmeta"><span class="bdd"></span><span class="bdn"></span></div><div class="bdbar"><i></i></div><div class="bdc" aria-live="polite"></div>
 <div class="bdnav"><button class="ghost bdpv" data-bdpv>→ السابق</button><button class="cta bdnx" data-bdnx>التالي ←</button></div><p class="bdhint"></p><button class="bdbk" data-bdx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.bdsheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.bdin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.bdin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.bdsheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,bdrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(bdrag){bdrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.bdsheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;bdrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>bdrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.bdsheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.bdc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.bdgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.bdsheet');
  if(sh){if(t.closest('[data-bdshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-bdx]'))return close();
  if(t.closest('[data-bdbag]'))return sheet();
  if(t.closest('[data-bdnx]'))return go(1);
  if(t.closest('[data-bdpv]'))return go(-1);
  if(t.closest('[data-bdagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-bdsrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-bdo]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.bdo;give(SC[cur]);dir='';draw();const b=ov.querySelector('.bdc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-bdord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.bdord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.bdc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 const at=document.querySelector('.scr [data-madina]')||document.querySelector('.scr [data-hijra]')||sub;
 at.insertAdjacentHTML('afterend',`<button class="bdban" data-badr><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 90V12"/><path d="M30 16h44l-10 14 10 14H30"/><path d="M18 90h28"/></svg><span><b>بدر الكبرى</b><small>${s.done?'قرأتها كلّها · اقرأها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'من وعيد قريش إلى أوّل عيد: أوّل معركةٍ فاصلة'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-badr]'))open()});
window.BADR={open,SC,G};
})();
;
/* ==== js/feat/056-seerah-uhud.js ==== */
/*SEERAH-UHUD*/(function(){
/* أُحد: من «الرحيق المختوم» (تجربة)
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت)، ص٢١١–٢٦٣، بصياغتنا.
   الخرائط رسمٌ توضيحيّ: لا تظهر فيها إلّا أماكن وتحرّكاتٌ يذكرها الكتاب، وفي بطاقات الانتقال وحدها.
   s: الصفحة في المطبوع، r: من يعزو إليه الكتابُ الخبرَ. pt: أوّل بطاقةٍ في قسم: [الاسم، جملة الربط].
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟].
   الشرح تحت الكلمات المنقّطة من معاجم اللغة، ويُذكر المعجم والمادّة. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqUhud',HOST='bs',BOOK='الرحيق المختوم';
const G={
 sawiq:{n:'جُرُب السويق',w:'ألقاها رجال أبي سفيان ليخفّوا في الهرب',s:218,ic:'<path d="M32 30c-6 10-10 24-10 36 0 12 12 18 28 18s28-6 28-18c0-12-4-26-10-36z"/><path d="M34 30c4-6 28-6 32 0"/><path d="M40 22l10 8 10-8"/><circle cx="44" cy="60" r="2"/><circle cx="56" cy="66" r="2"/><circle cx="50" cy="54" r="2"/>'},
 risala:{n:'رسالة العبّاس',w:'قطعت نحو خمسمئة كيلومتر في ثلاثة أيّام',s:225,ic:'<path d="M28 20h40a8 8 0 0 1 0 16H36v44a8 8 0 0 1-16 0V28a8 8 0 0 1 8-8z"/><path d="M36 80h36a8 8 0 0 0 0-16H36"/><path d="M44 46h20M44 54h14"/>'},
 lama:{n:'اللأمة',w:'«ما ينبغي لنبيٍّ إذا لبس لأمته أن يضعها»',s:227,ic:'<path d="M30 22l10-6h20l10 6 10 14-10 6v42H30V42l-10-6z"/><path d="M40 16c2 8 18 8 20 0"/><path d="M38 52h24M38 62h24M38 72h24"/>'},
 sayf:{n:'سيف أبي دجانة',w:'أخذه بحقّه، وعصب رأسه بعصابةٍ حمراء',s:232,ic:'<path d="M28 82L70 22"/><path d="M62 30l10 8"/><path d="M24 74l10 10"/><path d="M60 64c8 2 16 6 20 12"/><path d="M60 64c6-2 10 2 8 8"/>'},
 qaws:{n:'القوس',w:'رمى عنها ﷺ حتى اندقّت، فأخذها قتادة',s:247,ic:'<path d="M34 14c34 10 34 62 0 72"/><path d="M34 14v72"/><path d="M34 50h40"/><path d="M66 44l8 6-8 6"/>'},
 liwa:{n:'لواء مصعب',w:'حمله بيمينه ثم بيساره ثم بصدره',s:247,ic:'<path d="M30 90V12"/><path d="M30 16h44l-10 14 10 14H30"/><path d="M18 90h28"/>'},
 sahm:{n:'السهم المبارك',w:'رمى به سعدٌ ثلاث مرّات، فبقي عند بنيه',s:251,ic:'<path d="M20 80L76 24"/><path d="M62 22h16v16"/><path d="M20 80l4-14M20 80l14-4M28 72l4-14M28 72l14-4"/>'},
 daraqa:{n:'درقة عليّ',w:'ملأها ماءً من المهراس، فغسل وجه النبيّ ﷺ',s:252,ic:'<path d="M50 14c14 8 26 8 30 8 0 30-10 52-30 64-20-12-30-34-30-64 4 0 16 0 30-8z"/><path d="M36 48c5 4 9-4 14 0s9 4 14 0"/><path d="M40 60c4 3 7-3 10 0s7 3 10 0"/>'}};
const GK=Object.keys(G);
const SC=[
 {pl:1,h:'أُحد',x:'رجع المسلمون من بدرٍ منصورين. لكنّ هذا النصر لم يُنهِ العداوة، بل زاد أعداءهم غيظًا، فصار المسلمون يواجهون الخطر من أكثر من جهة.',y:'وهذه القصّة من بعد بدر: من أعداءٍ يتربّصون، إلى أُحد، إلى حمراء الأسد.',s:211},
 {pt:['بعد بدر','رجع المسلمون من بدرٍ منصورين… لكنّ أعداءهم لم يهدؤوا:'],h:'أعداءٌ من كلّ جهة',x:'يذكر الكتاب أنّ أعداء المسلمين بعد بدر كانوا عدّة جهات:',y:'قريشٌ التي تريد الثأر لقتلاها، ويهود المدينة، والمنافقون الذين أظهروا الإسلام، والأعراب البدو حول المدينة.',s:211},
 {d:'شوّال ٢هـ',h:'بنو سُليم',x:'وكان أوّل من تحرّك بعد بدرٍ بنو سُليم من غطفان: بلغ النبيَّ ﷺ أنّهم يحشدون قوّاتهم لغزو المدينة.',y:'فباغتهم ﷺ في مئتي راكبٍ في منازلهم بالكُدر، ففرّوا وتركوا خمسمئة بعير.',s:212},
 {k:'p',q:'غنم المسلمون الإبل، وكان معها غلامٌ اسمه يسار. فما صنع به النبيّ ﷺ؟',o:['أبقاه خادمًا له','ردّه إلى قومه','أعتقه'],a:2,x:'وأخذ ﷺ الخُمس، وقسم الباقي، فأصاب كلّ رجلٍ بعيرين. وأقام هناك ثلاثة أيّام ثم رجع إلى المدينة.',s:212},
 {pt:['عمير بن وهب','وفي مكّة كان في القلوب ثأرٌ لقتلى بدر:'],h:'في الحِجر',x:'جلس عمير بن وهب الجمحيّ مع صفوان بن أميّة في الحِجر، بعد بدرٍ بيسير. وكان ابنُ عمير أسيرًا عند المسلمين. فذكرا مصاب أهل القليب، فقال عمير:',hd:'لولا دَينٌ عليّ ليس له عندي قضاء، وعيالٌ أخشى عليهم الضيعة بعدي، لركبتُ إلى محمّدٍ حتى أقتله',y:'فقال صفوان: عليّ دَينك، وعيالك مع عيالي. فاتّفقا على أن يكتما الأمر.',s:[212,213]},
 {h:'السيف المسموم',x:'فشحذ عمير سيفه وسمّه، ثم انطلق حتى قدم المدينة. فبينما هو على باب المسجد ينيخ راحلته، رآه عمر بن الخطّاب فقال: هذا عدوّ الله عمير، ما جاء إلّا لشرّ.',y:'فدخل عمر على النبيّ ﷺ فأخبره، فقال: «أدخله عليّ». فأخذ عمر بحمّالة سيفه في عنقه، وقال لرجالٍ من الأنصار: اجلسوا عند رسول الله ﷺ واحذروا عليه.',s:213},
 {k:'p',q:'قال ﷺ: «أرسله يا عمر، ادنُ يا عمير». فدنا وقال: «أنعِموا صباحًا»، وكانت تحيّة الجاهليّة. فبماذا ردّ عليه ﷺ؟',o:['«أنعم الله صباحك»','«قد أكرمنا الله بتحيّةٍ خيرٍ من تحيّتك: بالسلام، تحيّة أهل الجنّة»','«لا مرحبًا بك»'],a:1,x:'ثم سأله: «ما جاء بك يا عمير؟» قال: جئتُ لهذا الأسير الذي في أيديكم، فأحسنوا فيه. قال: «فما بال السيف في عنقك؟» قال: قبّحها الله من سيوف، وهل أغنت عنّا شيئًا؟',s:213},
 {k:'p',q:'قال ﷺ: «اصدقني، ما الذي جئتَ له؟» قال: ما جئتُ إلّا لذلك. فماذا قال ﷺ؟',o:['«أنت آمن، فارجع إلى قومك»','«فاذهب فخذ أسيرك»','«بل قعدتَ أنت وصفوان في الحِجر… فتحمّل لك صفوان بدَينك وعيالك على أن تقتلني»'],a:2,x:'فقال عمير: أشهد أنّك رسول الله. هذا أمرٌ لم يحضره إلّا أنا وصفوان، فوالله إنّي لأعلم ما أتاك به إلّا الله.',y:'وشهد شهادة الحقّ.',s:[213,214]},
 {h:'فقّهوا أخاكم',x:'فقال ﷺ لأصحابه:',hd:'فقّهوا أخاكم في دينه، وأقرئوه القرآن، وأطلقوا له أسيره',y:'ورجع عمير إلى مكّة يدعو إلى الإسلام، فأسلم على يديه ناسٌ كثير.',s:[213,214]},
 {pt:['بنو قينقاع','أسلم عمير… وفي المدينة نفسها كان خطرٌ آخر:'],h:'يوم بُعاث',x:'مرّ شاس بن قيس، وهو شيخٌ من اليهود، على نفرٍ من الأوس والخزرج في مجلسٍ يتحدّثون فيه، قد جمعهم الإسلام بعد عداوة. فغاظه ما رأى من ألفتهم.',y:'فأمر شابًّا من اليهود أن يجلس إليهم، فيذكّرهم يوم بُعاث وما قيل فيه من الأشعار. ففعل، فتنازعوا وتفاخروا، حتى تواعدوا القتال، وقالوا: السلاحَ السلاح.',s:214},
 {k:'p',q:'فبلغ ذلك النبيّ ﷺ، فخرج إليهم فيمن معه من المهاجرين. فماذا قال؟',o:['«أبدعوى الجاهليّة وأنا بين أظهركم؟»','«من بدأ فهو أظلم»','«لا تجتمعوا في مجلسٍ بعد اليوم»'],a:0,x:'وذكّرهم أنّ الله هداهم للإسلام وألّف بين قلوبهم. فعرف القوم أنّها نزغةٌ من الشيطان، فبكوا، وعانق الرجال من الأوس والخزرج بعضهم بعضًا، ثم انصرفوا مع رسول الله ﷺ.',s:[214,215]},
 {h:'بنو قينقاع',x:'وكان بنو قينقاع أوّل من نقض العهد الذي بينهم وبين رسول الله ﷺ. كانوا يسكنون داخل المدينة، وكانوا صاغة.',st:['٧٠٠','مقاتلٍ كانوا فيهم'],s:[215,216]},
 {h:'لا يغرّنّك',x:'فجمعهم النبيّ ﷺ في سوقهم ووعظهم:',hd:'يا معشر يهود، أسلموا قبل أن يصيبكم مثلُ ما أصاب قريشًا',y:'فقالوا: يا محمّد، لا يغرّنّك من نفسك أنّك قتلتَ نفرًا من قريشٍ كانوا أغمارًا لا يعرفون القتال، إنّك لو قاتلتنا لعرفتَ أنّا نحن الناس. فأنزل الله:',v:[`آل عمران`,12,`قُل لِّلَّذِينَ كَفَرُواْ سَتُغۡلَبُونَ وَتُحۡشَرُونَ إِلَىٰ جَهَنَّمَۖ وَبِئۡسَ ٱلۡمِهَادُ`,0,0],s:216},
 {h:'في السوق',x:'وقدمت امرأةٌ من العرب بجلَبٍ لها فباعته في سوق بني قينقاع، وجلست إلى صائغ. فعمد الصائغ إلى طرف ثوبها فعقده إلى ظهرها، فلمّا قامت انكشفت، فصاحت.',y:'فوثب رجلٌ من المسلمين على الصائغ فقتله، وشدّوا على المسلم فقتلوه.',s:216},
 {d:'نصف شوّال ٢هـ',h:'الحصار',x:'فاستخلف النبيّ ﷺ على المدينة أبا لبابة، وأعطى اللواء حمزة بن عبد المطّلب، وسار إليهم. فلمّا رأوه تحصّنوا في حصونهم.',y:'فحاصرهم خمس عشرة ليلة، حتى قذف الله في قلوبهم الرعب، فنزلوا على حكم رسول الله ﷺ.',s:[216,217]},
 {k:'p',q:'فقام عبد الله بن أُبيّ يلحّ على النبيّ ﷺ فيهم، وكانوا حلفاءه. فبماذا احتجّ؟',o:['أنّهم لم يبدؤوا القتال','كثرة عددهم وسلاحهم، وخوفه هو من الدوائر','أنّهم سيُسلمون'],a:1,x:'قال: «أربعمئة حاسرٍ وثلاثمئة دارع… إنّي والله امرؤٌ أخشى الدوائر». فوهبهم له ﷺ.',s:217},
 {k:'mv',h:'إلى أذرعات',r:['med','adh'],x:'وأمرهم ﷺ أن يخرجوا من المدينة، فخرجوا إلى أذرعات الشام.',y:'وقبض ﷺ أموالهم، فأخذ منها الخُمس.',s:217},
 {pt:['من السويق إلى قَرَدة','خرجت قينقاع إلى الشام… أمّا قريش فلم تنسَ بدرًا:'],d:'ذو الحجّة ٢هـ',h:'نذر أبي سفيان',x:'نذر أبو سفيان بعد بدرٍ ألّا يمسّ رأسه ماءٌ من جنابةٍ حتى يغزو محمّدًا ﷺ. فخرج في مئتي راكبٍ حتى نزل قريبًا من المدينة.',y:'فأتى حُييّ بن أخطب ليلًا، فأبى أن يفتح له، فانصرف إلى سلّام بن مِشكم، فقراه وأخبره خبر الناس.',s:[217,218]},
 {k:'p',q:'ثم أغار أصحابه على ناحيةٍ من المدينة يقال لها العُريض، ثم فرّوا. فخرج ﷺ في طلبهم. فماذا ألقوا ليخفّوا في الهرب؟',o:['سلاحهم','خيلهم','السويق من أزوادهم'],a:2,g:'sawiq',x:'فجعلوا يُلقون السويق تخفّفًا، فيأخذه المسلمون، فسُمّيت غزوة السويق.',y:'وبلغ ﷺ قرقرة الكُدر، ثم رجع.',s:218},
 {d:'المحرّم ٣هـ',h:'ذو أمر',x:'وبلغه ﷺ أنّ جمعًا كبيرًا من بني ثعلبة ومحارب تجمّعوا يريدون الإغارة على أطراف المدينة. فخرج في أربعمئة وخمسين رجلًا، واستخلف على المدينة عثمان بن عفّان.',y:'ودلّه في الطريق رجلٌ اسمه جبّار. فلمّا سمع القوم بمسيره هربوا في رؤوس الجبال. وأقام ﷺ هناك صفرًا كلّه أو قريبًا من ذلك.',s:[218,219]},
 {h:'كعب بن الأشرف',x:'كان كعب بن الأشرف شاعرًا شديد العداوة للإسلام. فلمّا بلغه خبر بدرٍ ذهب إلى مكّة يرثي قتلى قريش، ويحرّضهم على النبيّ ﷺ.',y:'وسأله أبو سفيان والمشركون: أديننا أحبّ إليك أم دين محمّدٍ وأصحابه؟ فقال: أنتم أهدى منهم سبيلًا. فأنزل الله:',v:[`النساء`,51,`أَلَمۡ تَرَ إِلَى ٱلَّذِينَ أُوتُواْ نَصِيبٗا مِّنَ ٱلۡكِتَٰبِ يُؤۡمِنُونَ بِٱلۡجِبۡتِ وَٱلطَّٰغُوتِ وَيَقُولُونَ لِلَّذِينَ كَفَرُواْ هَٰٓؤُلَآءِ أَهۡدَىٰ مِنَ ٱلَّذِينَ ءَامَنُواْ سَبِيلًا`,0,0],s:219},
 {h:'من لكعب؟',x:'ثم رجع إلى المدينة، وجعل يشبّب في شعره بنساء الصحابة، ويؤذيهم بلسانه. فقال ﷺ:',hd:'من لكعب بن الأشرف؟ فإنّه آذى الله ورسوله',y:'فقام محمّد بن مسلمة فقال: أنا يا رسول الله. وانتدب معه نفرٌ، منهم أبو نائلة، أخو كعبٍ من الرضاعة.',s:[219,220],r:'البخاري'},
 {k:'p',q:'ذهب محمّد بن مسلمة إلى كعبٍ يطلب أن يُسلفه تمرًا، فقال كعب: ارهنوني. فماذا عرضوا أن يرهنوه، ليأتوه بالسلاح فلا يُنكره؟',o:['أبناءهم','اللأمة: السلاح','نساءهم'],a:1,x:'قالوا: كيف نرهنك أبناءنا فيُسبّ أحدهم فيقال: رُهن بوسقٍ أو وسقين؟ هذا عارٌ علينا، ولكنّا نرهنك اللأمة.',s:220,r:'البخاري'},
 {d:'١٤ ربيع الأوّل ٣هـ',h:'على اسم الله',x:'وفي ليلةٍ مقمرة، ليلة الرابع عشر من ربيع الأوّل، مشى معهم ﷺ إلى بقيع الغرقد، ثم وجّههم وقال:',hd:'انطلقوا على اسم الله، اللهمّ أعنهم',y:'فنادوه من حصنه، فنزل إليهم، فقتلوه. وأُصيب الحارث بن أوس ببعض سيوف أصحابه.',s:[220,221]},
 {k:'p',q:'رجعوا فكبّروا عند بقيع الغرقد، فسمع ﷺ تكبيرهم فكبّر. فلمّا انتهوا إليه، ماذا قال لهم؟',o:['«ما كان أعجلكم»','«أفلحت الوجوه»','«ارجعوا من حيث جئتم»'],a:1,x:'فقالوا: ووجهك يا رسول الله. وتفل ﷺ على جرح الحارث فبرأ.',s:221},
 {h:'بحران',x:'وخرج ﷺ في ثلاثمئة مقاتلٍ إلى بحران، معدنٍ بالحجاز، فلم يلقَ حربًا، ورجع إلى المدينة.',s:222},
 {h:'طريق العراق',x:'وبقيت قريشٌ قلقةً على تجارتها، فطريق الساحل إلى الشام صار في خطرٍ دائم. فأشار الأسود بن عبد المطّلب على صفوان بن أميّة أن يترك طريق الساحل ويأخذ طريق العراق، وأن يتّخذ فرات بن حيّان دليلًا.',y:'فخرجت العير ومعها صفوان. وجلس نُعيم بن مسعود الأشجعيّ، ولم يكن قد أسلم، مع سليط بن النعمان، فتحدّث بأمر العير، فأسرع سليط فأخبر النبيّ ﷺ.',s:[222,223]},
 {k:'p',q:'فبعث ﷺ زيد بن حارثة في مئة راكبٍ إلى قَرَدة، ماءٍ بنجد. فماذا كانت النتيجة؟',o:['أفلتت العير مرّةً أخرى','قُتل زيد وأصحابه','أصابوا العير بما فيها، وفرّ رجالها'],a:2,x:'باغتهم زيد، ففرّ صفوان ومن معه، وأصاب المسلمون العير، وقُدّرت قيمتها بمئة ألف.',s:223},
 {pt:['قريش تتجهّز','أُخذت عير قريشٍ في قَرَدة، فاشتدّ غيظها:'],h:'مال العير',x:'كانت قريش قد أوقفت العير التي نجا بها أبو سفيان يوم بدر لحرب المسلمين، وقالوا لأصحابها: إنّ محمّدًا قد وتركم وقتل خياركم، فأعينونا بهذا المال على حربه. وفيهم نزل:',v:[`الأنفال`,36,`إِنَّ ٱلَّذِينَ كَفَرُواْ يُنفِقُونَ أَمۡوَٰلَهُمۡ لِيَصُدُّواْ عَن سَبِيلِ ٱللَّهِۚ فَسَيُنفِقُونَهَا ثُمَّ تَكُونُ عَلَيۡهِمۡ حَسۡرَةٗ ثُمَّ يُغۡلَبُونَۗ وَٱلَّذِينَ كَفَرُوٓاْ إِلَىٰ جَهَنَّمَ يُحۡشَرُونَ`,0,0],s:224},
 {h:'أبو عزّة',x:'وفتحت قريش باب التطوّع لمن أحبّ أن يخرج معها من الأحابيش وكنانة وأهل تهامة. وخرج أبو عزّة الشاعر يحرّض القبائل على المسلمين.',y:'وكان أبو عزّة قد أُسر يوم بدر، فمنّ عليه النبيّ ﷺ وأطلقه، وأخذ عليه ألّا يقوم ضدّه.',s:224},
 {h:'جيش مكّة',x:'فاجتمع لقريشٍ ثلاثة آلاف مقاتل، ومعهم خمس عشرة امرأة، وثلاثة آلاف بعير، ومئتا فرس، وسبعمئة درع.',st:['٣٠٠٠','مقاتل'],y:'وكانت القيادة العامّة لأبي سفيان بن حرب.',s:225},
 {k:'p',q:'كان العبّاس بن عبد المطّلب يرقب ذلك كلّه في مكّة. فماذا فعل؟',o:['خرج مع الجيش','أخبر قريشًا بقوّة المسلمين','كتب رسالةً عاجلة إلى النبيّ ﷺ بتفاصيل الجيش'],a:2,g:'risala',x:'وأسرع رسوله بها، فقطع نحو خمسمئة كيلومتر في ثلاثة أيّام، وسلّمها النبيَّ ﷺ وهو في مسجد قُباء.',y:'فقرأها عليه أُبيّ بن كعب، فأمره بالكتمان.',s:[225,226]},
 {h:'المدينة في حذر',x:'وأخذت المدينة حذرها: فبات رجالٌ من الأنصار، منهم سعد بن معاذ وأُسيد بن حضير وسعد بن عبادة، على باب رسول الله ﷺ، يحرسونه وعليهم السلاح.',y:'وقامت جماعاتٌ على مداخل المدينة تحرسها، وخرجت دوريّاتٌ تكتشف تحرّكات العدوّ.',s:[225,226]},
 {k:'mv',h:'جيش مكّة يتحرّك',r:['mak','abw','ab2','uhd'],x:'وسار جيش مكّة نحو المدينة. فلمّا بلغ الأبواء، اقترحت هند امرأة أبي سفيان نبش قبر أمّ النبيّ ﷺ، فأبى قادة الجيش ذلك.',y:'ثم واصل سيره حتى نزل يوم الجمعة قريبًا من جبل أُحد، في مكانٍ يقال له عينين.',d:'الجمعة ٦ شوّال ٣هـ',s:226},
 {h:'الرؤيا',x:'وقال ﷺ لأصحابه:',hd:'إنّي قد رأيتُ والله خيرًا: رأيتُ بقرًا تُذبح، ورأيتُ في ذُباب سيفي ثلمًا، ورأيتُ أنّي أدخلتُ يدي في درعٍ حصينة',y:'فتأوّل البقر بنفرٍ من أصحابه يُقتلون، والثلم برجلٍ من أهل بيته يُصاب، والدرع الحصينة بالمدينة.',s:[226,227]},
 {pt:['الشورى والخروج','نزل جيش مكّة قرب أُحد. فهل يخرج المسلمون إليه؟'],h:'الشورى',x:'رأى ﷺ ألّا يخرجوا من المدينة، وأن يتحصّنوا فيها: فإن أقام المشركون بمعسكرهم أقاموا بشرّ مقام، وإن دخلوا المدينة قاتلهم المسلمون على أفواه الأزقّة، والنساء من فوق البيوت. ووافقه عبد الله بن أُبيّ.',y:'لكنّ جماعةً من فضلاء الصحابة، ممّن فاته الخروج يوم بدر، ألحّوا عليه في الخروج. وقال حمزة: والذي أنزل عليك الكتاب، لا أطعم طعامًا حتى أجالدهم بسيفي خارج المدينة.',s:227},
 {k:'p',q:'فنزل ﷺ على رأي الأكثرين، ودخل بيته فلبس لأمته. فندم القوم وقالوا: استكرهناه، فإن شئتَ فاقعد. فماذا قال؟',o:['«فليخرج من شاء»','«ما ينبغي لنبيٍّ إذا لبس لأمته أن يضعها حتى يحكم الله بينه وبين عدوّه»','«فلنقعد إذن»'],a:1,g:'lama',x:'ثم خرج بالناس، وقسم جيشه ثلاث كتائب: كتيبة المهاجرين ولواؤها مع مصعب بن عمير، وكتيبة الأوس ولواؤها مع أُسيد بن حضير، وكتيبة الخزرج ولواؤها مع الحُباب بن المنذر.',s:[227,228]},
 {h:'ألف رجل',x:'وكان الجيش ألف مقاتل.',st:['١٠٠٠','مقاتل'],y:'واستعمل على المدينة ابن أمّ مكتوم. ولمّا بلغ ثنيّة الوداع رأى كتيبةً حسنة التسليح، فسأل عنها، فقيل: يهودٌ من حلفاء الخزرج يريدون المساهمة. فأبى أن يستعين بأهل الكفر على أهل الشرك.',s:228},
 {h:'الشيخان',x:'فلمّا بلغ مكانًا يقال له الشيخان، استعرض الجيش، فردّ من استصغره ولم يره مطيقًا للقتال، منهم عبد الله بن عمر وأسامة بن زيد وزيد بن ثابت، وغيرهم.',s:[228,229]},
 {k:'p',q:'وأجاز رافع بن خديج لأنّه كان ماهرًا في الرمي. فقال سمرة بن جندب: أنا أقوى من رافع، أنا أصرعه! فماذا فعل ﷺ؟',o:['ردّه','أمرهما أن يتصارعا أمامه','أجازه بلا اختبار'],a:1,x:'فتصارعا، فصرع سمرةُ رافعًا، فأجازه أيضًا.',s:229},
 {k:'mv',m:'l',h:'إلى الشَّوط',r:['med','shk','sht'],x:'وأدركهم المساء بالشيخين، فبات ﷺ هناك، وانتخب خمسين رجلًا يحرسون المعسكر. ثم سار قبل الفجر حتى نزل بالشَّوط، فصلّى الفجر.',s:229},
 {k:'p',q:'وفي الشَّوط، قريبًا من العدوّ، تمرّد عبد الله بن أُبيّ. فماذا فعل؟',o:['دعا إلى الصلح مع قريش','انسحب بنحو ثلث الجيش: ثلاثمئة مقاتل','انضمّ إلى المشركين'],a:1,x:'قال: ما ندري علامَ نقتل أنفسنا! واحتجّ بأنّ النبيّ ﷺ ترك رأيه وأطاع غيره.',s:229},
 {h:'همّت طائفتان',x:'وكادت طائفتان أخريان أن تفشلا: بنو حارثة من الأوس، وبنو سلمة من الخزرج. لكنّ الله تولّاهما، فثبتتا. وفيهما نزل:',v:[`آل عمران`,122,`إِذۡ هَمَّت طَّآئِفَتَانِ مِنكُمۡ أَن تَفۡشَلَا وَٱللَّهُ وَلِيُّهُمَاۗ وَعَلَى ٱللَّهِ فَلۡيَتَوَكَّلِ ٱلۡمُؤۡمِنُونَ`,0,0],s:[229,230]},
 {h:'لو نعلم قتالًا',x:'وتبع عبد الله بن حرام، والد جابر، المنسحبين يوبّخهم ويحضّهم على الرجوع، فقالوا: لو نعلم أنّكم تقاتلون لم نرجع.',y:'فرجع عنهم وقال: أبعدكم الله أعداء الله، فسيغني الله عنكم نبيّه. وفيهم نزل:',v:[`آل عمران`,167,`وَقِيلَ لَهُمۡ تَعَالَوۡاْ قَٰتِلُواْ فِي سَبِيلِ ٱللَّهِ أَوِ ٱدۡفَعُواْۖ قَالُواْ لَوۡ نَعۡلَمُ قِتَالٗا لَّٱتَّبَعۡنَٰكُمۡۗ هُمۡ لِلۡكُفۡرِ يَوۡمَئِذٍ أَقۡرَبُ مِنۡهُمۡ لِلۡإِيمَٰنِۚ`,1,1],s:230},
 {h:'سبعمئة',x:'وبقي مع النبيّ ﷺ سبعمئة رجل، فسار بهم نحو العدوّ.',st:['٧٠٠','رجلٍ بقوا معه'],y:'وقال: «من رجلٌ يخرج بنا على القوم من كثَبٍ، من طريقٍ لا يمرّ بنا عليهم؟» فقال أبو خيثمة: أنا يا رسول الله.',s:230},
 {k:'p',q:'سلك بهم أبو خيثمة طريقًا قصيرًا عبر حرّة بني حارثة، تاركًا جيش المشركين إلى الغرب. فمرّوا بحائط مِربع بن قيظيّ، وكان منافقًا أعمى. فماذا فعل؟',o:['دلّهم على طريقٍ أقصر','خرج معهم','قام يحثو التراب في وجوه المسلمين'],a:2,x:'وجعل يقول: لا أُحلّ لك أن تدخل حائطي. فابتدره القوم ليقتلوه، فقال ﷺ: «لا تقتلوه، فهذا أعمى القلب أعمى البصر».',s:230},
 {k:'mv',m:'l',h:'إلى الشِّعب',r:['sht','hrh','shb'],ex:['qrs'],x:'ونفذ ﷺ حتى نزل الشِّعب من جبل أُحد، فعسكر بجيشه مستقبلًا المدينة، وجعل ظهره إلى جبل أُحد.',y:'وصار جيش العدوّ فاصلًا بين المسلمين وبين المدينة.',s:230},
 {pt:['المعركة','نزل المسلمون الشِّعب، وجبل أُحدٍ وراءهم:'],h:'الرماة',x:'وعبّأ ﷺ جيشه، وانتخب خمسين من الرماة، وأمّر عليهم عبد الله بن جبير، وأمرهم أن يتمركزوا على جبلٍ جنوبيَّ وادي قناة، عُرف بعدها بجبل الرماة. وقال لهم:',hd:'إن رأيتمونا تخطفنا الطير فلا تبرحوا مكانكم هذا حتى أُرسل إليكم، وإن رأيتمونا هزمنا القوم ووطأناهم فلا تبرحوا حتى أُرسل إليكم',s:[230,231],r:'البخاري'},
 {k:'mv',m:'l',t:'في الميدان',h:'جبل الرماة',r:['shb','rmh'],x:'وكان مكانهم يحمي ظهر المسلمين، فلا يتسلّل فرسان المشركين من ورائهم.',s:231},
 {d:'السبت ٧ شوّال ٣هـ',h:'الميمنة والميسرة',x:'وجعل ﷺ على الميمنة المنذر بن عمرو، وعلى الميسرة الزبير بن العوّام، يسانده المقداد بن الأسود.',s:[231,232]},
 {k:'p',q:'وأخذ ﷺ سيفًا فقال: «من يأخذ هذا السيف بحقّه؟». فقام إليه رجال، فأمسكه عنهم، حتى قام أبو دجانة فقال: وما حقّه يا رسول الله؟ فماذا قال؟',o:['«ألّا تفرّ به»','«أن تحمله في كلّ غزوة»','«أن تضرب به وجوه العدوّ حتى ينحني»'],a:2,g:'sayf',x:'فأخذه أبو دجانة، وكان شجاعًا يختال عند الحرب، فأخرج عصابةً حمراء فعصب بها رأسه.',y:'ثم جعل يتبختر بين الصفّين. فقال ﷺ: «إنّها لمِشيةٌ يبغضها الله إلّا في مثل هذا الموطن».',s:232},
 {h:'صفوف قريش',x:'وعبّأ المشركون جيشهم صفوفًا: على الميمنة خالد بن الوليد، وعلى الميسرة عكرمة بن أبي جهل، واللواء في بني عبد الدار.',s:[232,233]},
 {h:'خلّوا بيننا',x:'وحاول أبو سفيان قبيل المعركة أن يفرّق الأنصار عن المهاجرين، فأرسل إليهم: خلّوا بيننا وبين ابن عمّنا فننصرف عنكم، فلا حاجة لنا إلى قتالكم. فردّوا عليه بما يكره.',y:'وخرج أبو عامر الفاسق، وكان من الأوس، فنادى قومه: يا معشر الأوس، أنا أبو عامر. فقالوا: لا أنعم الله بك عينًا يا فاسق.',s:233},
 {h:'الدفوف',x:'وقامت نساء قريش، وعلى رأسهنّ هند بنت عتبة، يتجوّلن في الصفوف، ويضربن بالدفوف، يستنهضن الرجال.',s:233},
 {h:'حواريّ الزبير',x:'وكان حامل لواء المشركين طلحة بن أبي طلحة العبدريّ، من أشجع فرسان قريش، يسمّيه المسلمون كبش الكتيبة. خرج على جملٍ يدعو إلى المبارزة، فأحجم عنه الناس.',y:'فتقدّم إليه الزبير، فوثب عليه حتى صار معه على جمله، ثم اقتحم به الأرض فقتله. فقال ﷺ:',hd:'إنّ لكلّ نبيٍّ حواريًّا، وحواريّ الزبير',s:234},
 {h:'حول اللواء',x:'ثم دار القتال حول لواء المشركين، فتتابع حَمَلته يسقطون واحدًا بعد آخر.',y:'حتى حمله غلامٌ لهم حبشيّ اسمه صُؤاب، فقاتل حتى قُتل وهو يقول: «اللهمّ هل أعذرت؟». فسقط اللواء على الأرض، ولم يبق أحدٌ يحمله.',z:'وكان شعار المسلمين يومئذٍ: «أمِت أمِت».',s:[234,235]},
 {k:'p',q:'شقّ أبو دجانة صفوف المشركين بسيف رسول الله ﷺ، فرأى إنسانًا يحرّض الناس، فرفع عليه السيف، فولول. فإذا هي امرأة: هند بنت عتبة. فماذا فعل؟',o:['أكرم سيف رسول الله ﷺ أن يضرب به امرأة','أسرها','ضربها'],a:0,x:'قال: فأكرمتُ سيف رسول الله ﷺ أن أضرب به امرأة.',s:236},
 {h:'أسد الله',x:'وكان حمزة بن عبد المطّلب يقاتل كالأسد، يقتحم صفوف المشركين. وكان وحشيّ، غلام جبير بن مطعم، قد وُعد بالعتق إن قتله.',y:'فكمن له وحشيّ، فرماه بحربته فقتله.',z:'ويذكر الكتاب أنّ وحشيًّا قتل بعد ذلك بحربته هذه مسيلمة الكذّاب.',s:[236,237]},
 {k:'p',q:'وكان حنظلة بن أبي عامر حديث عهدٍ بعرس. فلمّا سمع هواتف الحرب وهو مع امرأته، ماذا فعل؟',o:['بقي حتى الصباح','أرسل أخاه مكانه','انخلع من أحضانها وخرج إلى القتال'],a:2,x:'فشقّ الصفوف حتى خلص إلى أبي سفيان يريد قتله، فلمّا كاد يقتله، ضربه شدّاد بن الأسود فقتله.',s:[237,238]},
 {h:'الرماة يصدّون',x:'وحاول خالد بن الوليد بفرسانه أن يلتفّ على المسلمين من خلفهم ثلاث مرّات، فكان الرماة يرشقونهم بالنبل حتى يردّوهم.',s:238},
 {h:'الهزيمة',x:'وهكذا دارت رحى الحرب، والجيش الإسلاميّ الصغير يسيطر على الموقف كلّه، حتى انهزم المشركون وولّوا الأدبار.',y:'فجعل المسلمون يتبعونهم، ثم أخذوا يجمعون الغنائم.',s:[238,239]},
 {pt:['الالتفاف','انهزم المشركون، وأخذ المسلمون يجمعون الغنائم… والرماة على الجبل يرون ذلك:'],k:'p',q:'رأى الرماة المسلمين يجمعون الغنائم. فماذا قال بعضهم لبعض؟',o:['«نبقى كما أُمرنا»','«الغنيمةَ الغنيمة»','«نلحق بهم حتى مكّة»'],a:1,x:'فذكّرهم أميرهم عبد الله بن جبير بأمر رسول الله ﷺ، فلم يسمعوا، ونزلوا. ولم يبق معه إلّا تسعة.',s:239},
 {k:'mv',m:'l',t:'في الميدان',h:'الالتفاف',r:['qrs','kh1','rmh','shb'],x:'فانتهز خالد بن الوليد الفرصة، فاستدار بفرسانه حتى بلغ مؤخّرة الجيش الإسلاميّ، فقتل عبد الله بن جبير ومن بقي معه.',y:'ثم انقضّ على المسلمين من خلفهم، فرأى المشركون المنهزمون ذلك فرجعوا.',s:239},
 {h:'اللواء يرتفع',x:'ورفعت امرأةٌ من المشركين، عمرة بنت علقمة الحارثيّة، لواءهم الساقط، فالتفّ حوله المشركون.',y:'فأحاطوا بالمسلمين من الأمام ومن الخلف.',s:[239,240]},
 {k:'p',q:'كان ﷺ في تسعةٍ من أصحابه خلف الجيش، فرأى فرسان خالد. كان يستطيع أن ينجو بمن معه. فماذا فعل؟',o:['رفع صوته ينادي أصحابه: «عباد الله»','انسحب بالتسعة إلى مكانٍ أمين','بقي ساكتًا لئلّا يُعرف'],a:0,x:'فسمعه المشركون قبل أن يسمعه المسلمون، فأسرعوا إليه.',s:240},
 {h:'يغفر الله لكم',x:'وارتبك المسلمون: ففرّت طائفةٌ منهم، حتى إنّ بعضهم بلغ المدينة، واختلط آخرون بالمشركين حتى صار بعضهم يضرب بعضًا.',y:'وقتل المسلمون اليمانَ، والدَ حذيفة، خطأً، وحذيفة يصيح: أبي أبي! فلمّا قُتل قال: يغفر الله لكم.',s:[240,241],r:'البخاري'},
 {h:'إنّ محمّدًا قد قُتل',x:'وانتشر في المسلمين صياح: إنّ محمّدًا قد قُتل. فطار صواب كثيرٍ منهم، وألقى بعضهم السلاح.',s:241},
 {k:'p',q:'مرّ أنس بن النضر بقومٍ قد ألقوا بأيديهم، فقال: ما تنتظرون؟ قالوا: قُتل رسول الله ﷺ. فماذا قال؟',o:['«فارجعوا إلى المدينة»','«فما تصنعون بالحياة بعده؟ قوموا فموتوا على ما مات عليه»','«انتظروا حتى نتبيّن»'],a:1,x:'ثم لقي سعد بن معاذ فقال: يا سعد، واهًا لريح الجنّة، إنّي أجدها دون أُحد.',y:'فقاتل حتى قُتل، فوُجد به بضعٌ وثمانون جراحة.',s:241},
 {h:'فقاتلوا عن دينكم',x:'ونادى ثابت بن الدحداح قومه: يا معشر الأنصار، إن كان محمّدٌ قد قُتل فإنّ الله حيٌّ لا يموت، قاتلوا على دينكم.',y:'ومرّ رجلٌ من المهاجرين برجلٍ من الأنصار مجروح، فقال: أشعرتَ أنّ محمّدًا قد قُتل؟ فقال: إن كان محمّدٌ قد قُتل فقد بلّغ، فقاتلوا عن دينكم.',s:241},
 {pt:['حول النبيّ ﷺ','انتشر صياح: «قُتل محمّد». وكان ﷺ في نفرٍ قليلٍ من أصحابه:'],h:'وله الجنّة',x:'وكان ﷺ في تسعةٍ من أصحابه، سبعةٍ من الأنصار ورجلين من قريش، حين رهقه المشركون. فقال:',hd:'من يردّهم عنّا وله الجنّة؟',y:'فتقدّم رجلٌ من الأنصار فقاتل حتى قُتل، ثم آخر، حتى قُتل السبعة.',s:242,r:'مسلم'},
 {k:'p',q:'بقي معه ﷺ رجلان فقط من قريش. من هما؟',o:['أبو بكر وعمر','عليّ والزبير','طلحة بن عبيد الله وسعد بن أبي وقّاص'],a:2,x:'وكانت تلك أحرج ساعةٍ في حياته ﷺ، وفرصةً ذهبيّة للمشركين، فركّزوا حملتهم عليه.',s:[242,243]},
 {h:'الجراح',x:'فرماه عتبة بن أبي وقّاص بالحجارة، فوقع لشقّه، وأُصيبت رباعيته وكُلمت شفته. وشجّه عبد الله بن شهاب في جبهته.',y:'وضربه عبد الله بن قمئة، فدخلت حلقتان من المغفر في وجنته، وقال: خذها وأنا ابن قمئة. فقال ﷺ وهو يمسح الدم عن وجهه: «أقمأك الله».',s:243},
 {h:'ليس لك من الأمر شيء',x:'وكان ﷺ يقول: «كيف يفلح قومٌ شجّوا وجهَ نبيّهم وكسروا رباعيته، وهو يدعوهم إلى الله؟». فأنزل الله:',v:[`آل عمران`,128,`لَيۡسَ لَكَ مِنَ ٱلۡأَمۡرِ شَيۡءٌ أَوۡ يَتُوبَ عَلَيۡهِمۡ أَوۡ يُعَذِّبَهُمۡ فَإِنَّهُمۡ ظَٰلِمُونَ`,0,0],y:'وفي رواية مسلم: «ربّ اغفر لقومي فإنّهم لا يعلمون».',s:243,r:'البخاري ومسلم'},
 {k:'p',q:'وكان سعد بن أبي وقّاص يرمي بين يديه. فقال له ﷺ كلمةً لم يجمعها لأحدٍ غيره. ما هي؟',o:['«ارمِ وأنت من أهل الجنّة»','«ارمِ فداك أبي وأمّي»','«ارمِ يا خير الرماة»'],a:1,x:'نثل له ﷺ كنانته يومئذٍ وقال: «ارمِ فداك أبي وأمّي».',y:'ولم يجمع ﷺ أبويه لأحدٍ غير سعد.',s:[243,244]},
 {k:'p',q:'وقال ﷺ: «من للقوم؟». فقال طلحة: أنا. فقاتل قتال أحد عشر رجلًا، حتى ضُربت يده فقُطعت أصابعه، فقال: حَسّ. فماذا قال ﷺ؟',o:['«قد أبليتَ يا طلحة»','«ارجع إلى المدينة»','«لو قلتَ: بسم الله، لرفعتك الملائكة والناس ينظرون»'],a:2,x:'وأُصيب طلحة يومئذٍ بتسعٍ وثلاثين أو خمسٍ وثلاثين جراحة.',y:'قال قيس بن أبي حازم: رأيتُ يد طلحة شلّاء، وقى بها النبيّ ﷺ يوم أُحد.',s:244,r:'النسائي'},
 {h:'شهيدٌ يمشي',x:'وقال ﷺ فيه:',hd:'من ينظر إلى شهيدٍ يمشي على وجه الأرض فلينظر إلى طلحة بن عبيد الله',y:'وكان أبو بكرٍ إذا ذكر يوم أُحد قال: ذلك اليوم كلّه لطلحة.',z:'وقال سعد: رأيتُ يوم أُحدٍ مع رسول الله ﷺ رجلين عليهما ثيابٌ بيض، يقاتلان عنه أشدّ القتال، ما رأيتهما قبل ولا بعد. يعني جبريل وميكائيل.',s:244,r:'الترمذي'},
 {h:'دونكم أخاكم',x:'وثاب إليه أصحابه سراعًا، وكان أوّلهم أبو بكر، ثم أبو عبيدة بن الجرّاح، فقال ﷺ: «دونكم أخاكم فقد أوجب»، يعني طلحة.',y:'ونزع أبو عبيدة الحلقتين من وجنته ﷺ بأسنانه، فسقطت ثنيّتاه.',s:245,r:'ابن حبّان، عن عائشة'},
 {h:'الحفرة',x:'وكان أبو عامر الفاسق قد حفر حُفرًا ليقع فيها المسلمون، فوقع ﷺ في إحداها، وجُحشت ركبته. فأخذ عليٌّ بيده، ورفعه طلحة حتى استوى قائمًا.',s:246},
 {k:'p',q:'وكان عبد الله بن شهاب يقول: دُلّوني على محمّد، فلا نجوتُ إن نجا. ومرّ بجنبه ﷺ، وما معه أحد. فهل رآه؟',o:['رآه فخاف ورجع','لا، مرّ به ولم يره','نعم، فضربه'],a:1,x:'فعوتب في ذلك، فقال: والله ما رأيته، أحلف بالله أنّه منّا ممنوع.',s:246},
 {k:'p',q:'وكان أبو طلحة الأنصاريّ يرمي بين يديه ﷺ، فكان ﷺ يُشرف ينظر إلى القوم. فماذا كان يقول أبو طلحة؟',o:['«بأبي أنت وأمّي، لا تُشرف يصيبك سهم، نحري دون نحرك»','«تأخّر يا رسول الله»','«نحن فداؤك»'],a:0,x:'وكان راميًا شديد النزع، كسر يومئذٍ قوسين أو ثلاثًا. وكان الرجل يمرّ ومعه الجعبة من النبل فيقول ﷺ: «انثرها لأبي طلحة».',s:246,r:'البخاري، عن أنس'},
 {h:'ظهر أبي دجانة',x:'وتترّس أبو دجانة دونه ﷺ بظهره، والنبل يقع فيه وهو لا يتحرّك.',y:'وتبع حاطب بن أبي بلتعة عتبةَ بن أبي وقّاص، الذي كسر الرباعية، فقتله.',s:246},
 {k:'p',q:'ورمى ﷺ عن قوسه حتى اندقّت سِيتها. وأُصيبت يومئذٍ عين قتادة بن النعمان حتى وقعت على وجنته. فماذا كان؟',o:['ذهبت عينه','ردّها ﷺ بيده، فكانت أحسن عينيه وأحدّهما','عولج في المدينة'],a:1,g:'qaws',x:'وأخذ قتادة قوس رسول الله ﷺ، فكانت عنده.',s:247},
 {h:'من أهل الجنّة',x:'وجُرح عبد الرحمن بن عوف عشرين جراحةً أو أكثر، فبقي يعرج. ومصّ مالك بن سنان الدم من وجنته ﷺ، فقيل له: مُجّه، فقال: والله لا أمجّه أبدًا. فقال ﷺ:',hd:'من أراد أن ينظر إلى رجلٍ من أهل الجنّة فلينظر إلى هذا',y:'فقُتل مالكٌ يومئذٍ شهيدًا.',s:247},
 {h:'أمّ عمارة',x:'وقاتلت أمّ عمارة، فاعترضت ابن قمئة، فضربها على عاتقها ضربةً تركت جرحًا أجوف، وضربته عدّة ضربات، لكنّ عليه درعين.',y:'وبقيت تقاتل حتى أصابها اثنا عشر جرحًا.',s:247},
 {k:'p',q:'وكان اللواء مع مصعب بن عمير، فضُربت يده اليمنى فقُطعت. فماذا فعل؟',o:['ألقى اللواء','سلّمه لمن بجانبه','أخذه بيده اليسرى'],a:2,g:'liwa',x:'فقُطعت اليسرى أيضًا، فبرك على اللواء بصدره وعنقه حتى قُتل.',y:'وكان الذي قتله ابن قمئة، وهو يظنّه رسول الله ﷺ لشبهه به، فرجع إلى المشركين يصيح: إنّ محمّدًا قد قُتل.',s:247},
 {h:'أبشروا',x:'ودفع ﷺ اللواء إلى عليّ بن أبي طالب، وشقّ طريقه إلى جيشه. فكان أوّل من عرفه كعب بن مالك، فنادى بأعلى صوته: يا معشر المسلمين، أبشروا، هذا رسول الله ﷺ.',y:'فأشار إليه أن اصمت. واجتمع إليه نحو ثلاثين رجلًا.',s:249},
 {h:'أمنةً نعاسًا',x:'وبدأ ﷺ انسحابًا منظّمًا إلى شِعب الجبل. وحمل عليه عثمان بن عبد الله بن المغيرة يقول: لا نجوتُ إن نجا، فعثر به فرسه في إحدى الحُفر، فقتله الحارث بن الصِّمّة.',y:'وغشي المسلمين النعاس أمنةً من الله، حتى كان السيف يسقط من يد أبي طلحة مرارًا فيأخذه.',s:249,r:'البخاري'},
 {k:'p',q:'وأقبل أُبيّ بن خلف يقول: أين محمّد؟ لا نجوتُ إن نجا. فقالوا: نعطف عليه؟ فقال ﷺ: «دعوه». فلمّا دنا، ماذا فعل ﷺ؟',o:['أمر أصحابه أن يقتلوه','أخذ الحربة فطعنه في ترقوته، من فرجةٍ بين الدرع والبيضة','انسحب عنه'],a:1,x:'وكانت خدشًا صغيرًا، لكنّ أُبيًّا رجع إلى قريش يقول: قتلني والله محمّد.',y:'وكان يقول بمكّة إنّه يعلف فرسه العَود كلّ يومٍ ليقتله عليه، فقال ﷺ: «بل أنا أقتلك إن شاء الله». فمات أُبيّ بسَرِف وهم راجعون إلى مكّة.',s:250},
 {k:'p',q:'وأراد ﷺ أن يعلو صخرةً من الجبل، فلم يستطع، فقد ظاهر بين درعين، وأصابه جرحٌ شديد. فماذا فعل طلحة؟',o:['جلس تحته فرفعه حتى استوى عليها','أتاه بحبل','دعا الصحابة ليحملوه'],a:0,x:'فقال ﷺ: «أوجب طلحة»، أي أوجب الجنّة.',s:250},
 {h:'لا ينبغي لهم أن يعلونا',x:'وجاء آخر هجومٍ للمشركين: صعد أبو سفيان وخالد بن الوليد في جماعةٍ الجبلَ. فقال ﷺ: «اللهمّ إنّه لا ينبغي لهم أن يعلونا».',y:'فقاتلهم عمر بن الخطّاب ورهطٌ من المهاجرين حتى أهبطوهم من الجبل.',s:251},
 {k:'p',q:'وقال ﷺ لسعد بن أبي وقّاص: «أجبُنهم»، أي ردّهم. قال سعد: كيف أجبُنهم وحدي؟ فأعادها ثلاثًا. فماذا جرى؟',o:['رمى فأخطأ','رمى بسهمٍ فقتل رجلًا، ثم رمى بالسهم نفسه آخر، ثم ثالثًا','لم يرمِ'],a:1,g:'sahm',x:'فقال سعد: هذا سهمٌ مبارك. فكان عنده في كنانته حتى مات، ثم عند بنيه.',s:251},
 {h:'أنا أبو دجانة',x:'قال كعب بن مالك: رأيتُ رجلًا من المشركين تامّ السلاح، ورجلًا من المسلمين ينتظره، فضربه فقتله. ثم كشف المسلمُ عن وجهه وقال: كيف ترى يا كعب؟ أنا أبو دجانة.',s:251},
 {h:'القِرَب',x:'قال أنس: رأيتُ عائشة بنت أبي بكر وأمّ سُليم مشمّرتين، تنقلان القِرَب على ظهورهما، ثم تُفرغانها في أفواه القوم، ثم ترجعان فتملآنها.',y:'وقال عمر: كانت أمّ سليط تحمل لنا القِرَب يوم أُحد.',s:252,r:'البخاري'},
 {k:'p',q:'وكانت أمّ أيمن تسقي الجرحى، فرماها حبّان بن العَرِقة بسهمٍ فوقعت، فضحك. فأعطى ﷺ سعدًا سهمًا لا نصل له وقال: «ارمِ به». فماذا جرى؟',o:['أخطأ','انكسر السهم','أصاب حبّانًا فوقع، فضحك ﷺ'],a:2,x:'ثم قال ﷺ: «استقاد لها سعد، أجاب الله دعوته».',s:252},
 {h:'ماء المهراس',x:'ولمّا استقرّ ﷺ في الشِّعب، خرج عليٌّ فملأ درقته ماءً من المهراس، فجاء به، فوجد له ريحًا فلم يشرب منه، وغسل عن وجهه الدم، وصبّ على رأسه وهو يقول:',hd:'اشتدّ غضب الله على من دمّى وجه نبيّه',g:'daraqa',s:252},
 {h:'قطعة حصير',x:'قال سهل بن سعد: كانت فاطمة تغسل الجرح، وعليٌّ يسكب الماء بالمِجنّ. فلمّا رأت أنّ الماء لا يزيد الدم إلّا كثرة، أخذت قطعة حصيرٍ فأحرقتها وألصقتها، فاستمسك الدم.',y:'وصلّى ﷺ الظهر قاعدًا من الجراح، وصلّى المسلمون خلفه قعودًا.',s:252,r:'البخاري'},
 {h:'أُعلُ هُبل',x:'وأشرف أبو سفيان على الجبل فقال: أفيكم محمّد؟ فلم يجيبوه، نهاهم ﷺ. فقال: أفيكم ابن أبي قحافة؟ أفيكم عمر؟ ثم قال: أمّا هؤلاء فقد كُفيتموهم. فلم يملك عمر نفسه فقال: يا عدوّ الله، إنّ الذين ذكرتهم أحياء، وقد أبقى الله ما يسوءك.',y:'فقال أبو سفيان: أُعلُ هُبل. فقال ﷺ: «ألا تجيبونه؟ قولوا: الله أعلى وأجلّ».',s:253},
 {k:'p',q:'فقال أبو سفيان: لنا العُزّى ولا عُزّى لكم. فماذا علّمهم ﷺ أن يجيبوا؟',o:['«الله مولانا ولا مولى لكم»','«لا إله إلّا الله»','«الله أكبر»'],a:0,x:'ثم قال أبو سفيان: يومٌ بيوم بدر، والحرب سِجال. فقال عمر: لا سواء، قتلانا في الجنّة وقتلاكم في النار.',s:253},
 {k:'p',q:'ثم قال أبو سفيان: أنشدك الله يا عمر، أقتلنا محمّدًا؟ قال عمر: اللهمّ لا، وإنّه ليستمع كلامك الآن. فبماذا ردّ أبو سفيان؟',o:['«كذبت»','«أنت أصدق عندي من ابن قمئة وأبرّ»','«لنرجعنّ إليه»'],a:1,x:'ثم نادى: إنّ موعدكم بدرٌ العامَ القابل. فقال ﷺ لرجلٍ من أصحابه: «قل: نعم، هو بيننا وبينك موعد».',s:253},
 {pt:['بعد المعركة','واعدهم أبو سفيان بدرًا في العام القابل… فإلى أين يمضي الآن؟'],k:'p',q:'بعث ﷺ عليًّا في آثار القوم وقال: «انظر ماذا يصنعون». فما العلامة التي تدلّ على أنّهم يريدون مكّة؟',o:['أن يركبوا الخيل ويسوقوا الإبل','أن يجنبوا الخيل ويمتطوا الإبل','أن يسيروا ليلًا'],a:1,x:'وإن ركبوا الخيل وساقوا الإبل فهم يريدون المدينة. وقال: «والذي نفسي بيده، لئن أرادوها لأسيرنّ إليهم فيها، ثم لأناجزنّهم».',y:'فرجع عليٌّ فأخبره أنّهم جنبوا الخيل، وامتطوا الإبل، ووجّهوا إلى مكّة.',s:[253,254]},
 {h:'أجد ريح الجنّة',x:'ثم فرغ الناس لتفقّد القتلى والجرحى. وبعث ﷺ زيد بن ثابت يطلب سعد بن الربيع، فوجده في آخر رمق، وبه سبعون ضربة. فقال سعد:',hd:'وعلى رسول الله السلام… قل له: أجد ريح الجنّة، وقل لقومي الأنصار: لا عذر لكم عند الله إن خُلص إلى رسول الله وفيكم عينٌ تطرف',y:'ثم فاضت روحه.',s:254},
 {k:'p',q:'ووجدوا في الجرحى الأُصيرم، عمرو بن ثابت، وكان يأبى الإسلام. فسألوه: ما جاء بك؟ أحَدَبٌ على قومك أم رغبةٌ في الإسلام؟ فماذا قال؟',o:['حدبٌ على قومي','بل رغبةٌ في الإسلام','جئتُ أطلب أخي'],a:1,x:'ثم مات. فذكروه للنبيّ ﷺ فقال: «هو من أهل الجنّة».',y:'قال أبو هريرة: ولم يصلِّ لله صلاةً قطّ.',s:254},
 {h:'مُخيريق',x:'وكان مُخيريق من بني ثعلبة من يهود المدينة. دعا قومه يوم أُحدٍ إلى نصر النبيّ ﷺ، فقالوا: إنّ اليوم يوم السبت. فقال: لا سبت لكم.',y:'ثم أخذ سيفه، وجعل ماله لمحمّدٍ ﷺ إن أُصيب، وقاتل حتى قُتل. فقال ﷺ: «مُخيريق خير يهود».',s:255},
 {h:'حيث صُرعوا',x:'وكان بعض الصحابة قد نقلوا قتلاهم إلى المدينة، فأمر ﷺ بردّهم ليُدفنوا في مصارعهم، بثيابهم، ولا يُغسَّلوا. وكان يدفن الاثنين والثلاثة في القبر الواحد، ويقول: «أيّهم أكثر أخذًا للقرآن؟» فيقدّمه في اللحد.',y:'وقال: «أنا شهيدٌ على هؤلاء يوم القيامة».',z:'ودُفن عبد الله بن عمرو بن حرام وعمرو بن الجموح في قبرٍ واحد، لما كان بينهما من المحبّة.',s:255},
 {k:'p',q:'وفقدوا حنظلة بن أبي عامر، فوجدوه في ناحيةٍ فوق الأرض يقطر منه الماء. فبماذا أخبرهم ﷺ؟',o:['أنّه سقط في ماء','أنّ الملائكة تغسّله','أنّه كان صائمًا'],a:1,x:'فسألوا امرأته، فأخبرتهم خبر خروجه. فسُمّي: غسيل الملائكة.',s:255},
 {h:'لأحتسبنّ',x:'وجاءت صفيّة بنت عبد المطّلب تنظر إلى أخيها حمزة، فأمر ﷺ ابنها الزبير أن يردّها. فقالت: ولمَ؟ وقد بلغني ما أصاب أخي، وذلك في الله… لأحتسبنّ ولأصبرنّ إن شاء الله.',y:'فأتته فنظرت إليه، فصلّت عليه واسترجعت واستغفرت له. ودُفن حمزة مع ابن أخته عبد الله بن جحش.',s:255},
 {h:'بكاؤه على حمزة',x:'قال ابن مسعود: ما رأينا رسول الله ﷺ باكيًا قطّ أشدّ من بكائه على حمزة.',y:'وكُفّن حمزة في بُردةٍ إذا غُطّي بها رأسه بدت رجلاه، فغُطّي رأسه، وجُعل على رجليه الإذخر.',z:'وقال عبد الرحمن بن عوف: قُتل مصعب بن عمير وهو خيرٌ منّي، كُفّن في بُردةٍ إن غُطّي رأسه بدت رجلاه.',s:[255,256]},
 {h:'لك الحمد كلّه',x:'وقال ﷺ: «استووا حتى أُثني على ربّي عزّ وجلّ»، فصاروا خلفه صفوفًا، فقال:',hd:'اللهمّ لك الحمد كلّه، اللهمّ لا قابض لما بسطت، ولا باسط لما قبضت…',y:'ومنه: «اللهمّ حبّب إلينا الإيمان وزيّنه في قلوبنا، وكرّه إلينا الكفر والفسوق والعصيان، واجعلنا من الراشدين».',s:256,r:'أحمد'},
 {h:'حمنة',x:'ثم انصرف ﷺ راجعًا إلى المدينة. فلقيته حمنة بنت جحش، فنُعي إليها أخوها عبد الله فاسترجعت واستغفرت له، ثم خالها حمزة فاسترجعت، ثم زوجها مصعب بن عمير فصاحت وولولت.',y:'فقال ﷺ: «إنّ زوج المرأة منها لبمكان».',s:257},
 {k:'p',q:'ومرّ بامرأةٍ من بني دينار، أُصيب زوجها وأخوها وأبوها. فلمّا نُعوا إليها، ماذا سألت؟',o:['«أين دُفنوا؟»','«من قتلهم؟»','«فما فعل رسول الله ﷺ؟»'],a:2,x:'قالوا: خيرًا يا أمّ فلان، هو بحمد الله كما تحبّين. قالت: أرونيه حتى أنظر إليه. فلمّا رأته قالت:',hd:'كلّ مصيبةٍ بعدك جلل',s:257},
 {h:'اشتويتُ المصيبة',x:'وجاءت أمّ سعد بن معاذ تعدو، وسعدٌ آخذٌ بلجام فرس النبيّ ﷺ، فقال: «مرحبًا بها»، وعزّاها في ابنها عمرو بن معاذ. فقالت: أمّا إذ رأيتك سالمًا فقد اشتويتُ المصيبة.',y:'فقال: «أبشري وبشّري أهلهم أنّ قتلاهم ترافقوا في الجنّة جميعًا، وقد شُفّعوا في أهلهم جميعًا». قالت: رضينا يا رسول الله. ثم قال: «اللهمّ أذهب حزن قلوبهم، واجبر مصيبتهم، وأحسن الخلف على من خلّفوا».',s:257},
 {d:'مساء السبت ٧ شوّال ٣هـ',h:'لقد صدقني اليوم',x:'وبلغ ﷺ المدينة مساء ذلك اليوم. فلمّا انتهى إلى أهله ناول ابنته فاطمة سيفه فقال:',hd:'اغسلي عن هذا دمه يا بنيّة، فوالله لقد صدقني اليوم',y:'وناولها عليٌّ سيفه كذلك. فقال ﷺ: «لئن كنتَ صدقتَ القتال، لقد صدق معك سهل بن حنيف وأبو دجانة».',s:257},
 {h:'الشهداء',x:'استُشهد من المسلمين سبعون، أكثرهم من الأنصار: خمسةٌ وستّون، منهم واحدٌ وأربعون من الخزرج، وأربعةٌ وعشرون من الأوس. ومن المهاجرين أربعة، ورجلٌ من اليهود.',st:['٧٠','شهيدًا'],s:[257,258]},
 {pt:['حمراء الأسد','رجع المسلمون إلى المدينة مثقلين بالجراح… لكنّ تلك الليلة لم تكن ليلة راحة:'],d:'ليلة الأحد ٨ شوّال ٣هـ',h:'ليلة الطوارئ',x:'بات المسلمون ليلة الأحد في حالة طوارئ، يحرسون مداخل المدينة، ويحرسون النبيّ ﷺ خاصّة.',y:'وخاف ﷺ أن يندم المشركون على أنّهم رجعوا ولم يحرزوا شيئًا، فيرجعوا لغزو المدينة. فقرّر أن يطاردهم.',s:258},
 {k:'p',q:'نادى ﷺ في الناس صباح الأحد بالخروج إلى العدوّ. فمن أذن له أن يخرج؟',o:['كلّ من شاء','من شهد القتال بالأمس فقط','من لم يُجرح فقط'],a:1,x:'قال: «لا يخرج معنا إلّا من شهد القتال». فقال عبد الله بن أُبيّ: أركب معك؟ قال: «لا».',y:'واستجاب المسلمون على ما بهم من الجراح وقالوا: سمعًا وطاعة. واستأذنه جابر بن عبد الله، وكان أبوه قد خلّفه على أخواته، فأذن له.',s:258},
 {k:'mv',h:'حمراء الأسد',r:['med','hmr'],ex:['rwh'],x:'وسار ﷺ بالمسلمين حتى بلغ حمراء الأسد، على ثمانية أميالٍ من المدينة، فعسكر هناك.',y:'وكان جيش مكّة قد نزل بالروحاء، على ستّةٍ وثلاثين ميلًا من المدينة.',s:[258,259]},
 {h:'نستأصل شأفتهم',x:'وتلاوم المشركون بالروحاء: لم تصنعوا شيئًا، أصبتم شوكتهم وحدّهم ثم تركتموهم، فارجعوا حتى نستأصل شأفتهم.',y:'فقال صفوان بن أميّة: لا تفعلوا… فارجعوا والدولة لكم. لكنّ أكثرهم رفضوا رأيه.',s:259},
 {k:'p',q:'وكان معبد بن أبي معبد الخزاعيّ قد جاء النبيَّ ﷺ بحمراء الأسد، فأمره أن يلحق أبا سفيان فيخذّله. فلمّا لقيه قال له أبو سفيان: ما وراءك يا معبد؟ فماذا قال؟',o:['«محمّدٌ مجروحٌ لا يقوم»','«محمّدٌ قد خرج في أصحابه في جمعٍ لم أرَ مثله قطّ، يتحرّقون عليكم تحرّقًا»','«لا علم لي»'],a:1,x:'وقال: والله ما أرى أن ترتحل حتى ترى نواصي الخيل… فلا تفعل، فإنّي ناصح.',y:'فانهارت عزائم جيش مكّة، وانسحب نحو مكّة.',s:259},
 {h:'حسبنا الله',x:'وبدأ أبو سفيان حربًا دعائيّة: مرّ به ركبٌ من عبد القيس يريدون المدينة، فقال: أبلغوا محمّدًا رسالة، وأحمّل لكم إبلكم زبيبًا بعُكاظ: إنّا قد أجمعنا الكرّة لنستأصله ونستأصل أصحابه.',y:'فمرّ الركب بالمسلمين في حمراء الأسد فأخبروهم، فقالوا: حسبنا الله ونعم الوكيل. فأنزل الله:',v:[`آل عمران`,173,`ٱلَّذِينَ قَالَ لَهُمُ ٱلنَّاسُ إِنَّ ٱلنَّاسَ قَدۡ جَمَعُواْ لَكُمۡ فَٱخۡشَوۡهُمۡ فَزَادَهُمۡ إِيمَٰنٗا وَقَالُواْ حَسۡبُنَا ٱللَّهُ وَنِعۡمَ ٱلۡوَكِيلُ`,0,0],s:260},
 {h:'فانقلبوا بنعمة',x:'وأقام ﷺ بحمراء الأسد الاثنين والثلاثاء والأربعاء، ٩ و١٠ و١١ شوّال ٣هـ، ثم رجع إلى المدينة.',v:[`آل عمران`,174,`فَٱنقَلَبُواْ بِنِعۡمَةٖ مِّنَ ٱللَّهِ وَفَضۡلٖ لَّمۡ يَمۡسَسۡهُمۡ سُوٓءٞ وَٱتَّبَعُواْ رِضۡوَٰنَ ٱللَّهِۗ وَٱللَّهُ ذُو فَضۡلٍ عَظِيمٍ`,0,0],s:260},
 {k:'p',q:'وأخذ ﷺ قبل رجوعه إلى المدينة أبا عزّة الجمحيّ، الذي منّ عليه ﷺ يوم بدر. فقال: يا محمّد، أقِلني، وامنن عليّ، ودعني لبناتي. فماذا قال ﷺ؟',o:['أطلقه مرّةً ثانية','«لا تمسح عارضيك بمكّة بعدها، وتقول: خدعتُ محمّدًا مرّتين. لا يُلدغ المؤمن من جحرٍ مرّتين»','أرسله إلى المدينة أسيرًا'],a:1,x:'ثم أمر به فقُتل.',s:260},
 {h:'هل كانت هزيمة؟',x:'يقول الكتاب: كانت للمشركين الغلبة في المرحلة الثانية، وكانت خسائر المسلمين أفدح. لكنّ المشركين لم يحتلّوا معسكر المسلمين، ولم يأسروا أحدًا، ولم يغنموا شيئًا، ولم يقيموا في الميدان كما يفعل الغالب، ولم يجرؤوا على دخول المدينة وهي مفتوحة أمامهم.',y:'فهي، كما يقول، حربٌ غير منفصلة، أخذ فيها كلّ فريقٍ بنصيبه، ثم رجع. وهذا ما يشير إليه قوله تعالى:',v:[`النساء`,104,`وَلَا تَهِنُواْ فِي ٱبۡتِغَآءِ ٱلۡقَوۡمِۖ إِن تَكُونُواْ تَأۡلَمُونَ فَإِنَّهُمۡ يَأۡلَمُونَ كَمَا تَأۡلَمُونَۖ وَتَرۡجُونَ مِنَ ٱللَّهِ مَا لَا يَرۡجُونَۗ وَكَانَ ٱللَّهُ عَلِيمًا حَكِيمًا`,0,0],s:[261,262]},
 {h:'ستّون آية',x:'ونزلت في هذه المعركة ستّون آيةً من سورة آل عمران، أوّلها:',v:[`آل عمران`,121,`وَإِذۡ غَدَوۡتَ مِنۡ أَهۡلِكَ تُبَوِّئُ ٱلۡمُؤۡمِنِينَ مَقَٰعِدَ لِلۡقِتَالِۗ وَٱللَّهُ سَمِيعٌ عَلِيمٌ`,0,0],y:'وآخرها الآية ١٧٩ من السورة نفسها.',s:262},
 {h:'الحِكَم',x:'وينقل الكتاب عن ابن حجر من حِكَم هذه الغزوة: أن يعرف المسلمون سوء عاقبة المعصية، وأنّ عادة الرسل أن يُبتلَوا ثم تكون لهم العاقبة، وأن يتميّز المؤمن الصادق من المنافق، وأنّ الشهادة من أعلى المراتب.',hd:'فمحّص بذلك ذنوب المؤمنين، ومحق بذلك الكافرين',s:[262,263]},
 {k:'o',h:'رتّب الطريق إلى أُحد',q:'اضغطها بترتيبها، كما جاءت في الكتاب:',o:['عمير في الحِجر','جلاء بني قينقاع','غزوة السويق','رسالة العبّاس','انسحاب ابن أُبيّ','حمراء الأسد']},
 {k:'e',h:'أُحد'}];

const PARTS=SC.map((c,i)=>c.pt?[i,c.pt[0],c.pt[1]]:null).filter(Boolean);
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="uhparts">${PARTS.map((p,k)=>`<li><b>${ar(k+1)}</b>${p[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="uhbr">${p[2]}</p>`:''};
const css=`.uh .uhgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.uh .uhgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.uh .uhgwh{margin:14px 0 0}
.uh{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#8a5a2b;--acr:138,90,43}
.uh:focus{outline:none}
.uh .uhtop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.uh .uhx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.uht{text-align:center;font:700 19px/1.3 "Amiri",serif}
.uhpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.uhpt:empty{display:none}
.uhbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.uhbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.uhparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.uhparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.uhparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.uhbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.uhbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.uhbagb.bump{animation:uhbump .5s}
@keyframes uhbump{40%{transform:scale(1.15)}}
.uhw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.uhmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.uhd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.uhd:empty{visibility:hidden}
.uhn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.uhbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.uhbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.uhc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.uhc::-webkit-scrollbar{display:none}
.uhin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.uh .uhc{touch-action:pan-y}.uhin.drag{transition:none}.uhin.snap{transition:transform .2s}
.uhin.fw{animation:uhfw .45s cubic-bezier(.2,.8,.3,1) both}.uhin.bk{animation:uhbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes uhfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes uhbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.uhh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.uhp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.uhp.sm{font-size:16px;color:var(--k-5a4f40)}
.uhnote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.uhv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.uhv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.uhv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.uhv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.uhhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.uhst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.uhst b{font:700 40px/1 "Amiri",serif}.uhst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.uhk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.uhq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.uh .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.uh .op{margin:0}.uh .op:disabled{cursor:default}
.uh .rev{margin:0}
.uhsrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.uhsrc span{border:0!important}.uhsrc button,.uhsrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.uhsrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.uhsrc small[hidden]{display:none}
.uhg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:uhgin .6s cubic-bezier(.2,.8,.3,1) both}
.uhg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.uhg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.uhg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes uhgin{from{opacity:0;transform:scale(.85)}}
.uhord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.uhord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.uhord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.uhord button.bad{animation:shake .4s;border-color:#e08a8a}
.uhord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.uhend{display:grid;gap:10px}.uhend .cta,.uhend .ghost{margin:0}
.uhstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.uhstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.uhstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.uhstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.uhnav{display:none!important} .uhbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .uh:has(.uhend) .uhbk{display:none}
.uhnav .cta,.uhnav .ghost{margin:0}
.uhnav .ghost{flex:0 0 34%}.uhnav .cta{flex:1}
.uhnav .cta.off{opacity:.35}
.uhnav [hidden],.uhnav[hidden]{display:none!important}
.uhhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.uhhint.sh{animation:shake .4s}.uhhint:empty{display:none}
.uhsheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:uhfade .25s both}
@keyframes uhfade{from{opacity:0}}
.uhsheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:uhup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes uhup{from{transform:translateY(40px)}}
.uhsheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.uhsheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.uhitems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.uhitem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.uhitem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.uhitem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.uhitem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.uhitem.lk{opacity:.45}.uhitem.lk svg{stroke:var(--k-b9a687)}
.uhsheet .ghost{margin-top:14px}
.uhban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.uhban:active{transform:scale(.98)}
.uhban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.uhban span{flex:1}
.uhban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.uhban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.uhban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
.uhmap{position:relative;margin:2px 0}
.uhmap svg{direction:ltr;display:block;width:100%;height:auto;max-height:40vh;margin:0 auto}
.uhmap .rt{fill:none;stroke:var(--k-cdbb9c);stroke-width:2;stroke-dasharray:3 5;stroke-linecap:round;stroke-linejoin:round}
.uhmap .dn{fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.uhmap .pt{fill:var(--k-f5efe3);stroke:var(--k-b9a687);stroke-width:1.5}.uhmap .pt.on{fill:var(--ac);stroke:var(--ac)}.uhmap .pt.an{fill:var(--k-e8dfcd);stroke:var(--k-c9b99c)}
.uhmap .lb{font:600 11px "Noto Naskh Arabic",serif;fill:var(--k-6f6352)}.uhmap .lb.an{fill:var(--k-a89b84);font-weight:500}
.uhmap .mt{fill:#ece3d2;stroke:var(--k-cdbb9c);stroke-width:1.5;stroke-linejoin:round}.uhmap .mtl{font:600 10px "Noto Naskh Arabic",serif;fill:#a08c6c}
.uhmap .sea{font:500 10px "Noto Naskh Arabic",serif;fill:#9fb3bf}
.uhmap .wv{fill:none;stroke:#bccuh3;stroke-width:1.2;stroke-linecap:round}
.uhmap .me circle{fill:var(--ac)}.uhmap .me .rg{fill:none;stroke:var(--ac);stroke-width:1.5;opacity:.5;transform-box:fill-box;transform-origin:center;animation:uhrg 1.8s infinite}
@keyframes uhrg{0%{transform:scale(.6);opacity:.7}100%{transform:scale(1.6);opacity:0}}
@media (max-height:640px){.uhh{font-size:25px}.uhp{font-size:17.5px;line-height:1.85}.uhin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
const P={med:[262,28,'المدينة',-8,4,'end'],uhd:[266,10,'أُحد',8,4,'start'],mak:[252,146,'مكّة',-8,4,'end'],abw:[104,104,'الأبواء',8,4,'start'],ab2:[150,42,'',0,0,'start'],rwh:[222,72,'الروحاء',0,16,'middle'],hmr:[244,54,'حمراء الأسد',-8,4,'end'],adh:[196,13,'نحو أذرعات الشام',-8,4,'end']};
const PL={med:[150,148,'المدينة',-8,4,'end'],shk:[150,118,'الشيخان',-8,4,'end'],sht:[166,92,'الشَّوط',-8,4,'end'],hrh:[206,66,'حرّة بني حارثة',8,4,'start'],shb:[176,36,'الشِّعب',8,12,'start'],rmh:[136,58,'جبل الرماة',0,16,'middle'],qrs:[84,88,'جيش مكّة',0,16,'middle'],kh1:[100,42,'',0,0,'start']};
const PT=c=>c.m==='l'?PL:P;
function mapSvg(c){const L=c.m==='l',PP=PT(c),R=c.r,ks=[...new Set((L?['med','shb']:['med','mak']).concat(c.ex||[],R))],d='M'+R.map(k=>PP[k][0]+' '+PP[k][1]).join(' L');
 return `<svg viewBox="0 0 300 160" aria-hidden="true">
 ${L?`<path class="mt" d="M14 36L44 16L74 24L104 8L136 20L168 6L200 22L230 10L262 26L290 36Z"/><text class="mtl" x="240" y="44" text-anchor="middle">جبل أُحد</text>`:`<path class="wv" d="M14 40q6-4 12 0t12 0M10 76q6-4 12 0t12 0M16 112q6-4 12 0t12 0M12 146q6-4 12 0t12 0"/>
 <text class="sea" x="8" y="94" text-anchor="middle" transform="rotate(-90 8 94)">البحر الأحمر</text>`}
 <path class="rt" d="${d}"/><path class="dn" d="${d}"/>
 ${ks.map(k=>{const p=PP[k],i=R.indexOf(k);return `${p[2]||i<0?`<circle class="pt${i<0?' an':''}" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="${i<0?3:4}"/>`:''}${p[2]?`<text class="lb${i<0?' an':''}" x="${p[0]+p[3]}" y="${p[1]+p[4]}" text-anchor="${p[5]}">${p[2]}</text>`:''}`}).join('')}
 <g class="me"><circle class="rg" cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="5.5"/></g></svg>`}
function mapRun(box,c){const svg=box.querySelector('.uhmap svg');if(!svg)return;const dn=svg.querySelector('.dn'),me=svg.querySelector('.me'),T=dn.getTotalLength(),R=c.r,PP=PT(c);
 const cum=[0];for(let i=1;i<R.length;i++)cum.push(cum[i-1]+Math.hypot(PP[R[i]][0]-PP[R[i-1]][0],PP[R[i]][1]-PP[R[i-1]][1]));const sc=T/(cum[cum.length-1]||1);
 dn.style.strokeDasharray=T;
 const put=l=>{dn.style.strokeDashoffset=T-l;const q=dn.getPointAtLength(l);me.setAttribute('transform',`translate(${q.x} ${q.y})`);svg.querySelectorAll('.pt').forEach(e=>{const i=+e.dataset.i;if(i>=0)e.classList.toggle('on',cum[i]*sc<=l+0.5)})};
 put(0);if(matchMedia('(prefers-reduced-motion: reduce)').matches){put(T);return}
 const t0=performance.now()+350,D=Math.min(2600,1300+R.length*300);const step=t=>{if(!svg.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/D)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;put(T*e);if(u<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
const dateAt=i=>SC[i].d||'';
const aya=v=>`<p class="uhv">${v[3]?'… ':''}${v[2]}${v[4]?' …':''} <span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('uhud',gl(c)):gl(c).map(k=>`<div class="uhg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.uhbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-uho="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["الحِجر", "الحِجر", "حِجر الكعبة: ما حواه الحطيم المدار بالكعبة من جانب الشمال", "النهاية لابن الأثير، مادّة (حجر)"], ["بُعاث", "بُعاث", "يومٌ مشهورٌ كانت فيه حربٌ بين الأوس والخزرج في الجاهليّة", "النهاية لابن الأثير، مادّة (بعث)"], ["حاسرٍ", "الحاسر", "الذي لا دِرع عليه ولا مِغفر", "النهاية لابن الأثير، مادّة (حسر)"], ["دارع", "الدارع", "لابس الدِّرع", "لسان العرب لابن منظور، مادّة (درع)"], ["الدوائر", "الدوائر", "جمع دائرة: ما يُخشى من حوادث الدهر ونوائبه", "لسان العرب لابن منظور، مادّة (دور)"], ["السويق", "السَّويق", "طعامٌ يُتّخذ من دقيق الحنطة أو الشعير", "النهاية لابن الأثير، مادّة (سوق)"], ["بوسقٍ", "الوَسْق", "ستّون صاعًا", "النهاية لابن الأثير، مادّة (وسق)"], ["اللأمة", "اللأمة", "السلاح", "النهاية لابن الأثير، مادّة (لأم)"], ["ذُباب سيفي", "ذُباب السيف", "طرفه الذي يُضرب به", "النهاية لابن الأثير، مادّة (ذبب)"], ["كبش الكتيبة", "كبش القوم", "رئيسهم وسيّدهم", "النهاية لابن الأثير، مادّة (كبش)"], ["حواريًّا", "الحواريّ", "الناصر، وخاصّة الرجل من أصحابه", "النهاية لابن الأثير، مادّة (حور)"], ["أمِت أمِت", "أمِت أمِت", "أمرٌ بالموت، والمراد التفاؤل بالنصر بعد الأمر بالإماتة، وكان شعارًا لهم", "النهاية لابن الأثير، مادّة (موت)"], ["رباعيته", "الرَّباعية", "السنّ التي بين الثنيّة والناب", "النهاية لابن الأثير، مادّة (ربع)"], ["المغفر", "المِغفر", "ما يلبسه الدارع على رأسه من الزَّرَد ونحوه", "النهاية لابن الأثير، مادّة (غفر)"], ["أقمأك الله", "أقمأه الله", "أذلّه وصغّره", "لسان العرب لابن منظور، مادّة (قمأ)"], ["حَسّ", "حَسّ", "كلمةٌ يقولها الإنسان إذا أصابه ما مضّه وأحرقه فجأة", "النهاية لابن الأثير، مادّة (حسس)"], ["شلّاء", "يدٌ شلّاء", "بطلت حركتها", "لسان العرب لابن منظور، مادّة (شلل)"], ["فقد أوجب", "أوجب", "عمل عملًا أوجب له الجنّة", "النهاية لابن الأثير، مادّة (وجب)"], ["سِيتها", "سِية القوس", "ما عُطف من طرفيها", "النهاية لابن الأثير، مادّة (سيا)"], ["المهراس", "المِهراس", "صخرةٌ منقورة تسع كثيرًا من الماء", "النهاية لابن الأثير، مادّة (هرس)"], ["درقته", "الدَّرَقة", "تُرسٌ من جلودٍ ليس فيه خشب", "لسان العرب لابن منظور، مادّة (درق)"], ["بالمِجنّ", "المِجنّ", "التُّرس", "النهاية لابن الأثير، مادّة (جنن)"], ["سِجال", "الحرب سِجال", "مرّةً لهؤلاء ومرّةً لهؤلاء", "النهاية لابن الأثير، مادّة (سجل)"], ["أحَدَبٌ", "الحَدَب", "العطف والشفقة", "لسان العرب لابن منظور، مادّة (حدب)"], ["الإذخر", "الإذخر", "حشيشةٌ طيّبة الرائحة", "النهاية لابن الأثير، مادّة (ذخر)"], ["جلل", "الجَلَل", "الأمر الهيّن الصغير، ويكون العظيم أيضًا", "النهاية لابن الأثير، مادّة (جلل)"], ["شأفتهم", "استأصل الله شأفته", "أذهبه من أصله", "لسان العرب لابن منظور، مادّة (شأف)"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.uhp,.uhhd,.uhq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='uhgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="uhp">${c.y}</p>`:''}${c.z?`<p class="uhp sm">${c.z}</p>`:''}${c.n?`<p class="uhnote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="uhh">${c.h}</h3><p class="uhp">${c.x}</p>${c.hd?`<p class="uhhd">«${c.hd}»</p>`:''}${c.st?`<div class="uhst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="uhp sm">تمرّ القصّة بأحد عشر قسمًا، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;

 if(c.k==='mv')return `${br}<span class="uhk">${c.t||'على الطريق'}</span><h3 class="uhh">${c.h}</h3><div class="uhmap">${mapSvg(c)}</div><p class="uhp">${c.x}</p>${c.y?`<p class="uhp sm">${c.y}</p>`:''}`;
 if(c.k==='p'){const a=ans[i];return `${br}<span class="uhk">توقّع</span><p class="uhq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="uhp">${c.x}</p>${c.hd?`<p class="uhhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="uhh">${c.h}</h3><p class="uhq">${c.q}</p><div class="uhord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-uhord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="uhh">${c.h}</h3><p class="uhp">من بعد بدرٍ إلى حمراء الأسد: خرجوا إلى أُحدٍ ألفًا فبقي سبعمئة، وكان النصر لهم أوّل النهار، حتى نزل الرماة عن الجبل.</p>
 <div class="uhstats"><div><b>٧٠٠</b><span>رجلٍ بقوا معه ﷺ</span></div><div><b>٣٠٠٠</b><span>مقاتلٍ مع قريش</span></div><div><b>٧٠</b><span>شهيدًا</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="uhnote">كلّ ما في هذه القصّة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص٢١١–٢٦٣، بصياغتنا.</p>
 <div class="uhend"><button class="ghost" data-uhbag>افتح حقيبة أُحد</button><button class="cta" data-uhagain>اقرأها من جديد ↺</button><button class="ghost" data-uhx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.uhhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.uhbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=partAt(cur);ov.querySelector('.uhpt').textContent=k<0?'':ar(k+1)+' · '+PARTS[k][1]}
 ov.querySelector('.uhd').textContent=dateAt(cur);
 ov.querySelector('.uhn').textContent=ar(cur+1)+' / '+ar(SC.length);ov.querySelector('.uhbar i').style.width=((cur+1)/SC.length*100)+'%';
 const box=ov.querySelector('.uhc');box.innerHTML=`<div class="uhin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;
 if(!c.k)give(c);if(c.k==='mv')mapRun(box,c);bagCount();
 const nx=ov.querySelector('.uhnx'),pv=ov.querySelector('.uhpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.uhnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('uhud',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='uhsheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة أُحد"><h3>حقيبة أُحد</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من الطريق إلى أُحد'}</p>
 <div class="uhitems">${GK.map(k=>/*SHOWALL*/true?`<div class="uhitem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="uhitem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-uhshx>متابعة القراءة</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.uhsheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('uhgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.uhc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.uhsheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='uh';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','أُحد');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="uhtop"><button class="x uhx" data-uhx aria-label="إغلاق">✕</button><span class="uht">أُحد<small class="uhpt"></small></span><button class="uhbagb" data-uhbag aria-label="حقيبة أُحد">${BAGI}<span></span></button></div>
 <div class="uhw"><div class="uhmeta"><span class="uhd"></span><span class="uhn"></span></div><div class="uhbar"><i></i></div><div class="uhc" aria-live="polite"></div>
 <div class="uhnav"><button class="ghost uhpv" data-uhpv>→ السابق</button><button class="cta uhnx" data-uhnx>التالي ←</button></div><p class="uhhint"></p><button class="uhbk" data-uhx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.uhsheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.uhin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.uhin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.uhsheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,uhrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(uhrag){uhrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.uhsheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;uhrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>uhrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.uhsheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.uhc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.uhgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.uhsheet');
  if(sh){if(t.closest('[data-uhshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-uhx]'))return close();
  if(t.closest('[data-uhbag]'))return sheet();
  if(t.closest('[data-uhnx]'))return go(1);
  if(t.closest('[data-uhpv]'))return go(-1);
  if(t.closest('[data-uhagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-uhsrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-uho]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.uho;give(SC[cur]);dir='';draw();const b=ov.querySelector('.uhc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-uhord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.uhord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.uhc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 const at=document.querySelector('.scr [data-badr]')||document.querySelector('.scr [data-madina]')||document.querySelector('.scr [data-hijra]')||sub;
 at.insertAdjacentHTML('afterend',`<button class="uhban" data-uhud><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 78L30 44L42 56L60 24L92 78Z"/><path d="M22 78l8-10 6 6"/></svg><span><b>أُحد</b><small>${s.done?'قرأتها كلّها · اقرأها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'من بعد بدرٍ إلى أُحد وحمراء الأسد'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-uhud]'))open()});
window.UHUD={open,SC,G};
})();
;
/* ==== js/feat/057-seerah-ahzab.js ==== */
/*SEERAH-AHZAB*/(function(){
/* الأحزاب: من «الرحيق المختوم» (تجربة)
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت)، ص٢٦٤–٢٩٢، بصياغتنا.
   الخرائط رسمٌ توضيحيّ: لا تظهر فيها إلّا أماكن وتحرّكاتٌ يذكرها الكتاب، وفي بطاقات الانتقال وحدها.
   s: الصفحة في المطبوع. pt: أوّل بطاقةٍ في قسم: [الاسم، جملة الربط].
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟].
   الشرح تحت الكلمات المنقّطة من معاجم اللغة، ويُذكر المعجم والمادّة. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqAhzab',HOST='bs',BOOK='الرحيق المختوم';
const G={
 asa:{n:'عصا ابن أُنيس',w:'«هذه آيةٌ بيني وبينك يوم القيامة»',s:265,ic:'<path d="M40 88L62 20"/><path d="M62 20c4-8 16-8 16 2"/><path d="M36 88h10"/>'},
 inab:{n:'قطف العنب',w:'رُئي في يد خُبيب، وما بمكّة يومئذٍ ثمرة',s:266,ic:'<path d="M50 14v12"/><path d="M50 18c8-6 18-4 22 2"/><circle cx="40" cy="38" r="8"/><circle cx="58" cy="38" r="8"/><circle cx="49" cy="54" r="8"/><circle cx="33" cy="54" r="7"/><circle cx="65" cy="54" r="7"/><circle cx="41" cy="70" r="7"/><circle cx="57" cy="70" r="7"/><circle cx="49" cy="84" r="6"/>'},
 dabr:{n:'الدَّبر',w:'حمت جسد عاصمٍ بعد موته',s:266,ic:'<ellipse cx="50" cy="56" rx="12" ry="18"/><path d="M38 50h24M38 60h24M40 70h20"/><path d="M50 38c-12-16-30-12-26 0 3 8 14 8 26 0zM50 38c12-16 30-12 26 0-3 8-14 8-26 0z"/><path d="M50 74v10"/>'},
 raha:{n:'الرحى',w:'همّوا أن يلقوها عليه ﷺ من فوق الجدار',s:269,ic:'<circle cx="50" cy="54" r="32"/><circle cx="50" cy="54" r="7"/><path d="M50 22v-8M42 14h16"/><path d="M30 76l-8 8"/>'},
 dirham:{n:'درهم بدر الموعد',w:'ربحوا فيه بدرهمٍ درهمين',s:273,ic:'<circle cx="42" cy="52" r="24"/><circle cx="42" cy="52" r="16"/><path d="M66 34a24 24 0 1 1 0 40"/>'},
 miwal:{n:'المِعول',w:'ضرب به ﷺ الكُدية فعادت كثيبًا أهيل',s:279,ic:'<path d="M30 84L66 30"/><path d="M48 22c14-2 30 4 36 16"/><path d="M48 22c-6 4-10 10-10 16"/>'},
 burma:{n:'بُرمة جابر',w:'أكل منها أهل الخندق وبقيت تغطّ كما هي',s:278,ic:'<path d="M20 46h60"/><path d="M24 46c0 20 10 34 26 34s26-14 26-34"/><path d="M16 46h8M76 46h8"/><path d="M40 36c0-6 6-6 6-12M54 36c0-6 6-6 6-12"/>'},
 qidr:{n:'القِدر المكفوءة',w:'كفأتها ريح الأحزاب في تلك الليلة',s:286,ic:'<path d="M26 34c-10 12-10 34 6 44 14 8 34 2 40-12"/><path d="M26 34l46 32"/><path d="M14 88c10-6 22-6 32 0s22 6 32 0"/><path d="M70 20c6 0 10 4 10 8"/>'},
 jidh:{n:'جذع أبي لبابة',w:'رُبط إليه ستّ ليالٍ حتى نزلت توبته',s:292,ic:'<path d="M40 88V14M60 88V14"/><path d="M40 30h20M40 52h20M40 74h20"/><path d="M34 44c10 6 22 6 32 0"/><path d="M34 50c10 6 22 6 32 0"/>'}};
const GK=Object.keys(G);
const SC=[
 {pl:1,h:'الأحزاب',x:'رجع المسلمون من أُحدٍ وقد أصابهم ما أصابهم. فطمع فيهم من حولهم، وظنّوا أنّ أمرهم قد ضعف.',y:'وهذه القصّة من بعد أُحد: من غدرٍ في الرجيع وبئر معونة، إلى جيشٍ من عشرة آلافٍ حول المدينة، إلى بني قريظة.',s:264},
 {pt:['بعد أُحد','رجع المسلمون من أُحد… وتغيّر من حولهم:'],h:'جرأة الأعداء',x:'يقول الكتاب: ذهبت هيبة المسلمين بعد أُحد شيئًا ما، فتجرّأ عليهم اليهود والمنافقون والأعراب، وجاهروهم بالعداوة.',y:'فلم يمضِ شهران حتى تجهّزت بنو أسد للغارة على المدينة، ثم كان الغدر في الرجيع وبئر معونة، ثم همّت بنو النضير بقتل النبيّ ﷺ.',s:264},
 {d:'المحرّم ٤هـ',h:'سريّة أبي سلمة',x:'بلغ النبيَّ ﷺ أنّ طلحة وسلمة ابنَي خويلد يدعوان قومهما بني أسد إلى حربه. فبعث إليهم مئةً وخمسين رجلًا من المهاجرين والأنصار، وأمّر عليهم أبا سلمة.',y:'فباغتهم أبو سلمة في ديارهم قبل أن يغيروا، فتفرّقوا، وأصاب المسلمون إبلًا وشاءً، ورجعوا سالمين دون قتال.',s:265},
 {h:'جرح أُحد',x:'وكان أبو سلمة قد جُرح يوم أُحد، فلمّا رجع من هذه السريّة انتقض عليه جرحه، فلم يلبث أن مات رضي الله عنه.',s:265},
 {k:'p',d:'المحرّم ٤هـ',q:'وبلغه ﷺ أنّ خالد بن سفيان الهذليّ يجمع الجموع لحرب المسلمين، فبعث إليه عبد الله بن أُنيس، فكفاهم أمره، ورجع بعد ثماني عشرة ليلة. فماذا أعطاه النبيّ ﷺ؟',o:['سيفًا','عصًا','فرسًا'],a:1,g:'asa',x:'أعطاه عصًا وقال:',hd:'هذه آيةٌ بيني وبينك يوم القيامة',y:'فلمّا حضرته الوفاة أوصى أن تُجعل معه في أكفانه.',s:265},
 {pt:['الرجيع','وفي صفرٍ من السنة نفسها جاء قومٌ يطلبون معلّمين:'],d:'صفر ٤هـ',h:'عَضَلٌ والقارة',x:'قدم على النبيّ ﷺ قومٌ من عَضَلٍ والقارة، فذكروا أنّ فيهم إسلامًا، وسألوه أن يبعث معهم من يعلّمهم الدين ويُقرئهم القرآن.',y:'فبعث معهم عشرةً، وأمّر عليهم عاصم بن ثابت.',r:'صحيح البخاري',s:265},
 {k:'mv',h:'إلى الرجيع',r:['med','raj'],x:'فلمّا بلغوا الرجيع، وهو ماءٌ لهُذيلٍ بين رابغ وجُدّة، استصرخ القوم عليهم حيًّا من هُذيلٍ يقال لهم بنو لِحيان.',y:'فتبعوهم في قريبٍ من مئة رامٍ، حتى أحاطوا بهم.',s:265},
 {k:'p',q:'لجأ الصحابة إلى فَدفَدٍ عالٍ، فقال لهم القوم: انزلوا ولكم العهد ألّا نقتل منكم أحدًا. فماذا فعل عاصم بن ثابت؟',o:['نزل على عهدهم','أبى أن ينزل، وقاتلهم','طلب أن يُمهلوه حتى الصباح'],a:1,x:'أبى عاصمٌ أن ينزل، وقاتلهم فيمن معه، فقُتل منهم سبعةٌ بالنَّبل.',y:'ونزل إليهم على العهد ثلاثة: خُبيب، وزيد بن الدَّثِنة، ورجلٌ آخر.',s:265},
 {h:'أوّل الغدر',x:'فلمّا تمكّنوا منهم أطلقوا أوتار قسيّهم فربطوهم بها. فقال الرجل الثالث:',hd:'هذا أوّل الغدر',y:'وأبى أن يصحبهم، فقتلوه. وانطلقوا بخُبيبٍ وزيدٍ فباعوهما بمكّة، وكانا قد قتلا من رؤسائها يوم بدر.',s:266},
 {k:'p',g:'inab',q:'وبقي خُبيبٌ أسيرًا في مكّة. فرآه بعضهم في أسره يأكل شيئًا عجيبًا. ما هو؟',o:['قطفًا من عنب، وما بمكّة يومئذٍ ثمرة','خبزًا من شعير','تمرًا من تمر المدينة'],a:0,x:'رُئي يأكل قطفًا من عنب، وما بمكّة يومئذٍ ثمرة.',s:266},
 {h:'ركعتان',x:'ثم أخرجوه من الحرم إلى التنعيم ليقتلوه. فقال: دعوني حتى أركع ركعتين. فتركوه، فصلّاهما، ثم قال:',hd:'والله لولا أن تقولوا إنّ ما بي جزع لزدت',y:'فكان خُبيبٌ أوّل من سنّ الركعتين عند القتل. ومن شعره يومئذٍ: ولستُ أبالي حين أُقتل مسلمًا … على أيّ شقٍّ كان في الله مضجعي.',s:266},
 {k:'p',q:'وقال له أبو سفيان: أيسرّك أنّ محمّدًا عندنا نضرب عنقه، وأنّك في أهلك؟ فبماذا أجاب خُبيب؟',o:['«ما لي ولمحمّد؟»','«لا والله، ما يسرّني أنّي في أهلي، وأنّ محمّدًا في مكانه الذي هو فيه تصيبه شوكةٌ تؤذيه»','سكت ولم يُجبه'],a:1,x:'ثم قتلوه رضي الله عنه. وقتل صفوانُ بن أميّة زيدَ بن الدَّثِنة بأبيه.',s:266},
 {k:'p',g:'dabr',q:'وبعثت قريشٌ إلى عاصم بن ثابت ليؤتَوا بشيءٍ من جسده يعرفونه، وكان قد قتل عظيمًا من عظمائهم يوم بدر. فماذا حدث؟',o:['أخذوا ما أرادوا','بعث الله عليه مثل الظُّلّة من الدَّبر، فحمته منهم','دفنه قومه قبل أن يصلوا'],a:1,x:'فبعث الله عليه مثل الظُّلّة من الدَّبر فحمته منهم، فلم يقدروا منه على شيء. وكان عاصمٌ قد عاهد الله ألّا يمسّه مشركٌ ولا يمسّ مشركًا.',y:'فكان عمر يقول لمّا بلغه ذلك: يحفظ الله العبد المؤمن بعد وفاته كما يحفظه في حياته.',s:266},
 {pt:['بئر معونة','وفي الشهر نفسه كانت فاجعةٌ أكبر:'],d:'صفر ٤هـ',h:'ملاعب الأسنّة',x:'قدم أبو براء عامر بن مالك، المعروف بملاعب الأسنّة، على النبيّ ﷺ، فدعاه إلى الإسلام فلم يُسلم ولم يُبعد، وقال: لو بعثتَ أصحابك إلى أهل نجدٍ يدعونهم إلى دينك لرجوتُ أن يجيبوهم.',y:'فقال ﷺ: «إنّي أخاف عليهم أهل نجد». قال أبو براء: أنا جارٌ لهم.',s:267},
 {h:'القُرّاء',x:'فبعث معه سبعين رجلًا، وأمّر عليهم المنذر بن عمرو.',y:'وكانوا من خيار المسلمين وقرّائهم: يحتطبون بالنهار فيشترون به الطعام لأهل الصُّفّة، ويتدارسون القرآن، ويصلّون بالليل.',st:['٧٠','رجلًا'],s:267},
 {k:'mv',h:'إلى بئر معونة',r:['med','bmn'],x:'فساروا حتى نزلوا بئر معونة، وهي أرضٌ بين ديار بني عامر وحرّة بني سُليم.',s:267},
 {k:'p',q:'بعثوا حرام بن مِلحان بكتاب النبيّ ﷺ إلى عامر بن الطُّفيل، فلم ينظر فيه، وأمر رجلًا فطعنه من خلفه. فماذا قال حرام حين رأى الدم؟',o:['«الله أكبر، فزتُ وربّ الكعبة»','«غدرتم يا قوم»','«إنّا لله وإنّا إليه راجعون»'],a:0,x:'ثم استنفر عامرٌ بني عامرٍ فأبوا، لجوار أبي براء. فاستنفر قبائل من بني سُليم: عُصيّة ورِعلًا وذكوان، فأحاطوا بالصحابة، فقاتلوا حتى قُتلوا جميعًا، إلّا كعب بن زيد، فقد حُمل من بين القتلى، وعاش حتى قُتل يوم الخندق.',s:267},
 {h:'الطير تحوم',x:'وكان عمرو بن أميّة الضمريّ والمنذر بن عقبة في سَرح المسلمين، فرأيا الطير تحوم فوق موضع القوم. فنزل المنذر فقاتل حتى قُتل.',y:'وأُسر عمرو، ثم أطلقه عامر بن الطفيل عن رقبةٍ كانت على أمّه. فرجع إلى النبيّ ﷺ بخبر المصاب.',s:267},
 {k:'p',q:'وفي طريق عودته، بالقرقرة من صدر قناة، نزل مع عمرو بن أميّة رجلان من بني كلاب، فقتلهما وهما نائمان يظنّ أنّه يثأر لأصحابه. وكان معهما عهدٌ من النبيّ ﷺ لم يعلم به. فماذا قال ﷺ؟',o:['«أحسنتَ، أخذتَ بثأر أصحابك»','«لقد قتلتَ قتيلين لأدِيَنّهما»','«لا شيء عليك»'],a:1,x:'أي: لأدفعنّ ديتهما. فشرع في جمع ديتهما من المسلمين ومن حلفائهم اليهود.',y:'وكان هذا سبب غزوة بني النضير.',s:[267,268]},
 {h:'ثلاثون صباحًا',x:'وتألّم النبيّ ﷺ لمصاب بئر معونة والرجيع، حتى قال أنس: ما رأيتُ رسول الله ﷺ وجد على أحدٍ ما وجد عليهم.',y:'فدعا ثلاثين صباحًا في صلاة الفجر على رِعلٍ وذكوان ولِحيان وعُصيّة، ويقول: «عُصيّة عصت الله ورسوله».',s:268},
 {h:'رضينا عنه',x:'وأنزل الله في أصحاب بئر معونة قرآنًا قُرئ ثم نُسخ:',hd:'بلّغوا قومنا أنّا لقينا ربّنا فرضي عنّا ورضينا عنه',s:268},
 {pt:['بنو النضير','وجاء النبيّ ﷺ بني النضير يستعينهم في دية القتيلين:'],d:'ربيع الأوّل ٤هـ',h:'عند الجدار',x:'خرج ﷺ في نفرٍ من أصحابه إلى بني النضير، يستعينهم في دية الكلابيَّين، وكان ذلك عليهم بنصّ المعاهدة.',hd:'نفعل يا أبا القاسم، اجلس ههنا حتى نقضي حاجتك',y:'فجلس ﷺ إلى جنب جدارٍ من بيوتهم، ومعه أبو بكر وعمر وعليّ وطائفةٌ من أصحابه.',s:[268,269]},
 {k:'p',g:'raha',q:'وخلا بعضهم إلى بعض، فقالوا: من رجلٌ يعلو على هذا البيت، فيلقي هذه الرحى على رأسه فيقتله؟ فقال عمرو بن جِحاش: أنا. فماذا قال سلّام بن مِشكم؟',o:['«أسرعوا قبل أن يقوم»','«لا تفعلوا، فوالله ليُخبَرنّ بما هممتم به، وإنّه لنقضٌ للعهد»','«دعوا الأمر لحُييّ»'],a:1,x:'فنزل جبريل عليه السلام يُعلمه ﷺ بما همّوا به، فنهض مسرعًا، وتوجّه إلى المدينة.',s:269},
 {h:'عشرة أيّام',x:'ولحقه أصحابه فقالوا: نهضتَ ولم نشعر بك؟ ثم بعث ﷺ إلى بني النضير محمّد بن مسلمة يقول لهم:',hd:'اخرجوا من المدينة ولا تساكنوني بها، وقد أجّلتكم عشرًا',y:'فأخذوا يتجهّزون للرحيل.',s:269},
 {h:'وعدُ ابن أُبيّ',x:'فبعث إليهم رأس المنافقين عبد الله بن أُبيّ: أن اثبتوا وتمنّعوا ولا تخرجوا من دياركم، فإنّ معي ألفين يدخلون معكم حصنكم.',y:'ووعدهم أن تنصرهم قريظة وحلفاؤهم من غطفان. وفي ذلك نزل:',v:[`الحشر`,11,`لَئِنۡ أُخۡرِجۡتُمۡ لَنَخۡرُجَنَّ مَعَكُمۡ وَلَا نُطِيعُ فِيكُمۡ أَحَدًا أَبَدࣰا وَإِن قُوتِلۡتُمۡ لَنَنصُرَنَّكُمۡ وَٱللَّهُ يَشۡهَدُ إِنَّهُمۡ لَكَٰذِبُونَ`,1,0],s:269},
 {k:'p',q:'وبعث رئيسهم حُييّ بن أخطب إلى النبيّ ﷺ بجواب. ماذا كان؟',o:['«سنخرج، فأمهلنا شهرًا»','«إنّا لا نخرج من ديارنا، فاصنع ما بدا لك»','«نؤدّي الدية ونبقى»'],a:1,x:'فلمّا بلغه ﷺ جوابُ حُييّ كبّر، وكبّر أصحابه، ثم نهض لمناجزة القوم.',y:'فاستعمل على المدينة ابن أمّ مكتوم، وأعطى اللواء عليّ بن أبي طالب، وسار إليهم فحاصرهم.',s:[269,270]},
 {h:'اللِّينة',x:'والتجأ بنو النضير إلى حصونهم يرمون منها بالنَّبل والحجارة، وكانت نخيلهم وبساتينهم عونًا لهم، فأمر ﷺ بقطعها وتحريقها.',y:'وفي ذلك أنزل الله:',v:[`الحشر`,5,`مَا قَطَعۡتُم مِّن لِّينَةٍ أَوۡ تَرَكۡتُمُوهَا قَآئِمَةً عَلَىٰٓ أُصُولِهَا فَبِإِذۡنِ ٱللَّهِ وَلِيُخۡزِيَ ٱلۡفَٰسِقِينَ`,0,0],s:270},
 {h:'خذلانٌ',x:'واعتزلتهم قريظة، وخانهم ابن أُبيّ، وكذلك حلفاؤهم من غطفان، فلم يأتهم أحد.',y:'ولم يطل الحصار حتى قذف الله في قلوبهم الرعب.',s:270},
 {k:'p',q:'فاندحروا، وأرسلوا إليه ﷺ أنّهم يخرجون من المدينة. فعلى أيّ شيءٍ أجلاهم؟',o:['أن يخرجوا بأنفسهم فقط','أن يخرجوا بأنفسهم وذراريّهم، ولهم ما حملت الإبل إلّا السلاح','أن يخرجوا بكلّ أموالهم وسلاحهم'],a:1,x:'فخرّبوا بيوتهم بأيديهم ليحملوا الأبواب والشبابيك، وحمل بعضهم الأوتاد وجذوع السقوف.',y:'وفي ذلك يقول الله تعالى:',v:[`الحشر`,2,`يُخۡرِبُونَ بُيُوتَهُم بِأَيۡدِيهِمۡ وَأَيۡدِي ٱلۡمُؤۡمِنِينَ فَٱعۡتَبِرُواْ يَـٰٓأُوْلِي ٱلۡأَبۡصَٰرِ`,1,0],s:270},
 {k:'mv',h:'إلى خيبر',r:['med','khb'],x:'فحملوا النساء والصبيان على ستّمئة بعير، فترحّل أكثرهم وأكابرهم، كحُييّ بن أخطب وسلّام بن أبي الحُقيق، إلى خيبر.',y:'وذهبت طائفةٌ منهم إلى الشام.',s:270},
 {h:'رجلان',x:'وأسلم منهم رجلان فقط: يامين بن عمرو، وأبو سعد بن وهب، فأحرزا أموالهما.',y:'وقبض ﷺ سلاحهم، فوجد خمسين درعًا، وخمسين بيضة، وثلاثمئةٍ وأربعين سيفًا.',s:270},
 {h:'الفيء',x:'وكانت أرض بني النضير خاصّةً لرسول الله ﷺ، لم يوجف المسلمون عليها بخيلٍ ولا ركاب. فقسمها بين المهاجرين الأوّلين خاصّة، إلّا أنّه أعطى أبا دُجانة وسهل بن حُنيف الأنصاريَّين لفقرهما.',y:'وكان ﷺ ينفق منها على أهله نفقة سنتهم، ثم يجعل ما بقي في السلاح والكُراع عدّةً في سبيل الله.',s:[270,271]},
 {h:'سورة النضير',x:'وأنزل الله في هذه الغزوة سورة الحشر بأسرها: في طرد اليهود، وفضح المنافقين، وأحكام الفيء، والثناء على المهاجرين والأنصار.',y:'وكان ابن عبّاس يقول عنها:',hd:'قل: سورة النضير',s:271},
 {pt:['بدر الموعد','وبعد النضير التفت ﷺ إلى الأعراب، ثم جاء موعد بدر:'],h:'نحو نجد',x:'وبلغه ﷺ أنّ بني محارب وبني ثعلبة من غطفان يجمعون الأعراب لحربه، فخرج إليهم يجوس فيافي نجد.',y:'فكانوا يهربون إلى رؤوس الجبال كلّما رأوا المسلمين، ورجع المسلمون سالمين.',s:271},
 {k:'p',d:'شعبان ٤هـ',q:'وكان أبو سفيان قد قال يوم أُحد: «موعدكم بدرٌ العامَ القابل». فلمّا جاء الموعد خرج ﷺ في ألفٍ وخمسمئة رجل، فنزل بدرًا ينتظر. فماذا فعل أبو سفيان؟',o:['جاء بجيشه فقاتلهم','خرج في ألفين، ثم رجع من الطريق','لم يخرج من مكّة أصلًا'],a:1,x:'خرج في ألفين من مشركي مكّة ومعهم خمسون فرسًا، حتى انتهى إلى مرّ الظهران، على مرحلةٍ من مكّة.',y:'وكان قد خرج متثاقلًا، يفكّر في عواقب القتال، وقد أخذه الرعب.',st:['١٥٠٠','رجلٍ مع النبيّ ﷺ'],s:272},
 {k:'mv',h:'من مكّة إلى مرّ الظهران',r:['mak','mrz'],ex:['bdr'],x:'فلمّا نزل أبو سفيان مرّ الظهران خارت عزيمته، فالتفت إلى أصحابه وقال:',y:'«إنّه لا يصلحكم إلّا عامٌ خصب… وإنّ عامكم هذا عامُ جدب، وإنّي راجعٌ فارجعوا». فرجع الجيش كلّه، ولم يُبدِ أحدٌ معارضة.',s:[272,273]},
 {k:'p',g:'dirham',q:'وأقام المسلمون ببدرٍ ثمانية أيّام ينتظرون العدوّ، وكانت معهم تجارة. فماذا كان من أمرها؟',o:['خسروا فيها','باعوها فربحوا بدرهمٍ درهمين','رجعوا بها كما هي'],a:1,x:'ثم رجعوا إلى المدينة. وتُعرف هذه الغزوة ببدر الموعد، وبدر الثانية، وبدر الصغرى.',s:273},
 {d:'ربيع الأوّل ٥هـ',h:'دومة الجندل',x:'وبلغه ﷺ أنّ القبائل حول دومة الجندل، قريبًا من الشام، تقطع الطريق، وتحتشد لمهاجمة المدينة. فخرج في ألفٍ من المسلمين، يسير الليل ويكمن النهار.',y:'فلمّا دنا منهم تفرّق أهل دومة في كلّ ناحية، فلم يلقَ أحدًا، فرجع، ووادع في طريقه عُيينة بن حصن.',st:['١٥','ليلةً من المدينة'],s:273},
 {h:'هدوء',x:'يقول الكتاب: بهذه الخطوات بسط الأمن، وهدأ المنافقون، وأُجليت إحدى قبائل اليهود، وانصرفت قريش عن مهاجمة المسلمين.',y:'فوجد المسلمون فرصةً لنشر الإسلام وتبليغ رسالة ربّهم… حتى جاءت الأحزاب.',s:274},
 {pt:['الأحزاب تجتمع','ثم خرج رجالٌ يجمعون العرب على المدينة:'],h:'عشرون رجلًا',x:'خرج عشرون رجلًا من زعماء اليهود وسادات بني النضير إلى قريشٍ بمكّة، يحرّضونها على غزو المسلمين، ويَعِدونها من أنفسهم النصر.',y:'فأجابتهم قريش، وكانت قد أخلفت موعدها في بدر، فرأت في هذا ما يردّ إليها سمعتها.',s:275},
 {h:'ثم غطفان',x:'ثم خرج الوفد إلى غطفان فدعاهم إلى ما دعا إليه قريشًا، فاستجابوا. ثم طاف في قبائل العرب يدعوها، فاستجاب له من استجاب.',s:275},
 {k:'mv',h:'الجيوش تتحرّك',r:['mak','mrz','med'],x:'فخرجت من الجنوب قريشٌ وكنانة وحلفاؤهم من أهل تهامة، وقائدهم أبو سفيان، في أربعة آلاف. ووافاهم بنو سُليم بمرّ الظهران.',y:'وخرجت من الشرق قبائل غطفان: بنو فزارة يقودهم عُيينة بن حصن، وبنو مرّة يقودهم الحارث بن عوف، وبنو أشجع يقودهم مِسعر بن رُخيلة، ومعهم بنو أسد وغيرهم.',s:275},
 {k:'p',q:'واتّجهت هذه الأحزاب نحو المدينة على ميعادٍ كانت قد تعاقدت عليه. فكم بلغ عددهم حول المدينة؟',o:['نحو أربعة آلاف','نحو عشرة آلاف','نحو عشرين ألفًا'],a:1,x:'جيشٌ عَرَمرم يُقارب عشرة آلاف مقاتل، ربّما يزيد عدده على جميع من في المدينة، من النساء والصبيان والشبّان والشيوخ.',s:277},
 {pt:['الخندق','وصلت الأخبار إلى المدينة قبل أن يصل الجيش:'],h:'المشورة',x:'وكانت عيون المدينة تنقل الأخبار، فما إن تحرّك العدوّ حتى علم به ﷺ. فعقد مجلسًا استشاريًّا، يتدبّر فيه خطّة الدفاع عن كيان المدينة.',s:277},
 {k:'p',q:'فقال سلمان الفارسيّ: «يا رسول الله، إنّا كنّا بأرض فارس إذا حوصرنا…». ماذا كانوا يصنعون؟',o:['خرجوا إلى عدوّهم خارج المدينة','خندقنا علينا','تحصّنوا في الجبال'],a:1,x:'وكانت خطّةً حكيمة لم تكن تعرفها العرب. فأسرع ﷺ إلى تنفيذها.',s:277},
 {h:'أربعون ذراعًا',x:'ووكّل ﷺ إلى كلّ عشرة رجالٍ أن يحفروا من الخندق أربعين ذراعًا.',st:['١٠','رجالٍ لكلّ أربعين ذراعًا'],y:'وقام المسلمون بجدٍّ ونشاطٍ يحفرون، ورسول الله ﷺ يحثّهم ويشاركهم.',s:277},
 {h:'غداةٌ باردة',x:'خرج ﷺ إلى الخندق في غداةٍ باردة، والمهاجرون والأنصار يحفرون، ولم يكن لهم عبيدٌ يعملون ذلك لهم. فلمّا رأى ما بهم من النَّصَب والجوع قال:',hd:'اللهمّ إنّ العيش عيش الآخرة، فاغفر للأنصار والمهاجرة',y:'فقالوا مجيبين له: نحن الذين بايعوا محمّدا … على الجهاد ما بقينا أبدا.',s:[277,278]},
 {k:'p',q:'وكان البراء بن عازب يرى النبيّ ﷺ يوم الخندق. فماذا رآه يصنع؟',o:['يقف على مكانٍ عالٍ يراقب العمل','ينقل التراب بنفسه حتى وارى التراب جلدة بطنه','يقسم الطعام على الحافرين'],a:1,x:'وكان ﷺ يرتجز بكلمات ابن رواحة وهو ينقل التراب:',hd:'اللهمّ لولا أنت ما اهتدينا … ولا تصدّقنا ولا صلّينا، فأنزلنْ سكينةً علينا … وثبّت الأقدام إن لاقينا',y:'ثم يمدّ صوته بآخرها.',s:278},
 {h:'حجران',x:'وكان المسلمون في شدّةٍ من الجوع: قال أنس: كانوا يُؤتَون بملء الكفّ من الشعير، فيُصنع لهم بإهالةٍ سَنِخة.',y:'وقال أبو طلحة: شكونا إلى رسول الله ﷺ الجوع، فرفعنا عن بطوننا عن حجرٍ حجر، فرفع ﷺ عن بطنه عن حجرين.',s:278},
 {k:'p',g:'burma',q:'ورأى جابر بن عبد الله في النبيّ ﷺ خَمَصًا شديدًا، فذبح بُهيمة، وطحنت امرأته صاعًا من شعير، ودعاه سرًّا ومعه نفرٌ قليل. فماذا صنع ﷺ؟',o:['جاء ومعه نفرٌ قليل كما طُلب','قام بأهل الخندق جميعًا، وهم ألف، فأكلوا وشبعوا، والبُرمة تغطّ كما هي','اعتذر لشغله بالخندق'],a:1,x:'وبقيت البُرمة تغطّ كما هي، والعجين يُخبز كما هو.',st:['١٠٠٠','أكلوا من صاعٍ وبُهيمة'],s:278},
 {h:'حفنة تمر',x:'وجاءت أخت النعمان بن بشير بحفنةٍ من تمرٍ إلى الخندق، ليتغدّى أبوها وخالها. فأخذه منها ﷺ فبدّده فوق ثوب، ثم دعا أهل الخندق.',y:'فجعلوا يأكلون منه، وجعل يزيد، حتى صدر أهل الخندق عنه، وإنّه ليسقط من أطراف الثوب.',s:278},
 {g:'miwal',h:'الكُدية',x:'وعرضت لهم في الخندق كُديةٌ شديدة، فجاؤوا النبيّ ﷺ فقال: «أنا نازل». ثم قام، وبطنه معصوبٌ بحجر، ولبثوا ثلاثة أيّامٍ لا يذوقون ذواقًا.',y:'فأخذ ﷺ المِعول فضرب، فعاد كثيبًا أهيل.',s:279},
 {k:'p',q:'وعرضت لهم صخرةٌ أخرى، فقال ﷺ: «بسم الله»، فضربها ضربةً فقال: «الله أكبر، أُعطيت مفاتيح…». ماذا؟',o:['مفاتيح الشام','مفاتيح مكّة','مفاتيح اليمن'],a:0,x:'«…والله إنّي لأنظر إلى قصورها الحُمر الساعة». ثم ضرب الثانية فقال: «أُعطيت فارس… وإنّي لأبصر قصر المدائن الأبيض». ثم الثالثة: «أُعطيت مفاتيح اليمن… إنّي لأبصر أبواب صنعاء من مكاني هذا».',s:279},
 {k:'mv',m:'l',h:'شمال المدينة',r:['k1','k2'],x:'وكانت المدينة تحيط بها الحِرار والجبال وبساتين النخيل من كلّ جانب، سوى الشمال. فجعل ﷺ الخندق في الجهة الشمالية.',y:'وواصل المسلمون عملهم، يحفرون طول النهار ويرجعون إلى أهاليهم في المساء، حتى تكامل الخندق قبل أن يصل الجيش.',s:279},
 {pt:['الحصار','ووصلت الأحزاب، فوجدت ما لم تتوقّعه:'],k:'mv',m:'l',h:'المعسكران',r:['qrs','k1'],ex:['ght','k2'],x:'وأقبلت قريشٌ في أربعة آلاف، حتى نزلت بمجتمع الأسيال من رومة. وأقبلت غطفان ومن تبعهم من أهل نجد في ستّة آلاف، حتى نزلوا بذنب نقمى، إلى جانب أُحد.',s:279},
 {h:'هذا ما وعدنا الله',x:'فلمّا رأى المؤمنون الأحزاب لم يزدهم ذلك إلّا إيمانًا:',v:[`الأحزاب`,22,`وَلَمَّا رَءَا ٱلۡمُؤۡمِنُونَ ٱلۡأَحۡزَابَ قَالُواْ هَٰذَا مَا وَعَدَنَا ٱللَّهُ وَرَسُولُهُۥ وَصَدَقَ ٱللَّهُ وَرَسُولُهُۥۚ وَمَا زَادَهُمۡ إِلَّآ إِيمَٰنࣰا وَتَسۡلِيمࣰا`,0,0],s:279},
 {k:'mv',m:'l',h:'إلى سلع',r:['med','sla'],x:'وخرج ﷺ في ثلاثة آلافٍ من المسلمين، فجعلوا ظهورهم إلى جبل سلع، والخندق بينهم وبين الكفّار.',y:'وأمر بالنساء والذراري فجُعلوا في آطام المدينة.',st:['٣٠٠٠','من المسلمين'],s:280},
 {k:'p',q:'وأراد المشركون مهاجمة المسلمين واقتحام المدينة، فوجدوا خندقًا عريضًا يحول بينهم وبينها. فماذا فعلوا؟',o:['عبروه في أوّل يوم','ضربوا الحصار على المسلمين، وكانوا يدورون حول الخندق يتلمّسون نقطةً ضعيفة','رجعوا من ساعتهم'],a:1,x:'وهي مكيدةٌ ما عرفتها العرب. وكان المسلمون يرشقونهم بالنَّبل، حتى لا يجترئوا على الاقتراب منه، ولا يستطيعوا أن يقتحموه أو يهيلوا عليه التراب ليبنوا طريقًا يعبرون منه.',s:280},
 {h:'عمرو بن عبد ودّ',x:'وتقدّم فوارس من قريش، منهم عمرو بن عبد ودّ وعكرمة بن أبي جهل وضرار بن الخطّاب، فتيمّموا مكانًا ضيّقًا من الخندق فاقتحموه، وجالت خيلهم في السَّبَخة بين الخندق وسلع.',y:'وخرج عليّ بن أبي طالبٍ في نفرٍ من المسلمين، حتى أخذوا عليهم الثغرة التي اقتحموا منها.',s:280},
 {k:'p',q:'ودعا عمرو إلى المبارزة، فانتدب له عليّ بن أبي طالب. فماذا كان؟',o:['قُتل عليّ','قتل عليٌّ عمرًا، وانهزم الباقون حتى اقتحموا الخندق هاربين','افترقا ولم يغلب أحدهما'],a:1,x:'وقد بلغ بعكرمة الرعب أن ترك رمحه وهو منهزم. وحاول المشركون في بعض الأيّام محاولاتٍ أخرى، فباءت بالفشل.',s:280},
 {h:'صلاة العصر',x:'وجاء عمر بن الخطّاب يوم الخندق، فجعل يسبّ كفّار قريش، فقال: يا رسول الله، ما كدتُ أن أصلّي حتى كادت الشمس أن تغرب. فقال ﷺ:',hd:'وأنا والله ما صلّيتها',y:'فنزلوا بُطحان، فتوضّأ ﷺ وتوضّأوا، فصلّى العصر بعدما غربت الشمس، ثم صلّى بعدها المغرب.',s:[280,282]},
 {h:'كما شغلونا',x:'وقال ﷺ يومئذٍ، كما في رواية عليّ:',hd:'ملأ الله عليهم بيوتهم وقبورهم نارًا، كما شغلونا عن الصلاة الوسطى حتى غابت الشمس',s:282},
 {h:'سعد بن معاذ',x:'ودام الحصار أيّامًا لم يكن فيها التحامٌ مباشر، بل مراماةٌ ومناضلة. ورُمي سعد بن معاذ بسهمٍ قطع منه الأكحل، فدعا:',hd:'اللهمّ… ولا تُمِتني حتى تُقِرّ عيني من بني قريظة',st:['٦','من المسلمين قُتلوا في الخندق كلّه'],s:282},
 {pt:['نقض العهد','وبينما المسلمون على الخندق، ذهب حُييّ بن أخطب إلى بني قريظة:'],h:'الباب المغلق',x:'انطلق حُييّ بن أخطب إلى كعب بن أسد، سيّد بني قريظة وصاحب عقدهم، وكان قد عاقد رسول الله ﷺ على أن ينصره إذا أصابته حرب.',y:'فأغلق كعبٌ دونه باب حصنه، فما زال يكلّمه حتى فتح له، فقال حُييّ: «جئتك بعزّ الدهر وببحرٍ طامّ: جئتك بقريشٍ… وبغطفان… قد عاهدوني ألّا يبرحوا حتى نستأصل محمّدًا ومن معه».',s:283},
 {k:'p',q:'فبماذا ردّ عليه كعب بن أسد أوّل الأمر؟',o:['«مرحبًا بك، نحن معكم»','«جئتني والله بذلّ الدهر… فإنّي لم أرَ من محمّدٍ إلّا صدقًا ووفاءً»','«أمهلني حتى أستشير قومي»'],a:1,x:'فلم يزل حُييّ به حتى أجابه، على أن يدخل معه حصنه إن رجعت قريشٌ وغطفان ولم يصيبوا محمّدًا.',y:'فنقض كعبٌ العهد الذي كان بينه وبين رسول الله ﷺ.',s:283},
 {h:'صفيّة',x:'وكانت صفيّة بنت عبد المطّلب في فارع، حصن حسّان بن ثابت، مع النساء والصبيان. فمرّ بهم رجلٌ من يهود، فجعل يطيف بالحصن.',y:'فأخذت صفيّة عمودًا، فضربته به حتى قتلته.',s:[283,284]},
 {h:'حصونٌ محميّة',x:'وكان لفعل صفيّة أثرٌ عميق في حفظ ذراريّ المسلمين ونسائهم، فقد ظنّ اليهود أنّ هذه الآطام في منعةٍ من الجيش الإسلاميّ، فلم يجترئوا مرّةً ثانية.',y:'غير أنّهم أخذوا يمدّون الغزاة المشركين بالمؤن، حتى استولى المسلمون على عشرين جملًا منها.',s:284},
 {k:'p',q:'وبعث ﷺ السعدين وعبد الله بن رواحة وخوّات بن جبير يتحقّقون الخبر، وقال لهم: إن كان حقًّا فالحنوا لي لحنًا أعرفه، ولا تفتّوا في أعضاد الناس. فبماذا رجعوا؟',o:['«الحمد لله، هم على العهد»','«عَضَلٌ والقارة»','«لم نصل إليهم»'],a:1,x:'أي: إنّهم على غدرٍ كغدر عَضَلٍ والقارة بأصحاب الرجيع. وكانوا قد وجدوهم يجاهرون بالعداوة، ويقولون: من رسول الله؟ لا عهد بيننا وبين محمّدٍ ولا عقد.',y:'وعرف الناس الحقيقة، فكانت أحرج ساعة.',s:284},
 {h:'زاغت الأبصار',x:'لم يكن بين المسلمين وبين قريظة شيءٌ يمنعهم من ضربهم من الخلف، وأمامهم جيشٌ عرمرم لم يكونوا يستطيعون الانصراف عنه، وذراريّهم ونساؤهم بغير منعةٍ قريبًا من قريظة.',v:[`الأحزاب`,10,`إِذۡ جَآءُوكُم مِّن فَوۡقِكُمۡ وَمِنۡ أَسۡفَلَ مِنكُمۡ وَإِذۡ زَاغَتِ ٱلۡأَبۡصَٰرُ وَبَلَغَتِ ٱلۡقُلُوبُ ٱلۡحَنَاجِرَ وَتَظُنُّونَ بِٱللَّهِ ٱلظُّنُونَا۠`,0,0],s:284},
 {h:'ومن قلوبهم مرض',x:'ونجم النفاق، حتى قال بعضهم: «كان محمّدٌ يعدنا أن نأكل كنوز كسرى وقيصر، وأحدنا اليوم لا يأمن على نفسه أن يذهب إلى الغائط».',v:[`الأحزاب`,12,`وَإِذۡ يَقُولُ ٱلۡمُنَٰفِقُونَ وَٱلَّذِينَ فِي قُلُوبِهِم مَّرَضࣱ مَّا وَعَدَنَا ٱللَّهُ وَرَسُولُهُۥٓ إِلَّا غُرُورࣰا`,0,0],s:[284,285]},
 {k:'p',q:'وتقنّع ﷺ بثوبه حين أتاه غدر قريظة، فاضطجع ومكث طويلًا. ثم نهض. فماذا قال؟',o:['«الله أكبر، أبشروا يا معشر المسلمين بفتح الله ونصره»','«ارجعوا إلى بيوتكم»','«لقد غُلبنا»'],a:0,x:'ثم بعث الحرس إلى المدينة، يحفظون الذراريّ والنساء.',s:285},
 {pt:['الريح','ثم أخذ ﷺ في تفريق الأحزاب:'],h:'ثلث ثمار المدينة',x:'أراد ﷺ أن يصالح عُيينة بن حصن والحارث بن عوف، رئيسَي غطفان، على ثلث ثمار المدينة، حتى ينصرفا بقومهما. فاستشار السعدين في ذلك.',s:285},
 {k:'p',q:'فماذا قال سعد بن معاذ وسعد بن عبادة؟',o:['«نعطيهم ونسلم»','«إن كان الله أمرك بهذا فسمعًا وطاعة، وإن كان شيئًا تصنعه لنا فلا حاجة لنا فيه… والله لا نعطيهم إلّا السيف»','«الأمر إليك، لا نقول شيئًا»'],a:1,x:'فصوّب ﷺ رأيهما، وقال:',hd:'إنّما هو شيءٌ أصنعه لكم، لما رأيتُ العرب قد رمتكم عن قوسٍ واحدة',s:285},
 {h:'نُعيم بن مسعود',x:'وجاء نُعيم بن مسعود الأشجعيّ من غطفان، فقال: يا رسول الله، إنّي قد أسلمت، وإنّ قومي لم يعلموا بإسلامي، فمُرني ما شئت. فقال ﷺ:',hd:'إنّما أنت رجلٌ واحد، فخذّل عنّا ما استطعت، فإنّ الحرب خَدعة',s:285},
 {k:'p',q:'فذهب نُعيمٌ إلى بني قريظة، وكان صديقًا لهم في الجاهليّة. وقال لهم: إنّ قريشًا ليسوا مثلكم، البلد بلدكم، فإن لم يصيبوا فرصةً لحقوا ببلادهم وتركوكم ومحمّدًا. فبماذا نصحهم؟',o:['أن يخرجوا من المدينة','ألّا يقاتلوا معهم حتى يأخذوا منهم رهائن','أن يصالحوا محمّدًا'],a:1,x:'فقالوا: لقد أشرتَ بالرأي. ثم ذهب نُعيمٌ إلى قريش، فقال: إنّ اليهود ندموا على ما كان منهم، وراسلوا محمّدًا أنّهم يأخذون منكم رهائن يدفعونها إليه، فلا تعطوهم رهائن. ثم ذهب إلى غطفان فقال لهم مثل ذلك.',s:[285,286]},
 {h:'صدقكم والله نعيم',x:'فلمّا كانت ليلة السبت من شوّال ٥هـ بعثوا إلى اليهود: إنّا لسنا بأرض مُقام، وقد هلك الكُراع والخُفّ، فانهضوا بنا حتى نناجز محمّدًا.',y:'فأرسل إليهم اليهود: إنّ اليوم يوم السبت… ولسنا نقاتل معكم حتى تبعثوا إلينا رهائن. فقالت قريشٌ وغطفان: «صدقكم والله نعيم»، وقالت قريظة مثل ذلك. فتخاذل الفريقان، ودبّت الفرقة في صفوفهم.',s:286},
 {h:'اهزم الأحزاب',x:'وكان المسلمون يدعون الله تعالى: «اللهمّ استر عوراتنا، وآمِن روعاتنا». ودعا رسول الله ﷺ على الأحزاب، فقال:',hd:'اللهمّ منزل الكتاب، سريع الحساب، اهزم الأحزاب، اللهمّ اهزمهم وزلزلهم',s:286},
 {g:'qidr',h:'جندٌ من الريح',x:'وسمع الله دعاء رسوله، فأرسل على المشركين جندًا من الريح، فجعلت تقوّض خيامهم، ولا تدع لهم قِدرًا إلّا كفأتها، ولا طُنبًا إلّا قلعته.',y:'وأرسل جندًا من الملائكة يزلزلونهم، ويلقون في قلوبهم الرعب والخوف.',v:[`الأحزاب`,9,`إِذۡ جَآءَتۡكُمۡ جُنُودࣱ فَأَرۡسَلۡنَا عَلَيۡهِمۡ رِيحࣰا وَجُنُودࣰا لَّمۡ تَرَوۡهَاۚ`,1,1],s:286},
 {k:'p',q:'وفي تلك الليلة الباردة القارسة أرسل ﷺ حذيفة بن اليمان يأتيه بخبرهم. فماذا وجدهم؟',o:['نيامًا آمنين','يستعدّون لهجومٍ مع الفجر','على تلك الحال، وقد تهيّؤوا للرحيل'],a:2,x:'فرجع حذيفة إلى رسول الله ﷺ فأخبره برحيل القوم.',s:286},
 {h:'ردّ الله الذين كفروا',x:'فلمّا أصبح ﷺ، وقد ردّ الله عدوّه بغيظهم لم ينالوا خيرًا، انصرف إلى المدينة.',v:[`الأحزاب`,25,`وَرَدَّ ٱللَّهُ ٱلَّذِينَ كَفَرُواْ بِغَيۡظِهِمۡ لَمۡ يَنَالُواْ خَيۡرࣰاۚ وَكَفَى ٱللَّهُ ٱلۡمُؤۡمِنِينَ ٱلۡقِتَالَۚ`,0,1],st:['شهرًا','أو نحوه، دام الحصار'],s:286},
 {h:'الآن نغزوهم',x:'يقول الكتاب: لم تكن معركة الأحزاب معركة خسائر، بل معركة أعصاب. وكانت أحسم غزوةٍ أثبتت أنّه لا تقدر قوّةٌ من قوى العرب أن تستأصل القوّة الصغيرة التي تنمو في المدينة. فقال ﷺ:',hd:'الآن نغزوهم ولا يغزوننا، نحن نسير إليهم',s:287},
 {pt:['بنو قريظة','وفي اليوم الذي رجع فيه ﷺ إلى المدينة:'],h:'جبريل',x:'جاءه جبريل عليه السلام عند الظهر، وهو يغتسل في بيت أمّ سلمة، فقال:',hd:'أوَقد وضعت السلاح؟ فإنّ الملائكة لم تضع أسلحتهم… فانهض بمن معك إلى بني قريظة',s:288},
 {k:'p',q:'فأمر ﷺ مناديًا فأذّن في الناس: «من كان سامعًا مطيعًا فلا يصلّينّ العصر إلّا ببني قريظة». فأدركتهم العصر في الطريق، فماذا فعلوا؟',o:['صلّوها كلّهم في الطريق','أخّروها كلّهم حتى بلغوا قريظة','صلّاها بعضهم في الطريق، وأخّرها بعضهم حتى بلغوا قريظة'],a:2,x:'قال بعضهم: لا نصلّيها إلّا في بني قريظة، حتى إنّ رجالًا منهم صلّوها بعد العشاء. وقال بعضهم: لم يُرِد منّا ذلك، فصلّوها في الطريق.',y:'فلم يعنّف ﷺ واحدًا من الفريقين.',s:288},
 {k:'mv',m:'l',h:'إلى قريظة',r:['med','qrz'],x:'وأعطى ﷺ الراية عليّ بن أبي طالب، فقدّمه إلى بني قريظة، ثم سار في ثلاثة آلاف مقاتلٍ وثلاثين فرسًا، حتى نزل على بئرٍ من آبار قريظة يقال لها: بئر أنا.',y:'فنازلوا حصون بني قريظة، وفرضوا عليهم الحصار.',st:['٣٠٠٠','مقاتل'],s:288},
 {h:'تبيّن لكم',x:'ولمّا اشتدّ الحصار عرض عليهم رئيسهم كعب بن أسد أن يُسلموا، وقال لهم:',hd:'والله لقد تبيّن لكم أنّه لنبيٌّ مرسل، وأنّه الذي تجدونه في كتابكم',y:'فأبوا ذلك.',s:[288,289]},
 {k:'p',q:'ثم طلبوا أن يُرسَل إليهم أبو لبابة، وكان حليفًا لهم، فقام إليه الرجال، وأجهش النساء والصبيان يبكون في وجهه، فرقّ لهم. وسألوه: أترى أن ننزل على حكم محمّد؟ فماذا صنع؟',o:['قال: نعم، وأشار بيده إلى حلقه','قال: لا تنزلوا','سكت ولم يُجبهم'],a:0,x:'ثم علم من فوره أنّه قد خان الله ورسوله، فمضى على وجهه، حتى أتى مسجد رسول الله ﷺ فربط نفسه بساريةٍ من سواريه، وحلف ألّا يُطلقه إلّا رسول الله ﷺ بيده.',s:289},
 {h:'حتى يتوب الله عليه',x:'فلمّا بلغ رسول الله ﷺ خبره قال:',hd:'أما إنّه لو جاءني لاستغفرت له، أمّا إذ قد فعل ما فعل فما أنا بالذي أُطلقه من مكانه حتى يتوب الله عليه',s:289},
 {h:'كتيبة الإيمان',x:'وتقدّم عليّ بن أبي طالبٍ والزبير بن العوّام، وصاح عليٌّ:',hd:'يا كتيبة الإيمان، والله لأذوقنّ ما ذاق حمزة أو لأفتحنّ حصنهم',y:'فبادروا إلى النزول على حكم رسول الله ﷺ.',s:289},
 {k:'p',q:'وجاءت الأوس فقالوا: يا رسول الله، هؤلاء موالينا، فأحسن فيهم. فماذا قال ﷺ؟',o:['«هم لكم، خذوهم»','«ألا ترضون أن يحكم فيهم رجلٌ منكم؟» قالوا: بلى. قال: «فذاك إلى سعد بن معاذ»','«الحكم لي وحدي»'],a:1,x:'قالوا: قد رضينا.',s:289},
 {h:'حكم سعد',x:'وكان سعد بن معاذ في المدينة لجرحه، فأُتي به على حمار. وجعلوا يقولون له: أحسن في مواليك. وهو ساكت، ثم قال:',hd:'لقد آن لسعدٍ ألّا تأخذه في الله لومة لائم',y:'فلمّا دنا قال ﷺ: «قوموا إلى سيّدكم».',s:290},
 {h:'بحكم الله',x:'فحكم سعدٌ أن يُقتل الرجال المقاتلون، وتُسبى الذرّيّة، وتُقسم الأموال. فقال ﷺ:',hd:'لقد حكمتَ فيهم بحكم الله من فوق سبع سماوات',y:'وكانوا قد أعدّوا في حصونهم ألفًا وخمسمئة سيف، وألفي رمح، وثلاثمئة درع، وخمسمئة ترس.',v:[`الأحزاب`,26,`وَأَنزَلَ ٱلَّذِينَ ظَٰهَرُوهُم مِّنۡ أَهۡلِ ٱلۡكِتَٰبِ مِن صَيَاصِيهِمۡ وَقَذَفَ فِي قُلُوبِهِمُ ٱلرُّعۡبَ`,0,1],s:290},
 {h:'من نجا',x:'وأسلم نفرٌ منهم قبل النزول، فحُقنت دماؤهم وأموالهم وذراريّهم. وخرج تلك الليلة رجلٌ منهم يقال له عمرو، وكان قد أبى أن يدخل معهم في الغدر، فرآه محمّد بن مسلمة فعرفه، فخلّى سبيله.',y:'واستُحيي من بعضهم، منهم عطيّة القرظيّ، ورفاعة بن سموأل، وعبد الرحمن بن الزبير، فأسلموا وكانت لهم صحبة.',s:291},
 {h:'اهتزّ العرش',x:'واستجاب الله دعاء سعد بن معاذ، فقد كان ﷺ ضرب له خيمةً في المسجد ليعوده من قريب. فلمّا تمّ أمر قريظة انفجر جرحه، فمات منه رضي الله عنه. وقال ﷺ:',hd:'اهتزّ عرش الرحمن لموت سعد بن معاذ',y:'ولمّا حُملت جنازته قال المنافقون: ما أخفّ جنازته! فقال ﷺ: «إنّ الملائكة كانت تحمله».',s:292},
 {k:'p',g:'jidh',q:'وبقي أبو لبابة مربوطًا إلى الجذع ستّ ليال، تأتيه امرأته في وقت كلّ صلاةٍ فتحلّه للصلاة، ثم يعود فيُربط. ثم نزلت توبته على رسول الله ﷺ سَحَرًا في بيت أمّ سلمة. فمن حلّه؟',o:['امرأته','الناس، حين ثاروا إليه','رسول الله ﷺ بيده، وهو خارجٌ إلى صلاة الصبح'],a:2,x:'قامت أمّ سلمة على باب حجرتها وقالت: «يا أبا لبابة، أبشر فقد تاب الله عليك». فثار الناس ليُطلقوه، فأبى أن يُطلقه أحدٌ إلّا رسول الله ﷺ.',s:292},
 {h:'خمس وعشرون ليلة',x:'وقعت غزوة بني قريظة في ذي القعدة سنة ٥هـ، ودام الحصار خمسًا وعشرين ليلة. واستُشهد فيها من المسلمين رجلٌ واحد، خلّاد بن سويد.',y:'وأنزل الله في غزوة الأحزاب وبني قريظة آياتٍ من سورة الأحزاب.',st:['٢٥','ليلة'],s:292},
 {k:'o',h:'رتّب الطريق إلى الأحزاب',q:'اضغطها بترتيبها، كما جاءت في الكتاب:',o:['ركعتا خُبيب','الرحى عند الجدار','بدر الموعد','حفر الخندق','«عَضَلٌ والقارة»','جندٌ من الريح']},
 {k:'e',h:'الأحزاب'}];

/* أجزاء القصّة: أجزاءٌ مرقّمة، يضمّ كلٌّ منها أقسامًا متتالية؛ وقبل كلّ جزءٍ بطاقةٌ تقول أين نحن. */
const CH=[[0, "بعد أُحد", "رجع المسلمون من أُحد، وطمع فيهم بعض من حولهم.", "<path d=\"M10 20h28M14 20v20h20V20M12 14h24\"/><path d=\"M24 14V7\"/><path d=\"M18 28h12\"/>"], [3, "بنو النضير وبدر الموعد", "غُدر بأصحاب الرجيع وبئر معونة… ثم جاء دور بني النضير.", "<path d=\"M24 44V20\"/><path d=\"M24 20c-6-8-14-6-18-2M24 20c6-8 14-6 18-2M24 20c-2-8-8-12-12-12M24 20c2-8 8-12 12-12\"/>"], [5, "الأحزاب والخندق", "أُخرج بنو النضير من المدينة، فخرج زعماؤهم يجمعون العرب على المسلمين.", "<path d=\"M6 30h36\"/><path d=\"M12 30v10h24V30\"/><path d=\"M32 6l-8 16\"/><path d=\"M20 26l3-5 4 2-2 4z\"/>"], [7, "الحصار ونقض العهد", "حفر المسلمون الخندق حول المدينة… ووصلت جيوش الأحزاب.", "<path d=\"M4 40L16 16l12 24zM24 40l10-18 10 18z\"/><path d=\"M16 40v-8M34 40v-6\"/>"], [9, "الريح وبنو قريظة", "اشتدّ الحصار، ونقضت قريظة العهد… ثم جاء نصر الله.", "<path d=\"M6 16h24a6 6 0 1 0-6-6\"/><path d=\"M6 26h32a6 6 0 1 1-6 6\"/><path d=\"M6 36h18\"/>"]];
const INS=[];{const pts=SC.map((c,i)=>c.pt?i:-1).filter(i=>i>=0);const at=CH.map(c=>pts[c[0]]);
 for(let k=CH.length-1;k>=0;k--)SC.splice(at[k],0,{k:'ch',ci:k});at.forEach(a=>INS.push(a))}
/* من حُفظ موضعه قبل إضافة بطاقات الأجزاء: نُزيحه بعددها */
try{const o=JSON.parse(localStorage.getItem(KEY))||{};if(o.i!=null&&!o.ch){o.i+=INS.filter(a=>a<=o.i).length;o.ch=1;localStorage.setItem(KEY,JSON.stringify(o))}else if(!o.ch){o.ch=1;localStorage.setItem(KEY,JSON.stringify(o))}}catch(e){}
const CHI=SC.map((c,i)=>c.k==='ch'?i:-1).filter(i=>i>=0);
const chAt=i=>{if(i<CHI[0]||i>=SC.length-2)return -1;let r=-1;CHI.forEach((a,k)=>{if(i>=a)r=k});return r};
const chEnd=k=>k+1<CHI.length?CHI[k+1]:SC.length-2;
const CHN=CH.map((c,k)=>{const a=CHI[k],b=chEnd(k);return SC.slice(a,b).filter(x=>x.pt).map(x=>x.pt[0])});
const chIcon=(k,cl)=>`<svg class="${cl}" viewBox="0 0 48 48" aria-hidden="true">${CH[k][3]}</svg>`;
const chDots=k=>`<div class="azdots">${CH.map((_,j)=>`<i class="${j<k?'on':j===k?'cur':''}"></i>`).join('')}</div>`;
const chCard=k=>`<div class="azch">${chIcon(k,'azchi')}<span class="azchn">الجزء ${ar(k+1)} من ${ar(CH.length)}</span><h3 class="azh">${CH[k][1]}</h3>${chDots(k)}<p class="azp sm">${CH[k][2]}</p><p class="aznote">في هذا الجزء: ${CHN[k].join(' · ')}</p></div>`;
const PARTS=SC.map((c,i)=>c.pt?[i,c.pt[0],c.pt[1]]:null).filter(Boolean);
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="azparts">${CH.map((c,k)=>`<li><b>${ar(k+1)}</b>${chIcon(k,'azpi')}${c[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="azbr">${p[2]}</p>`:''};
const css=`.az .azgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.az .azgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.az .azgwh{margin:14px 0 0}
.az{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#8c3b3b;--acr:140,59,59}
.az:focus{outline:none}
.az .aztop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.az .azx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.azt{text-align:center;font:700 19px/1.3 "Amiri",serif}
.azpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.azpt:empty{display:none}
.azbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.azbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.azparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.azparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.azparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.azbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.azbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.azbagb.bump{animation:azbump .5s}
@keyframes azbump{40%{transform:scale(1.15)}}
.azw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.azmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.azd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.azd:empty{visibility:hidden}
.azseg{display:flex;gap:4px;margin:6px 0 0}.azseg i{flex:1;height:4px;border-radius:3px;background:var(--k-e2d8c4);overflow:hidden}.azseg i.cur{background:rgba(var(--acr),.22)}.azseg b{display:block;height:100%;width:0;background:var(--ac);border-radius:3px;transition:width .4s}
.azpti{width:14px;height:14px;vertical-align:-2px;margin-inline-end:4px;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.azch{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.azchi{width:76px;height:76px;padding:16px;border-radius:50%;background:rgba(var(--acr),.08);border:1px solid rgba(var(--acr),.3);fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.azchn{font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.azch .azh{font-size:31px}
.azdots{display:flex;gap:7px;justify-content:center}.azdots i{width:8px;height:8px;border-radius:50%;background:var(--k-e2d8c4)}.azdots i.on{background:rgba(var(--acr),.55)}.azdots i.cur{width:22px;border-radius:4px;background:var(--ac)}
.azpi{width:20px;height:20px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.azn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.azbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.azbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.azc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.azc::-webkit-scrollbar{display:none}
.azin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.az .azc{touch-action:pan-y}.azin.drag{transition:none}.azin.snap{transition:transform .2s}
.azin.fw{animation:azfw .45s cubic-bezier(.2,.8,.3,1) both}.azin.bk{animation:azbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes azfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes azbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.azh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.azp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.azp.sm{font-size:16px;color:var(--k-5a4f40)}
.aznote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.azv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.azv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.azv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.azv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.azhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.azst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.azst b{font:700 40px/1 "Amiri",serif}.azst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.azk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.azq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.az .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.az .op{margin:0}.az .op:disabled{cursor:default}
.az .rev{margin:0}
.azsrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.azsrc span{border:0!important}.azsrc button,.azsrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.azsrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.azsrc small[hidden]{display:none}
.azg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:azgin .6s cubic-bezier(.2,.8,.3,1) both}
.azg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.azg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.azg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes azgin{from{opacity:0;transform:scale(.85)}}
.azord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.azord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.azord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.azord button.bad{animation:shake .4s;border-color:#e08a8a}
.azord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.azend{display:grid;gap:10px}.azend .cta,.azend .ghost{margin:0}
.azstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.azstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.azstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.azstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.aznav{display:none!important} .azbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .az:has(.azend) .azbk{display:none}
.aznav .cta,.aznav .ghost{margin:0}
.aznav .ghost{flex:0 0 34%}.aznav .cta{flex:1}
.aznav .cta.off{opacity:.35}
.aznav [hidden],.aznav[hidden]{display:none!important}
.azhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.azhint.sh{animation:shake .4s}.azhint:empty{display:none}
.azsheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:azfade .25s both}
@keyframes azfade{from{opacity:0}}
.azsheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:azup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes azup{from{transform:translateY(40px)}}
.azsheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.azsheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.azitems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.azitem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.azitem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.azitem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.azitem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.azitem.lk{opacity:.45}.azitem.lk svg{stroke:var(--k-b9a687)}
.azsheet .ghost{margin-top:14px}
.azban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.azban:active{transform:scale(.98)}
.azban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.azban span{flex:1}
.azban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.azban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.azban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
.azmap{position:relative;margin:2px 0}
.azmap svg{direction:ltr;display:block;width:100%;height:auto;max-height:40vh;margin:0 auto}
.azmap .rt{fill:none;stroke:var(--k-cdbb9c);stroke-width:2;stroke-dasharray:3 5;stroke-linecap:round;stroke-linejoin:round}
.azmap .dn{fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.azmap .pt{fill:var(--k-f5efe3);stroke:var(--k-b9a687);stroke-width:1.5}.azmap .pt.on{fill:var(--ac);stroke:var(--ac)}.azmap .pt.an{fill:var(--k-e8dfcd);stroke:var(--k-c9b99c)}
.azmap .lb{font:600 11px "Noto Naskh Arabic",serif;fill:var(--k-6f6352)}.azmap .lb.an{fill:var(--k-a89b84);font-weight:500}
.azmap .mt{fill:#ece3d2;stroke:var(--k-cdbb9c);stroke-width:1.5;stroke-linejoin:round}.azmap .mtl{font:600 10px "Noto Naskh Arabic",serif;fill:#a08c6c}
.azmap .sea{font:500 10px "Noto Naskh Arabic",serif;fill:#9fb3bf}
.azmap .wv{fill:none;stroke:#bccbd3;stroke-width:1.2;stroke-linecap:round}
.azmap .me circle{fill:var(--ac)}.azmap .me .rg{fill:none;stroke:var(--ac);stroke-width:1.5;opacity:.5;transform-box:fill-box;transform-origin:center;animation:azrg 1.8s infinite}
@keyframes azrg{0%{transform:scale(.6);opacity:.7}100%{transform:scale(1.6);opacity:0}}
@media (max-height:640px){.azh{font-size:25px}.azp{font-size:17.5px;line-height:1.85}.azin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
const P={med:[262,28,'المدينة',-8,4,'end'],mak:[252,146,'مكّة',-8,4,'end'],raj:[176,134,'الرجيع',0,16,'middle'],bmn:[288,84,'بئر معونة',-8,4,'end'],khb:[236,10,'خيبر',-8,4,'end'],mrz:[214,128,'مرّ الظهران',-8,4,'end'],bdr:[106,82,'بدر',-9,4,'end']};
const PL={med:[150,148,'المدينة',-8,4,'end'],sla:[118,122,'جبل سلع',-8,4,'end'],k1:[70,98,'',0,0,'start'],k2:[232,98,'الخندق',8,4,'start'],qrs:[40,60,'معسكر قريش',0,-8,'middle'],ght:[196,56,'غطفان',-8,4,'end'],qrz:[252,140,'بنو قريظة',0,-10,'middle']};
const PT=c=>c.m==='l'?PL:P;
function mapSvg(c){const L=c.m==='l',PP=PT(c),R=c.r,ks=[...new Set((L?['med']:['med','mak']).concat(c.ex||[],R))],d='M'+R.map(k=>PP[k][0]+' '+PP[k][1]).join(' L');
 return `<svg viewBox="0 0 300 160" aria-hidden="true">
 ${L?`<path class="mt" d="M14 36L44 16L74 24L104 8L136 20L168 6L200 22L230 10L262 26L290 36Z"/><text class="mtl" x="240" y="44" text-anchor="middle">جبل أُحد</text>`:`<path class="wv" d="M14 40q6-4 12 0t12 0M10 76q6-4 12 0t12 0M16 112q6-4 12 0t12 0M12 146q6-4 12 0t12 0"/>
 <text class="sea" x="8" y="94" text-anchor="middle" transform="rotate(-90 8 94)">البحر الأحمر</text>`}
 <path class="rt" d="${d}"/><path class="dn" d="${d}"/>
 ${ks.map(k=>{const p=PP[k],i=R.indexOf(k);return `${p[2]||i<0?`<circle class="pt${i<0?' an':''}" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="${i<0?3:4}"/>`:''}${p[2]?`<text class="lb${i<0?' an':''}" x="${p[0]+p[3]}" y="${p[1]+p[4]}" text-anchor="${p[5]}">${p[2]}</text>`:''}`}).join('')}
 <g class="me"><circle class="rg" cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="5.5"/></g></svg>`}
function mapRun(box,c){const svg=box.querySelector('.azmap svg');if(!svg)return;const dn=svg.querySelector('.dn'),me=svg.querySelector('.me'),T=dn.getTotalLength(),R=c.r,PP=PT(c);
 const cum=[0];for(let i=1;i<R.length;i++)cum.push(cum[i-1]+Math.hypot(PP[R[i]][0]-PP[R[i-1]][0],PP[R[i]][1]-PP[R[i-1]][1]));const sc=T/(cum[cum.length-1]||1);
 dn.style.strokeDasharray=T;
 const put=l=>{dn.style.strokeDashoffset=T-l;const q=dn.getPointAtLength(l);me.setAttribute('transform',`translate(${q.x} ${q.y})`);svg.querySelectorAll('.pt').forEach(e=>{const i=+e.dataset.i;if(i>=0)e.classList.toggle('on',cum[i]*sc<=l+0.5)})};
 put(0);if(matchMedia('(prefers-reduced-motion: reduce)').matches){put(T);return}
 const t0=performance.now()+350,D=Math.min(2600,1300+R.length*300);const step=t=>{if(!svg.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/D)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;put(T*e);if(u<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
const dateAt=i=>SC[i].d||'';
const aya=v=>`<p class="azv">${v[3]?'…&nbsp;':''}${v[2]}${v[4]?'&nbsp;…':''}&nbsp;<span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('ahzab',gl(c)):gl(c).map(k=>`<div class="azg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.azbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-azo="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["فَدفَدٍ", "الفَدفَد", "الموضع الذي فيه غِلَظٌ وارتفاع", "النهاية لابن الأثير، مادّة (فدفد)"], ["الظُّلّة", "الظُّلّة", "السحابة", "النهاية لابن الأثير، مادّة (ظلل)"], ["الدَّبر", "الدَّبْر", "النحل", "النهاية لابن الأثير، مادّة (دبر)"], ["الصُّفّة", "أهل الصُّفّة", "فقراء المهاجرين ومن لم يكن له منهم منزلٌ يسكنه، فكانوا يأوون إلى موضعٍ مظلَّلٍ في مسجد المدينة", "النهاية لابن الأثير، مادّة (صفف)"], ["سَرح", "السَّرح", "الماشية", "النهاية لابن الأثير، مادّة (سرح)"], ["يوجف", "الإيجاف", "سرعة السير، وقد أوجف دابّته إذا حثّها", "النهاية لابن الأثير، مادّة (وجف)"], ["الكُراع", "الكُراع", "اسمٌ لجميع الخيل", "النهاية لابن الأثير، مادّة (كرع)"], ["إهالةٍ سَنِخة", "الإهالة السَّنِخة", "الإهالة: ما أُذيب من الألية والشحم. والسَّنِخة: المتغيّرة الريح", "النهاية لابن الأثير، مادّة (أهل)"], ["خَمَصًا", "الخَمَص", "ضمور البطن من الجوع", "لسان العرب لابن منظور، مادّة (خمص)"], ["بُهيمة", "البُهيمة", "تصغير البَهمة، وهي ولد الضأن", "النهاية لابن الأثير، مادّة (بهم)"], ["صاعًا", "الصاع", "مكيالٌ يسع أربعة أمداد", "النهاية لابن الأثير، مادّة (صوع)"], ["البُرمة", "البُرمة", "القِدر، وهي في الأصل المتّخذة من الحجر", "النهاية لابن الأثير، مادّة (برم)"], ["تغطّ", "غطّت القِدر", "غلت وسُمع غطيطها", "النهاية لابن الأثير، مادّة (غطط)"], ["كُديةٌ", "الكُدية", "قطعةٌ غليظةٌ صلبة لا يعمل فيها الفأس", "النهاية لابن الأثير، مادّة (كدا)"], ["أهيل", "كثيبٌ أهيل", "رملٌ سائلٌ لا يتماسك", "النهاية لابن الأثير، مادّة (هيل)"], ["آطام", "الآطام", "الحصون، واحدها أُطُم", "النهاية لابن الأثير، مادّة (أطم)"], ["السَّبَخة", "السَّبَخة", "الأرض التي تعلوها الملوحة ولا تكاد تُنبت", "النهاية لابن الأثير، مادّة (سبخ)"], ["الأكحل", "الأكحل", "عِرقٌ في وسط الذراع", "النهاية لابن الأثير، مادّة (كحل)"], ["طامّ", "الطامّ", "الكثير الذي يعلو ويغمر", "لسان العرب لابن منظور، مادّة (طمم)"], ["لحنًا", "اللحن", "أن تُعرّض بالكلام ولا تُفصح", "النهاية لابن الأثير، مادّة (لحن)"], ["تفتّوا في أعضاد", "الفتّ في العضد", "كسر القوّة وإضعافها", "النهاية لابن الأثير، مادّة (فتت)"], ["طُنبًا", "الطُّنُب", "حبل الخيمة الذي تُشدّ به", "النهاية لابن الأثير، مادّة (طنب)"], ["كفأتها", "كفأ القِدر", "كبّها ليُفرغ ما فيها", "النهاية لابن الأثير، مادّة (كفأ)"], ["ساريةٍ", "السارية", "الأسطوانة", "النهاية لابن الأثير، مادّة (سرا)"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.azp,.azhd,.azq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='azgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="azp">${c.y}</p>`:''}${c.z?`<p class="azp sm">${c.z}</p>`:''}${c.n?`<p class="aznote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="azh">${c.h}</h3><p class="azp">${c.x}</p>${c.hd?`<p class="azhd">«${c.hd}»</p>`:''}${c.st?`<div class="azst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="azp sm">تمرّ القصّة بخمسة أجزاء، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;

 if(c.k==='ch')return chCard(c.ci);
 if(c.k==='mv')return `${br}<span class="azk">${c.t||'على الطريق'}</span><h3 class="azh">${c.h}</h3><div class="azmap">${mapSvg(c)}</div><p class="azp">${c.x}</p>${c.y?`<p class="azp sm">${c.y}</p>`:''}`;
 if(c.k==='p'){const a=ans[i];return `${br}<span class="azk">توقّع</span><p class="azq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="azp">${c.x}</p>${c.hd?`<p class="azhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="azh">${c.h}</h3><p class="azq">${c.q}</p><div class="azord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-azord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="azh">${c.h}</h3><p class="azp">من بعد أُحدٍ إلى بني قريظة: غُدر بأصحاب الرجيع وبئر معونة، ثم أحاطت الأحزاب بالمدينة، فحفر المسلمون الخندق، وردّ الله الذين كفروا بغيظهم لم ينالوا خيرًا.</p>
 <div class="azstats"><div><b>١٠٬٠٠٠</b><span>مقاتلٍ مع الأحزاب</span></div><div><b>٣٠٠٠</b><span>من المسلمين</span></div><div><b>٦</b><span>شهداء في الخندق</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="aznote">كلّ ما في هذه القصّة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص٢٦٤–٢٩٢، بصياغتنا.</p>
 <div class="azend"><button class="ghost" data-azbag>افتح حقيبة الأحزاب</button><button class="cta" data-azagain>اقرأها من جديد ↺</button><button class="ghost" data-azx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.azhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.azbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=chAt(cur);ov.querySelector('.azpt').innerHTML=k<0?'':`${chIcon(k,'azpti')}الجزء ${ar(k+1)} من ${ar(CH.length)} · ${CH[k][1]}`;ov.querySelectorAll('.azseg i').forEach((el,j)=>{const a=CHI[j],b=chEnd(j);el.firstChild.style.width=(cur>=b||k<0&&cur>=SC.length-2?100:cur<a?0:(cur-a+1)/(b-a)*100)+'%';el.classList.toggle('cur',j===k)});ov.querySelector('.azn').textContent=k<0?'':ar(cur-CHI[k]+1)+' من '+ar(chEnd(k)-CHI[k])}
 ov.querySelector('.azd').textContent=dateAt(cur);

 const box=ov.querySelector('.azc');box.innerHTML=`<div class="azin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;
 if(!c.k)give(c);if(c.k==='mv')mapRun(box,c);bagCount();
 const nx=ov.querySelector('.aznx'),pv=ov.querySelector('.azpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.aznav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('ahzab',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='azsheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة الأحزاب"><h3>حقيبة الأحزاب</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من الطريق إلى الأحزاب'}</p>
 <div class="azitems">${GK.map(k=>/*SHOWALL*/true?`<div class="azitem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="azitem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-azshx>متابعة القراءة</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.azsheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('azgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.azc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.azsheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='az';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','الأحزاب');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="aztop"><button class="x azx" data-azx aria-label="إغلاق">✕</button><span class="azt">الأحزاب<small class="azpt"></small></span><button class="azbagb" data-azbag aria-label="حقيبة الأحزاب">${BAGI}<span></span></button></div>
 <div class="azw"><div class="azmeta"><span class="azd"></span><span class="azn"></span></div><div class="azseg">${CH.map(()=>'<i><b></b></i>').join('')}</div><div class="azc" aria-live="polite"></div>
 <div class="aznav"><button class="ghost azpv" data-azpv>→ السابق</button><button class="cta aznx" data-aznx>التالي ←</button></div><p class="azhint"></p><button class="azbk" data-azx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.azsheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.azin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.azin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.azsheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,azrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(azrag){azrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.azsheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;azrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>azrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.azsheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.azc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.azgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.azsheet');
  if(sh){if(t.closest('[data-azshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-azx]'))return close();
  if(t.closest('[data-azbag]'))return sheet();
  if(t.closest('[data-aznx]'))return go(1);
  if(t.closest('[data-azpv]'))return go(-1);
  if(t.closest('[data-azagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-azsrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-azo]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.azo;give(SC[cur]);dir='';draw();const b=ov.querySelector('.azc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-azord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.azord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.azc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 const at=document.querySelector('.scr [data-uhud]')||sub;
 at.insertAdjacentHTML('afterend',`<button class="azban" data-ahzab><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 78L32 38L54 78Z"/><path d="M46 78L68 44L90 78Z"/><path d="M32 78V60M68 78V62"/></svg><span><b>الأحزاب</b><small>${s.done?'قرأتها كلّها · اقرأها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'من بعد أُحدٍ إلى الخندق وبني قريظة'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-ahzab]'))open()});
window.AHZAB={open,SC,G};
})();
;
/* ==== js/feat/058-seerah-hudaybiya.js ==== */
/*SEERAH-HUDAYBIYA*/(function(){
/* الحديبية: من «الرحيق المختوم» (تجربة)
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت)، ص٢٩٣–٣١٨، بصياغتنا.
   الخرائط رسمٌ توضيحيّ: لا تظهر فيها إلّا أماكن وتحرّكاتٌ يذكرها الكتاب، وفي بطاقات الانتقال وحدها.
   s: الصفحة في المطبوع. pt: أوّل بطاقةٍ في قسم: [الاسم، جملة الربط].
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟].
   الشرح تحت الكلمات المنقّطة من معاجم اللغة، ويُذكر المعجم والمادّة. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqHudaybiya',HOST='bs',BOOK='الرحيق المختوم';
const G={
 hinta:{n:'حبّة الحنطة',w:'«لا يأتيكم من اليمامة حبّة حنطةٍ حتى يأذن فيها رسول الله ﷺ»',s:295,ic:'<path d="M50 88V26"/><path d="M50 30c-10-4-14-12-12-20 8 2 12 10 12 20zM50 30c10-4 14-12 12-20-8 2-12 10-12 20z"/><path d="M50 48c-10-4-14-12-12-20 8 2 12 10 12 20zM50 48c10-4 14-12 12-20-8 2-12 10-12 20z"/><path d="M50 66c-10-4-14-12-12-20 8 2 12 10 12 20zM50 66c10-4 14-12 12-20-8 2-12 10-12 20z"/>'},
 anbar:{n:'ضلع العنبر',w:'نصبه أبو عبيدة، فمرّ تحته أطول رجلٍ على أطول جمل',s:297,ic:'<path d="M18 86C22 44 46 16 84 14"/><path d="M30 86C34 52 54 30 84 26"/><path d="M12 86h24"/>'},
 qilada:{n:'العِقد',w:'رجعت عائشة تلتمسه، فمضى الجيش',s:303,ic:'<path d="M20 22c0 40 14 58 30 58s30-18 30-58"/><circle cx="24" cy="46" r="4"/><circle cx="32" cy="64" r="4"/><circle cx="50" cy="80" r="6"/><circle cx="68" cy="64" r="4"/><circle cx="76" cy="46" r="4"/>'},
 imama:{n:'عمامة ابن عوف',w:'عمّمه بها ﷺ بيده قبل أن يبعثه إلى دومة الجندل',s:306,ic:'<path d="M18 58c0-24 14-38 32-38s32 14 32 38"/><path d="M18 58c10 8 54 8 64 0"/><path d="M22 46c14-6 42-6 56 0M26 34c12-6 36-6 48 0"/><path d="M76 60c4 10 2 20-4 26"/>'},
 hady:{n:'قلادة الهدي',w:'قلّد ﷺ الهدي وأشعره بذي الحليفة، ليعلم الناس أنّه جاء معتمرًا',s:308,ic:'<path d="M26 20c0 26 10 40 24 40s24-14 24-40"/><path d="M50 60v8"/><path d="M38 68h24l-4 18H42z"/>'},
 sahm:{n:'سهم الحديبية',w:'وُضع في الثَّمَد، فما زال يجيش بالماء حتى صدروا عنه',s:309,ic:'<path d="M50 12v58"/><path d="M42 22l8-10 8 10"/><path d="M44 62l6 8 6-8M44 54l6 8 6-8"/><path d="M18 82c10-6 22-6 32 0s22 6 32 0"/><path d="M26 92c8-4 16-4 24 0s16 4 24 0"/>'},
 shajara:{n:'الشجرة',w:'بايعه الصحابة تحتها، فأنزل الله: ﴿لَّقَدۡ رَضِيَ ٱللَّهُ عَنِ ٱلۡمُؤۡمِنِينَ﴾',s:312,ic:'<path d="M50 90V54"/><path d="M50 54c-24 0-34-16-26-30 6-10 18-12 26-4 8-8 20-6 26 4 8 14-2 30-26 30z"/><path d="M50 70l-12-8M50 64l10-8"/>'},
 kitab:{n:'كتاب الصلح',w:'«باسمك اللهمّ… هذا ما صالح عليه محمّد بن عبد الله»',s:313,ic:'<path d="M28 14h36l12 12v60H28z"/><path d="M64 14v12h12"/><path d="M38 40h28M38 52h28M38 64h18"/>'},
 qayd:{n:'قيد أبي جندل',w:'«اصبر واحتسب، فإنّ الله جاعلٌ لك فرجًا ومخرجًا»',s:314,ic:'<circle cx="30" cy="62" r="14"/><circle cx="70" cy="62" r="14"/><path d="M44 62h12"/><path d="M30 48V30M70 48V30"/>'}};
const GK=Object.keys(G);
const SC=[
 {pl:1,h:'الحديبية',x:'رجعت الأحزاب خائبة، وقال ﷺ: «الآن نغزوهم ولا يغزوننا». فأخذت السرايا تخرج من المدينة، وأخذ أعداء المسلمين يتراجعون.',y:'وهذه القصّة من بعد قريظة: من ثُمامة والعنبر، إلى المريسيع وحديث الإفك، إلى الحديبية والصلح الذي سمّاه الله فتحًا مبينًا.',s:[293,294]},
 {pt:['بعد قريظة','كانت أولى السرايا بعد الأحزاب وقريظة إلى نجد:'],d:'المحرّم ٦هـ',h:'ثُمامة بن أُثال',x:'بعث ﷺ محمّد بن مسلمة في ثلاثين راكبًا إلى القُرطاء بنجد، فرجعوا ومعهم ثُمامة بن أُثال الحنفيّ، سيّد بني حنيفة، فربطوه بساريةٍ من سواري المسجد.',y:'فخرج إليه ﷺ فقال: «ما عندك يا ثُمامة؟» فقال: «عندي خيرٌ يا محمّد: إن تقتل تقتل ذا دم، وإن تُنعم تُنعم على شاكر، وإن كنت تريد المال فسَل تُعطَ منه ما شئت».',s:[294,295]},
 {k:'p',q:'فتركه ﷺ، ثم سأله في اليوم التالي فقال مثل ذلك، ثم في الثالث. فماذا أمر ﷺ بعد الثالثة؟',o:['«أبقوه حتى يُفدى»','«أطلقوا ثُمامة»','«خذوه إلى المدينة أسيرًا»'],a:1,x:'فأطلقوه، فذهب إلى نخلٍ قريبٍ من المسجد فاغتسل، ثم جاء فأسلم، وقال:',hd:'والله ما كان على وجه الأرض وجهٌ أبغض إليّ من وجهك، فقد أصبح وجهك أحبّ الوجوه إليّ',s:295},
 {k:'p',g:'hinta',q:'وكان ثُمامة خرج يريد العمرة، فأمره ﷺ أن يعتمر. فلمّا قدم مكّة قالوا: صبوتَ يا ثُمامة! فبماذا أجاب؟',o:['«لا، ما زلتُ على دينكم»','«لا والله، ولكنّي أسلمتُ مع محمّد ﷺ. ولا والله لا يأتيكم من اليمامة حبّة حنطةٍ حتى يأذن فيها رسول الله ﷺ»','«جئتُ أعتمر فقط»'],a:1,x:'وكانت اليمامة ريف مكّة، فلمّا جهدت قريشٌ كتبوا إلى رسول الله ﷺ يسألونه بأرحامهم أن يكتب إلى ثُمامة يُخلّي لهم حَمْل الطعام، ففعل ﷺ.',s:295},
 {k:'mv',d:'٦هـ',h:'إلى بطن غُران',r:['med','ghr','usf'],x:'وخرج ﷺ في مئتين من أصحابه إلى بني لِحيان، الذين غدروا بأصحاب الرجيع، وأظهر أنّه يريد الشام. فلمّا انتهى إلى بطن غُران، حيث أُصيب أصحابه، ترحّم عليهم ودعا لهم.',y:'فهربت لِحيان في رؤوس الجبال، فأقام يومين، ثم سار إلى عُسفان، وبعث عشرة فوارس إلى كُراع الغميم لتسمع بهم قريش، ثم رجع.',s:[295,296]},
 {h:'زينب وأبو العاص',x:'وبعث ﷺ زيد بن حارثة في مئةٍ وسبعين راكبًا إلى العِيص، فأخذوا أموال عيرٍ لقريش، وكان قائدها أبو العاص، ختن رسول الله ﷺ. فأفلت أبو العاص، فأتى زينب فاستجار بها، وسألها أن تطلب من رسول الله ﷺ ردّ أموال العير.',y:'ففعلت، فأشار ﷺ على الناس بردّها من غير أن يُكرههم، فردّوا الصغير والكبير. فرجع أبو العاص إلى مكّة، فأدّى الودائع إلى أهلها، ثم أسلم وهاجر، وردّ عليه ﷺ زينب بالنكاح الأوّل.',s:296},
 {h:'سريّة الخَبَط',x:'وبعث ﷺ أبا عبيدة بن الجرّاح في ثلاثمئة راكبٍ يرصدون عيرًا لقريش، فأصابهم جوعٌ شديد حتى أكلوا الخَبَط، فسُمّي الجيش جيش الخَبَط.',y:'ونحر رجلٌ ثلاث جزائر، ثم ثلاثًا، ثم ثلاثًا، ثم نهاه أبو عبيدة.',s:297},
 {k:'p',g:'anbar',q:'ثم ألقى البحر إليهم دابّةً يقال لها: العنبر، فأكلوا منها نصف شهر. فماذا فعل أبو عبيدة بضلعٍ منها؟',o:['رمى به في البحر','نصبه، ونظر إلى أطول رجلٍ على أطول جمل، فمرّ تحته','حمله إلى المدينة'],a:1,x:'وتزوّدوا من لحمها، فلمّا قدموا ذكروا ذلك للنبيّ ﷺ فقال:',hd:'هو رزقٌ أخرجه الله لكم، فهل معكم من لحمه شيءٌ تُطعمونا؟',y:'فأرسلوا إليه ﷺ منه.',s:297},
 {pt:['المريسيع','ثم بلغه ﷺ أنّ قومًا يجمعون لحربه:'],h:'بنو المصطلق',x:'بلغه ﷺ أنّ رئيس بني المصطلق، الحارث بن أبي ضرار، سار في قومه ومن قدر عليه من العرب يريدون حربه، فبعث بُريدة بن الحُصيب الأسلميّ يتحقّق الخبر، فرجع فأخبره بصحّته.',y:'فندب ﷺ الناس فأسرعوا، وخرج لليلتين خلتا من شعبان، وخرج معه جماعةٌ من المنافقين لم يخرجوا في غزاةٍ قبلها.',s:298},
 {k:'mv',h:'إلى المريسيع',r:['med','mrs'],x:'وكان القوم قد نزلوا على ماءٍ يقال له: المريسيع، من ناحية قُديد إلى الساحل.',y:'فدفع ﷺ راية المهاجرين إلى أبي بكر، وراية الأنصار إلى سعد بن عبادة.',s:298},
 {h:'على الماء',x:'وأغار عليهم ﷺ وهم غافلون، وأنعامهم تُسقى على الماء، فنصر الله المسلمين، وسبوا منهم.',s:298,r:'صحيح البخاري'},
 {k:'p',q:'وكان في السبي جويرية بنت الحارث، سيّد القوم، فوقعت في سهم ثابت بن قيس، فكاتبها. فماذا كان؟',o:['ردّها إلى قومها','أدّى عنها ﷺ كتابتها وتزوّجها، فأعتق المسلمون مئة أهل بيتٍ من بني المصطلق قد أسلموا','بقيت عند ثابت'],a:1,x:'وقالوا:',hd:'أصهار رسول الله ﷺ',s:299},
 {pt:['عند الماء','وبينما المسلمون على ماء المريسيع:'],h:'يا للأنصار!',x:'ازدحم على الماء جهجاه، أجيرٌ لعمر بن الخطّاب، وسنانٌ الجهنيّ، فاختصما. فصرخ الجهنيّ: يا معشر الأنصار! وصرخ جهجاه: يا معشر المهاجرين!',s:302},
 {k:'p',q:'فماذا قال رسول الله ﷺ حين سمع النداءين؟',o:['«أبدعوى الجاهليّة وأنا بين أظهركم؟ دعوها فإنّها مُنتنة»','«انصروا أخاكم»','«اقضوا بينهما»'],a:0,x:'فسمّاها ﷺ دعوى الجاهليّة، وإن كانت باسمَي المهاجرين والأنصار.',s:302},
 {h:'الأعزّ والأذلّ',x:'وبلغ ذلك عبد الله بن أُبيّ بن سلول، فغضب، وكان عنده رهطٌ من قومه، فيهم زيد بن أرقم، وهو غلام، فقال:',hd:'أوَقد فعلوها… أما والله لئن رجعنا إلى المدينة ليُخرجنّ الأعزّ منها الأذلّ',y:'فأخبر زيدٌ عمَّه، فأخبر عمُّه رسول الله ﷺ.',s:302},
 {k:'p',q:'وكان عنده عمر، فقال: مُر عبّاد بن بشرٍ فليقتله. فبماذا أجابه ﷺ؟',o:['«افعل»','«فكيف يا عمر إذا تحدّث الناس أنّ محمّدًا يقتل أصحابه؟ لا، ولكن أذّن بالرحيل»','«دعه حتى نرجع»'],a:1,x:'وذلك في ساعةٍ لم يكن ﷺ يرتحل فيها. فلقيه أُسيد بن حُضير فقال: يا رسول الله، ارفق به، فوالله لقد جاءنا الله بك وإنّ قومه لينظمون له الخرز ليتوّجوه، فإنّه يرى أنّك استلبته مُلكًا.',s:302},
 {h:'مسيرٌ طويل',x:'فمشى ﷺ بالناس يومهم ذلك حتى أمسى، وليلتهم حتى أصبح، وصدر يومهم حتى آذتهم الشمس، ثم نزل بهم، فما إن وجدوا مسّ الأرض حتى وقعوا نيامًا.',y:'وإنّما فعل ذلك ليشغل الناس عن الحديث الذي كان بالأمس.',s:303},
 {k:'p',q:'وحلف ابن أُبيّ ما قال ذلك، فقال بعض الأنصار: لعلّ الغلام أوهم. قال زيد: فأصابني همٌّ لم يصبني مثله قطّ، فجلستُ في بيتي. فماذا كان؟',o:['اعتذر زيد عمّا قال','أنزل الله سورة المنافقين، فبعث ﷺ إلى زيدٍ فقرأها عليه، وقال: «إنّ الله قد صدّقك»','نُسي الأمر'],a:1,x:'فبعث ﷺ إلى زيدٍ فقرأها عليه، وقال: «إنّ الله قد صدّقك». ومنها:',v:[`المنافقون`,8,`يَقُولُونَ لَئِن رَّجَعۡنَآ إِلَى ٱلۡمَدِينَةِ لَيُخۡرِجَنَّ ٱلۡأَعَزُّ مِنۡهَا ٱلۡأَذَلَّۚ وَلِلَّهِ ٱلۡعِزَّةُ وَلِرَسُولِهِۦ وَلِلۡمُؤۡمِنِينَ وَلَٰكِنَّ ٱلۡمُنَٰفِقِينَ لَا يَعۡلَمُونَ`,0,0],s:303},
 {k:'p',q:'ووقف ابن عبد الله بن أُبيّ، واسمه عبد الله وكان رجلًا صالحًا من الصحابة، على باب المدينة، واستلّ سيفه. فماذا قال لأبيه؟',o:['«ادخل يا أبي»','«والله لا تجوز من ههنا حتى يأذن لك رسول الله ﷺ، فإنّه العزيز وأنت الذليل»','«ارجع إلى المريسيع»'],a:1,x:'فلمّا جاء النبيّ ﷺ أذن له، فخلّى سبيله.',s:303},
 {pt:['حديث الإفك','وفي هذه الغزوة كانت قصّة الإفك:'],h:'العِقد',x:'كان ﷺ إذا أراد سفرًا أقرع بين نسائه، فخرجت القرعة لعائشة. فلمّا كانوا في طريق الرجوع خرجت لبعض حاجتها، ففقدت عِقدًا لأختها كانت أعارتها إيّاه، فرجعت تلتمسه.',y:'وجاء الذين يرحلون هودجها فظنّوها فيه، فحملوه ولم يستنكروا خفّته، لأنّها كانت فتيّةً خفيفة، ولأنّ النفر الذين حملوه كانوا جماعة. ثم ساروا.',g:'qilada',s:303},
 {h:'صفوان',x:'فرجعت إلى العسكر، وما فيه داعٍ ولا مجيب، فقعدت في المنزل وظنّت أنّهم سيفقدونها فيرجعون إليها، فغلبتها عيناها فنامت.',y:'فلم تستيقظ إلّا بقول صفوان بن المعطّل: «إنّا لله وإنّا إليه راجعون، زوجة رسول الله ﷺ!». وكان يتأخّر في مؤخّرة الجيش، وكان قد رآها قبل الحجاب.',s:304},
 {k:'p',q:'فماذا صنع صفوان؟',o:['سألها عمّا حدث','أناخ راحلته فركبتها، وما كلّمها كلمةً واحدة، ولم تسمع منه إلّا استرجاعه','ذهب يبحث عن الجيش وتركها'],a:1,x:'ثم سار يقود بها حتى قدم بها الجيش وقد نزلوا في نحر الظهيرة.',y:'فتكلّم أهل الإفك، وكان أكثرَ من أشاعه عبدُ الله بن أُبيّ.',s:304},
 {h:'شهرٌ من الألم',x:'وقدموا المدينة، فاشتكت عائشة شهرًا لا تدري بشيء، إلّا أنّها لم تكن ترى من رسول الله ﷺ اللطف الذي كانت تعرفه. وكان ﷺ ساكتًا، واستلبث الوحي.',y:'ثم خرجت ليلةً مع أمّ مِسطح، فأخبرتها الخبر، فرجعت تبكي، واستأذنت رسول الله ﷺ أن تأتي أبويها.',s:304},
 {h:'صبرٌ جميل',x:'فقال لها ﷺ: «أمّا بعد يا عائشة، فإنّه قد بلغني عنكِ كذا وكذا، فإن كنتِ بريئةً فسيبرّئكِ الله…». فقلص دمعها، وقالت: والله ما أجد لكم مثلًا إلّا قول أبي يوسف:',v:[`يوسف`,18,`فَصَبۡرࣱ جَمِيلࣱۖ وَٱللَّهُ ٱلۡمُسۡتَعَانُ عَلَىٰ مَا تَصِفُونَ`,1,0],y:'ثم تحوّلت فاضطجعت.',s:[304,305]},
 {k:'p',q:'فنزل الوحي ساعتئذٍ، فسُرّي عنه ﷺ وهو يضحك. فما أوّل كلمةٍ تكلّم بها؟',o:['«يا عائشة، أمّا الله فقد برّأكِ»','«قد كفانا الله»','«الحمد لله»'],a:0,x:'فقالت أمّها: قومي إليه. فقالت:',hd:'والله لا أقوم إليه، ولا أحمد إلّا الله',v:[`النور`,11,`إِنَّ ٱلَّذِينَ جَآءُو بِٱلۡإِفۡكِ عُصۡبَةࣱ مِّنكُمۡۚ لَا تَحۡسَبُوهُ شَرࣰّا لَّكُمۖ بَلۡ هُوَ خَيۡرࣱ لَّكُمۡۚ`,0,1],s:305},
 {h:'أعظم بركة',x:'ولمّا انقشعت سحابة الإفك افتُضح ابن أُبيّ، فصار قومه يعاتبونه. فقال ﷺ لعمر: «كيف ترى يا عمر؟ أما والله لو قتلتُه يوم قلتَ لي اقتله لأُرعدت له آنُف، لو أمرتُها اليوم بقتله لقتلته».',hd:'قد والله علمتُ لَأمرُ رسول الله ﷺ أعظمُ بركةً من أمري',s:305},
 {pt:['بعد المريسيع','ثم خرجت سرايا أخرى، لم يكن فيها قتالٌ شديد:'],d:'شعبان ٦هـ',g:'imama',h:'عمامة ابن عوف',x:'بعث ﷺ عبد الرحمن بن عوف إلى بني كلب بدومة الجندل، وأقعده بين يديه، وعمّمه بيده الشريفة.',y:'فمكث فيهم ثلاثة أيّامٍ يدعوهم إلى الإسلام، فأسلم القوم، وتزوّج تُماضر بنت الأصبغ.',s:306},
 {h:'الاعتراف',x:'يقول الكتاب: لم يجرِ في هذه السرايا قتالٌ مرير، وإنّما كانت دوريّات استطلاعٍ وتأديب، وأخذت معنويّات الأعداء تنهار.',y:'ثم ظهر ذلك جليًّا في صلح الحديبية:',hd:'فلم تكن الهدنة إلّا الاعتراف بقوّة الإسلام',s:307},
 {pt:['الرؤيا','ثم رأى ﷺ رؤيا في المدينة:'],d:'ذو القعدة ٦هـ',h:'الرؤيا',x:'أُري ﷺ وهو بالمدينة أنّه دخل هو وأصحابه المسجد الحرام، وأخذ مفتاح الكعبة، وطافوا واعتمروا، وحلق بعضهم وقصّر بعضهم.',y:'فأخبر بذلك أصحابه ففرحوا، وحسبوا أنّهم داخلو مكّة عامهم ذلك. وأخبرهم أنّه معتمر، فتجهّزوا للسفر.',s:308},
 {h:'القصواء',x:'واستنفر ﷺ العرب ومن حوله من أهل البوادي، فأبطأ كثيرٌ منهم. وغسل ثيابه، وركب ناقته القصواء، وخرج يوم الاثنين غرّة ذي القعدة سنة ٦هـ، ومعه زوجه أمّ سلمة.',st:['١٤٠٠','صحابيٍّ تقريبًا'],y:'ولم يخرج معهم بسلاحٍ إلّا سلاح المسافر: السيوف في القُرُب.',s:308},
 {k:'p',g:'hady',q:'فلمّا كان بذي الحليفة، ماذا فعل ﷺ؟',o:['لبس لأمة الحرب','قلّد الهدي وأشعره، وأحرم بالعمرة، ليأمن الناس من حربه','أرسل إلى قريشٍ يستأذنها'],a:1,x:'وبعث بين يديه عينًا له من خزاعة يخبره عن قريش.',s:308},
 {k:'mv',h:'إلى ذي الحليفة',r:['med','dhl','usf'],x:'حتى إذا كان قريبًا من عُسفان أتاه عينه، فأخبره أنّ قريشًا جمعت له الأحابيش وجموعًا، وأنّهم مقاتلوه وصادّوه عن البيت.',s:308},
 {k:'p',q:'فاستشار ﷺ أصحابه، فقال أبو بكر: «الله ورسوله أعلم…». ثم ماذا قال؟',o:['«إنّما جئنا معتمرين، ولم نجئ لقتال أحد، ولكن من حال بيننا وبين البيت قاتلناه»','«نرجع إلى المدينة»','«نُغير عليهم قبل أن يتجهّزوا»'],a:0,x:'فقال ﷺ:',hd:'فرُوحوا',s:309},
 {pt:['الطريق','وكانت قريشٌ قد قرّرت أن تصدّه عن البيت:'],k:'mv',m:'l',h:'خالد بكُراع الغميم',r:['usf','kgm'],ex:['thn','hdb'],x:'نزلت قريشٌ بذي طُوى، وبعثت خالد بن الوليد في مئتي فارسٍ فأقاموا بكُراع الغميم، على الطريق الرئيس الذي يوصل إلى مكّة.',y:'ورأى خالدٌ المسلمين في صلاة الظهر، فعزم أن يُغير عليهم في صلاة العصر، فأنزل الله حكم صلاة الخوف.',s:309},
 {k:'mv',m:'l',h:'ثنيّة المرار',r:['usf','thn','hdb'],ex:['kgm'],x:'وأخذ ﷺ طريقًا وعرًا بين شعاب، ذات اليمين، حتى خرج على ثنيّة المرار، مهبط الحديبية من أسفل مكّة. وترك الطريق الرئيس.',y:'فلمّا رأى خالدٌ الجيش الإسلاميّ قد خالفوا عن طريقه، انطلق يركض نذيرًا لقريش.',s:309},
 {k:'p',q:'فلمّا كان بثنيّة المرار بركت ناقته، فقال الناس: «خلأت القصواء». فماذا قال ﷺ؟',o:['«انزلوا ههنا»','«ما خلأت القصواء، وما ذاك لها بخلُق، ولكن حبسها حابس الفيل»','«دعوها فإنّها مأمورة»'],a:1,x:'ثم قال:',hd:'والذي نفسي بيده، لا يسألوني خطّةً يعظّمون فيها حرمات الله إلّا أعطيتهم إيّاها',y:'ثم زجرها فوثبت.',s:309},
 {k:'p',g:'sahm',q:'ونزل ﷺ بأقصى الحديبية على ثَمَدٍ قليل الماء، فلم يلبث الناس أن نزحوه، فشكوا إليه العطش. فماذا فعل؟',o:['أمرهم بالرحيل إلى ماءٍ آخر','انتزع سهمًا من كنانته، وأمرهم أن يجعلوه فيه','دعا بماءٍ من مكّة'],a:1,x:'فوالله ما زال يجيش لهم بالرِّيّ حتى صدروا عنه.',s:309},
 {pt:['الرسل','ثم جاءت رسل قريشٍ واحدًا بعد واحد:'],h:'بُديل بن ورقاء',x:'جاء بُديل بن ورقاء الخزاعيّ في نفرٍ من خزاعة، وكانت خزاعة عيبة نصح رسول الله ﷺ، فقال: إنّ قريشًا نزلوا أعداد مياه الحديبية، ومعهم العُوذ المطافيل، وهم مقاتلوك وصادّوك عن البيت.',s:310},
 {h:'إنّا لم نجئ لقتال',x:'فقال ﷺ:',hd:'إنّا لم نجئ لقتال أحد، ولكن جئنا معتمرين، وإنّ قريشًا قد نهكتهم الحرب وأضرّت بهم، فإن شاءوا ماددتُهم…',y:'فبلّغ بُديلٌ قريشًا ذلك. ثم بعثوا مِكرز بن حفص، فقال له ﷺ نحوًا ممّا قال لبُديل.',s:310},
 {k:'p',q:'ثم بعثوا الحُليس بن علقمة من كنانة، فقال ﷺ: «إنّ هذا من قومٍ يعظّمون البُدن، فابعثوها». فلمّا رأى الحُليس الهدي، والناس يستقبلونه يلبّون، ماذا قال؟',o:['«سبحان الله، ما ينبغي لهؤلاء أن يُصدّوا عن البيت»','«هذه مكيدة»','«لن يدخلوا مكّة أبدًا»'],a:0,x:'فرجع إلى أصحابه فأخبرهم بما رأى.',s:310},
 {h:'عروة بن مسعود',x:'ثم قام عروة بن مسعود الثقفيّ فقال لقريش: إنّ هذا قد عرض عليكم خطّة رُشدٍ فاقبلوها، ودعوني آته. فأتاه فجعل يكلّمه، وكلّما كلّمه أخذ بلحيته.',y:'والمغيرة بن شعبة قائمٌ عند رأس النبيّ ﷺ، ومعه السيف وعليه المِغفر، فضرب يده بنعل السيف وقال: أخِّر يدك عن لحية رسول الله ﷺ.',s:[310,311]},
 {k:'p',q:'فرجع عروة إلى أصحابه. فماذا قال لهم؟',o:['«محمّدٌ ملكٌ كسائر الملوك»','«والله لقد وفدتُ على الملوك، على قيصر وكسرى والنجاشي، والله ما رأيت ملكًا يعظّمه أصحابه ما يعظّم أصحابُ محمّدٍ محمّدًا»','«لم أرَ منهم شيئًا»'],a:1,x:'«…إذا أمرهم ابتدروا أمره، وإذا توضّأ كادوا يقتتلون على وَضوئه، وإذا تكلّم خفضوا أصواتهم عنده، وما يُحِدّون إليه النظر تعظيمًا له، وإنّه قد عرض عليكم خطّة رُشدٍ فاقبلوها».',s:311},
 {h:'كفّ أيديهم',x:'ونزل سبعون أو ثمانون من شباب قريشٍ الطائشين من جبل التنعيم ليلًا، يريدون أن يتسلّلوا إلى معسكر المسلمين ويُحدثوا حدثًا يُشعل الحرب. فأخذهم محمّد بن مسلمة، قائد الحرس، جميعًا.',y:'فأطلقهم ﷺ وعفا عنهم، رغبةً في الصلح. وفي ذلك نزل:',v:[`الفتح`,24,`وَهُوَ ٱلَّذِي كَفَّ أَيۡدِيَهُمۡ عَنكُمۡ وَأَيۡدِيَكُمۡ عَنۡهُم بِبَطۡنِ مَكَّةَ مِنۢ بَعۡدِ أَنۡ أَظۡفَرَكُمۡ عَلَيۡهِمۡۚ`,0,1],s:311},
 {pt:['بيعة الرضوان','ثم أراد ﷺ أن يبعث رسولًا إلى قريش:'],h:'عثمان سفيرًا',x:'دعا ﷺ عمر ليبعثه إلى قريش، فاعتذر عمر بأنّه ليس له بمكّة من بني كعب أحدٌ يدفع عنه إن أوذي، وأشار بعثمان بن عفّان، فإنّ عشيرته بها.',y:'فبعث ﷺ عثمان وقال: «أخبرهم أنّا لم نأتِ لقتال، وإنّما جئنا عُمّارًا، وادعهم إلى الإسلام». وأمره أن يبشّر المؤمنين والمؤمنات بمكّة بالفتح قريبًا.',s:[311,312]},
 {k:'p',q:'فلقيه أبان بن سعيد فأجاره، وحمله على فرسه إلى مكّة، فبلّغ الرسالة. فعرضت عليه قريشٌ أن يطوف بالبيت. فماذا قال عثمان؟',o:['طاف ثم رجع','أبى أن يطوف حتى يطوف رسول الله ﷺ','قال: أطوف عنه'],a:1,x:'واحتبسته قريشٌ عندها، فطالت غيبته.',s:312},
 {h:'لا نبرح',x:'وشاع أنّ عثمان قد قُتل. فقال ﷺ لمّا بلغته الإشاعة: «لا نبرح حتى نناجز القوم». ثم دعا أصحابه إلى البيعة.',y:'فثاروا إليه يبايعونه على ألّا يفرّوا، وبايعته جماعةٌ على الموت. وأوّل من بايعه أبو سنان الأسديّ، وبايعه سلمة بن الأكوع ثلاث مرّات: في أوّل الناس ووسطهم وآخرهم.',s:312},
 {k:'p',q:'وكان عثمان غائبًا عن البيعة. فماذا صنع ﷺ؟',o:['أخّر بيعته حتى يرجع','وضع يده على يده وقال: «هذه عن عثمان»','بايع عنه عمر'],a:1,x:'فلمّا تمّت البيعة رجع عثمان، فبايعه. ولم يتخلّف عن البيعة إلّا رجلٌ من المنافقين يقال له: جدّ بن قيس.',s:312},
 {g:'shajara',h:'تحت الشجرة',x:'وكانت البيعة تحت شجرة، وكان عمر آخذًا بيده ﷺ، ومعقل بن يسار آخذًا بغصن الشجرة يرفعه عنه.',y:'وهي بيعة الرضوان التي أنزل الله فيها:',v:[`الفتح`,18,`لَّقَدۡ رَضِيَ ٱللَّهُ عَنِ ٱلۡمُؤۡمِنِينَ إِذۡ يُبَايِعُونَكَ تَحۡتَ ٱلشَّجَرَةِ فَعَلِمَ مَا فِي قُلُوبِهِمۡ`,0,1],s:312},
 {pt:['الصلح','وعلمت قريشٌ بالبيعة، فأسرعت إلى الصلح:'],h:'سهيل بن عمرو',x:'بعثت قريشٌ سهيل بن عمرو لعقد الصلح، وأكّدت له ألّا يكون في الصلح إلّا أن يرجع ﷺ عنهم عامه هذا، لئلّا تتحدّث العرب أنّه دخلها عنوة. فلمّا رآه ﷺ قال:',hd:'قد سهُل لكم أمركم، أراد القوم الصلح حين بعثوا هذا الرجل',s:312},
 {h:'البنود',x:'فتمّ الاتّفاق على: أن يرجع ﷺ عامه هذا فلا يدخل مكّة، ويدخلها المسلمون العام القابل فيقيمون بها ثلاثة أيّام، معهم السيوف في القُرُب. ووضع الحرب عشر سنين يأمن فيها الناس.',y:'ومن أحبّ أن يدخل في عقد محمّدٍ دخل فيه، ومن أحبّ أن يدخل في عقد قريشٍ دخل فيه. ومن أتى محمّدًا من قريشٍ من غير إذن وليّه ردّه إليهم، ومن جاء قريشًا ممّن مع محمّدٍ لم يُردّ إليه.',st:['١٠','سنين بلا حرب'],s:[312,313]},
 {k:'p',g:'kitab',q:'ودعا ﷺ عليًّا فأملى عليه: «بسم الله الرحمن الرحيم». فقال سهيل: أمّا الرحمن فوالله لا ندري ما هو. فماذا كُتب؟',o:['«بسم الله الرحمن الرحيم» كما هي','«باسمك اللهمّ»','لم يُكتب شيء'],a:1,x:'ثم أملى: «هذا ما صالح عليه محمّدٌ رسول الله». فقال سهيل: لو نعلم أنّك رسول الله ما صددناك عن البيت، ولكن اكتب: محمّد بن عبد الله. فقال ﷺ: «إنّي رسول الله وإن كذّبتموني».',y:'وأمر عليًّا أن يمحو «رسول الله»، فأبى عليٌّ أن يمحوه، فمحاه ﷺ بيده.',s:313},
 {h:'خزاعة وبكر',x:'ودخلت خزاعة في عهد رسول الله ﷺ، وكانت حليف بني هاشم منذ عهد عبد المطّلب، ودخلت بنو بكرٍ في عهد قريش.',s:313},
 {k:'p',g:'qayd',q:'وبينما الكتاب يُكتب جاء أبو جندل بن سهيلٍ يرسف في قيوده، قد خرج من أسفل مكّة، فقال سهيل: هذا أوّل ما أقاضيك عليه أن تردّه. فقال ﷺ: «إنّا لم نقضِ الكتاب بعد». فماذا قال سهيل؟',o:['«خذه، هو لك»','«إذن والله لا أصالحك على شيءٍ أبدًا»','«نؤخّره حتى نتمّ الكتاب»'],a:1,x:'فقال أبو جندل: يا معشر المسلمين، أأُردّ إلى المشركين يفتنوني في ديني؟ فقال ﷺ:',hd:'يا أبا جندل، اصبر واحتسب، فإنّ الله جاعلٌ لك ولمن معك من المستضعفين فرجًا ومخرجًا. إنّا قد عقدنا بيننا وبين القوم صلحًا… وأعطونا عهد الله، فلا نغدر بهم',s:[313,314]},
 {pt:['فتحٌ مبين','ثم تحلّل ﷺ من عمرته:'],k:'p',q:'قال ﷺ لأصحابه: «قوموا فانحروا». فما قام منهم رجل، حتى قالها ثلاث مرّات. فدخل على أمّ سلمة. فبماذا أشارت عليه؟',o:['أن يعيد عليهم الأمر','«اخرج، ثم لا تكلّم أحدًا منهم كلمةً حتى تنحر بُدنك، وتدعو حالقك فيحلقك»','أن يتركهم'],a:1,x:'فخرج ففعل، فلمّا رأوا ذلك قاموا فنحروا، وجعل بعضهم يحلق بعضًا، حتى كاد بعضهم يقتل بعضًا غمًّا.',y:'ودعا ﷺ للمحلّقين ثلاثًا، وللمقصّرين مرّة.',s:314},
 {h:'المهاجرات',x:'ثم جاءت نسوةٌ مؤمنات، فسأل أولياؤهنّ أن يردّوهنّ بالعهد، فأبى ﷺ، لأنّ الكتاب كان فيه: «لا يأتيك منّا رجل…» فلم تدخل النساء في العقد.',y:'وأنزل الله في ذلك:',v:[`الممتحنة`,10,`يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓاْ إِذَا جَآءَكُمُ ٱلۡمُؤۡمِنَٰتُ مُهَٰجِرَٰتࣲ فَٱمۡتَحِنُوهُنَّۖ ٱللَّهُ أَعۡلَمُ بِإِيمَٰنِهِنَّۖ فَإِنۡ عَلِمۡتُمُوهُنَّ مُؤۡمِنَٰتࣲ فَلَا تَرۡجِعُوهُنَّ إِلَى ٱلۡكُفَّارِۖ`,0,1],s:314},
 {h:'لماذا رضوا؟',x:'يقول الكتاب: كان هذا الصلح فتحًا عظيمًا للمسلمين. فقريشٌ لم تكن تعترف بالمسلمين، فلمّا صالحتهم اعترفت بقوّتهم. وبالبند الثالث تنازلت عن صدارتها الدينيّة، فلا يهمّها إلّا نفسها.',y:'وقد كان المسلمون قبل الصلح لا يزيدون على ثلاثة آلاف، فلمّا خرجوا لفتح مكّة بعد سنتين كانوا عشرة آلاف.',st:['٣٠٠٠ ← ١٠٬٠٠٠','في سنتين'],s:315},
 {h:'البند الرابع',x:'ويرى الكتاب أنّ البند الرابع، ردَّ من جاء من قريشٍ مسلمًا، أمرٌ هيّن؛ فالمسلم لا يفرّ من الله ورسوله. وقد قال ﷺ:',hd:'إنّه من ذهب منّا إليهم فأبعده الله، ومن جاءنا منهم سيجعل الله له فرجًا ومخرجًا',s:316},
 {k:'p',q:'وحزن المسلمون لهذه البنود، فأتى عمر رسول الله ﷺ فقال: ألسنا على حقٍّ وهم على باطل؟ قال: «بلى». قال: ففيم نعطي الدنيّة في ديننا؟ فبماذا أجابه ﷺ؟',o:['«يا ابن الخطّاب، إنّي رسول الله، ولستُ أعصيه، وهو ناصري، ولن يضيّعني أبدًا»','«إنّما فعلتُ ذلك لضعفنا»','سكت ولم يُجبه'],a:0,x:'قال: أوَليس كنتَ تحدّثنا أنّا سنأتي البيت فنطوف به؟ قال: «بلى، فأخبرتُك أنّا نأتيه العام؟» قال: لا. قال: «فإنّك آتيه ومطّوّفٌ به».',s:[316,317]},
 {h:'جواب أبي بكر',x:'ثم انطلق عمر إلى أبي بكرٍ فقال له مثل ما قال لرسول الله ﷺ، فردّ عليه أبو بكرٍ كما ردّ عليه رسول الله ﷺ سواءً، وزاد:',hd:'فاستمسك بغرزه حتى تموت، فوالله إنّه لعلى الحقّ',s:317},
 {k:'p',q:'ثم نزل: ﴿إِنَّا فَتَحۡنَا لَكَ فَتۡحࣰا مُّبِينࣰا﴾، فأرسل ﷺ إلى عمر فأقرأه إيّاها. فقال: يا رسول الله، أوَفتحٌ هو؟ فماذا قال ﷺ؟',o:['«نعم»','«سيكون»','«الله أعلم»'],a:0,v:[`الفتح`,1,`إِنَّا فَتَحۡنَا لَكَ فَتۡحࣰا مُّبِينࣰا`,0,0],x:'فطابت نفسه ورجع. ثم ندم عمر على ما فرط منه ندمًا شديدًا، قال: فعملتُ لذلك أعمالًا، ما زلتُ أتصدّق وأصوم وأصلّي وأُعتق من الذي صنعتُ يومئذ، حتى رجوتُ أن يكون خيرًا.',s:317},
 {h:'أبو بصير',x:'ثم انفلت أبو بصيرٍ من مكّة إلى المدينة، فأرسلت قريشٌ في طلبه رجلين، فدفعه ﷺ إليهما، وفاءً بالعهد. فلمّا بلغوا ذا الحليفة نجا منهما، ورجع إلى المدينة فقال: يا نبيّ الله، قد والله أوفى الله ذمّتك، قد رددتني إليهم ثم أنجاني الله منهم.',y:'فقال ﷺ: «ويلُ أمّه مِسعَرُ حربٍ لو كان له أحد». فعرف أنّه سيردّه إليهم، فخرج حتى أتى سِيف البحر.',s:[317,318]},
 {k:'mv',h:'إلى سِيف البحر',r:['med','dhl','sif'],x:'وانفلت أبو جندلٍ فلحق بأبي بصير، وجعل لا يخرج من قريشٍ رجلٌ قد أسلم إلّا لحق بهم، حتى اجتمعت منهم عصابة، فجعلوا يعترضون عِير قريشٍ إلى الشام.',y:'فأرسلت قريشٌ إلى النبيّ ﷺ تناشده الله والرحم لمّا أرسل إليهم، فمن أتاه فهو آمن. فأرسل إليهم ﷺ، فقدموا المدينة.',s:318},
 {h:'أفلاذ كبدها',x:'وفي أوائل سنة ٧هـ أسلم عمرو بن العاص، وخالد بن الوليد، وعثمان بن طلحة. فقال ﷺ:',hd:'إنّ مكّة قد ألقت إلينا أفلاذ كبدها',y:'وبهذا انتهت مرحلةٌ من الكفاح الدامي، وبدأ طورٌ جديد.',s:318},
 {k:'o',h:'رتّب الطريق إلى الحديبية',q:'اضغطها بترتيبها، كما جاءت في الكتاب:',o:['ضلع العنبر','«دعوها فإنّها مُنتنة»','صبرٌ جميل','«حبسها حابس الفيل»','«هذه عن عثمان»','«باسمك اللهمّ»']},
 {k:'e',h:'الحديبية'}];

/* أجزاء القصّة: أجزاءٌ مرقّمة، يضمّ كلٌّ منها أقسامًا متتالية؛ وقبل كلّ جزءٍ بطاقةٌ تقول أين نحن. */
const CH=[[0, "بعد قريظة", "انتهت الأحزاب وقريظة… وصار المسلمون يخرجون في سرايا.", "<path d=\"M12 44V6\"/><path d=\"M12 8h24l-6 8 6 8H12\"/>"], [1, "غزوة المريسيع", "خرجت السرايا إلى نجد وما حولها… ثم جاء خبرٌ عن قومٍ يجمعون للحرب.", "<path d=\"M24 6c8 12 14 19 14 26a14 14 0 0 1-28 0c0-7 6-14 14-26z\"/>"], [3, "حديث الإفك", "انتصر المسلمون في المريسيع… لكنّ المنافقين أثاروا فتنةً عند الماء.", "<path d=\"M8 10c0 16 8 26 16 26s16-10 16-26\"/><circle cx=\"24\" cy=\"40\" r=\"4\"/><circle cx=\"14\" cy=\"30\" r=\"2\"/><circle cx=\"34\" cy=\"30\" r=\"2\"/>"], [5, "الطريق إلى مكّة", "برّأ الله عائشة رضي الله عنها، وخرجت سرايا أخرى… ثم جاءت رؤيا.", "<path d=\"M10 16l14-6 14 6v22l-14 6-14-6z\"/><path d=\"M10 16l14 6 14-6M24 22v22M10 24l14 6 14-6\"/>"], [8, "البيعة والصلح", "منعت قريشٌ المسلمين من مكّة، وتتابعت رسلها… فكيف انتهى الأمر؟", "<path d=\"M24 44V26\"/><circle cx=\"24\" cy=\"17\" r=\"11\"/><path d=\"M18 44h12\"/>"]];
const INS=[];{const pts=SC.map((c,i)=>c.pt?i:-1).filter(i=>i>=0);const at=CH.map(c=>pts[c[0]]);
 for(let k=CH.length-1;k>=0;k--)SC.splice(at[k],0,{k:'ch',ci:k});at.forEach(a=>INS.push(a))}
/* من حُفظ موضعه قبل إضافة بطاقات الأجزاء: نُزيحه بعددها */
try{const o=JSON.parse(localStorage.getItem(KEY))||{};if(o.i!=null&&!o.ch){o.i+=INS.filter(a=>a<=o.i).length;o.ch=1;localStorage.setItem(KEY,JSON.stringify(o))}else if(!o.ch){o.ch=1;localStorage.setItem(KEY,JSON.stringify(o))}}catch(e){}
const CHI=SC.map((c,i)=>c.k==='ch'?i:-1).filter(i=>i>=0);
const chAt=i=>{if(i<CHI[0]||i>=SC.length-2)return -1;let r=-1;CHI.forEach((a,k)=>{if(i>=a)r=k});return r};
const chEnd=k=>k+1<CHI.length?CHI[k+1]:SC.length-2;
const CHN=CH.map((c,k)=>{const a=CHI[k],b=chEnd(k);return SC.slice(a,b).filter(x=>x.pt).map(x=>x.pt[0])});
const chIcon=(k,cl)=>`<svg class="${cl}" viewBox="0 0 48 48" aria-hidden="true">${CH[k][3]}</svg>`;
const chDots=k=>`<div class="hbdots">${CH.map((_,j)=>`<i class="${j<k?'on':j===k?'cur':''}"></i>`).join('')}</div>`;
const chCard=k=>`<div class="hbch">${chIcon(k,'hbchi')}<span class="hbchn">الجزء ${ar(k+1)} من ${ar(CH.length)}</span><h3 class="hbh">${CH[k][1]}</h3>${chDots(k)}<p class="hbp sm">${CH[k][2]}</p><p class="hbnote">في هذا الجزء: ${CHN[k].join(' · ')}</p></div>`;
const PARTS=SC.map((c,i)=>c.pt?[i,c.pt[0],c.pt[1]]:null).filter(Boolean);
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="hbparts">${CH.map((c,k)=>`<li><b>${ar(k+1)}</b>${chIcon(k,'hbpi')}${c[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="hbbr">${p[2]}</p>`:''};
const css=`.hb .hbgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.hb .hbgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.hb .hbgwh{margin:14px 0 0}
.hb{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#5e4f99;--acr:94,79,153}
.hb:focus{outline:none}
.hb .hbtop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.hb .hbx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.hbt{text-align:center;font:700 19px/1.3 "Amiri",serif}
.hbpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.hbpt:empty{display:none}
.hbbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.hbbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.hbparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.hbparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.hbparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.hbbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.hbbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.hbbagb.bump{animation:hbbump .5s}
@keyframes hbbump{40%{transform:scale(1.15)}}
.hbw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.hbmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.hbd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.hbd:empty{visibility:hidden}
.hbseg{display:flex;gap:4px;margin:6px 0 0}.hbseg i{flex:1;height:4px;border-radius:3px;background:var(--k-e2d8c4);overflow:hidden}.hbseg i.cur{background:rgba(var(--acr),.22)}.hbseg b{display:block;height:100%;width:0;background:var(--ac);border-radius:3px;transition:width .4s}
.hbpti{width:14px;height:14px;vertical-align:-2px;margin-inline-end:4px;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.hbch{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.hbchi{width:76px;height:76px;padding:16px;border-radius:50%;background:rgba(var(--acr),.08);border:1px solid rgba(var(--acr),.3);fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.hbchn{font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.hbch .hbh{font-size:31px}
.hbdots{display:flex;gap:7px;justify-content:center}.hbdots i{width:8px;height:8px;border-radius:50%;background:var(--k-e2d8c4)}.hbdots i.on{background:rgba(var(--acr),.55)}.hbdots i.cur{width:22px;border-radius:4px;background:var(--ac)}
.hbpi{width:20px;height:20px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hbn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.hbbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.hbbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.hbc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.hbc::-webkit-scrollbar{display:none}
.hbin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.hb .hbc{touch-action:pan-y}.hbin.drag{transition:none}.hbin.snap{transition:transform .2s}
.hbin.fw{animation:hbfw .45s cubic-bezier(.2,.8,.3,1) both}.hbin.bk{animation:hbbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes hbfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes hbbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.hbh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.hbp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.hbp.sm{font-size:16px;color:var(--k-5a4f40)}
.hbnote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.hbv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.hbv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.hbv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.hbv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.hbhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.hbst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.hbst b{font:700 40px/1 "Amiri",serif}.hbst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.hbq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.hb .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.hb .op{margin:0}.hb .op:disabled{cursor:default}
.hb .rev{margin:0}
.hbsrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.hbsrc span{border:0!important}.hbsrc button,.hbsrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.hbsrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.hbsrc small[hidden]{display:none}
.hbg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:hbgin .6s cubic-bezier(.2,.8,.3,1) both}
.hbg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hbg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.hbg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes hbgin{from{opacity:0;transform:scale(.85)}}
.hbord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.hbord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.hbord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.hbord button.bad{animation:shake .4s;border-color:#e08a8a}
.hbord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.hbend{display:grid;gap:10px}.hbend .cta,.hbend .ghost{margin:0}
.hbstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.hbstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.hbstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.hbstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbnav{display:none!important} .hbbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .hb:has(.hbend) .hbbk{display:none}
.hbnav .cta,.hbnav .ghost{margin:0}
.hbnav .ghost{flex:0 0 34%}.hbnav .cta{flex:1}
.hbnav .cta.off{opacity:.35}
.hbnav [hidden],.hbnav[hidden]{display:none!important}
.hbhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.hbhint.sh{animation:shake .4s}.hbhint:empty{display:none}
.hbsheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:hbfade .25s both}
@keyframes hbfade{from{opacity:0}}
.hbsheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:hbup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes hbup{from{transform:translateY(40px)}}
.hbsheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.hbsheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbitems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.hbitem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.hbitem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hbitem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.hbitem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbitem.lk{opacity:.45}.hbitem.lk svg{stroke:var(--k-b9a687)}
.hbsheet .ghost{margin-top:14px}
.hbban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.hbban:active{transform:scale(.98)}
.hbban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hbban span{flex:1}
.hbban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.hbban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
.hbmap{position:relative;margin:2px 0}
.hbmap svg{direction:ltr;display:block;width:100%;height:auto;max-height:40vh;margin:0 auto}
.hbmap .rt{fill:none;stroke:var(--k-cdbb9c);stroke-width:2;stroke-dasharray:3 5;stroke-linecap:round;stroke-linejoin:round}
.hbmap .dn{fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.hbmap .pt{fill:var(--k-f5efe3);stroke:var(--k-b9a687);stroke-width:1.5}.hbmap .pt.on{fill:var(--ac);stroke:var(--ac)}.hbmap .pt.an{fill:var(--k-e8dfcd);stroke:var(--k-c9b99c)}
.hbmap .lb{font:600 11px "Noto Naskh Arabic",serif;fill:var(--k-6f6352)}.hbmap .lb.an{fill:var(--k-a89b84);font-weight:500}
.hbmap .mt{fill:#ece3d2;stroke:var(--k-cdbb9c);stroke-width:1.5;stroke-linejoin:round}.hbmap .mtl{font:600 10px "Noto Naskh Arabic",serif;fill:#a08c6c}
.hbmap .sea{font:500 10px "Noto Naskh Arabic",serif;fill:#9fb3bf}
.hbmap .wv{fill:none;stroke:#bccbd3;stroke-width:1.2;stroke-linecap:round}
.hbmap .me circle{fill:var(--ac)}.hbmap .me .rg{fill:none;stroke:var(--ac);stroke-width:1.5;opacity:.5;transform-box:fill-box;transform-origin:center;animation:hbrg 1.8s infinite}
@keyframes hbrg{0%{transform:scale(.6);opacity:.7}100%{transform:scale(1.6);opacity:0}}
@media (max-height:640px){.hbh{font-size:25px}.hbp{font-size:17.5px;line-height:1.85}.hbin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
const P={med:[262,28,'المدينة',-8,4,'end'],mak:[252,146,'مكّة',-8,4,'end'],dhl:[236,50,'ذو الحليفة',-8,-6,'end'],mrs:[120,120,'المريسيع',0,16,'middle'],ghr:[168,110,'غُران',-8,4,'end'],usf:[200,128,'عُسفان',-8,4,'end'],sif:[48,70,'سِيف البحر',0,18,'middle']};
const PL={mak:[250,140,'مكّة',-8,4,'end'],usf:[60,28,'عُسفان',8,4,'start'],kgm:[160,70,'كُراع الغميم',8,4,'start'],thn:[76,104,'ثنيّة المرار',-8,4,'end'],hdb:[136,140,'الحديبية',0,16,'middle']};
const PT=c=>c.m==='l'?PL:P;
function mapSvg(c){const L=c.m==='l',PP=PT(c),R=c.r,ks=[...new Set((L?['mak']:['med','mak']).concat(c.ex||[],R))],d='M'+R.map(k=>PP[k][0]+' '+PP[k][1]).join(' L');
 return `<svg viewBox="0 0 300 160" aria-hidden="true">
 ${L?``:`<path class="wv" d="M14 40q6-4 12 0t12 0M10 76q6-4 12 0t12 0M16 112q6-4 12 0t12 0M12 146q6-4 12 0t12 0"/>
 <text class="sea" x="8" y="94" text-anchor="middle" transform="rotate(-90 8 94)">البحر الأحمر</text>`}
 <path class="rt" d="${d}"/><path class="dn" d="${d}"/>
 ${ks.map(k=>{const p=PP[k],i=R.indexOf(k);return `${p[2]||i<0?`<circle class="pt${i<0?' an':''}" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="${i<0?3:4}"/>`:''}${p[2]?`<text class="lb${i<0?' an':''}" x="${p[0]+p[3]}" y="${p[1]+p[4]}" text-anchor="${p[5]}">${p[2]}</text>`:''}`}).join('')}
 <g class="me"><circle class="rg" cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="5.5"/></g></svg>`}
function mapRun(box,c){const svg=box.querySelector('.hbmap svg');if(!svg)return;const dn=svg.querySelector('.dn'),me=svg.querySelector('.me'),T=dn.getTotalLength(),R=c.r,PP=PT(c);
 const cum=[0];for(let i=1;i<R.length;i++)cum.push(cum[i-1]+Math.hypot(PP[R[i]][0]-PP[R[i-1]][0],PP[R[i]][1]-PP[R[i-1]][1]));const sc=T/(cum[cum.length-1]||1);
 dn.style.strokeDasharray=T;
 const put=l=>{dn.style.strokeDashoffset=T-l;const q=dn.getPointAtLength(l);me.setAttribute('transform',`translate(${q.x} ${q.y})`);svg.querySelectorAll('.pt').forEach(e=>{const i=+e.dataset.i;if(i>=0)e.classList.toggle('on',cum[i]*sc<=l+0.5)})};
 put(0);if(matchMedia('(prefers-reduced-motion: reduce)').matches){put(T);return}
 const t0=performance.now()+350,D=Math.min(2600,1300+R.length*300);const step=t=>{if(!svg.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/D)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;put(T*e);if(u<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
const dateAt=i=>SC[i].d||'';
const aya=v=>`<p class="hbv">${v[3]?'…&nbsp;':''}${v[2]}${v[4]?'&nbsp;…':''}&nbsp;<span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('hudaybiya',gl(c)):gl(c).map(k=>`<div class="hbg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.hbbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-hbo="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["الخَبَط", "الخَبَط", "ما خُبط بالعصيّ ونُفض من ورق الشجر، تأكله الإبل", "لسان العرب لابن منظور، مادّة (خبط)"], ["ختن", "الخَتَن", "كلّ من كان من قِبَل المرأة، كالأب والأخ. وعند العامّة: خَتَن الرجل زوج ابنته", "النهاية لابن الأثير، مادّة (ختن)"], ["هودجها", "الهَودج", "مركبٌ من مراكب النساء", "لسان العرب لابن منظور، مادّة (هدج)"], ["استلبث", "استلبث", "أبطأ وتأخّر", "النهاية لابن الأثير، مادّة (لبث)"], ["القُرُب", "القِراب", "شبه الجِراب، يطرح فيه الراكب سيفه بغمده", "النهاية لابن الأثير، مادّة (قرب)"], ["الأحابيش", "الأحابيش", "حلفاء قريش من القبائل", "النهاية لابن الأثير، مادّة (حبش)"], ["خلأت", "خلأت الناقة", "بركت وحرنت من غير علّة", "النهاية لابن الأثير، مادّة (خلأ)"], ["ثَمَدٍ", "الثَّمَد", "الماء القليل", "النهاية لابن الأثير، مادّة (ثمد)"], ["كنانته", "الكِنانة", "جعبة السهام", "النهاية لابن الأثير، مادّة (كنن)"], ["يجيش", "يجيش", "يفور ماؤه ويرتفع", "النهاية لابن الأثير، مادّة (جيش)"], ["عيبة", "العَيبة", "وعاءٌ تُحفظ فيه الثياب، ثم قيل لموضع السرّ والأمانة: عيبة", "النهاية لابن الأثير، مادّة (عيب)"], ["العُوذ المطافيل", "العُوذ المطافيل", "العُوذ: النوق حديثات النِّتاج، والمطافيل: التي معها أطفالها. يريد أنّهم خرجوا بذوات الألبان ليتزوّدوا بألبانها، ولا يرجعوا حتى يمنعوه", "النهاية لابن الأثير، مادّة (عوذ)"], ["نهكتهم", "نهكتهم الحرب", "أضرّت بهم وأثّرت فيهم", "النهاية لابن الأثير، مادّة (نهك)"], ["البُدن", "البَدَنة", "تقع على الجمل والناقة والبقرة، وهي بالإبل أشبه، وسُمّيت بدنةً لعظمها وسمنها", "النهاية لابن الأثير، مادّة (بدن)"], ["المِغفر", "المِغفر", "ما يلبسه الدارع على رأسه من الزَّرد ونحوه", "النهاية لابن الأثير، مادّة (غفر)"], ["يُحِدّون", "أحدّ النظر", "حدّق فيه وأدامه", "لسان العرب لابن منظور، مادّة (حدد)"], ["يرسف", "الرَّسْف", "مشي المقيَّد، يتحامل برجله مع القيد", "النهاية لابن الأثير، مادّة (رسف)"], ["الدنيّة", "الدنيّة", "الخصلة المذمومة", "النهاية لابن الأثير، مادّة (دنأ)"], ["بغرزه", "الغَرز", "رِكاب كور الجمل إذا كان من جلدٍ أو خشب. واستمسك بغرزه: اتّبع قوله وفعله ولا تخالفه", "النهاية لابن الأثير، مادّة (غرز)"], ["مِسعَرُ حربٍ", "مِسعَر حرب", "المِسعر: ما تُحمى به النار من حديدٍ أو خشب. يصفه بالمبالغة في الحرب والنجدة", "النهاية لابن الأثير، مادّة (سعر)"], ["سِيف", "السِّيف", "ساحل البحر", "النهاية لابن الأثير، مادّة (سيف)"], ["أفلاذ", "أفلاذ كبدها", "الأفلاذ: القِطَع، أراد صميم قريشٍ ولُبابها وأشرافها", "النهاية لابن الأثير، مادّة (فلذ)"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.hbp,.hbhd,.hbq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='hbgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="hbp">${c.y}</p>`:''}${c.z?`<p class="hbp sm">${c.z}</p>`:''}${c.n?`<p class="hbnote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="hbh">${c.h}</h3><p class="hbp">${c.x}</p>${c.hd?`<p class="hbhd">«${c.hd}»</p>`:''}${c.st?`<div class="hbst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="hbp sm">تمرّ القصّة بخمسة أجزاء، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;

 if(c.k==='ch')return chCard(c.ci);
 if(c.k==='mv')return `${br}<span class="hbk">${c.t||'على الطريق'}</span><h3 class="hbh">${c.h}</h3><div class="hbmap">${mapSvg(c)}</div><p class="hbp">${c.x}</p>${c.y?`<p class="hbp sm">${c.y}</p>`:''}`;
 if(c.k==='p'){const a=ans[i];return `${br}<span class="hbk">توقّع</span><p class="hbq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="hbp">${c.x}</p>${c.hd?`<p class="hbhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="hbh">${c.h}</h3><p class="hbq">${c.q}</p><div class="hbord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-hbord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="hbh">${c.h}</h3><p class="hbp">من بعد قريظة إلى صلح الحديبية: خرج النبيّ ﷺ معتمرًا فصدّته قريش، فبايعه أصحابه تحت الشجرة، ثم كان الصلح الذي سمّاه الله فتحًا مبينًا.</p>
 <div class="hbstats"><div><b>١٤٠٠</b><span>مع النبيّ ﷺ في الحديبية</span></div><div><b>١٠</b><span>سنين بلا حرب</span></div><div><b>١٠٬٠٠٠</b><span>في فتح مكّة</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="hbnote">كلّ ما في هذه القصّة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص٢٩٣–٣١٨، بصياغتنا.</p>
 <div class="hbend"><button class="ghost" data-hbbag>افتح حقيبة الحديبية</button><button class="cta" data-hbagain>اقرأها من جديد ↺</button><button class="ghost" data-hbx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.hbhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.hbbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=chAt(cur);ov.querySelector('.hbpt').innerHTML=k<0?'':`${chIcon(k,'hbpti')}الجزء ${ar(k+1)} من ${ar(CH.length)} · ${CH[k][1]}`;ov.querySelectorAll('.hbseg i').forEach((el,j)=>{const a=CHI[j],b=chEnd(j);el.firstChild.style.width=(cur>=b||k<0&&cur>=SC.length-2?100:cur<a?0:(cur-a+1)/(b-a)*100)+'%';el.classList.toggle('cur',j===k)});ov.querySelector('.hbn').textContent=k<0?'':ar(cur-CHI[k]+1)+' من '+ar(chEnd(k)-CHI[k])}
 ov.querySelector('.hbd').textContent=dateAt(cur);

 const box=ov.querySelector('.hbc');box.innerHTML=`<div class="hbin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;
 if(!c.k)give(c);if(c.k==='mv')mapRun(box,c);bagCount();
 const nx=ov.querySelector('.hbnx'),pv=ov.querySelector('.hbpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.hbnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('hudaybiya',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='hbsheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة الحديبية"><h3>حقيبة الحديبية</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من الطريق إلى الحديبية'}</p>
 <div class="hbitems">${GK.map(k=>/*SHOWALL*/true?`<div class="hbitem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="hbitem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-hbshx>متابعة القراءة</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.hbsheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('hbgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.hbc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.hbsheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='hb';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','الحديبية');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="hbtop"><button class="x hbx" data-hbx aria-label="إغلاق">✕</button><span class="hbt">الحديبية<small class="hbpt"></small></span><button class="hbbagb" data-hbbag aria-label="حقيبة الحديبية">${BAGI}<span></span></button></div>
 <div class="hbw"><div class="hbmeta"><span class="hbd"></span><span class="hbn"></span></div><div class="hbseg">${CH.map(()=>'<i><b></b></i>').join('')}</div><div class="hbc" aria-live="polite"></div>
 <div class="hbnav"><button class="ghost hbpv" data-hbpv>→ السابق</button><button class="cta hbnx" data-hbnx>التالي ←</button></div><p class="hbhint"></p><button class="hbbk" data-hbx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.hbsheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.hbin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.hbin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.hbsheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,hbrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(hbrag){hbrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.hbsheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;hbrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>hbrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.hbsheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.hbc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.hbgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.hbsheet');
  if(sh){if(t.closest('[data-hbshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-hbx]'))return close();
  if(t.closest('[data-hbbag]'))return sheet();
  if(t.closest('[data-hbnx]'))return go(1);
  if(t.closest('[data-hbpv]'))return go(-1);
  if(t.closest('[data-hbagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-hbsrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-hbo]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.hbo;give(SC[cur]);dir='';draw();const b=ov.querySelector('.hbc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-hbord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.hbord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.hbc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 const at=document.querySelector('.scr [data-ahzab]')||document.querySelector('.scr [data-uhud]')||sub;
 at.insertAdjacentHTML('afterend',`<button class="hbban" data-hudaybiya><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 90V56"/><path d="M50 56c-26 0-36-18-27-32 6-10 19-12 27-4 8-8 21-6 27 4 9 14-1 32-27 32z"/><path d="M50 72l-12-8M50 66l10-8"/></svg><span><b>الحديبية</b><small>${s.done?'قرأتها كلّها · اقرأها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'من بني المصطلق إلى صلح الحديبية'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-hudaybiya]'))open()});
window.HUDAYBIYA={open,SC,G};
})();
;
/* ==== js/feat/059-seerah-makka.js ==== */
/*SEERAH-MAKKA*/(function(){
/* في مكّة: من «الرحيق المختوم» (تجربة)
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت)، ص٣٩–١٤٠، بصياغتنا.
   الخرائط رسمٌ توضيحيّ: لا تظهر فيها إلّا أماكن وتحرّكاتٌ يذكرها الكتاب، وفي بطاقات الانتقال وحدها.
   s: الصفحة في المطبوع، r: من يعزو إليه الكتابُ الخبرَ. pt: أوّل بطاقةٍ في قسم: [الاسم، جملة الربط].
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟].
   الشرح تحت الكلمات المنقّطة من معاجم اللغة، ويُذكر المعجم والمادّة. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqMakka',HOST='bs',BOOK='الرحيق المختوم';
const G={
 atan:{n:'أتان حليمة',w:'كانت أبطأ الركب، فرجعت تسبق الرَّكب كلّه',s:47,ic:'<path d="M22 62c0-12 10-20 26-20h16c8 0 12-8 12-14"/><path d="M76 28l6-12M70 26l2-12"/><path d="M76 28c4 4 6 10 2 14"/><path d="M26 60v24M38 62v22M60 62v22M70 58v26"/><path d="M22 62c-6 0-8 6-8 12"/>'},
 rida:{n:'الرداء',w:'وُضع فيه الحجر الأسود، فرفعه رؤساء القبائل معًا',s:52,ic:'<path d="M14 30h72v40H14z"/><path d="M14 30l-6-8M86 30l6-8M14 70l-6 8M86 70l6 8"/><ellipse cx="50" cy="50" rx="12" ry="9"/>'},
 dithar:{n:'الدِّثار',w:'«زمّلوني، زمّلوني»، فزمّلوه حتى ذهب عنه الرَّوع',s:57,ic:'<path d="M18 26c20-8 44-8 64 0v52c-20 8-44 8-64 0z"/><path d="M18 40c20-6 44-6 64 0M18 56c20-6 44-6 64 0"/><path d="M32 26v54M50 24v58M68 26v54"/>'},
 sahifa:{n:'صحيفة «طه»',w:'كانت عند فاطمة بنت الخطّاب، فقرأها عمر وقال: دلّوني على محمّد',s:91,ic:'<path d="M26 14h40l10 10v62H26z"/><path d="M66 14v10h10"/><path d="M36 40h30M36 50h30M36 60h22M36 70h26"/>'},
 qaws:{n:'قوس حمزة',w:'رجع بها من القنص، فدخل المسجد يقول: أتشتمه وأنا على دينه؟',s:89,ic:'<path d="M34 14c34 10 34 62 0 72"/><path d="M34 14v72"/><path d="M26 22l8-8 8 8M26 78l8 8 8-8"/>'},
 ard:{n:'«باسمك اللهمّ»',w:'أكلت الأَرَضة صحيفة الظلم كلّها إلّا ذكر الله',s:100,ic:'<path d="M22 18h56v64H22z"/><path d="M34 34h32"/><path d="M34 50c4-3 8 3 12 0M56 54c3 4 8 2 10 6M30 66c6 2 10-4 16 0M56 70h8"/><circle cx="62" cy="44" r="2"/><circle cx="40" cy="58" r="2"/>'},
 inab:{n:'قِطف العنب',w:'قدّمه عدّاس، فقال ﷺ: «باسم الله» ثم أكل',s:114,ic:'<path d="M50 12v12"/><path d="M50 18c8-6 18-4 22 2"/><circle cx="40" cy="34" r="8"/><circle cx="58" cy="34" r="8"/><circle cx="49" cy="48" r="8"/><circle cx="32" cy="48" r="7"/><circle cx="66" cy="48" r="7"/><circle cx="41" cy="62" r="8"/><circle cx="58" cy="62" r="8"/><circle cx="50" cy="76" r="8"/>'},
 sawt:{n:'سوط الطُّفيل',w:'دعا الطفيل أن يكون النور في غير وجهه، فتحوّل النور إلى سوطه',s:121,ic:'<path d="M24 86l30-40"/><path d="M54 46c10-14 20-22 30-24-6 10-8 22-18 28-6 4-12 0-12-4z"/><path d="M70 14l4 6M82 26l6 2M62 12l0 6"/>'}};
const GK=Object.keys(G);
const SC=[
 {pl:1,h:'في مكّة',x:'قبل أن يهاجر النبيّ ﷺ إلى المدينة عاش في مكّة: يتيمًا، ثم شابًّا أمينًا، ثم نبيًّا يدعو قومه نحو ثلاث عشرة سنة.',y:'وهذه القصّة من مولده ﷺ إلى الليلة التي بايعه فيها الأنصار عند العقبة.',s:[45,64]},
 {pt:['النسب والمولد','في بيتٍ من أشرف بيوت قريش وُلد ﷺ:'],h:'من بني هاشم',x:'هو محمّد بن عبد الله بن عبد المطّلب بن هاشم، من قريش. وكان جدّه الأعلى هاشم أوّل من أطعم الحجّاج الثريد، وأوّل من سنّ لقريش رحلتي الشتاء والصيف.',y:'ولذلك تُسمّى أسرته الأسرة الهاشميّة.',s:[39,40]},
 {h:'عبد المطّلب',x:'وكان جدّه عبد المطّلب سيّدًا في قومه. نذر إن رُزق عشرة أبناء يبلغون أن يمنعوه، لينحرنّ أحدهم عند الكعبة.',y:'فلمّا تمّوا عشرة أقرع بينهم، فخرج القِدح على عبد الله، أحبّ أولاده إليه.',s:[42,43]},
 {k:'p',q:'منعته قريش من ذبح عبد الله، واحتكموا إلى عرّافة. فبماذا فُدي؟',o:['بكبشٍ واحد','بمئةٍ من الإبل','بوزنه ذهبًا'],a:1,x:'أقرعوا بينه وبين عشرٍ من الإبل، يزيدونها عشرًا كلّما خرج القِدح عليه، حتى بلغت مئة، فخرج على الإبل فنُحرت.',y:'وصارت الدية مئةً من الإبل، وأقرّها الإسلام. ولهذا قال ﷺ: «أنا ابن الذبيحين»، يعني إسماعيل وأباه عبد الله.',s:[43,44]},
 {h:'عام الفيل',x:'وسار أبرهة الحبشيّ من اليمن بجيشٍ فيه الفيلة يريد هدم الكعبة. فلمّا بلغ وادي مُحسِّر بين المزدلفة ومنى برك الفيل، فلم يتقدّم.',y:'وأرسل الله عليهم طيرًا تحمل حجارةً صغارًا كالحِمّص، فهلكوا، وكان ذلك قبل مولده ﷺ بقليل.',s:42},
 {h:'آمنة',x:'وتزوّج عبد الله آمنة بنت وهب من بني زُهرة. ثم خرج إلى المدينة فمات بها شابًّا، فنشأ ابنه ﷺ يتيمًا.',s:44},
 {d:'ربيع الأوّل · عام الفيل',h:'المولد',x:'وُلد ﷺ بمكّة يوم الاثنين، في شهر ربيع الأوّل، عام الفيل.',y:'وسُئل ﷺ عن صوم يوم الاثنين فقال: «ذاك يومٌ وُلدتُ فيه».',s:45,r:'صحيح مسلم'},
 {pt:['في بني سعد','وكان من عادة العرب أن يسترضعوا أبناءهم في البادية:'],h:'سنةٌ شهباء',x:'قدمت نسوةٌ من بني سعد إلى مكّة يلتمسن الرُّضعاء، في سنةٍ شديدة الجدب. ومعهنّ حليمة السعديّة على أتانٍ ضعيفة، ومعها زوجها، ومعهما ناقةٌ مسنّة لا تدرّ قطرة.',y:'فكانت كلّ امرأةٍ تأبى أن تأخذ محمّدًا ﷺ إذا قيل لها إنّه يتيم.',s:46},
 {k:'p',q:'لم تجد حليمة رضيعًا غيره. فماذا فعلت؟',o:['رجعت إلى قومها بلا رضيع','قالت: والله لأذهبنّ إلى ذلك اليتيم فلآخذنّه','انتظرت حتى يأتيها رضيعٌ آخر'],a:1,x:'فأخذته، فما هو إلّا أن وضعته في حجرها حتى أقبل عليه ثدياها بما شاء من لبن، ودرّت الناقة المسنّة.',y:'فقال لها زوجها: تعلّمي والله يا حليمة، لقد أخذتِ نَسَمةً مباركة.',s:[46,47]},
 {h:'البركة',x:'وفي طريق العودة سبقت أتانُها الركب كلّه، حتى قالت صواحبها: يا ابنة أبي ذؤيب، أليست هذه أتانك التي كنتِ خرجتِ عليها؟',y:'وكانت غنمها في ديار بني سعد المجدبة تروح شِباعًا لُبّنًا.',g:'atan',s:47},
 {h:'شقّ الصدر',x:'وبقي ﷺ في بني سعد، وفي السنة الرابعة أو الخامسة من عمره أتاه جبريل وهو يلعب مع الغلمان، فشقّ عن قلبه، فاستخرج منه علقةً وقال: هذا حظّ الشيطان منك.',y:'ثم غسله في طستٍ من ذهبٍ بماء زمزم، وأعاده إلى مكانه. فخشيت عليه حليمة، فردّته إلى أمّه.',s:[47,48]},
 {pt:['اليتيم','رجع ﷺ إلى أمّه في مكّة:'],h:'إلى يثرب',x:'ولمّا بلغ ﷺ ستّ سنين خرجت به أمّه آمنة إلى يثرب، تزور قبر زوجها، ومعها خادمتها أمّ أيمن وجدّه عبد المطّلب، فأقامت شهرًا.',s:48},
 {k:'mv',h:'الأبواء',r:['mak','med','abw'],x:'ثم رجعت. فلمّا كانت بالأبواء، بين مكّة والمدينة، مرضت فماتت هناك.',y:'ورجع به جدّه عبد المطّلب إلى مكّة.',s:48},
 {h:'دعوا ابني',x:'وكان لعبد المطّلب فراشٌ في ظلّ الكعبة، لا يجلس عليه أحدٌ من بنيه إجلالًا له. فكان محمّد ﷺ يأتي فيجلس عليه، فيأخذه أعمامه ليؤخّروه.',hd:'دعوا ابني هذا، فوالله إنّ له لشأنًا',y:'كذلك كان يقول جدّه، ثم يجلسه معه ويمسح ظهره بيده.',s:48},
 {h:'إلى عمّه',x:'ومات عبد المطّلب وعمر النبيّ ﷺ ثماني سنين وشهران وعشرة أيّام، وأوصى بكفالته إلى عمّه أبي طالب.',y:'فقام به أبو طالب خير قيام، وقدّمه على أولاده، واستمرّ يحوطه أكثر من أربعين سنة.',s:48},
 {h:'يستسقي الغمام بوجهه',x:'وأصاب مكّة قحطٌ، فقالت قريش: يا أبا طالب، أقحط الوادي، فهلمّ فاستسقِ. فخرج ومعه الغلام، فألصق ظهره بالكعبة، وما في السماء قَزَعة.',y:'فأقبل السحاب من ههنا وههنا، وانفجر الوادي بالماء. وفي ذلك قال أبو طالب:',hd:'وأبيضَ يُستسقى الغمامُ بوجهه … ثِمالُ اليتامى عصمةٌ للأرامل',s:49},
 {d:'في الثانية عشرة',k:'mv',h:'إلى بُصرى',r:['mak','bsr'],x:'ولمّا بلغ ﷺ اثنتي عشرة سنة خرج به أبو طالب تاجرًا إلى الشام، حتى وصلوا إلى بُصرى.',s:49},
 {k:'p',q:'خرج إليهم راهبٌ يقال له بَحيرا، وأخذ بيد الغلام. فبماذا نصح أبا طالب؟',o:['أن يمضي به إلى الشام ليتعلّم','أن يردّه إلى مكّة خوفًا عليه','أن يتركه عنده في الدير'],a:1,x:'قال الراهب: هذا سيّد العالمين، هذا يبعثه الله رحمةً للعالمين. وذكر أنّه يعرفه بخاتم النبوّة، وأنّهم يجدونه في كتبهم.',y:'فبعثه عمّه مع بعض غلمانه إلى مكّة.',s:49},
 {pt:['شبابه','كبر الغلام في مكّة… وشهد أحداثها:'],d:'في الخامسة عشرة',h:'حرب الفِجار',x:'وفي الخامسة عشرة من عمره كانت حرب الفِجار بين قريشٍ وكنانة من جهة، وقيس عيلان من جهة. وسمّيت بذلك لأنّهم انتهكوا فيها حرمة الحرم والأشهر الحرم.',y:'وحضرها ﷺ، فكان يناول أعمامه النَّبل.',s:[49,50]},
 {h:'رجلٌ من زَبيد',x:'وقدم رجلٌ من زَبيد مكّة ببضاعة، فاشتراها منه العاص بن وائل وحبس عنه حقّه. فاستنجد الرجل بقبائل من قريش فلم يُعينوه.',y:'فصعد جبل أبي قُبيس، ونادى بأشعارٍ يصف فيها مظلمته.',s:50},
 {k:'p',q:'فاجتمعت بطونٌ من قريش في دار عبد الله بن جُدعان. فعلامَ تعاهدوا؟',o:['أن يقاتلوا قيس عيلان','ألّا يجدوا بمكّة مظلومًا إلّا قاموا معه حتى تُردّ مظلمته','أن يتقاسموا تجارة الشام'],a:1,x:'فقاموا إلى العاص بن وائل، فانتزعوا منه حقّ الزَّبيديّ. وسُمّي حلف الفضول، وشهده ﷺ، وقال بعد أن بُعث:',hd:'لقد شهدتُ في دار عبد الله بن جدعان حلفًا ما أحبّ أنّ لي به حُمر النَّعم، ولو أُدعى به في الإسلام لأجبت',s:50},
 {h:'راعي الغنم',x:'ولم يكن له ﷺ عملٌ معيّن في أوّل شبابه، غير أنّه كان يرعى الغنم: رعاها في بني سعد، ثم في مكّة لأهلها على قراريط.',s:50},
 {d:'في الخامسة والعشرين',h:'تجارة خديجة',x:'وكانت خديجة بنت خويلد امرأةً تاجرةً ذات شرفٍ ومال. فلمّا بلغها صدق حديثه وعظم أمانته، عرضت عليه أن يخرج في مالها إلى الشام، ومعه غلامها ميسرة.',y:'فرأت في مالها من الأمانة والبركة ما لم ترَ قبل ذلك، وأخبرها ميسرة بما رأى منه من كريم الشمائل.',s:51},
 {k:'p',q:'وكان السادة يخطبونها فتأبى. فماذا صنعت لمّا رأت من أمره ما رأت؟',o:['أرسلت إليه صديقتها نفيسة بنت مُنية','زادت في أجره','بعثته في تجارةٍ إلى اليمن'],a:0,x:'ففاتحته نفيسة أن يتزوّج خديجة، فرضي، وكلّم أعمامه، فخطبوها من عمّها، وتمّ الزواج بعد رجوعه من الشام بشهرين.',y:'وكان صداقها عشرين بَكرة، وهي يومئذٍ ابنة أربعين سنة، وكانت أوّل امرأةٍ تزوّجها، ولم يتزوّج عليها حتى ماتت.',s:51},
 {h:'أولاده',x:'وكلّ أولاده ﷺ منها إلّا إبراهيم: القاسم، وبه كان يُكنّى، وزينب، ورقيّة، وأمّ كلثوم، وفاطمة، وعبد الله.',y:'ومات بنوه كلّهم صغارًا، وأمّا البنات فأدركن الإسلام فأسلمن وهاجرن.',s:51},
 {d:'في الخامسة والثلاثين',h:'السيل',x:'وكانت الكعبة رَضْمًا فوق القامة، بلا سقف. ثم جاء مكّة سيلٌ عظيمٌ أوهى بناءها، فعزمت قريش على تجديده.',y:'واتّفقوا ألّا يُدخلوا فيه إلّا مالًا طيّبًا: لا مهر بغيٍّ، ولا بيع ربا، ولا مظلمة أحد.',s:52},
 {k:'p',q:'فلمّا بلغ البناء موضع الحجر الأسود اختلفوا: من يضعه؟ وكادت تقع حرب. فبماذا رضوا؟',o:['أن يقترعوا بالقداح','أن يحكم بينهم أوّل داخلٍ من باب المسجد','أن يضعه أكبرهم سنًّا'],a:1,x:'واستمرّ النزاع أربع ليالٍ أو خمسًا، ثم اقترح ذلك أبو أميّة بن المغيرة. وشاء الله أن يكون أوّل الداخلين رسول الله ﷺ، فلمّا رأوه هتفوا:',hd:'هذا الأمين، رضيناه، هذا محمّد',s:52},
 {h:'الرداء',x:'فطلب ﷺ رداءً، فوضع الحجر وسطه، وطلب من رؤساء القبائل أن يمسكوا جميعًا بأطرافه، فرفعوه.',y:'فلمّا أوصلوه إلى موضعه أخذه بيده فوضعه في مكانه. وكان حلًّا رضي به القوم جميعًا.',g:'rida',s:52},
 {h:'الأمين',x:'وكان ﷺ قبل النبوّة ممتازًا في قومه بكريم الخلق: أصدقهم حديثًا، وأعظمهم أمانة، وأعفّهم نفسًا، حتى سمّاه قومه «الأمين».',y:'وكان يكره عبادة الأوثان، فلم يحضر لها عيدًا، ولم يأكل ممّا ذُبح لها.',s:[53,54]},
 {pt:['غار حراء','وكلّما قرب الأربعون… حُبّب إليه الخلاء:'],k:'mv',m:'l',h:'إلى غار حراء',r:['kab','hra'],x:'فكان يأخذ السويق والماء، ويذهب إلى غار حراء في جبل النور، على نحو ميلين من مكّة، فيقيم فيه شهر رمضان يتعبّد ويتفكّر.',y:'والغار صغير: طوله أربعة أذرع، وعرضه ذراعٌ وثلاثة أرباع.',s:55},
 {h:'الرؤيا الصادقة',x:'ولمّا تكامل له أربعون سنة بدأت علامات النبوّة، فكان لا يرى رؤيا إلّا جاءت مثل فلق الصبح. وبقي على ذلك ستّة أشهر.',s:[55,56]},
 {d:'رمضان · ١٠ أغسطس ٦١٠م',k:'p',q:'جاءه المَلَك في الغار فقال: «اقرأ». فبماذا أجاب ﷺ؟',o:['«ما أنا بقارئ»','«ماذا أقرأ؟»','سكت ولم يُجب'],a:0,x:'فأخذه فغطّه حتى بلغ منه الجَهد، ثم أرسله فقال: «اقرأ»، فقال: «ما أنا بقارئ»، ثلاث مرّات. ثم قال:',v:['العلق',5,`ٱقۡرَأۡ بِٱسۡمِ رَبِّكَ ٱلَّذِي خَلَقَ <span class="mn">﴿١﴾</span> خَلَقَ ٱلۡإِنسَٰنَ مِنۡ عَلَقٍ <span class="mn">﴿٢﴾</span> ٱقۡرَأۡ وَرَبُّكَ ٱلۡأَكۡرَمُ <span class="mn">﴿٣﴾</span> ٱلَّذِي عَلَّمَ بِٱلۡقَلَمِ <span class="mn">﴿٤﴾</span> عَلَّمَ ٱلۡإِنسَٰنَ مَا لَمۡ يَعۡلَمۡ`,0,0],z:'وكان ذلك في شهر رمضان، يوم الاثنين.',s:[56,57]},
 {h:'زمّلوني',x:'فرجع بها رسول الله ﷺ يرجف فؤاده، فدخل على خديجة فقال: «زمّلوني، زمّلوني»، فزمّلوه حتى ذهب عنه الرَّوع، وقال: «لقد خشيتُ على نفسي».',g:'dithar',s:57},
 {k:'p',q:'فماذا قالت له خديجة؟',o:['«ارجع إلى الغار حتى يعود إليك»','«لعلّه حلم، فنَم»','«كلّا، والله ما يخزيك الله أبدًا»'],a:2,x:'وأتمّت: إنّك لتصل الرحم، وتحمل الكَلّ، وتُكسب المعدوم، وتقري الضيف، وتُعين على نوائب الحقّ.',s:57},
 {h:'ورقة بن نوفل',x:'ثم انطلقت به إلى ابن عمّها ورقة بن نوفل، وكان قد تنصّر في الجاهليّة، وكان شيخًا كبيرًا قد عمي. فأخبره ﷺ خبر ما رأى.',hd:'هذا الناموس الذي نزّله الله على موسى، يا ليتني فيها جَذَعًا، ليتني أكون حيًّا إذ يُخرجك قومك',y:'فقال ﷺ: «أوَمُخرجيّ هم؟» قال: نعم، لم يأتِ رجلٌ قطّ بمثل ما جئتَ به إلّا عُودي.',s:57},
 {h:'فترة الوحي',x:'ثم لم يلبث ورقة أن توفّي، وفتر الوحي أيّامًا. وكان في ذلك حكمة: أن يذهب عنه الرَّوع، ويشتدّ شوقه إلى عودة الوحي.',s:[57,59]},
 {h:'يا أيّها المدّثّر',x:'ثم بينما هو يمشي سمع صوتًا من السماء، فرفع بصره فإذا المَلَك الذي جاءه بحراء قاعدٌ على كرسيٍّ بين السماء والأرض. فرجع فقال: «زمّلوني، زمّلوني»، فأنزل الله:',v:['المدثر',5,`يَـٰٓأَيُّهَا ٱلۡمُدَّثِّرُ <span class="mn">﴿١﴾</span> قُمۡ فَأَنذِرۡ <span class="mn">﴿٢﴾</span> وَرَبَّكَ فَكَبِّرۡ <span class="mn">﴿٣﴾</span> وَثِيَابَكَ فَطَهِّرۡ <span class="mn">﴿٤﴾</span> وَٱلرُّجۡزَ فَٱهۡجُرۡ`,0,0],y:'ثم حمي الوحي وتتابع.',s:59},
 {k:'p',q:'في هذه الآيات أوّل أمرٍ له ﷺ بالعمل. فما هو؟',o:['أن يعتزل قومه','أن يقوم فينذر الناس','أن يهاجر من مكّة'],a:1,x:'فقام ﷺ يدعو إلى الله، وبقي قائمًا أكثر من عشرين سنة، لم يسترح ولم يسكن.',s:[61,63]},
 {pt:['الدعوة سرًّا','كانت مكّة مركز الأصنام… فبدأ ﷺ بمن يثق بهم:'],h:'ثلاث سنين',x:'كانت مكّة مركز دين العرب، وفيها سدنة الكعبة والقائمون على الأوثان. فكان من الحكمة أن تبدأ الدعوة سرًّا.',st:['٣','سنواتٍ من الدعوة سرًّا'],s:[64,65]},
 {k:'p',q:'من صديقه ﷺ الذي أسلم في أوّل يومٍ من الدعوة؟',o:['عمر بن الخطّاب','أبو بكر الصدّيق','حمزة بن عبد المطّلب'],a:1,x:'وأسلم في أوّل يوم: خديجة، ومولاه زيد بن حارثة، وابن عمّه عليّ بن أبي طالب، وكان صبيًّا في كفالته، وصديقه أبو بكر.',s:65},
 {h:'صاحبٌ يدعو',x:'وكان أبو بكر رجلًا مألفًا محبّبًا سهلًا، يأتيه قومه لعلمه وتجارته وحسن مجالسته. فجعل يدعو من يثق به.',y:'فأسلم بدعوته عثمان بن عفّان، والزبير بن العوّام، وعبد الرحمن بن عوف، وسعد بن أبي وقّاص، وطلحة بن عبيد الله.',s:[65,66]},
 {h:'الرعيل الأوّل',x:'ثم أسلم بلال، وأبو عبيدة بن الجرّاح، والأرقم بن أبي الأرقم، وعثمان بن مظعون، وسعيد بن زيد وامرأته فاطمة بنت الخطّاب، وخبّاب بن الأرتّ، وعبد الله بن مسعود، وغيرهم.',st:['٤٠+','نفسًا أسلموا سرًّا كما عدّهم ابن هشام'],s:66},
 {h:'في الشِّعاب',x:'وأتاه جبريل فعلّمه الوضوء. وكان المسلمون إذا حضرت الصلاة ذهبوا إلى الشِّعاب، فاستخفوا من قومهم.',y:'ورأى أبو طالب النبيّ ﷺ وعليًّا يصلّيان مرّة، فكلّمهما، ثم أمرهما بالثبات.',s:67},
 {pt:['الجهر بالدعوة','ومضت ثلاث سنين… ثم نزل الأمر:'],h:'الأقربون',v:['الشعراء',214,`وَأَنذِرۡ عَشِيرَتَكَ ٱلۡأَقۡرَبِينَ`,0,0],x:'فجمع ﷺ بني هاشم وبني المطّلب، نحو خمسةٍ وأربعين رجلًا. فبادره أبو لهب بكلامٍ غليظ، فسكت ﷺ ولم يتكلّم في ذلك المجلس.',s:68},
 {k:'p',q:'ثم جمعهم مرّةً ثانية، فدعاهم إلى الله. فماذا قال أبو طالب؟',o:['«فامضِ لما أُمرت به، فوالله لا أزال أحوطك وأمنعك»','«اترك هذا الأمر يا ابن أخي»','«أنا أوّل من يؤمن بك»'],a:0,x:'وأتمّ: غير أنّ نفسي لا تطاوعني على فراق دين عبد المطّلب. فقال أبو لهب: خذوا على يديه قبل أن يأخذ غيركم، فقال أبو طالب: والله لنمنعه ما بقينا.',s:69},
 {k:'mv',m:'l',h:'على الصفا',r:['kab','sfa'],x:'وصعد ﷺ يومًا على جبل الصفا، فنادى: «يا صباحاه»، يا بني فِهر، يا بني عديّ… حتى اجتمعت بطون قريش.',s:69},
 {k:'p',q:'قال: «أرأيتكم لو أخبرتكم أنّ خيلًا بالوادي تريد أن تُغير عليكم، أكنتم مصدّقيّ؟» فبماذا أجابوا؟',o:['«ما جرّبنا عليك إلّا صدقًا»','«لا نصدّقك حتى نرى»','سكتوا'],a:0,x:'قال: «فإنّي نذيرٌ لكم بين يدي عذابٍ شديد». فقال أبو لهب: تبًّا لك سائر اليوم، ألهذا جمعتنا؟ فنزلت:',v:['المسد',1,`تَبَّتۡ يَدَآ أَبِي لَهَبࣲ وَتَبَّ`,0,0],s:69},
 {h:'فاصدع',v:['الحجر',94,`فَٱصۡدَعۡ بِمَا تُؤۡمَرُ وَأَعۡرِضۡ عَنِ ٱلۡمُشۡرِكِينَ`,0,0],x:'فجهر ﷺ بدعوته، وعاب الأصنام وبيّن أنّها لا تنفع ولا تضرّ. فانفجرت مكّة غضبًا، إذ عرفوا أنّ الإيمان به يعني ترك سيادتهم على الناس باسم الدين.',s:70},
 {h:'إلى أبي طالب',x:'فمشى رجالٌ من أشراف قريش إلى أبي طالب، فقالوا: إنّ ابن أخيك قد سبّ آلهتنا وعاب ديننا، فإمّا أن تكفّه عنّا، وإمّا أن تخلّي بيننا وبينه.',y:'فقال لهم قولًا رقيقًا، وردّهم ردًّا جميلًا، ومضى رسول الله ﷺ على ما هو عليه.',s:71},
 {d:'قُبيل موسم الحجّ',h:'كلمةٌ واحدة',x:'وقرب موسم الحجّ، فاجتمعت قريش إلى الوليد بن المغيرة يتّفقون على كلمةٍ يقولونها للعرب عنه ﷺ. قالوا: نقول كاهن، مجنون، شاعر…',y:'فردّ الوليد كلّ ذلك: ما هو بزمزمة الكاهن، ولا بخَنق المجنون، وقد عرفنا الشعر كلّه فما هو بالشعر.',s:71},
 {k:'p',q:'فإلى أيّ كلمةٍ انتهى الوليد بعد طول تفكير؟',o:['«شاعر»','«ساحر، جاء بقولٍ يفرّق بين المرء وأبيه وأخيه وزوجته وعشيرته»','«مجنون»'],a:1,x:'وقال قبلها: والله إنّ لقوله لحلاوة، وما أنتم بقائلين من هذا شيئًا إلّا عُرف أنّه باطل. فجلسوا بطرق الناس في الموسم، لا يمرّ بهم أحدٌ إلّا حذّروه.',y:'فخرج العرب من الموسم وقد انتشر ذكره ﷺ في بلادهم كلّها.',s:[71,72]},
 {pt:['الأذى والمساومة','لم تنجح الكلمة… فجرّبوا طرقًا أخرى:'],h:'أساليب شتّى',x:'فجرّبت قريش السخرية والاستهزاء، وتشويه تعاليمه، ومعارضة القرآن بأساطير الأوّلين، حتى كان النضر بن الحارث يقصّ على الناس أخبار ملوك فارس ليصرفهم عنه.',s:[72,74]},
 {k:'p',q:'ثم عرضوا عليه وهو يطوف بالكعبة عرضًا وسطًا. فما هو؟',o:['أن يترك مكّة ويعطوه مالًا','أن يعبدوا ما يعبد، ويعبد ما يعبدون','أن يسكت ويتركوا أصحابه'],a:1,x:'قالوا: فإن كان الذي تعبد خيرًا كنّا قد أخذنا بحظّنا منه، وإن كان ما نعبد خيرًا كنتَ قد أخذتَ بحظّك منه. فأنزل الله:',v:['الكافرون',2,`قُلۡ يَـٰٓأَيُّهَا ٱلۡكَٰفِرُونَ <span class="mn">﴿١﴾</span> لَآ أَعۡبُدُ مَا تَعۡبُدُونَ`,0,1],s:74},
 {h:'أمّ جميل',x:'وكان أبو لهب جاره، وامرأته أمّ جميل تؤذيه. فلمّا نزل فيهما القرآن جاءت إلى الكعبة وفي يدها حجر، والنبيّ ﷺ جالسٌ مع أبي بكر.',y:'فأخذ الله ببصرها عنه، فلم ترَ إلّا أبا بكر، فقالت: أين صاحبك؟ ثم انصرفت. فقال ﷺ: «ما رأتني، لقد أخذ الله ببصرها عنّي».',s:[75,76]},
 {h:'وهو ساجد',x:'وصلّى ﷺ عند الكعبة، فألقى عليه بعضهم أذًى وهو ساجد، وجعلوا يضحكون، فلم يرفع رأسه حتى جاءت ابنته فاطمة فأزاحته عن ظهره.',s:[76,77]},
 {h:'أحدٌ أحد',x:'وكان بلالٌ مولًى لأميّة بن خلف، فكان أميّة يعذّبه في حرّ مكّة ليترك دينه. فلا يقول بلالٌ إلّا:',hd:'أحدٌ، أحد',y:'حتى مرّ به أبو بكر يومًا فاشتراه وأعتقه.',s:[78,79]},
 {h:'صبرًا آل ياسر',x:'وكان عمّار بن ياسر وأبوه وأمّه سُميّة يُعذَّبون في الله. فمرّ بهم النبيّ ﷺ فقال:',hd:'صبرًا آل ياسر، فإنّ موعدكم الجنّة',y:'ومات ياسرٌ في العذاب، وقُتلت سميّة، فكانت أوّل شهيدةٍ في الإسلام.',s:79},
 {h:'أبو بكر يُعتق',x:'واشترى أبو بكر عددًا من المستضعفين الذين يُعذَّبون، فأعتقهم، منهم بلال وعامر بن فُهيرة.',s:80},
 {d:'السنة ٥ من النبوّة',k:'mv',m:'l',h:'دار الأرقم',r:['kab','arq'],x:'واتّخذ ﷺ دار الأرقم بن أبي الأرقم على الصفا مركزًا لدعوته واجتماعه بالمسلمين، وكانت بعيدةً عن أعين الطغاة ومجالسهم.',s:80},
 {pt:['إلى الحبشة','اشتدّ الأذى في السنة الخامسة… وكان وراء البحر ملكٌ عادل:'],h:'النجاشي',x:'علم ﷺ أنّ أَصحمة النجاشيّ ملك الحبشة ملكٌ عادل لا يُظلم عنده أحد، فأمر المسلمين أن يهاجروا إليه فرارًا بدينهم.',v:['الزمر',10,`قُلۡ يَٰعِبَادِ ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ رَبَّكُمۡۚ لِلَّذِينَ أَحۡسَنُواْ فِي هَٰذِهِ ٱلدُّنۡيَا حَسَنَةࣱۗ وَأَرۡضُ ٱللَّهِ وَٰسِعَةٌۗ إِنَّمَا يُوَفَّى ٱلصَّـٰبِرُونَ أَجۡرَهُم بِغَيۡرِ حِسَابࣲ`,0,0],s:81},
 {d:'رجب ٥ من النبوّة',k:'mv',h:'الهجرة الأولى',r:['mak','shu','hab'],x:'فخرج أوّل فوجٍ تسلّلًا في ظلمة الليل: اثنا عشر رجلًا وأربع نسوة، فيهم عثمان بن عفّان ومعه زوجته رقيّة بنت رسول الله ﷺ.',y:'فبلغوا ميناء الشُّعيبة، فوجدوا سفينتين حملتاهم إلى الحبشة. وخرجت قريش في أثرهم، فلمّا بلغت الشاطئ كانوا قد أبحروا.',s:[81,82]},
 {h:'سورة النجم',x:'وفي رمضان من السنة نفسها قرأ ﷺ سورة النجم في جمعٍ كبيرٍ من قريش عند الكعبة. فلمّا بلغ آخرها:',v:['النجم',62,`فَٱسۡجُدُواْۤ لِلَّهِۤ وَٱعۡبُدُواْ۩`,0,0],y:'ثم سجد، فلم يتمالك أحدٌ ممّن حضر نفسه حتى خرّ ساجدًا.',s:82},
 {h:'الهجرة الثانية',x:'واشتدّ البلاء بعد ذلك، فأشار ﷺ على أصحابه بالهجرة إلى الحبشة مرّةً أخرى. وتيقّظت لها قريش هذه المرّة، لكنّ المسلمين كانوا أسرع.',st:['٨٣','رجلًا، ومعهم ١٨ أو ١٩ امرأة'],s:83},
 {h:'هدايا قريش',x:'فأرسلت قريش عمرو بن العاص وعبد الله بن أبي ربيعة، قبل أن يُسلما، بهدايا إلى النجاشي وبطارقته، يطلبان أن يسلّم إليهما المهاجرين.',y:'وقالت البطارقة: صدقا أيّها الملك، فأسلمهم إليهما.',s:83},
 {k:'p',q:'فماذا صنع النجاشي؟',o:['أسلمهم إليهما','طردهم من بلاده','أبى حتى يسمع من المسلمين أنفسهم'],a:2,x:'فأرسل إليهم، فحضروا، وقد اتّفقوا على الصدق كائنًا ما كان. وكان المتكلّم عنهم جعفر بن أبي طالب.',s:[83,84]},
 {h:'كلام جعفر',x:'قال جعفر: أيّها الملك، كنّا قومًا أهل جاهليّة، نعبد الأصنام، ونقطع الأرحام، ونسيء الجوار، ويأكل القويّ منّا الضعيف.',y:'حتى بعث الله إلينا رسولًا منّا، نعرف نسبه وصدقه وأمانته، فدعانا إلى الله لنوحّده ونعبده، وأمرنا بصدق الحديث وأداء الأمانة وصلة الرحم.',s:84},
 {k:'p',q:'سأله النجاشي: هل معك ممّا جاء به عن الله من شيء؟ فماذا قرأ جعفر؟',o:['صدرًا من سورة مريم','سورة الفاتحة','آية الكرسيّ'],a:0,x:'فبكى النجاشي حتى ابتلّت لحيته، وبكى أساقفته، ثم قال: إنّ هذا والذي جاء به عيسى ليخرج من مِشكاةٍ واحدة.',y:'وردّ على الرسولين هداياهما، وقال للمسلمين: اذهبوا فأنتم آمنون بأرضي.',s:[84,85]},
 {pt:['حمزة وعمر','خابت قريش في الحبشة… فرجعت إلى أبي طالب:'],h:'لو وضعوا الشمس',x:'جاء سادات قريش إلى أبي طالب يهدّدونه: إمّا أن يكفّ ابن أخيه، وإمّا أن ينازلوه. فقال أبو طالب للنبيّ ﷺ: أبقِ عليّ وعلى نفسك.',hd:'يا عمّ، والله لو وضعوا الشمس في يميني والقمر في يساري على أن أترك هذا الأمر، حتى يُظهره الله أو أهلك فيه، ما تركته',y:'فقال أبو طالب: اذهب يا ابن أخي فقل ما أحببت، فوالله لا أُسلمك لشيءٍ أبدًا.',s:[85,86]},
 {k:'p',q:'ثم جاؤوه بعُمارة بن الوليد، أجمل فتى في قريش، ليتّخذه ولدًا ويسلّمهم ابن أخيه. فبماذا ردّ أبو طالب؟',o:['قال: أمهلوني أيّامًا','قال: أتعطوني ابنكم أغذوه لكم، وأعطيكم ابني تقتلونه؟','قَبِل ثم ندم'],a:1,x:'وقال: هذا والله ما لا يكون أبدًا.',s:86},
 {h:'الحجر',x:'وقال أبو جهل لقريش: إنّي أعاهد الله لأجلسنّ له بحجر، فإذا سجد ضربته به. فلمّا سجد ﷺ أقبل نحوه، ثم رجع منهزمًا قد تغيّر لونه، حتى قذف الحجر من يده.',y:'قال: عرض لي دونه فحلٌ من الإبل ما رأيتُ مثله قطّ، همّ بي أن يأكلني. فقال ﷺ: «ذلك جبريل، لو دنا لأخذه».',s:[87,88]},
 {h:'أتقتلون رجلًا؟',x:'وجاء الصريخ إلى أبي بكر: أدرك صاحبك. فخرج وهو يدفعهم عن النبيّ ﷺ ويقول:',hd:'أتقتلون رجلًا أن يقول: ربّيَ الله؟',y:'فتركوه وأقبلوا على أبي بكر.',s:[88,89]},
 {d:'ذو الحجّة ٦ من النبوّة',h:'عند الصفا',x:'ومرّ أبو جهل يومًا بالنبيّ ﷺ عند الصفا فآذاه وشتمه، والنبيّ ﷺ ساكتٌ لا يكلّمه. ورأت ذلك مولاةٌ لعبد الله بن جدعان.',y:'وأقبل حمزة بن عبد المطّلب من الصيد متوشّحًا قوسه، فأخبرته بما رأت.',s:89},
 {k:'p',q:'فغضب حمزة، ودخل المسجد حتى قام على رأس أبي جهل. فماذا قال؟',o:['«تشتم ابن أخي وأنا على دينه؟»','«لا تعد إلى هذا أبدًا»','«سأشكوك إلى قريش»'],a:0,g:'qaws',x:'ثم ضربه بالقوس. فثار رجالٌ من بني مخزوم، فقال أبو جهل: دعوا أبا عُمارة، فإنّي سببتُ ابن أخيه سبًّا قبيحًا.',y:'وكان إسلام حمزة أوّل الأمر غضبةً لابن أخيه، ثم شرح الله صدره، فاعتزّ به المسلمون.',s:89},
 {h:'إحدى الدعوتين',x:'وكان ﷺ قد دعا:',hd:'اللهمّ أعزّ الإسلام بأحبّ الرجلين إليك: بعمر بن الخطّاب أو بأبي جهل بن هشام',y:'فكان أحبّهما إلى الله عمر. وكان عمر شديدًا على المسلمين، لكنّه سمع ليلةً النبيّ ﷺ يقرأ سورة الحاقّة عند الكعبة، فقال في نفسه: شاعر، فقرأ:',v:['الحاقة',41,`إِنَّهُۥ لَقَوۡلُ رَسُولࣲ كَرِيمࣲ <span class="mn">﴿٤٠﴾</span> وَمَا هُوَ بِقَوۡلِ شَاعِرࣲۚ قَلِيلࣰا مَّا تُؤۡمِنُونَ`,0,0],s:90},
 {h:'متوشّحًا سيفه',x:'وكان ذلك أوّل ما وقع الإسلام في قلبه، لكنّه بقي على عداوته. ثم خرج يومًا متوشّحًا سيفه يريد النبيّ ﷺ.',s:91},
 {k:'p',q:'فلقيه رجلٌ فقال: أين تعمد يا عمر؟ قال: أريد محمّدًا. فبماذا صرفه الرجل؟',o:['أخبره أنّ بني هاشم ينتظرونه','قال: ألا أدلّك على العجب؟ إنّ أختك وزوجها قد أسلما','قال: إنّ محمّدًا قد خرج من مكّة'],a:1,x:'فمشى عمر غاضبًا حتى أتى بيت أخته فاطمة وزوجها.',s:91},
 {h:'في بيت أخته',x:'وكان عندهما خبّاب بن الأرتّ يقرئهما سورة طه من صحيفة. فلمّا سمعوا حسّه توارى خبّاب، وأخفت فاطمة الصحيفة.',y:'فاشتدّ عمر عليهما حتى أصاب أخته، فقالت: يا عمر، إن كان الحقّ في غير دينك، أشهد أن لا إله إلّا الله وأنّ محمّدًا رسول الله.',s:91},
 {h:'أسماءٌ طيّبة',x:'فلمّا رأى ما بأخته ندم واستحيا، وطلب الصحيفة. فاغتسل ثم قرأ: «بسم الله الرحمن الرحيم» فقال: أسماءٌ طيّبةٌ طاهرة. ثم قرأ حتى بلغ:',v:['طه',14,`إِنَّنِيٓ أَنَا ٱللَّهُ لَآ إِلَٰهَ إِلَّآ أَنَا۠ فَٱعۡبُدۡنِي وَأَقِمِ ٱلصَّلَوٰةَ لِذِكۡرِيٓ`,0,0],y:'فقال: ما أحسن هذا الكلام وأكرمه! دلّوني على محمّد.',g:'sahifa',s:91},
 {h:'دار الأرقم',x:'فأتى الدار التي عند الصفا، فضرب الباب. فقال حمزة: افتحوا له، فإن جاء يريد خيرًا بذلناه له. فخرج إليه ﷺ فأخذ بمجامع ثوبه.',y:'فقال عمر: أشهد أن لا إله إلّا الله، وأنّك رسول الله. فكبّر أهل الدار تكبيرةً سمعها أهل المسجد.',s:92},
 {k:'p',q:'قال عمر: يا رسول الله، ألسنا على الحقّ؟ قال: «بلى». فماذا اقترح عمر؟',o:['أن يهاجروا كلّهم إلى الحبشة','أن يخرجوا ظاهرين إلى المسجد','أن يقاتلوا قريشًا'],a:1,x:'قال: ففيمَ الاختفاء؟ فخرجوا في صفّين، حمزة في أحدهما وعمر في الآخر، حتى دخلوا المسجد. فنظرت قريش إليهما فأصابتهم كآبة. فسمّاه ﷺ يومئذٍ «الفاروق».',y:'قال ابن مسعود: ما كنّا نقدر أن نصلّي عند الكعبة حتى أسلم عمر.',s:93},
 {h:'عُتبة',x:'وقام عتبة بن ربيعة، وكان سيّدًا، إلى النبيّ ﷺ يعرض عليه: إن كنت تريد مالًا جمعنا لك من أموالنا، وإن كنت تريد شرفًا سوّدناك علينا، وإن كنت تريد مُلكًا ملّكناك.',y:'فلمّا فرغ قال ﷺ: «أقد فرغتَ يا أبا الوليد؟ فاسمع منّي». وقرأ عليه أوّل سورة فصّلت.',s:[94,95]},
 {k:'p',q:'فرجع عتبة إلى قريش. فماذا قال لهم؟',o:['«ما هو إلّا شاعر»','«سمعتُ قولًا والله ما سمعتُ مثله قطّ… خلّوا بين هذا الرجل وبين ما هو فيه»','«قد قبل بعض ما عرضتُ عليه»'],a:1,x:'وقال: والله ما هو بالشعر ولا بالسحر ولا بالكهانة. فقالوا: سحرك والله يا أبا الوليد بلسانه.',s:95},
 {pt:['الحصار وعام الحزن','أسلم حمزة وعمر، وأبى ﷺ كلّ عرض… فاشتدّ قرار قريش:'],h:'أبو طالب يجمع قومه',x:'وخاف أبو طالب على ابن أخيه، فجمع بني هاشم وبني المطّلب ودعاهم إلى حمايته، فأجابوه مسلمهم وكافرهم، إلّا أبا لهب فإنّه كان مع قريش.',s:[95,96]},
 {d:'المحرّم ٧ من النبوّة',h:'صحيفة الظلم',x:'فاجتمعت قريش في خَيف بني كنانة، وتحالفوا على بني هاشم وبني المطّلب: ألّا يناكحوهم، ولا يبايعوهم، ولا يجالسوهم، ولا يكلّموهم، حتى يُسلموا إليهم رسول الله ﷺ.',y:'وكتبوا ذلك في صحيفةٍ علّقوها في جوف الكعبة.',s:97},
 {k:'mv',m:'l',h:'شِعب أبي طالب',r:['kab','shb'],x:'فانحاز بنو هاشم وبنو المطّلب، مسلمهم وكافرهم إلّا أبا لهب، إلى شِعب أبي طالب، ليلة هلال المحرّم من السنة السابعة.',st:['٣','سنوات من الحصار'],s:97},
 {h:'في الشِّعب',x:'وقُطع عنهم الطعام حتى أكلوا أوراق الشجر والجلود، وكان يُسمع صوت النساء والصبيان يبكون من الجوع.',y:'وكان حكيم بن حِزام يحمل القمح سرًّا إلى عمّته خديجة. وكان أبو طالب إذا أخذ الناس مضاجعهم أمر رسول الله ﷺ فاضطجع على فراشه، فإذا نام الناس أضجع مكانه أحد بنيه أو إخوانه أو بني عمّه، حذرًا من أن يغتاله أحد.',s:[97,98]},
 {h:'خمسة رجال',x:'ثم مشى هشام بن عمرو إلى زهير بن أبي أميّة فقال: يا زهير، أرضيتَ أن تأكل الطعام وتشرب الشراب وأخوالك بحيث تعلم؟ فاجتمع على نقض الصحيفة خمسة رجالٍ من قريش.',y:'وقام زهير في الصباح عند الكعبة: يا أهل مكّة، أنأكل الطعام ونلبس الثياب وبنو هاشم هلكى؟ والله لا أقعد حتى تُشقّ هذه الصحيفة القاطعة الظالمة.',s:[98,99]},
 {k:'p',q:'وأخبر ﷺ أبا طالب بخبرٍ عن الصحيفة، فأخبر به قريشًا. فماذا وجدوا لمّا أخرجوها؟',o:['وجدوها كما كتبوها','وجدوا الأَرَضة قد أكلتها إلّا ذكر الله','وجدوها قد سُرقت'],a:1,g:'ard',x:'أكلت الأَرَضة الصحيفة، فلم يبقَ منها إلّا «باسمك اللهمّ» وما فيه اسم الله. فنُقضت الصحيفة، وخرج ﷺ ومن معه من الشِّعب، في المحرّم من السنة العاشرة.',v:['القمر',2,`وَإِن يَرَوۡاْ ءَايَةࣰ يُعۡرِضُواْ وَيَقُولُواْ سِحۡرࣱ مُّسۡتَمِرࣱّ`,0,0],s:[98,100]},
 {h:'آخر وفد',x:'ومرض أبو طالب، فجاءه أشراف قريش يطلبون أن يكفّ عنهم ابن أخيه ويكفّوا عنه، ويدعهم ودينهم ويدعوه ودينه.',y:'فقال ﷺ: «كلمةٌ واحدةٌ تعطونها، تملكون بها العرب، وتدين لكم بها العجم».',s:[101,102]},
 {k:'p',q:'فقال أبو جهل: نعم وأبيك، لنعطيكها وعشر أمثالها. فما هي الكلمة؟',o:['«أن تتركوني وأصحابي»','«تقولون: لا إله إلّا الله، وتخلعون ما تعبدون من دونه»','«أن تسلّموا لي مكّة»'],a:1,x:'فصفّقوا بأيديهم، وقالوا: أتريد يا محمّد أن تجعل الآلهة إلهًا واحدًا؟ إنّ أمرك لعجب. ثم تفرّقوا.',s:102},
 {d:'رجب ١٠ من النبوّة',h:'وفاة أبي طالب',x:'ومات أبو طالب بعد خروجهم من الشِّعب بستّة أشهر. وكان ﷺ عنده، يقول له: «أيْ عمّ، قل: لا إله إلّا الله، كلمةً أحاجّ لك بها عند الله».',y:'وكان عنده أبو جهل وعبد الله بن أبي أميّة، فما زالا يكلّمانه حتى كان آخر ما قال: على ملّة عبد المطّلب.',s:103},
 {d:'رمضان ١٠ من النبوّة',h:'خديجة',x:'ثم توفّيت خديجة بعده بنحو شهرين أو ثلاثة، وكانت معه ربع قرن، تؤنسه وتؤازره. وكان ﷺ يقول فيها:',hd:'آمنت بي حين كفر بي الناس، وصدّقتني حين كذّبني الناس، وأشركتني في مالها حين حرمني الناس',s:104},
 {h:'عام الحزن',x:'واشتدّ أذى قريشٍ بعد موت أبي طالب، حتى نثر سفيهٌ التراب على رأسه ﷺ، فقامت إليه إحدى بناته تغسله وهي تبكي.',hd:'لا تبكي يا بنيّة، فإنّ الله مانعٌ أباك',y:'وسمّى ﷺ ذلك العام «عام الحزن».',s:105},
 {pt:['الطائف','ضاقت مكّة بعد عمّه وزوجه… فخرج ﷺ يطلب النصرة خارجها:'],d:'شوّال ١٠ من النبوّة',k:'mv',h:'إلى الطائف',r:['mak','taf'],x:'فخرج ﷺ إلى الطائف ماشيًا على قدميه، ومعه مولاه زيد بن حارثة، فكان لا يمرّ بقبيلةٍ في طريقه إلّا دعاها.',st:['٦٠','ميلًا تقريبًا'],s:113},
 {k:'p',q:'جلس ﷺ إلى ثلاثة إخوةٍ من سادة ثقيف، فدعاهم إلى الإسلام. فكيف ردّوا؟',o:['أسلم أحدهم','ردّوه ردًّا قبيحًا','وعدوه أن ينظروا في أمره'],a:1,x:'قال أحدهم: أما وجد الله أحدًا يرسله غيرك؟ وقال الثالث: والله لا أكلّمك أبدًا.',y:'فقام ﷺ من عندهم وقال لهم: «إذا فعلتم ما فعلتم فاكتموا عنّي». وأقام في الطائف عشرة أيّام لا يدع أحدًا من أشرافهم إلّا كلّمه.',s:113},
 {h:'إلى البستان',x:'ثم أغروا به سفهاءهم وعبيدهم يصيحون به ويرمونه بالحجارة، حتى أصابوه في قدميه، وزيدٌ يقيه بنفسه، حتى لجأ إلى بستانٍ لعتبة وشيبة ابني ربيعة.',y:'فجلس في ظلّ شجرةٍ، فدعا بالدعاء المشهور:',hd:'اللهمّ إليك أشكو ضعف قوّتي، وقلّة حيلتي، وهواني على الناس… إن لم يكن بك عليّ غضبٌ فلا أبالي',s:[113,114]},
 {k:'p',q:'فأرسل إليه ابنا ربيعة غلامًا نصرانيًّا اسمه عدّاس بقِطفٍ من عنب. فماذا قال ﷺ حين مدّ يده؟',o:['«الحمد لله»','«باسم الله»','«جزاك الله خيرًا»'],a:1,g:'inab',x:'فقال عدّاس: إنّ هذا الكلام ما يقوله أهل هذه البلاد. فسأله ﷺ: «من أيّ البلاد أنت؟» قال: من نِينوى. قال: «من قرية الرجل الصالح يونس بن متّى، ذاك أخي، كان نبيًّا وأنا نبيّ».',y:'فأكبّ عدّاس يقبّل رأسه ويديه.',s:114},
 {k:'p',q:'وجاءه في طريق العودة مَلَك الجبال يقول: إن شئتَ أن أُطبق عليهم الأخشبين. فبماذا أجاب ﷺ؟',o:['«افعل»','«بل أرجو أن يُخرج الله من أصلابهم من يعبد الله وحده لا يشرك به شيئًا»','«أمهلهم سنة»'],a:1,x:'والأخشبان جبلا مكّة: أبو قُبيس وقُعيقعان.',s:[114,115]},
 {k:'mv',h:'وادي نخلة',r:['taf','nkh','mak'],x:'وأقام ﷺ أيّامًا بوادي نخلة. وهناك صرف الله إليه نفرًا من الجنّ يستمعون القرآن، ونزل في ذلك أوّل سورة الجنّ وآياتٌ من الأحقاف.',s:115},
 {h:'في جوار المطعم',x:'قال له زيد: كيف تدخل عليهم وقد أخرجوك؟ فقال: «يا زيد، إنّ الله جاعلٌ لما ترى فرجًا ومخرجًا، وإنّ الله ناصرٌ دينه ومظهرٌ نبيّه».',y:'فبعث إلى المطعم بن عديّ يطلب جواره، فأجابه، ولبس هو وبنوه السلاح، فدخل ﷺ المسجد، فاستلم الركن وصلّى ركعتين.',s:116},
 {pt:['الإسراء والمعراج','وفي تلك السنوات الشديدة… أكرمه الله برحلةٍ في ليلة:'],h:'من المسجد الحرام',v:['الإسراء',1,`سُبۡحَٰنَ ٱلَّذِيٓ أَسۡرَىٰ بِعَبۡدِهِۦ لَيۡلࣰا مِّنَ ٱلۡمَسۡجِدِ ٱلۡحَرَامِ إِلَى ٱلۡمَسۡجِدِ ٱلۡأَقۡصَا ٱلَّذِي بَٰرَكۡنَا حَوۡلَهُۥ لِنُرِيَهُۥ مِنۡ ءَايَٰتِنَآۚ إِنَّهُۥ هُوَ ٱلسَّمِيعُ ٱلۡبَصِيرُ`,0,0],x:'أُسري به ﷺ بجسده على البُراق، بصحبة جبريل، من المسجد الحرام إلى بيت المقدس، فصلّى بالأنبياء إمامًا. واختُلف في زمنه على أقوال.',s:124},
 {h:'إلى السماوات',x:'ثم عُرج به إلى السماء الدنيا فلقي آدم، ثم يحيى وعيسى في الثانية، ويوسف في الثالثة، وإدريس في الرابعة، وهارون في الخامسة، وموسى في السادسة، وإبراهيم في السابعة.',y:'ثم رُفع إلى سدرة المنتهى، ورأى البيت المعمور.',s:125},
 {k:'p',q:'وفُرضت عليه خمسون صلاة. فمن أشار عليه أن يسأل ربّه التخفيف؟',o:['إبراهيم عليه السلام','موسى عليه السلام','جبريل عليه السلام'],a:1,x:'قال له موسى: إنّ أمّتك لا تطيق ذلك. فما زال يتردّد حتى صارت خمسًا. فنودي: «قد أمضيتُ فريضتي، وخفّفتُ عن عبادي».',st:['٥','صلواتٍ في اليوم والليلة'],s:[125,126]},
 {h:'الصدّيق',x:'فلمّا أصبح أخبر قومه، فاشتدّ تكذيبهم، وسألوه أن يصف لهم بيت المقدس، فجلّاه الله له فجعل يصفه، وأخبرهم عن عِيرهم في الطريق.',y:'وسُمّي أبو بكر «الصدّيق» لتصديقه بها حين كذّبها الناس.',s:127},
 {pt:['العقبة','وفي مواسم الحجّ… كان ﷺ يعرض نفسه على القبائل:'],d:'ذو القعدة ١٠ من النبوّة',h:'القبائل',x:'كان ﷺ يأتي القبائل في منازلها أيّام الموسم، وفي أسواق عكاظ ومجنّة وذي المجاز، يقول: «يا أيّها الناس، قولوا لا إله إلّا الله تفلحوا».',y:'فعرض نفسه على بني عامر، وبني حنيفة، وكندة، وكلب، وغيرهم، فلم يستجب منهم أحد.',s:[111,117]},
 {k:'p',q:'قال رجلٌ من بني عامر: أرأيت إن نحن بايعناك فأظهرك الله، أيكون لنا الأمر من بعدك؟ فبماذا أجاب ﷺ؟',o:['«نعم، لكم الأمر»','«الأمر إلى الله، يضعه حيث يشاء»','«حتى تُسلموا كلّكم»'],a:1,x:'فقال الرجل: أفنُهدف نحورنا للعرب دونك، فإذا أظهرك الله كان الأمر لغيرنا؟ لا حاجة لنا بأمرك. فأبوا عليه.',s:118},
 {h:'الطُّفيل',x:'وقدم الطُّفيل بن عمرو الدوسيّ، سيّد دوس، مكّة. فما زالت قريش تحذّره حتى حشا أذنيه كُرسفًا لئلّا يسمع النبيّ ﷺ.',y:'ثم قال في نفسه: إنّي لرجلٌ لبيبٌ شاعر، ما يخفى عليّ الحسن من القبيح. فسمع، فأسلم وقال: والله ما سمعتُ قولًا قطّ أحسن منه.',s:[120,121]},
 {k:'p',q:'سأل الطفيل أن يجعل الله له آيةً حين يدعو قومه. فأين ظهرت الآية؟',o:['في وجهه، ثم تحوّلت إلى سوطه','في كتابٍ معه','في ناقته'],a:0,g:'sawt',x:'جعل الله في وجهه نورًا مثل المصباح، فقال: اللهمّ في غير وجهي، فتحوّل إلى سوطه. فأسلم أبوه وامرأته، ثم هاجر بعد سنين ومعه سبعون أو ثمانون بيتًا من قومه.',s:121},
 {d:'موسم ١١ من النبوّة',k:'mv',m:'l',h:'عند العقبة',r:['kab','aqb'],x:'ومرّ ﷺ ليلًا بعقبة منى، فسمع أصوات رجال، فإذا هم ستّة نفرٍ من شباب الخزرج من يثرب.',s:122},
 {k:'p',q:'وكان اليهود في يثرب يقولون لهم: إنّ نبيًّا سيخرج فنتّبعه ونقتلكم معه. فماذا قال الستّة حين دعاهم ﷺ؟',o:['«ما لنا ولأمر قريش»','«تعلمون والله إنّه للنبيّ الذي توعّدكم به يهود، فلا يسبقنّكم إليه»','«نرجع فنشاور قومنا أوّلًا»'],a:1,x:'فأسلموا، ورجعوا إلى قومهم يذكرونه، حتى لم تبقَ دارٌ من دور الأنصار إلّا وفيها ذكرٌ لرسول الله ﷺ.',s:[122,123]},
 {d:'موسم ١٢ من النبوّة',h:'العقبة الأولى',x:'وفي الموسم التالي جاء اثنا عشر رجلًا، فبايعوه عند العقبة:',hd:'بايعوني على ألّا تشركوا بالله شيئًا، ولا تسرقوا، ولا تزنوا، ولا تقتلوا أولادكم…',st:['١٢','رجلًا من الأوس والخزرج'],s:[129,130]},
 {k:'mv',h:'سفير الإسلام',r:['mak','med'],x:'وبعث ﷺ معهم مصعب بن عمير، أوّل سفيرٍ للإسلام في يثرب، يعلّمهم القرآن ويدعو أهل يثرب. فنزل على أسعد بن زُرارة، فكانوا يسمّونه «المقرئ».',s:130},
 {k:'p',q:'جاءه أُسيد بن حُضير غاضبًا يريد أن يطرده. فبماذا كلّمه مصعب؟',o:['«أوَتجلس فتسمع، فإن رضيتَ أمرًا قبلتَه، وإن كرهتَه كُفّ عنك ما تكره»','«إن طردتني رجعتُ غدًا»','«هذا أمر أسعد، فكلّمه»'],a:0,x:'قال أسيد: أنصفت. فجلس فسمع، فقال: ما أحسن هذا! وأسلم. ثم جاء سعد بن معاذ فكان معه مثل ذلك فأسلم.',y:'وقال سعد لقومه بني عبد الأشهل: كلام رجالكم ونسائكم عليّ حرامٌ حتى تؤمنوا بالله ورسوله. فما أمسى فيهم رجلٌ ولا امرأة إلّا أسلم، إلّا رجلًا واحدًا تأخّر إسلامه.',s:[130,131]},
 {d:'موسم ١٣ من النبوّة',h:'تسلّل القطا',x:'ثم جاء في الموسم التالي أكثر من سبعين مسلمًا مع حجّاج قومهم. فواعدهم ﷺ في أوسط أيّام التشريق عند العقبة.',y:'فلمّا مضى ثلث الليل تسلّلوا من رحالهم مستخفين: ثلاثةٌ وسبعون رجلًا وامرأتان.',s:133},
 {h:'العبّاس',x:'وكان أوّل من تكلّم العبّاس بن عبد المطّلب، ولم يكن أسلم بعد، فقال: إنّ محمّدًا منّا حيث علمتم، فإن كنتم ترون أنّكم مُسلِموه وخاذلوه بعد خروجه إليكم، فمن الآن فدعوه.',y:'فقالوا: قد سمعنا ما قلت، فتكلّم يا رسول الله، فخذ لنفسك ولربّك ما أحببت.',s:134},
 {h:'بنود البيعة',x:'فبايعهم ﷺ على السمع والطاعة في النشاط والكسل، والنفقة في العسر واليسر، والأمر بالمعروف والنهي عن المنكر، وأن يقوموا في الله لا تأخذهم فيه لومة لائم.',y:'وأن ينصروه إذا قدم إليهم، ويمنعوه ممّا يمنعون منه أنفسهم وأزواجهم وأبناءهم، ولهم الجنّة.',s:[134,135]},
 {k:'p',q:'قال أبو الهيثم بن التيّهان: يا رسول الله، هل عسيتَ إن أظهرك الله أن ترجع إلى قومك وتدعنا؟ فماذا قال ﷺ؟',o:['«لا أدري ما يكون»','«بل الدمَ الدمَ، والهدمَ الهدمَ، أنا منكم وأنتم منّي»','«مكّة أحبّ البلاد إليّ»'],a:1,x:'فتبسّم ﷺ ثم قال ذلك، وأتمّ: «أحارب من حاربتم، وأسالم من سالمتم».',s:135},
 {h:'ابسط يدك',x:'قالوا: فما لنا بذلك يا رسول الله إن نحن وفينا؟ قال: «الجنّة». قالوا: ابسط يدك. فبايعوه رجلًا رجلًا.',y:'ثم قال: «أخرجوا إليّ منكم اثني عشر نقيبًا»، فاختاروا تسعةً من الخزرج وثلاثةً من الأوس.',st:['١٢','نقيبًا على قومهم'],s:[136,137]},
 {h:'قريش تعلم',x:'وصرخ صارخٌ من رأس العقبة يُنذر قريشًا. فلمّا أصبحوا جاء وفدٌ من قريش يحتجّ على أهل يثرب، فحلف المشركون منهم أنّه ما كان شيءٌ من ذلك، وسكت المسلمون.',y:'ثم تأكّد الخبر لقريش بعد أن نفر الناس، فطاردوا القوم، فأدركوا سعد بن عبادة فآذوه، حتى أجاره المطعم بن عديّ والحارث بن حرب.',s:[138,139]},
 {h:'الطريق إلى المدينة',x:'تمّت بيعة العقبة الكبرى، وصار لدين الله وطنٌ في يثرب يحميه أهله. ومن هنا أذن ﷺ لأصحابه بالهجرة إلى المدينة.',y:'وهنا تبدأ قصّة الهجرة.',s:[139,140]},
 {k:'o',h:'رتّب حياته ﷺ في مكّة',q:'اضغطها بترتيبها، كما جاءت في الكتاب:',o:['حلف الفضول','بناء الكعبة','الوحي في حراء','الهجرة إلى الحبشة','الحصار في الشِّعب','رحلة الطائف']},
 {k:'e',h:'في مكّة'}];
/* أجزاء القصّة: ستّة أجزاء مرقّمة، يضمّ كلٌّ منها أقسامًا متتالية؛ وقبل كلّ جزءٍ بطاقةٌ تقول أين نحن. */
const CH=[
 [0,'مولده ونشأته','نسبه الشريف، ومولده عام الفيل، وطفولته في البادية، ثم يُتمه صغيرًا.','<path d="M29 7a17 17 0 1 0 12 29A14 14 0 0 1 29 7z"/><path d="M35 11l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z"/>'],
 [3,'شبابه وغار حراء','كبر اليتيمُ في كفالة جدّه ثم عمّه أبي طالب… حتى صار شابًّا.','<path d="M4 41L18 15l8 12 6-8 12 22z"/><path d="M16 41c0-5 3-8 6-8s6 3 6 8"/>'],
 [5,'الدعوة إلى الله','نزل الوحي في غار حراء… فصار ﷺ نبيًّا يحمل رسالةً إلى قومه.','<path d="M7 9h34v21H23l-9 8v-8H7z"/><path d="M14 17h20M14 23h13"/>'],
 [8,'الحبشة وإسلام حمزة وعمر','آذت قريشٌ المسلمين وساومت النبيّ ﷺ… فلم يتركوا دينهم.','<path d="M6 30h36l-6 9H12z"/><path d="M24 7v23M24 9l12 16H24"/><path d="M4 44q5-3 10 0t10 0 10 0 10 0"/>'],
 [10,'الحصار والطائف','هاجر بعض المسلمين إلى الحبشة، وأسلم حمزة وعمر… فاشتدّ غضب قريش.','<path d="M24 17V7M24 9c4-4 10-4 12 0"/><circle cx="20" cy="21" r="4"/><circle cx="28" cy="21" r="4"/><circle cx="16" cy="28" r="4"/><circle cx="24" cy="28" r="4"/><circle cx="32" cy="28" r="4"/><circle cx="20" cy="35" r="4"/><circle cx="28" cy="35" r="4"/><circle cx="24" cy="42" r="3.5"/>'],
 [12,'الإسراء وبيعة العقبة','بعد الحصار وعام الحزن وأذى الطائف… جاء الفرج من الله.','<path d="M24 5l3 7 7.5.8-5.6 5 1.6 7.4L24 21.5l-6.5 3.7 1.6-7.4-5.6-5L21 12z"/><path d="M6 43c6-9 30-9 36 0"/><path d="M12 36h24"/>']];
const INS=[];{const pts=SC.map((c,i)=>c.pt?i:-1).filter(i=>i>=0);const at=CH.map(c=>pts[c[0]]);
 for(let k=CH.length-1;k>=0;k--)SC.splice(at[k],0,{k:'ch',ci:k});at.forEach(a=>INS.push(a))}
/* من حُفظ موضعه قبل إضافة بطاقات الأجزاء: نُزيحه بعددها */
try{const o=JSON.parse(localStorage.getItem(KEY))||{};if(o.i!=null&&!o.ch){o.i+=INS.filter(a=>a<=o.i).length;o.ch=1;localStorage.setItem(KEY,JSON.stringify(o))}else if(!o.ch){o.ch=1;localStorage.setItem(KEY,JSON.stringify(o))}}catch(e){}
const CHI=SC.map((c,i)=>c.k==='ch'?i:-1).filter(i=>i>=0);
const chAt=i=>{if(i<CHI[0]||i>=SC.length-2)return -1;let r=-1;CHI.forEach((a,k)=>{if(i>=a)r=k});return r};
const chEnd=k=>k+1<CHI.length?CHI[k+1]:SC.length-2;
const CHN=CH.map((c,k)=>{const a=CHI[k],b=chEnd(k);return SC.slice(a,b).filter(x=>x.pt).map(x=>x.pt[0])});
const chIcon=(k,cl)=>`<svg class="${cl}" viewBox="0 0 48 48" aria-hidden="true">${CH[k][3]}</svg>`;
const chDots=k=>`<div class="mkdots">${CH.map((_,j)=>`<i class="${j<k?'on':j===k?'cur':''}"></i>`).join('')}</div>`;
const chCard=k=>`<div class="mkch">${chIcon(k,'mkchi')}<span class="mkchn">الجزء ${ar(k+1)} من ${ar(CH.length)}</span><h3 class="mkh">${CH[k][1]}</h3>${chDots(k)}<p class="mkp sm">${CH[k][2]}</p><p class="mknote">في هذا الجزء: ${CHN[k].join(' · ')}</p></div>`;
const PARTS=SC.map((c,i)=>c.pt?[i,c.pt[0],c.pt[1]]:null).filter(Boolean);
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="mkparts">${CH.map((c,k)=>`<li><b>${ar(k+1)}</b>${chIcon(k,'mkpi')}${c[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="mkbr">${p[2]}</p>`:''};
const css=`.mk .mkgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.mk .mkgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.mk .mkgwh{margin:14px 0 0}
.mk{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#6b4e8a;--acr:107,78,138}
.mk:focus{outline:none}
.mk .mktop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.mk .mkx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.mkt{text-align:center;font:700 19px/1.3 "Amiri",serif}
.mkpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.mkpt:empty{display:none}
.mkbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.mkbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.mkparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.mkparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.mkparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.mkbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.mkbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.mkbagb.bump{animation:mkbump .5s}
@keyframes mkbump{40%{transform:scale(1.15)}}
.mkw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.mkmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.mkd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.mkd:empty{visibility:hidden}
.mkseg{display:flex;gap:4px;margin:6px 0 0}.mkseg i{flex:1;height:4px;border-radius:3px;background:var(--k-e2d8c4);overflow:hidden}.mkseg i.cur{background:rgba(var(--acr),.22)}.mkseg b{display:block;height:100%;width:0;background:var(--ac);border-radius:3px;transition:width .4s}
.mkpti{width:14px;height:14px;vertical-align:-2px;margin-inline-end:4px;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.mkch{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.mkchi{width:76px;height:76px;padding:16px;border-radius:50%;background:rgba(var(--acr),.08);border:1px solid rgba(var(--acr),.3);fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.mkchn{font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.mkch .mkh{font-size:31px}
.mkdots{display:flex;gap:7px;justify-content:center}.mkdots i{width:8px;height:8px;border-radius:50%;background:var(--k-e2d8c4)}.mkdots i.on{background:rgba(var(--acr),.55)}.mkdots i.cur{width:22px;border-radius:4px;background:var(--ac)}
.mkpi{width:20px;height:20px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mkn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.mkbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.mkbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.mkc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.mkc::-webkit-scrollbar{display:none}
.mkin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.mk .mkc{touch-action:pan-y}.mkin.drag{transition:none}.mkin.snap{transition:transform .2s}
.mkin.fw{animation:mkfw .45s cubic-bezier(.2,.8,.3,1) both}.mkin.bk{animation:mkbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes mkfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes mkbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.mkh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.mkp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.mkp.sm{font-size:16px;color:var(--k-5a4f40)}
.mknote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.mkv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.mkv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.mkv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.mkv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.mkhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.mkst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.mkst b{font:700 40px/1 "Amiri",serif}.mkst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mkk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.mkq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.mk .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.mk .op{margin:0}.mk .op:disabled{cursor:default}
.mk .rev{margin:0}
.mksrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.mksrc span{border:0!important}.mksrc button,.mksrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.mksrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.mksrc small[hidden]{display:none}
.mkg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:mkgin .6s cubic-bezier(.2,.8,.3,1) both}
.mkg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mkg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.mkg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes mkgin{from{opacity:0;transform:scale(.85)}}
.mkord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.mkord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.mkord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.mkord button.bad{animation:shake .4s;border-color:#e08a8a}
.mkord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.mkend{display:grid;gap:10px}.mkend .cta,.mkend .ghost{margin:0}
.mkstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.mkstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.mkstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.mkstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mknav{display:none!important} .mkbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .mk:has(.mkend) .mkbk{display:none}
.mknav .cta,.mknav .ghost{margin:0}
.mknav .ghost{flex:0 0 34%}.mknav .cta{flex:1}
.mknav .cta.off{opacity:.35}
.mknav [hidden],.mknav[hidden]{display:none!important}
.mkhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.mkhint.sh{animation:shake .4s}.mkhint:empty{display:none}
.mksheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:mkfade .25s both}
@keyframes mkfade{from{opacity:0}}
.mksheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:mkup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes mkup{from{transform:translateY(40px)}}
.mksheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.mksheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mkitems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.mkitem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.mkitem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mkitem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.mkitem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mkitem.lk{opacity:.45}.mkitem.lk svg{stroke:var(--k-b9a687)}
.mksheet .ghost{margin-top:14px}
.mkban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.mkban:active{transform:scale(.98)}
.mkban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mkban span{flex:1}
.mkban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.mkban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mkban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
.mkmap{position:relative;margin:2px 0}
.mkmap svg{direction:ltr;display:block;width:100%;height:auto;max-height:40vh;margin:0 auto}
.mkmap .rt{fill:none;stroke:var(--k-cdbb9c);stroke-width:2;stroke-dasharray:3 5;stroke-linecap:round;stroke-linejoin:round}
.mkmap .dn{fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.mkmap .pt{fill:var(--k-f5efe3);stroke:var(--k-b9a687);stroke-width:1.5}.mkmap .pt.on{fill:var(--ac);stroke:var(--ac)}.mkmap .pt.an{fill:var(--k-e8dfcd);stroke:var(--k-c9b99c)}
.mkmap .lb{font:600 11px "Noto Naskh Arabic",serif;fill:var(--k-6f6352)}.mkmap .lb.an{fill:var(--k-a89b84);font-weight:500}
.mkmap .mt{fill:#ece3d2;stroke:var(--k-cdbb9c);stroke-width:1.5;stroke-linejoin:round}.mkmap .mtl{font:600 10px "Noto Naskh Arabic",serif;fill:#a08c6c}
.mkmap .sea{font:500 10px "Noto Naskh Arabic",serif;fill:#9fb3bf}
.mkmap .wv{fill:none;stroke:#bcc9d3;stroke-width:1.2;stroke-linecap:round}
.mkmap .me circle{fill:var(--ac)}.mkmap .me .rg{fill:none;stroke:var(--ac);stroke-width:1.5;opacity:.5;transform-box:fill-box;transform-origin:center;animation:mkrg 1.8s infinite}
@keyframes mkrg{0%{transform:scale(.6);opacity:.7}100%{transform:scale(1.6);opacity:0}}
@media (max-height:640px){.mkh{font-size:25px}.mkp{font-size:17.5px;line-height:1.85}.mkin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
const P={med:[262,28,'يثرب',0,-9,'middle'],mak:[252,146,'مكّة',-10,-6,'end'],abw:[104,104,'الأبواء',0,16,'middle'],bsr:[196,13,'نحو بُصرى الشام',-8,4,'end'],shu:[80,122,'الشُّعيبة',0,-9,'middle'],hab:[28,146,'نحو الحبشة',10,10,'start'],taf:[292,146,'الطائف',0,-15,'end'],nkh:[266,136,'نخلة',-6,-8,'end']};
const PL={kab:[150,104,'الكعبة',0,18,'middle'],sfa:[184,92,'الصفا',8,4,'start'],arq:[190,82,'دار الأرقم',8,4,'start'],hra:[236,32,'غار حراء',-8,4,'end'],shb:[196,124,'شِعب أبي طالب',8,4,'start'],aqb:[270,118,'العقبة',-6,-8,'end']};
const PT=c=>c.m==='l'?PL:P;
function mapSvg(c){const L=c.m==='l',PP=PT(c),R=c.r,ks=[...new Set((L?['kab']:['med','mak']).concat(c.ex||[],R))],d='M'+R.map(k=>PP[k][0]+' '+PP[k][1]).join(' L');
 return `<svg viewBox="0 0 300 160" aria-hidden="true">
 ${L?`<path class="mt" d="M200 52L222 22L234 28L248 12L274 40L290 52Z"/><text class="mtl" x="268" y="64" text-anchor="middle">جبل النور</text><path class="mt" d="M100 136L118 118L134 136Z"/><text class="mtl" x="117" y="148" text-anchor="middle">أبو قُبيس</text>`:`<path class="wv" d="M14 40q6-4 12 0t12 0M10 76q6-4 12 0t12 0M16 112q6-4 12 0t12 0M12 146q6-4 12 0t12 0"/>
 <text class="sea" x="8" y="94" text-anchor="middle" transform="rotate(-90 8 94)">البحر الأحمر</text>`}
 <path class="rt" d="${d}"/><path class="dn" d="${d}"/>
 ${ks.map(k=>{const p=PP[k],i=R.indexOf(k);return `${p[2]||i<0?`<circle class="pt${i<0?' an':''}" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="${i<0?3:4}"/>`:''}${p[2]?`<text class="lb${i<0?' an':''}" x="${p[0]+p[3]}" y="${p[1]+p[4]}" text-anchor="${p[5]}">${p[2]}</text>`:''}`}).join('')}
 <g class="me"><circle class="rg" cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="5.5"/></g></svg>`}
function mapRun(box,c){const svg=box.querySelector('.mkmap svg');if(!svg)return;const dn=svg.querySelector('.dn'),me=svg.querySelector('.me'),T=dn.getTotalLength(),R=c.r,PP=PT(c);
 const cum=[0];for(let i=1;i<R.length;i++)cum.push(cum[i-1]+Math.hypot(PP[R[i]][0]-PP[R[i-1]][0],PP[R[i]][1]-PP[R[i-1]][1]));const sc=T/(cum[cum.length-1]||1);
 dn.style.strokeDasharray=T;
 const put=l=>{dn.style.strokeDashoffset=T-l;const q=dn.getPointAtLength(l);me.setAttribute('transform',`translate(${q.x} ${q.y})`);svg.querySelectorAll('.pt').forEach(e=>{const i=+e.dataset.i;if(i>=0)e.classList.toggle('on',cum[i]*sc<=l+0.5)})};
 put(0);if(matchMedia('(prefers-reduced-motion: reduce)').matches){put(T);return}
 const t0=performance.now()+350,D=Math.min(2600,1300+R.length*300);const step=t=>{if(!svg.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/D)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;put(T*e);if(u<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
const dateAt=i=>SC[i].d||'';
const aya=v=>`<p class="mkv">${v[3]?'… ':''}${v[2]}${v[4]?' …':''} <span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('makka',gl(c)):gl(c).map(k=>`<div class="mkg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.mkbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-mko="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["قراريط","القراريط","جمع قيراط: جزءٌ من أجزاء الدينار، وهو نصف عُشره في أكثر البلاد","النهاية لابن الأثير، مادّة (قرط)"],["حُمر النَّعم","حُمر النَّعم","الإبل الحُمر، وهي أنفس أموال العرب","النهاية لابن الأثير، مادّة (حمر)"],["رَضْمًا","الرَّضْم","حجارةٌ بعضها فوق بعض بلا طين","لسان العرب لابن منظور، مادّة (رضم)"],["غطّه","الغطّ","العصر الشديد والكبس","النهاية لابن الأثير، مادّة (غطط)"],["الناموس","الناموس","صاحب سرّ الملك الذي يُطلعه على ما يكتمه عن غيره، والمراد به جبريل","النهاية لابن الأثير، مادّة (نمس)"],["جَذَعًا","الجَذَع","الشابّ الحَدَث، أي: ليتني كنتُ شابًّا","النهاية لابن الأثير، مادّة (جذع)"],["الرَّوع","الرَّوع","الفزع","النهاية لابن الأثير، مادّة (روع)"],["الكَلّ","الكَلّ","الثِّقل من كلّ ما يُتكلّف، ويدخل فيه الإنفاق على الضعيف واليتيم والعيال","النهاية لابن الأثير، مادّة (كلل)"],["الأَرَضة","الأَرَضة","دُويبةٌ تأكل الخشب","مختار الصحاح للرازي، مادّة (أرض)"],["الأخشبين","الأخشبان","جبلا مكّة المُطيفان بها","النهاية لابن الأثير، مادّة (خشب)"],["كُرسفًا","الكُرسف","القطن","النهاية لابن الأثير، مادّة (كرسف)"],["نقيبًا","النقيب","العريف، وهو شاهد القوم وضمينهم","النهاية لابن الأثير، مادّة (نقب)"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.mkp,.mkhd,.mkq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='mkgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="mkp">${c.y}</p>`:''}${c.z?`<p class="mkp sm">${c.z}</p>`:''}${c.n?`<p class="mknote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="mkh">${c.h}</h3><p class="mkp">${c.x}</p>${c.hd?`<p class="mkhd">«${c.hd}»</p>`:''}${c.st?`<div class="mkst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="mkp sm">تمرّ القصّة بستّة أجزاء، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;

 if(c.k==='ch')return chCard(c.ci);
 if(c.k==='mv')return `${br}<span class="mkk">${c.t||'على الطريق'}</span><h3 class="mkh">${c.h}</h3><div class="mkmap">${mapSvg(c)}</div><p class="mkp">${c.x}</p>${c.y?`<p class="mkp sm">${c.y}</p>`:''}`;
 if(c.k==='p'){const a=ans[i];return `${br}<span class="mkk">توقّع</span><p class="mkq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="mkp">${c.x}</p>${c.hd?`<p class="mkhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="mkh">${c.h}</h3><p class="mkq">${c.q}</p><div class="mkord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-mkord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="mkh">${c.h}</h3><p class="mkp">من مولده ﷺ في عام الفيل إلى بيعة العقبة: يتيمٌ صار «الأمين»، ثم نبيٌّ صبر على قومه ثلاث عشرة سنة، حتى وجد دينُه وطنًا في يثرب.</p>
 <div class="mkstats"><div><b>٣</b><span>سنواتٍ من الدعوة سرًّا</span></div><div><b>٣</b><span>سنواتٍ في الشِّعب</span></div><div><b>٧٣</b><span>رجلًا بايعوا في العقبة</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="mknote">كلّ ما في هذه القصّة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص٣٩–١٤٠، بصياغتنا.</p>
 <div class="mkend"><button class="ghost" data-mkbag>افتح حقيبة مكّة</button><button class="cta" data-mkagain>اقرأها من جديد ↺</button><button class="ghost" data-mkx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.mkhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.mkbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=chAt(cur);ov.querySelector('.mkpt').innerHTML=k<0?'':`${chIcon(k,'mkpti')}الجزء ${ar(k+1)} من ${ar(CH.length)} · ${CH[k][1]}`;ov.querySelectorAll('.mkseg i').forEach((el,j)=>{const a=CHI[j],b=chEnd(j);el.firstChild.style.width=(cur>=b||k<0&&cur>=SC.length-2?100:cur<a?0:(cur-a+1)/(b-a)*100)+'%';el.classList.toggle('cur',j===k)});ov.querySelector('.mkn').textContent=k<0?'':ar(cur-CHI[k]+1)+' من '+ar(chEnd(k)-CHI[k])}
 ov.querySelector('.mkd').textContent=dateAt(cur);

 const box=ov.querySelector('.mkc');box.innerHTML=`<div class="mkin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;
 if(!c.k)give(c);if(c.k==='mv')mapRun(box,c);bagCount();
 const nx=ov.querySelector('.mknx'),pv=ov.querySelector('.mkpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.mknav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('makka',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='mksheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة مكّة"><h3>حقيبة مكّة</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من مكّة'}</p>
 <div class="mkitems">${GK.map(k=>/*SHOWALL*/true?`<div class="mkitem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="mkitem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-mkshx>متابعة القراءة</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.mksheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('mkgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.mkc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.mksheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='mk';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','في مكّة');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="mktop"><button class="x mkx" data-mkx aria-label="إغلاق">✕</button><span class="mkt">في مكّة<small class="mkpt"></small></span><button class="mkbagb" data-mkbag aria-label="حقيبة مكّة">${BAGI}<span></span></button></div>
 <div class="mkw"><div class="mkmeta"><span class="mkd"></span><span class="mkn"></span></div><div class="mkseg">${CH.map(()=>'<i><b></b></i>').join('')}</div><div class="mkc" aria-live="polite"></div>
 <div class="mknav"><button class="ghost mkpv" data-mkpv>→ السابق</button><button class="cta mknx" data-mknx>التالي ←</button></div><p class="mkhint"></p><button class="mkbk" data-mkx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.mksheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.mkin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.mkin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.mksheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,mkrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(mkrag){mkrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.mksheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;mkrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>mkrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.mksheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.mkc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.mkgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.mksheet');
  if(sh){if(t.closest('[data-mkshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-mkx]'))return close();
  if(t.closest('[data-mkbag]'))return sheet();
  if(t.closest('[data-mknx]'))return go(1);
  if(t.closest('[data-mkpv]'))return go(-1);
  if(t.closest('[data-mkagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-mksrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-mko]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.mko;give(SC[cur]);dir='';draw();const b=ov.querySelector('.mkc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-mkord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.mkord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.mkc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 sub.insertAdjacentHTML('afterend',`<button class="mkban" data-makka><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M22 34l28-12 28 12v44l-28 12-28-12z"/><path d="M22 34l28 12 28-12M50 46v44"/><path d="M22 48l28 12 28-12"/></svg><span><b>في مكّة</b><small>${s.done?'قرأتها كلّها · اقرأها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'من مولده ﷺ إلى بيعة العقبة'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-makka]'))open()});
window.MAKKA={open,SC,G};
})();
;
/* ==== js/feat/060-keepsakes.js ==== */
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
;
/* ==== js/feat/061-road-off.js ==== */
window.HQ_ROAD_OFF=true;/* طريق المسافر مخفيّ مؤقّتًا: اجعلها false لإعادته */
window.HQ_LIB_OFF=true;/* «مكتبتي» مخفيّة مؤقّتًا مع كلّ ما يتعلّق بها، وتقدّم الناس محفوظ: اجعلها false لإعادتها */

;
