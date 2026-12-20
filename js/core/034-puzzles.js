
const APPURL='https://fast-reads.github.io/haqaib/';
const dstr=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function dayMark(){S.dy=S.dy||{n:0,l:[]};const t=dstr(new Date());if(S.dy.l.includes(t))return false;S.dy.l.push(t);S.dy.l=S.dy.l.slice(-40);S.dy.n++;save();return true}
const ordD=n=>n===1?'يومك الأوّل':'يومك الـ'+ar(n);
function weekHTML(){const d=S.dy||{n:0,l:[]},nm=['ح','ن','ث','ر','خ','ج','س'],now=new Date();let o='';
 for(let k=6;k>=0;k--){const x=new Date(now);x.setDate(now.getDate()-k);const on=d.l.includes(dstr(x));o+=`<i class="${on?'on':''}${k===0?' td':''}">${on?FLW:nm[x.getDay()]}</i>`}
 return `<div class="wkst"><div class="wkd">${o}</div><span>${d.n?ordD(d.n)+' مع الزاد':'ابدأ يومك الأوّل مع الزاد'}</span></div>`}
async function shareTxt(t){try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(t);toast('نُسخت النتيجة… ألصقها حيث تشاء')}catch(e){toast('لم يسمح المتصفّح بالنسخ')}}
let PZ=null;
function pzlStat(id){S.pzl=S.pzl||{};return S.pzl[id]||(S.pzl[id]={n:0,b:null})}
function pzlHome(i){stop();const b=BAGS[i];
 app.innerHTML=`<section class="scr open pop"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${b.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${b.name}</h2><p class="sub">ألغازٌ من زادك… لتبقى معك</p>
 ${PZL.map((z,k)=>{const s=pzlStat(z.id);return `<button class="ti" data-pzl="${i}.${k}"><span class="n pze">${z.e}</span><span><h3>${z.n}</h3><p>${z.d}${s.n?` · لعبتَها ${cnt(s.n,['مرّة','مرّتين','مرّات','مرّة'])}`:''}</p></span></button>`}).join('')}
 </section>`}
function pzlShell(i,z,help,body){app.innerHTML=`<section class="scr open pop pzs"><div class="bar"><button class="x" data-bag="${i}" aria-label="رجوع">›</button><span class="pzt">${z.n}</span><span class="pzm" id="pzm"></span></div><p class="pzh">${help}</p><div id="pzb">${body}</div><div id="pzend"></div></section>`}
function pzlEnd(html,score,sh){const nd=dayMark();PZ.share=sh?`حقائب المسافر · ${PZ.z.n}\n${sh}\n\n${APPURL}`:null;const z=PZ.z,s=pzlStat(z.id);s.n++;let best=false;if(score!=null&&(s.b==null||score<s.b)){s.b=score;best=s.n>1}save();
 document.getElementById('pzend').innerHTML=`<div class="pzw pop">${best?'<em class="pzbest">أفضل نتيجةٍ لك</em>':''}${html}${PZ.share?'<button class="cta shr" data-pzsh>شارك نتيجتك ↗</button>':''}<button class="cta" data-pzl="${PZ.bi}.${PZ.k}">لغزٌ آخر ↺</button><button class="ghost" data-bag="${PZ.bi}">رجوع إلى الاستراحة</button></div>`;
 if(ROAD!=null){roadDone();const w=document.querySelector('#pzend .pzw');w.querySelectorAll('button:not(.shr)').forEach(b=>b.remove());w.insertAdjacentHTML('beforeend',roadBtns())}
 setTimeout(()=>(document.getElementById('pzend')||{scrollIntoView(){}}).scrollIntoView({behavior:'smooth',block:'start'}),250)}
function pzlOpen(i,k){stop();const z=PZL[k];PZ={bi:i,k,z};
 if(z.id==='wd')return wdStart();if(z.id==='cn')return cnStart();if(z.id==='tl')return tlStart();if(z.id==='gs')return gsStart();if(z.id==='sl')return slzStart();if(z.id==='mm')return mmStart();if(z.id==='ph')return phStart()}
