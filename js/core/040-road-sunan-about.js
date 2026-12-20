

/* ===== طريق المسافر ===== */
let ROAD=null,RDS=null,RDK='';
function roadList(){const kk=BAGS.map(b=>b.id).join();if(RDS&&RDK===kk)return RDS;RDK=kk;const lanes=['b1','b13','b12','b3','b8','b5','b6','b9','b4','b11'].map(id=>{const bi=BAGS.findIndex(b=>b.id===id),b=BAGS[bi];return b.titles.map((t,ti)=>({k:'t',bi,ti,n:(b.kind==='mix'?'سورة ':'')+t.name,bag:b.name,c:b.color,skip:t.list}))}).map(l=>l.filter(x=>!x.skip));
 const pzi=BAGS.findIndex(b=>b.kind==='puzzle'),po=['wd','cn','tl','gs','mm','ph','sl'].map(id=>PZL.findIndex(z=>z.id===id));RDS=[];let c=0,pn=0,more=true;
 for(let r=0;more;r++){more=false;lanes.forEach(l=>{if(l[r]){more=true;RDS.push(l[r]);if(++c%4===0){const pk=po[pn++%po.length];RDS.push({k:'p',bi:pzi,pk,n:PZL[pk].n,bag:'استراحة',e:PZL[pk].e,c:'#9b8ad6'})}}})}
 return RDS}
/*RDSYNC*/function rdOk(k){const L=roadList(),s=L[k];if(!s)return false;if(k<(S.rd||0)||(S.rdx&&S.rdx[k]))return true;
 if(s.k==='t'){const b=BAGS[s.bi],t=b&&b.titles[s.ti];return !!(b&&t&&isDone(b,t))}
 const z=PZL[s.pk],n=(z&&S.pzl&&S.pzl[z.id]&&S.pzl[z.id].n)||0;let j=0;for(let i=0;i<=k;i++)if(L[i].k==='p'&&L[i].pk===s.pk)j++;return n>=j}
function roadAt(){const L=roadList();for(let k=0;k<L.length;k++)if(!rdOk(k))return k;return L.length}
function roadN(){const L=roadList();let n=0;for(let k=0;k<L.length;k++)if(rdOk(k))n++;return n}
function road(){stop();ROAD=null;const L=roadList(),at=roadAt(),off=[6,23,40,23];
 app.innerHTML=`<section class="scr open pop rdp"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="pzt">طريق المسافر</span><span class="pzm">${ar(roadN())} من ${ar(L.length)}</span></div>
 <p class="pzh">محطّاتٌ قصيرة من كلّ الحقائب، واحدةً بعد واحدة. ${at>=L.length?'<b>أتممتَ الطريق كلّه… ما شاء الله.</b>':'محطّتك الآن مضيئة.'}</p><p class="rdex">وفي آخر الطريق امتحانٌ ختامي في ١ آذار ٢٠٢٧ إن شاء الله.</p>
 <div class="rd" id="rd"><svg id="rdl"></svg>${L.map((s,k)=>{const st=rdOk(k)?'dn':k===at?'cu':'lk';return `<div class="rdr" style="margin-inline-start:${off[k%4]}%"><button class="rdn ${st}${s.k==='p'?' pz':''}" data-rdgo="${k}" style="--c:${s.c}">${st==='dn'?'✓':s.k==='p'?s.e:ar(k+1)}</button><span class="rdt"><b>${s.n}</b><small>${s.bag}</small></span></div>`}).join('')}</div><p class="rdexe">وفي آخر الطريق: الامتحان الختامي<br><small>١ آذار ٢٠٢٧ إن شاء الله</small></p></section>`;
 requestAnimationFrame(()=>{roadLines();const cu=document.querySelector('.rdn.cu');if(cu)cu.scrollIntoView({block:'center'})})}
function roadLines(){const g=document.getElementById('rd'),sv=document.getElementById('rdl');if(!g)return;const R=g.getBoundingClientRect(),ns=[...g.querySelectorAll('.rdn')].map(n=>{const b=n.getBoundingClientRect();return[b.left+b.width/2-R.left,b.top+b.height/2-R.top]});
 const at=roadAt(),seg=(a,b)=>{let d=`M${ns[a][0]} ${ns[a][1]}`;for(let k=a+1;k<=b;k++){const p=ns[k-1],q=ns[k],my=(p[1]+q[1])/2;d+=` C${p[0]} ${my} ${q[0]} ${my} ${q[0]} ${q[1]}`}return d};
 sv.setAttribute('viewBox',`0 0 ${R.width} ${R.height}`);sv.style.height=R.height+'px';
 sv.innerHTML=`<path class="all" d="${seg(0,ns.length-1)}"/>${at>0?`<path class="dn" d="${seg(0,Math.min(at,ns.length-1))}"/>`:''}`}
