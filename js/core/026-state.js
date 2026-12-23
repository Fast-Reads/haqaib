
/* ============ المحرّك ============ */
const AR='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).replace(/\d/g,d=>AR[d]);
const K='haqaib3';let S={};try{S=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const app=document.getElementById('app'),DAY=864e5;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/*AUDIT2*//*AUDIT2H2*//*AUDIT2H*/let DUPC=null;const dupId=id=>{if(!DUPC){DUPC={};BAGS.forEach(x=>(x.titles||[]).forEach(y=>DUPC[y.id]=(DUPC[y.id]||0)+1))}return DUPC[id]>1};const tkey=(b,t)=>b&&dupId(t.id)?b.id+'.'+t.id:t.id;
const rec=id=>S[id]||(S[id]={best:0,last:0,miss:[],m:null,likes:{}});
const isDue=id=>{const r=S[id];return r&&r.last&&Date.now()-r.last>DAY};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const isQ=c=>(c.t==='game'||c.t==='order')&&!c.tz;/* tz: سؤال «خمّن أوّلًا» لا يُحسب */
const nGames=t=>t.cards.filter(isQ).length;
const starOf=(sc,n)=>sc>=n?3:sc>=n-2?2:sc>0?1:0;
const txt=l=>typeof l==='string'?l:(l.q||l.sm)+(l.s?' ('+l.s+')':'');
let feed=null,G=null,timer=null,io=null;

const BSUB={b1:'مع الناس',b13:'مع الله',b14:'مع نفسك',b16:'المستوى الثاني'};
/*TRIP*/
const LEARN={"b17": "علوم القرآن عن كتاب «المفيد في علوم الكتاب المجيد»: كيف نزل القرآن، وكيف جُمع وكُتب وقُرئ، وكيف نفهمه.", "b16": "رحلاتٌ أعمق من الحقائب: آياتٌ أطول تُفهم جملةً جملة، وأحاديث كاملة، وأسئلةٌ أصعب.", "b1": "كيف تعامل الناس كما كان النبي ﷺ يعاملهم: عند الغضب، ومع الجار والوالدين، وفي الكلام والظنّ والستر والرحمة… من مواقف ثابتة في السنّة.", "b13": "أعمال القلب: إصلاح النيّة، وصدقة السرّ، والتوبة مهما عظم الذنب، والصبر، والإحسان، والتوكّل، والاستقامة.", "b14": "أن تعرف أين أنت الآن، وتضع هدفًا وخطّة، وتختار قدواتك، وتبني عاداتك… ثم تبدأ.", "b2": "أعمالًا يسيرة وجزاءها كما ثبت في القرآن والسنّة الصحيحة، لتعرف كم يُعطى على القليل.", "b3": "ما صحّ من علامات الساعة: ما بين أيدينا منها، والدجّال، والآيات العشر… ثم السؤال الأهمّ: ماذا أعددت لها؟", "b4": "أربع عشرة سورة: مقصد كلّ سورة، وموضعها في المصحف، وما تتميّز به.", "b5": "خمسين دعاءً من جوامع دعاء النبي ﷺ: للقلب والهداية، والمغفرة، والدنيا والدَّين، والاستعاذة من الشرور.", "b6": "سنن يومك من الاستيقاظ إلى النوم: الوضوء، والمسجد، والصلاة، والطعام، والمجلس، والبيت.", "b7": "أذكار الصباح والمساء، ذكرًا ذكرًا، مع مصدر كلٍّ منها.", "b8": "الجنّة كما وصفها القرآن والسنّة الصحيحة: أبوابها، وما تراه العين فيها، وأهلها، وأعظم ما فيها، والطريق إليها.", "b9": "آياتٍ تقف عند كلّ واحدةٍ منها: ما معناها، ومتى تحتاجها في يومك.", "b10": "ألغازًا تراجع بها ما تعلّمته من السور والسنن والأذكار والجوائز.", "b12": "قصص الأنبياء عليهم السلام من آدم إلى عيسى، كما جاءت في القرآن والسنّة الصحيحة، وما تعلّمه كلّ قصّة.", "b11": "أحكام التجويد الأساسيّة: النون والميم الساكنتان، ومراتب الغنّة، واللام الشمسيّة والقمريّة، والمدود، والقلقلة… وكيف تقرأ علامات الضبط في المصحف، وكيف تعيش مع ما تتلو.", "b15": "سورتا الحجر والسجدة كاملتين: تقرؤهما صفحةً صفحة مع معاني كلماتهما، وتحفظهما خطوةً خطوة مع التفسير الميسّر."},HOW=[["زاد اليوم", "بطاقاتٌ قليلة كلّ يوم من حقائب مختلفة، تجمع الجديد مع ما سبق."], ["المراجعة", "ما أخطأت فيه يعود إليك بعد أيّام، قبل أن تنساه. تجدها في «رحلتي»، ولك أن تُظهرها في الصفحة الرئيسيّة."], ["رحلتي", "أين وصلت في كلّ حقيبة، وكم بقي لك."]];
let RB=null;
function markDone(){try{const t=G&&G.t;if(!t||!t.id||t.id[0]==='_'||G.rev||G.daily||!RB)return;if(!bookEarned(t,G.ans))return;S.dn=S.dn||{};const k=RB+'/'+t.id;if(!S.dn[k]){S.dn[k]=Date.now();save()}}catch(e){}}
const BKX={spot:1,match:1,build:1,sort:1,num:1};
function bookWhy(t,ans){if(!t||!t.cards)return null;let open=0,n=0,ok=0;t.cards.forEach((c,i)=>{if(isQ(c)){n++;if(!ans||!(i in ans))open++;else if(ans[i]===true)ok++}else if(BKX[c.t]){const sl=document.querySelector('.sl[data-i="'+i+'"]');if(sl&&!sl.classList.contains('fin'))open++}});const need=Math.ceil(n/2);return (open||ok<need)?{open,n,ok,need}:null}
function bookEarned(t,ans){return !bookWhy(t,ans)}
let DUPID=null;
const isDone=(b,t)=>{if(S.dn&&S.dn[b.id+'/'+t.id])return true;if(!DUPID){const c={};BAGS.forEach(x=>(x.titles||[]).forEach(y=>c[y.id]=(c[y.id]||0)+1));DUPID=c}const r=S[t.id];return DUPID[t.id]===1&&!!(r&&r.last&&(r.best||0)>=Math.ceil(nGames(t)/2))};
function prog(){const L=[];let d=0,n=0,hz=null;
 BAGS.forEach((b,i)=>{
  if(b.kind==='prizes'){const P=S.pz||{},k=b.items.filter(x=>P[x.p]).length;L.push({i,b,d:k,n:b.items.length,u:'جائزة'});return}
  if(b.kind==='puzzle'){const k=b.items.filter(z=>S.pzl&&S.pzl[z.id]&&S.pzl[z.id].n).length;L.push({i,b,d:k,n:b.items.length,u:'لعبة'});return}
  if(!b.titles||!b.titles.length)return;
  const k=b.titles.filter(t=>isDone(b,t)).length;L.push({i,b,d:k,n:b.titles.length});d+=k;n+=b.titles.length;
  if(b.id==='b15'&&window.hfProg){let ti=0,h=null;b.titles.forEach((t,j)=>{const x=hfProg(t);if(x&&(!h||x.ay>h.ay)){h=x;ti=j}});if(h)hz={...h,i,ti,name:b.titles[ti].name}}});
 return{L,d,n,hz,p:n?Math.round(d/n*100):0}}
function progLine(){const P=prog();return `<button class="hpg" data-trip><span>رحلتي</span><i style="--p:${Math.max(P.p,P.d?2:0)}%"></i></button>`}
function trip(){stop();ROAD=null;setAc(null);const P=prog(),pc=x=>x.n?Math.round(x.d/x.n*100):0;
 app.innerHTML=`<section class="scr open pop trp"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button></div><h2 class="bn">رحلتي</h2>
 <div class="tpbig"><b>${ar(P.d)}</b><span>${P.d?'حملتَها معك، من '+ar(P.n)+' عنوانًا':'من '+ar(P.n)+' عنوانًا… تبدأ بأوّلها'}</span><i><u style="--p:${P.p}%"></u></i></div>
 ${P.hz&&P.hz.ay?`<p class="tphz">وحفظتَ <b>${ar(P.hz.ay)}</b> من ${ar(P.hz.n)} آيةً من سورة ${P.hz.name}</p>`:''}
 <div class="tpex"><b>الامتحان الختامي</b><span>١ آذار ٢٠٢٧، في آخر الطريق</span></div>
 <div class="tpl">${P.L.map(x=>`<button class="tpr" data-bag="${x.i}"><span class="tpn">${x.b.name}</span><span class="tpc">${x.d?ar(x.d)+' من '+ar(x.n):'لم تبدأ'}</span><i><u style="--p:${pc(x)}%"></u></i></button>`).join('')}</div>
 <div class="tpset"><h4>المراجعة</h4><p>تعيد عليك ما أخطأت فيه بعد أيّام، قبل أن تنساه.</p>${(n=>n?`<button class="rvp tprv" data-review>راجِع الآن <em>${ar(n)}</em></button>`:`<p class="rv0 tprv">لا شيء ينتظرك اليوم</p>`)(reviewCount())}<label><input type="checkbox" data-rvtg ${S.showRv!==false?'checked':''}><span>أظهِرها في الصفحة الرئيسيّة أيضًا</span></label></div>
 ${P.hz?`<div class="tpset"><h4>الحفظ</h4><p>${P.hz.ay?`حفظتَ ${ar(P.hz.ay)} من ${ar(P.hz.n)} آيةً من سورة ${P.hz.name}.`:`احفظ سورة ${P.hz.name} خطوةً خطوة، وتعود إليك المقاطع في وقتها.`}</p><button class="rvp tprv" data-hf="open.${P.hz.i}.${P.hz.ti||0}">${P.hz.ay?'تابِع الحفظ':'ابدأ الحفظ'}</button><label><input type="checkbox" data-hftg ${S.showHf?'checked':''}><span>أظهِره في الصفحة الرئيسيّة أيضًا</span></label></div>`:''}
 <div class="tprs"><button class="abl" data-rsq>ابدأ رحلتك من جديد</button><div class="tprc" hidden><p>سيُمحى كلّ ما سجّله التطبيق على هذا الجهاز: العناوين التي أتممتها، والطريق، والحفظ، والمراجعة، والألغاز… ولا يمكن التراجع عن ذلك.</p><button class="cta" data-rsgo>نعم، ابدأ من جديد</button><button class="ghost" data-rsno>لا، أبقِ رحلتي</button></div></div>
 </section>`;window.scrollTo(0,0)}
function tripShare(){const P=prog(),top=P.L.filter(x=>!x.u&&x.d).sort((a,b)=>b.d/b.n-a.d/a.n)[0];
 shareTxt(`«حقائب المسافر»… أين وصلتُ:\n\nأتممتُ ${ar(P.d)} من ${ar(P.n)} عنوانًا (${ar(P.p)}٪)`+(P.hz&&P.hz.ay?`\nوحفظتُ ${ar(P.hz.ay)} آيةً من سورة ${P.hz.name}`:'')+(top?`\nوأكثر حقيبةٍ قطعتُها: «${top.b.name}» (${ar(top.d)} من ${ar(top.n)})`:'')+`\n\nوأنت… أين وصلت؟\n${APPURL}`)}
addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-hftg]')){S.showHf=e.target.checked;save();toast(S.showHf?'سيظهر الحفظ في الصفحة الرئيسيّة':'أُخفي الحفظ من الصفحة الرئيسيّة')}if(e.target.matches&&e.target.matches('[data-rvtg]')){S.showRv=e.target.checked;save();toast(S.showRv?'ستظهر المراجعة في الصفحة الرئيسيّة':'أُخفيت المراجعة من الصفحة الرئيسيّة')}});
function learn(){stop();ROAD=null;setAc(null);
 app.innerHTML=`<section class="scr open pop abp lrn"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button></div><h2 class="bn">ماذا في الحقائب؟</h2>
 <p class="lrin">في كلّ حقيبةٍ قصصٌ قصيرة وأسئلة… وهذا ما تخرج به منها:</p>
 ${BAGS.map((b,i)=>LEARN[b.id]?`<button class="lrr" data-bag="${i}"><b>${b.name}</b><span>${LEARN[b.id]}</span></button>`:'').join('')}
 <h3 class="lrh">وكيف يبقى معك؟</h3>
 ${HOW.map(h=>`<div class="lrr lrw"><b>${h[0]}</b><span>${h[1]}</span></div>`).join('')}
 </section>`;window.scrollTo(0,0)}