const cnt=(n,w)=>n===1?w[0]:n===2?w[1]:(n>=3&&n<=10?ar(n)+' '+w[2]:ar(n)+' '+w[3]);
const pref=(arr,seen,n)=>{const a=shuffle(arr.filter(seen)),b=shuffle(arr.filter(x=>!seen(x)));return a.slice(0,Math.ceil(n*.6)).concat(b).concat(a.slice(Math.ceil(n*.6))).slice(0,n)};
/* ---- حزّر الترتيب ---- */
function gsStart(){const su=BAGS.find(b=>b.kind==='mix').titles,ms=S.mixSeen||{};
 const pick=pref(su,t=>ms[t.id],5);PZ.ans=pick.slice().sort((a,b)=>a.no-b.no);PZ.pool=shuffle(pick);PZ.cur=[];PZ.rows=[];PZ.max=7;
 pzlShell(PZ.bi,PZ.z,'ضع السور الخمس بترتيبها في المصحف. بعد كلّ محاولة تعرف <b>كم سورةً</b> في مكانها الصحيح… لا أيّها.','<div id="gsr"></div><div class="gsc" id="gsc"></div><div class="gsp" id="gsp"></div><button class="cta" id="gsgo" data-gsgo disabled>تحقّق</button>');gsDraw()}
function gsDraw(){const R=document.getElementById('gsr');
 R.innerHTML=PZ.rows.map((r,n)=>`<div class="gsrow"><span class="gsn">${ar(n+1)}</span>${r.g.map(t=>`<span class="gsx">${t.name}</span>`).join('')}<span class="gsf">${'<i class="on"></i>'.repeat(r.c)}${'<i></i>'.repeat(5-r.c)}</span></div>`).join('');
 document.getElementById('gsc').innerHTML=`<span class="gsl">الأوّل</span>`+[0,1,2,3,4].map(j=>{const t=PZ.cur[j];return `<button class="gss${t?' on':''}" data-gss="${j}">${t?t.name:ar(j+1)}</button>`}).join('')+`<span class="gsl">الأخير</span>`;
 document.getElementById('gsp').innerHTML=PZ.pool.map((t,j)=>`<button class="gsk${PZ.cur.includes(t)?' used':''}" data-gsk="${j}">${t.name}</button>`).join('');
 document.getElementById('gsgo').disabled=PZ.cur.filter(Boolean).length<5;
 document.getElementById('pzm').textContent=`${ar(PZ.rows.length)} من ${ar(PZ.max)}`}
function gsPick(j){if(PZ.done)return;const t=PZ.pool[j];const k=PZ.cur.indexOf(t);if(k>=0)PZ.cur[k]=undefined;else{let e=[0,1,2,3,4].find(x=>!PZ.cur[x]);if(e===undefined)return;PZ.cur[e]=t}gsDraw()}
function gsSlot(j){if(PZ.done)return;PZ.cur[j]=undefined;gsDraw()}
function gsGo(){const g=PZ.cur.slice(),c=g.filter((t,j)=>t===PZ.ans[j]).length;PZ.rows.push({g,c});
 const win=c===5,lose=!win&&PZ.rows.length>=PZ.max;PZ.cur=win||lose?g:[];if(!win&&!lose)PZ.cur=[];gsDraw();
 if(win||lose){PZ.done=1;document.getElementById('gsgo').remove();document.getElementById('gsp').remove();
  pzlEnd(`<h3>${win?(PZ.rows.length<=3?'ما شاء الله!':'ها هي بترتيبها'):'قاربتَ…'}</h3><p>${win?`رتّبتها في ${cnt(PZ.rows.length,['محاولةٍ واحدة','محاولتين','محاولات','محاولة'])}`:'هذا هو الترتيب:'}</p><ol class="gsa">${PZ.ans.map(t=>`<li><b>${ar(t.no)}</b>${t.name}</li>`).join('')}</ol>`,win?PZ.rows.length:null,`${win?ar(PZ.rows.length):'✗'}/${ar(PZ.max)}\n\n`+PZ.rows.map(r=>'🟩'.repeat(r.c)+'⬛'.repeat(5-r.c)).join('\n'))}}