function roadGo(k){const L=roadList(),at=roadAt();if(k>at&&!rdOk(k)){toast('أكمل المحطّة المضيئة أوّلًا');return}const s=L[k];ROAD=k;if(s.k==='p'){pzlOpen(s.bi,s.pk);ROAD=k}else play(s.bi,s.ti)}
function roadDone(){if(ROAD==null)return false;S.rdx=S.rdx||{};S.rdx[ROAD]=1;if(ROAD===(S.rd||0))S.rd=ROAD+1;save();return true}
function roadBtns(){const L=roadList(),nx=ROAD+1<L.length&&(ROAD+1<=roadAt()||rdOk(ROAD+1))?L[ROAD+1]:null;
 return `<div class="rdend"><em>محطّة ${ar(ROAD+1)} من ${ar(L.length)}</em>${nx?`<button class="cta" data-rdgo="${ROAD+1}">المحطّة التالية: ${nx.n} ←</button>`:''}<button class="ghost" data-road>خريطة الطريق</button></div>`}
addEventListener('resize',roadLines);

/*NOWEAK*/SL.forEach(g=>{g.i=g.i.filter(x=>!x[3])});
const SLN=SL.reduce((a,g)=>a+g.i.length,0);
const ldate=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
let SLo=null;
function slSt(){if(!S.sl||S.sl.d!==ldate())S.sl={d:ldate(),k:[]};return S.sl}
function slWord(n){return n===0?'لم تبدأ بعد… وأمامك يومٌ كامل':n<10?'بدايةٌ طيّبة':n<40?'ما شاء الله… استمرّ':n<100?'يومٌ عامرٌ بالسنّة':'كأنّك تتبع خطاه ﷺ خطوةً خطوة'}
function sunList(bi){stop();const st=slSt(),b=BAGS[bi];
 if(SLo===null)SLo=-1;
 app.innerHTML=`<section class="scr open pop slp"><div class="bar"><button class="x" data-bag="${bi}" aria-label="رجوع">›</button><span class="hic" style="--c:${b.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">سننُ يومك كلّها</h2>
 <div class="slpr"><div class="slnum"><b id="sldn">${ar(st.k.length)}</b><span>من ${ar(SLN)} سنّة اليوم</span></div><div class="slbar"><i id="slbr" style="width:${st.k.length/SLN*100}%"></i></div><p id="slw">${slWord(st.k.length)}</p></div>
 <p class="slnote">اضغط على السنّة لترى دليلها، وعلى الدائرة إذا طبّقتَها. القائمة تبدأ من جديد كلّ يوم.</p>
 ${SL.map((g,gi)=>{const dn=g.i.filter((_,k)=>st.k.includes(gi+'.'+k)).length;return `<div class="slg${SLo===gi?' open':''}" id="slg${gi}"><button class="slh" data-slg="${gi}"><span class="sle">${g.e}</span><span class="sln">${g.n}</span><span class="slc" id="slc${gi}">${ar(dn)} من ${ar(g.i.length)}</span><span class="slar">‹</span></button>
 <div class="sli">${g.i.map((x,k)=>{const id=gi+'.'+k,on=st.k.includes(id);return `<div class="slr${on?' on':''}" id="slr${gi}_${k}"><button class="slk" data-slk="${id}" aria-label="طبّقتُها">${on?'✓':''}</button><button class="slt" data-slt="${id}"><span>${x[0]}${x[3]?'<em>مختلفٌ في صحّته</em>':''}</span><span class="slev"><q>${x[1]}</q><small>${x[2]}</small></span></button></div>`}).join('')}</div></div>`}).join('')}
 <p class="slsrc">المرجع في جمعها: «أكثر من ١٠٠٠ سنّة في اليوم والليلة» لخالد الحسينان</p>
 </section>`}
