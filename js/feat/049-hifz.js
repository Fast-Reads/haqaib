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