/* ---- زلّق الذكر ---- */
function slzStart(){const hz=S.hz||{},zs=BAGS.find(b=>b.id==='b7').titles.flatMap(t=>t.cards).filter(c=>c.t==='zk'&&c.g==='صحيح'&&!/﴿/.test(c.x)).filter(c=>{const n=c.x.split(/\s+/).length;return n>=8&&n<=34});
 const c=pref(zs,c=>hz[c.id]&&hz[c.id].m>0,1)[0],w=c.x.split(/\s+/),per=w.length/8,parts=[];for(let k=0;k<8;k++)parts.push(w.slice(Math.round(k*per),Math.round((k+1)*per)).join(' '));
 PZ.c=c;PZ.parts=parts;let b=[0,1,2,3,4,5,6,7,8],e=8,last=-1;const R=Math.random;
 for(let n=0;n<60||b.every((v,j)=>v===j);n++){const r=e/3|0,col=e%3,nb=[];if(r>0)nb.push(e-3);if(r<2)nb.push(e+3);if(col>0)nb.push(e-1);if(col<2)nb.push(e+1);const o=nb.filter(x=>x!==last),t=o[R()*o.length|0];b[e]=b[t];b[t]=8;last=e;e=t}
 PZ.b=b;PZ.mv=0;PZ.peek=0;
 pzlShell(PZ.bi,PZ.z,`<b>${c.h}</b> — حرّك القطع إلى الفراغ حتى يُقرأ الذكر من اليمين إلى اليسار، سطرًا سطرًا.`,'<div class="slz" id="slz"></div><button class="ghost slpk" data-slpk>لمحة سريعة</button>');slzDraw()}
function slzDraw(){document.getElementById('slz').innerHTML=PZ.b.map((v,j)=>v===8?`<span class="sz e"></span>`:`<button class="sz${v===j?' ok':''}" data-sz="${j}">${PZ.parts[v]}</button>`).join('');document.getElementById('pzm').textContent=`${ar(PZ.mv)} حركة`}
function slzTap(j){if(PZ.done)return;const e=PZ.b.indexOf(8),d=Math.abs(e-j);if(!((d===3)||(d===1&&(e/3|0)===(j/3|0))))return;PZ.b[e]=PZ.b[j];PZ.b[j]=8;PZ.mv++;slzDraw();
 if(PZ.b.every((v,k)=>v===k)){PZ.done=1;document.querySelector('[data-slpk]').remove();const c=PZ.c;
  pzlEnd(`<h3>عاد الذكر كما هو</h3><p>في ${cnt(PZ.mv,['حركةٍ واحدة','حركتين','حركات','حركة'])}${PZ.peek?` و${cnt(PZ.peek,['لمحة','لمحتين','لمحات','لمحة'])}`:''}</p><blockquote class="pzq">${c.x}</blockquote>${c.f?`<p class="pzf">${c.f}</p>`:''}<small class="pzs2">${c.s}</small>`,PZ.mv+PZ.peek*10)}}
function slzPeek(btn){PZ.peek++;const el=document.getElementById('slz');el.classList.add('peek');el.dataset.t=PZ.c.x;setTimeout(()=>el.classList.remove('peek'),2200)}
/* ---- ذاكرة الجوائز ---- */
function mmStart(){const P=BAGS.find(b=>b.kind==='prizes').items,pz=S.pz||{},used=new Set(),pool=[];
 pref(P,x=>pz[x.p],P.length).forEach(x=>{if(pool.length<6&&!used.has(x.g)){used.add(x.g);pool.push(x)}});
 PZ.pairs=pool;PZ.cards=shuffle(pool.flatMap((x,k)=>[{k,t:'d',s:x.d},{k,t:'p',s:x.p}]));PZ.open=[];PZ.got=new Set();PZ.mv=0;
 pzlShell(PZ.bi,PZ.z,'اقلب بطاقتين: إن كانت إحداهما <b>عملًا</b> والأخرى <b>جائزته</b>… بقيتا مكشوفتين.','<div class="mm" id="mm"></div>');mmDraw()}
function mmDraw(){/*MMGUARD*/if(!PZ.cards||!document.getElementById('mm'))return;document.getElementById('mm').innerHTML=PZ.cards.map((c,j)=>{const up=PZ.open.includes(j)||PZ.got.has(c.k);return `<button class="mc${up?' up':''}${PZ.got.has(c.k)?' got':''} ${c.t}" data-mc="${j}"><span class="mb">${FLW}</span><span class="mf"><em>${c.t==='d'?'العمل':'الجائزة'}</em>${c.s}</span></button>`}).join('');document.getElementById('pzm').textContent=`${ar(PZ.mv)} محاولة`}
function mmTap(j){if(PZ.done||PZ.lock)return;const c=PZ.cards[j];if(PZ.got.has(c.k)||PZ.open.includes(j))return;PZ.open.push(j);
 if(PZ.open.length===2){PZ.mv++;const[a,b]=PZ.open.map(x=>PZ.cards[x]);if(a.k===b.k&&a.t!==b.t){PZ.got.add(a.k);PZ.open=[];mmDraw();
   const x=PZ.pairs[a.k];PZ.last=x;document.querySelector('.pzh').innerHTML=`<b>${x.p}</b> ← ${x.d}<small> (${x.s})</small>`;
   if(PZ.got.size===PZ.pairs.length){PZ.done=1;pzlEnd(`<h3>وصلتَ كلّ عملٍ بجائزته</h3><p>في ${cnt(PZ.mv,['محاولةٍ واحدة','محاولتين','محاولات','محاولة'])}</p><ul class="mml">${PZ.pairs.map(x=>`<li><b>${x.p}</b><span>${x.d}</span><small>${x.s}</small></li>`).join('')}</ul>`,PZ.mv)}return}
  mmDraw();PZ.lock=1;setTimeout(()=>{PZ.open=[];PZ.lock=0;mmDraw()},1100);return}
 mmDraw()}