function slToggle(id){const st=slSt(),k=st.k.indexOf(id);if(k>=0)st.k.splice(k,1);else st.k.push(id);save();
 const[gi,ii]=id.split('.'),r=document.getElementById('slr'+gi+'_'+ii),on=k<0;r.classList.toggle('on',on);r.querySelector('.slk').textContent=on?'✓':'';
 if(on){r.classList.remove('pulse');void r.offsetWidth;r.classList.add('pulse')}
 const g=SL[+gi],dn=g.i.filter((_,j)=>st.k.includes(gi+'.'+j)).length;document.getElementById('slc'+gi).textContent=ar(dn)+' من '+ar(g.i.length);
 document.getElementById('sldn').textContent=ar(st.k.length);document.getElementById('slbr').style.width=st.k.length/SLN*100+'%';document.getElementById('slw').textContent=slWord(st.k.length)}
function slGroup(gi){const el=document.getElementById('slg'+gi),o=!el.classList.contains('open');document.querySelectorAll('.slg.open').forEach(x=>x.classList.remove('open'));if(o){el.classList.add('open');SLo=gi;setTimeout(()=>el.scrollIntoView({behavior:'smooth',block:'start'}),60)}else SLo=-1}
function play(bi,ti){const t=BAGS[bi].titles[ti];if(lvLocked(bi,ti)){toast('أكمل «'+BAGS[bi].titles[ti-1].name+'» أوّلًا — نصف أسئلته على الأقلّ');return}if(t.list)return sunList(bi);run(t,{bi,ti})}
const ABOUT=[['q','«كُن في الدنيا كأنّك غريبٌ أو عابرُ سبيل»','رواه البخاري'],
 'كلّنا مسافرون. نحمل همومنا ونمشي، ولا أحد منّا وجد سعادةً تدوم.',
 'وكلّ مسافرٍ يعرف أنّ الطريق لا يسأله في آخره: كم ارتحتَ؟ بل: ماذا حملتَ معك؟',
 'وما نصنعه مع الله ومع الناس لا يضيع. يعود إلينا هنا، قبل أن نلقاه هناك.',
 'ثم يأتي يومٌ يقول فيه الإنسان:',
 ['q','﴿يَٰلَيۡتَنِي قَدَّمۡتُ لِحَيَاتِي﴾','الفجر: ٢٤'],
 ['s','أي: لحياته الباقية الدائمة. فالحياة التي تستحقّ السعي هي الحياة في دار القرار.','بتصرّف عن تفسير السعدي'],
 'ونحن اليوم نقضي أكثر ساعاتنا على شاشة. نخرج منها كما دخلنا، وأحيانًا أثقل.',
 'هذا التطبيق لا يطلب منك أن تترك هاتفك. يطلب دقائق منه فقط، كلّ يوم: آيةً تقف عندها، حديثًا يغيّر تصرّفًا، قصّةً تبقى معك.',
 ['q','«أحبُّ الأعمال إلى الله أدومُها وإن قلّ»','متّفق عليه'],
 ['b','خُذ حقيبةً واحدة اليوم. والطريق يُكمل الباقي.'],
 ['e','وإن كان عندك اقتراح، أو تصحيح، أو فكرة لحقيبةٍ جديدة… فالحقائب تتّسع.']];
const APPVER='إصدار تجريبي';
function about(){stop();ROAD=null;
 app.innerHTML=`<section class="scr open pop abp"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button></div><h2 class="bn">قبل أن تسافر</h2>
 ${ABOUT.map(l=>typeof l==='string'?`<p>${l}</p>`:l[0]==='q'?`<blockquote${/^«/.test(l[1])?' class="h"':''}>${l[1]}<small>${l[2]}</small></blockquote>`:l[0]==='s'?`<p class="abs">${l[1]}<small>${l[2]}</small></p>`:l[0]==='b'?`<p class="abb">${l[1]}</p>`:`<p class="abe">${l[1]}</p>`).join('')}
 <button class="cta" data-home>إلى الحقائب</button><button class="ghost" data-absh>شارك هذه الكلمة ↗</button><p class="ver">${APPVER} · كانون الأول ٢٠٢٦</p></section>`;window.scrollTo(0,0)}
function aboutShare(){shareTxt('«حقائب المسافر»… قبل أن تسافر\n\n'+ABOUT.map(l=>typeof l==='string'?l:l[0]==='q'?l[1]+' ('+l[2]+')':l[1]).join('\n\n')+'\n\n'+APPURL)}
function reviewCount(){return srsDue(new Set(),999).length+(chkCard()?1:0)}
function startReview(){const ck=chkCard(),due=srsDue(new Set(),10);if(!ck&&!due.length){toast('لا شيء ينتظر المراجعة الآن');return}
 run({id:'_rev',name:'مراجعة',_rev:1,cards:[...(ck?[ck]:[]),...due]},{rev:true,bi:0})}