/* ---- المسار ---- */
function phStart(){S.phI=((S.phI==null?-1:S.phI)+1)%PATHS.length;save();const P=PATHS[S.phI];PZ.p=P;PZ.ord=shuffle(P.s.map((_,k)=>k));PZ.nx=0;PZ.err=0;
 pzlShell(PZ.bi,PZ.z,`<b>${P.n}</b> — اضغط السنن بترتيبها، من الأولى إلى الأخيرة.`,'<div class="ph" id="ph"><svg class="phl" id="phl"></svg></div>');phDraw()}
function phDraw(){const g=document.getElementById('ph');g.querySelectorAll('.pt').forEach(x=>x.remove());
 g.insertAdjacentHTML('beforeend',PZ.ord.map((k,j)=>`<button class="pt${k<PZ.nx?' ok':''}" data-pt="${j}" id="pt${k}">${k<PZ.nx?`<b>${ar(k+1)}</b>`:''}${PZ.p.s[k][0]}</button>`).join(''));phLines();document.getElementById('pzm').textContent=PZ.err?`${ar(PZ.err)} خطأ`:''}
function phLines(){const g=document.getElementById('ph'),sv=document.getElementById('phl'),R=g.getBoundingClientRect();let d='';
 for(let k=1;k<PZ.nx;k++){const a=document.getElementById('pt'+(k-1)).getBoundingClientRect(),b=document.getElementById('pt'+k).getBoundingClientRect();
  d+=`<line x1="${a.left+a.width/2-R.left}" y1="${a.top+a.height/2-R.top}" x2="${b.left+b.width/2-R.left}" y2="${b.top+b.height/2-R.top}"/>`}
 sv.setAttribute('viewBox',`0 0 ${R.width} ${R.height}`);sv.innerHTML=d}
function phTap(j,btn){if(PZ.done)return;const k=PZ.ord[j];if(k<PZ.nx)return;
 if(k===PZ.nx){PZ.nx++;phDraw();if(PZ.nx===PZ.p.s.length){PZ.done=1;pzlEnd(`<h3>${PZ.err?'أتممتَ المسار':'مسارٌ بلا خطأ!'}</h3><p>${PZ.err?`مع ${cnt(PZ.err,['خطأٍ واحد','خطأين','أخطاء','خطأ'])}`:'ما شاء الله'}</p><ol class="pho">${PZ.p.s.map(x=>`<li>${x[0]}<small>${x[1]}</small></li>`).join('')}</ol>`,PZ.err)}}
 else{PZ.err++;btn.classList.remove('bad');void btn.offsetWidth;btn.classList.add('bad');document.getElementById('pzm').textContent=`${ar(PZ.err)} خطأ`}}
addEventListener('resize',()=>{if(document.getElementById('phl'))phLines()});

/* ===== كلمة السرّ (Wordle) ===== */
const WD=[
['السواك','«لولا أن أشقّ على أمّتي لأمرتهم بـ ـــ عند كلّ صلاة»','متّفق عليه'],
['النشور','«الحمد لله الذي أحيانا بعدما أماتنا وإليه ـــ»','رواه البخاري'],
['شفاعتي','مَن قال بعد الأذان «اللهمّ ربّ هذه الدعوة التامّة…»: «حلّت له ـــ يوم القيامة»','رواه البخاري'],
['البركة','«…حتى يلعق أصابعه؛ فإنّه لا يدري في أيّ طعامه ـــ»','رواه مسلم'],
['الدجال','«مَن حفظ عشر آياتٍ من أوّل سورة الكهف عُصم من ـــ»','رواه مسلم'],
['خيشومه','«فليستنثر ثلاثًا؛ فإنّ الشيطان يبيت على ـــ»','متّفق عليه'],
['الضحى','«…ويُجزئ من ذلك ركعتان يركعهما من ـــ»','رواه مسلم'],
['خادم','«فسبّحا ثلاثًا وثلاثين… فهو خيرٌ لكما من ـــ»','متّفق عليه'],
['الدنيا','«ركعتا الفجر خيرٌ من ـــ وما فيها»','رواه مسلم'],
['حافظ','مَن قرأ آية الكرسي عند نومه: «لن يزال عليك من الله ـــ»','رواه البخاري'],
['صدقة','«تبسّمك في وجه أخيك لك ـــ»','رواه الترمذي، وصحّحه الألباني'],
['تغضب','قال رجلٌ للنبي ﷺ: أوصني. قال: «لا ـــ»','رواه البخاري'],
['رحمتك','إذا دخلتَ المسجد: «اللهمّ افتح لي أبواب ـــ»','رواه مسلم'],
['فضلك','إذا خرجتَ من المسجد: «اللهمّ إنّي أسألك من ـــ»','رواه مسلم'],
['يليك','«يا غلام، سمِّ الله، وكُل بيمينك، وكُل ممّا ـــ»','متّفق عليه'],
['عشاء','«…قال الشيطان: لا مبيت لكم ولا ـــ»','رواه مسلم'],
['البحر','«…غُفرت خطاياه وإن كانت مثل زبد ـــ»','رواه مسلم'],
['يفترقا','«ما من مسلمَين يلتقيان فيتصافحان إلا غُفر لهما قبل أن ـــ»','أبو داود والترمذي، وصحّحه الألباني']
];
const WKB=['ضصثقفغعهخحج','شسيبلاتنمكة','ءظطذدزروىئؤ'];
function wdFb(g,w){const r=Array(w.length).fill('n'),c={};[...w].forEach((ch,i)=>{if(g[i]===ch)r[i]='y';else c[ch]=(c[ch]||0)+1});[...g].forEach((ch,i)=>{if(r[i]!=='y'&&c[ch]){r[i]='m';c[ch]--}});return r}
/*WDTOPIC*/const WDT={"السواك": "الطهارة", "النشور": "أذكار الاستيقاظ", "شفاعتي": "الأذان", "البركة": "آداب الطعام", "الدجال": "فضل سورة الكهف", "خيشومه": "سنن الاستيقاظ", "الضحى": "صلاة النافلة", "خادم": "أذكار النوم", "الدنيا": "السنن الرواتب", "حافظ": "أذكار النوم", "صدقة": "الأخلاق", "تغضب": "وصيّةٌ نبويّة", "رحمتك": "دخول المسجد", "فضلك": "الخروج من المسجد", "يليك": "آداب الطعام", "عشاء": "دخول البيت", "البحر": "الذكر بعد الصلاة", "يفترقا": "اللقاء والمصافحة"};
function wdStart(){S.wd=S.wd||{};let k,daily=S.wd.d!==ldate();
 if(daily){k=rng('wd'+ldate())()*WD.length|0;S.wd.d=ldate();S.wd.k=k;save()}else{do{k=Math.random()*WD.length|0}while(k===S.wd.last&&WD.length>1)}S.wd.last=k;
 PZ.w=WD[k];PZ.g=[];PZ.cur='';PZ.hint=1;PZ.rv=new Set([0]);PZ.daily=daily;
 pzlShell(PZ.bi,PZ.z,`${daily?'<b>كلمة اليوم</b> — ':''}كلمةٌ من حديثٍ نبويّ${WDT[PZ.w[0]]?` في <b>${WDT[PZ.w[0]]}</b>`:''}، من ${ar(PZ.w[0].length)} أحرف. أوّل حرفٍ ظاهر، وما أصبتَ مكانه يبقى ثابتًا، وكلّ محاولةٍ خاطئة تكشف لك حرفًا جديدًا حتى يبقى حرفان. <span class="wleg"><i class="y"></i>في مكانه <i class="m"></i>في الكلمة <i class="n"></i>ليس فيها</span>`,'<div class="wdh" id="wdh"><p class="wdcl">'+PZ.w[1]+'<small>'+PZ.w[2]+'</small></p></div><div class="wdg" id="wdg"></div><div class="wkb" id="wkb"></div>');wdDraw()}
function wdDraw(){const w=PZ.w[0],L=w.length;let html='';
 for(let r=0;r<6;r++){const g=PZ.g[r],fb=g?wdFb(g,w):null,live=r===PZ.g.length&&!PZ.done,cur=live?wdComp(PZ.cur):'';
  html+=`<div class="wr" style="--n:${L}">`+Array.from({length:L},(_,i)=>`<span class="wc ${fb?fb[i]:''}${live&&PZ.rv.has(i)?' hv':cur[i]?' f':''}">${g?g[i]:(cur[i]||'')}</span>`).join('')+`</div>`}
 document.getElementById('wdg').innerHTML=html;
 const ks={};PZ.g.forEach(g=>{const fb=wdFb(g,w);[...g].forEach((ch,i)=>{const o=ks[ch];if(fb[i]==='y'||(fb[i]==='m'&&o!=='y')||(!o))ks[ch]=fb[i]})});
 document.getElementById('wkb').innerHTML=WKB.map((row,ri)=>`<div class="wkr">${ri===2?'<button class="wk wide" data-wgo>✓</button>':''}${[...row].map(ch=>`<button class="wk ${ks[ch]||''}" data-wk="${ch}">${ch}</button>`).join('')}${ri===2?'<button class="wk wide" data-wdel>⌫</button>':''}</div>`).join('');
 document.getElementById('pzm').textContent=`${ar(PZ.g.length)} من ٦`}
function wdNeed(){return PZ.w[0].length-PZ.rv.size}
function wdComp(c){const w=PZ.w[0];let j=0;return Array.from({length:w.length},(_,i)=>PZ.rv.has(i)?w[i]:(c[j++]||''))}
function wdKey(ch){if(PZ.done||PZ.cur.length>=wdNeed())return;PZ.cur+=ch;wdDraw()}
function wdDel(){if(PZ.done)return;PZ.cur=PZ.cur.slice(0,-1);wdDraw()}
function wdHint(){PZ.hint=1;document.getElementById('wdh').innerHTML=`<p class="wdcl">${PZ.w[1]}<small>${PZ.w[2]}</small></p>`}
function wdGo(){const w=PZ.w[0];if(PZ.done)return;if(PZ.cur.length<wdNeed()){const r=document.querySelectorAll('.wr')[PZ.g.length];r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');return}
 const gs=wdComp(PZ.cur).join('');PZ.g.push(gs);const win=gs===w;PZ.cur='';if(win||PZ.g.length>=6)PZ.done=1;
 else{wdFb(gs,w).forEach((x,i)=>{if(x==='y')PZ.rv.add(i)});const hid=[...w].map((_,i)=>i).filter(i=>!PZ.rv.has(i));if(hid.length>2)PZ.rv.add(hid[Math.random()*hid.length|0])}wdDraw();
 if(PZ.done){document.getElementById('wkb').remove();document.getElementById('wdh').innerHTML='';
  pzlEnd(`<h3>${win?(PZ.g.length<=2?'ما شاء الله!':'عرفتَها'):'الكلمة كانت: '+w}</h3><p>${win?'في '+cnt(PZ.g.length,['محاولةٍ واحدة','محاولتين','محاولات','محاولة']):'وهذا حديثها:'}</p><blockquote class="pzq">${PZ.w[1].replace('ـــ',`<b class="wdw">${w}</b>`)}</blockquote><small class="pzs2">${PZ.w[2]}</small>`,win?PZ.g.length+(PZ.hint?.5:0):null,`${PZ.daily?'كلمة اليوم · ':''}${win?ar(PZ.g.length):'✗'}/٦${win&&!PZ.hint?' · بلا تلميح':''}\n\n`+PZ.g.map(g=>wdFb(g,w).map(x=>x==='y'?'🟩':x==='m'?'🟨':'⬛').join('')).join('\n'))}}
/* ===== الروابط (Connections) ===== */
const CN=[
 [['من سنن الوضوء',['المضمضة','الاستنثار','تخليل اللحية','الغرّة والتحجيل']],['من سنن النوم',['نفض الفراش','الشقّ الأيمن','النفث في الكفّين','الوضوء قبله']],['من سنن الطعام',['ثلاث أصابع','ممّا يليك','لعق الأصابع','اللقمة الساقطة']],['من سنن المسجد',['السكينة والوقار','الصفّ الأوّل','الدخول باليمنى','ركعتان قبل الجلوس']]],
 [['في سورة يوسف',['البئر','القميص','السجن','سبع بقرات']],['في سورة الكهف',['السفينة','الجدار','الجنّتان','الكلب']],['في سورة النمل',['الهدهد','العرش','وادي النمل','صرحٌ من قوارير']],['في سورة مريم',['جذع النخلة','المحراب','المهد','الصوم عن الكلام']]],
 [['للجمعة جوائز',['الاغتسال','التبكير','الإنصات','المشي لا الركوب']],['صيامٌ له جائزة',['يوم عرفة','عاشوراء','ستٌّ من شوّال','ثلاثة أيّام كلّ شهر']],['نوافل لها جائزة',['ركعتا الفجر','ركعتا الضحى','أربعٌ قبل العصر','ثنتا عشرة ركعة']],['كلماتٌ لها جائزة',['سبحان الله وبحمده','التهليل مئة مرّة','الصلاة على النبي ﷺ','سؤال الجنّة ثلاثًا']]],
 [['بعد الصلاة',['الاستغفار ثلاثًا','التسبيح ٣٣','«اللهمّ أعنّي على ذكرك»','البقاء في المصلّى']],['عند الاستيقاظ',['مسح النوم عن الوجه','خواتيم آل عمران','السواك أوّلًا','غسل اليدين قبل الإناء']],['عند اللقاء',['إفشاء السلام','المصافحة','التبسّم','الكلمة الطيّبة']],['عند الشراب',['ثلاثة أنفاس','الجلوس','باليمين','الحمد بعده']]]
];
function cnStart(){S.cnI=((S.cnI==null?-1:S.cnI)+1)%CN.length;save();const P=CN[S.cnI];PZ.P=P;PZ.tiles=shuffle(P.flatMap((g,gi)=>g[1].map(s=>({s,g:gi}))));PZ.sel=[];PZ.ok=[];PZ.err=0;PZ.hist=[];
 pzlShell(PZ.bi,PZ.z,'ستّ عشرة بطاقة… فيها <b>أربع مجموعات</b> خفيّة، كلّ مجموعةٍ أربع. اختر أربعًا ترى بينها رابطًا.','<div id="cnd"></div><div class="cng" id="cng"></div><div class="cnb"><button class="ghost" data-cnsh>بدّل الأماكن</button><button class="cta" id="cngo" data-cngo disabled>تحقّق</button></div>');cnDraw()}
function cnDraw(){document.getElementById('cnd').innerHTML=PZ.ok.map(gi=>`<div class="cnok c${gi} pop"><b>${PZ.P[gi][0]}</b><span>${PZ.P[gi][1].join(' · ')}</span></div>`).join('');
 const g=document.getElementById('cng');if(g)g.innerHTML=PZ.tiles.map((t,j)=>PZ.ok.includes(t.g)?'':`<button class="cn${PZ.sel.includes(j)?' on':''}" data-cn="${j}">${t.s}</button>`).join('');
 const b=document.getElementById('cngo');if(b)b.disabled=PZ.sel.length!==4;
 document.getElementById('pzm').innerHTML='<span class="cnl">'+'<i class="on"></i>'.repeat(4-PZ.err)+'<i></i>'.repeat(PZ.err)+'</span>'}
function cnTap(j){if(PZ.done)return;const k=PZ.sel.indexOf(j);if(k>=0)PZ.sel.splice(k,1);else if(PZ.sel.length<4)PZ.sel.push(j);cnDraw()}
function cnShuffle(){if(PZ.done)return;const sel=PZ.sel.map(j=>PZ.tiles[j]);PZ.tiles=shuffle(PZ.tiles);PZ.sel=sel.map(t=>PZ.tiles.indexOf(t));cnDraw()}
function cnFin(win){PZ.done=1;document.querySelector('.cnb').remove();if(!win){PZ.P.forEach((_,gi)=>{if(!PZ.ok.includes(gi))PZ.ok.push(gi)});cnDraw()}document.getElementById('cng').remove();
 pzlEnd(`<h3>${win?(PZ.err?'كشفتَ الروابط كلّها':'بلا خطأٍ واحد!'):'هذه هي الروابط'}</h3><p>${win?(PZ.err?'مع '+cnt(PZ.err,['خطأٍ واحد','خطأين','أخطاء','خطأ']):'ما شاء الله'):'جرّب لوحةً أخرى'}</p>`,win?PZ.err:null,`${win?'أخطاء: '+ar(PZ.err):'✗'}\n\n`+PZ.hist.map(r=>r.map(g=>['🟨','🟩','🟪','🟥'][g]).join('')).join('\n'))}
function cnGo(){const gs=PZ.sel.map(j=>PZ.tiles[j].g),c={};PZ.hist.push(gs.slice());gs.forEach(g=>c[g]=(c[g]||0)+1);const mx=Math.max(...Object.values(c)),h=document.querySelector('.pzh');
 if(mx===4){PZ.ok.push(gs[0]);PZ.sel=[];cnDraw();h.innerHTML=`<b>${PZ.P[gs[0]][0]}</b> ✓`;if(PZ.ok.length===4)cnFin(true);return}
 PZ.err++;h.innerHTML=mx===3?'<b>قريبٌ جدًّا…</b> واحدةٌ فقط ليست من المجموعة.':'ليست مجموعةً واحدة… أعد النظر.';
 document.querySelectorAll('.cn.on').forEach(x=>{x.classList.remove('bad');void x.offsetWidth;x.classList.add('bad')});
 document.getElementById('pzm').innerHTML='<span class="cnl">'+'<i class="on"></i>'.repeat(4-PZ.err)+'<i></i>'.repeat(PZ.err)+'</span>';if(PZ.err>=4)setTimeout(()=>cnFin(false),600)}
/* ===== القافلة (Timeline) ===== */
function tlStart(){const su=BAGS.find(b=>b.kind==='mix').titles,ms=S.mixSeen||{},pick=shuffle(pref(su,t=>ms[t.id],9));PZ.line=[pick[0]];PZ.deck=pick.slice(1);PZ.hp=3;PZ.tot=pick.length-1;PZ.hist=[];
 pzlShell(PZ.bi,PZ.z,'قافلةُ السور تسير بترتيب المصحف. ضع كلّ سورةٍ جديدة في <b>مكانها</b> من القافلة.','<div class="tlc" id="tlc"></div><div class="tl" id="tl"></div>');tlDraw()}
function tlDraw(flash){const c=PZ.deck[0];document.getElementById('tlc').innerHTML=c?`<span>أين تضع</span><b>سورة ${c.name}</b>`:'';
 const slot=j=>c&&!PZ.done?`<button class="tls" data-tl="${j}">＋</button>`:'<span class="tlj"></span>';
 document.getElementById('tl').innerHTML=`<small>أوّل المصحف</small>${slot(0)}`+PZ.line.map((t,j)=>`<div class="tli${flash&&flash.t===t?(flash.ok?' new':' miss'):''}"><b>${ar(t.no)}</b><span>${t.name}</span></div>${slot(j+1)}`).join('')+`<small>آخر المصحف</small>`;
 document.getElementById('pzm').innerHTML='<span class="tlh">'+'♥'.repeat(PZ.hp)+'<i>'+'♥'.repeat(3-PZ.hp)+'</i></span>'}
function tlTap(j){if(PZ.done)return;const c=PZ.deck.shift(),idx=PZ.line.filter(t=>t.no<c.no).length,ok=j===idx;PZ.hist.push(ok);if(!ok)PZ.hp--;PZ.line.splice(idx,0,c);
 const cl=c.cl&&c.cl[0];document.querySelector('.pzh').innerHTML=`${ok?'✓':'✗ مكانها هنا:'} <b>${c.name}</b> هي السورة ${ar(c.no)}${cl?` — ${cl.q}`:''}`;
 if(!PZ.deck.length||PZ.hp<=0)PZ.done=1;tlDraw({t:c,ok});
 const el=document.querySelector('.tli.new,.tli.miss');if(el)el.scrollIntoView({behavior:'smooth',block:'center'});
 if(PZ.done){const win=PZ.hp>0,m=3-PZ.hp;setTimeout(()=>pzlEnd(`<h3>${win?(m?'وصلت القافلة':'قافلةٌ بلا عثرة!'):'تعثّرت القافلة…'}</h3><p>${win?(m?'مع '+cnt(m,['عثرةٍ واحدة','عثرتين','عثرات','عثرة']):'ما شاء الله'):`رتّبتَ ${ar(PZ.tot-PZ.deck.length)} من ${ar(PZ.tot)}… وكلّ ما وضعتَه بقي في مكانه`}</p>`,win?m:null,'🐪 '+PZ.hist.map(o=>o?'🟩':'🟥').join('')+'\n'+'♥'.repeat(PZ.hp)+'♡'.repeat(3-PZ.hp)),700)}}