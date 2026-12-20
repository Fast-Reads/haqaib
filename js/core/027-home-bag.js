
function home(){stop();ROAD=null;setAc(null);
 const meta=b=>b.kind==='prizes'?`${ar(b.items.length)} جائزة`:(b.titles.length===0?'قريبًا':b.titles.length===1?'عنوان واحد':`${ar(b.titles.length)} عناوين`);
 app.innerHTML=`<section class="scr home pop"><div class="hd"><span class="orn2"></span><h1 class="wm"><svg class="wmb wmb-z" viewBox="100 130 350 290" aria-hidden="true"><g transform="rotate(-6 256 290)"><path d="M208 196v-30a24 24 0 0 1 24-24h48a24 24 0 0 1 24 24v30" fill="none" stroke="#36424e" stroke-width="16" stroke-linecap="round"/><rect x="112" y="190" width="288" height="210" rx="48" fill="#fff" stroke="#36424e" stroke-width="16"/><path d="M182 196v198M330 196v198" stroke="#f0643a" stroke-width="18" stroke-linecap="round"/><path d="M400 236c26 4 30 30 18 46" fill="none" stroke="#36424e" stroke-width="7" stroke-linecap="round"/><rect x="396" y="276" width="46" height="62" rx="12" fill="#f6c454" stroke="#36424e" stroke-width="8" transform="rotate(14 419 307)"/></g></svg><svg class="wmb wmb-a" viewBox="100 130 350 290" aria-hidden="true"><g transform="rotate(-4 256 290)"><path d="M210 196v-28a22 22 0 0 1 22-22h48a22 22 0 0 1 22 22v28" fill="none" stroke="#2a241c" stroke-width="14" stroke-linecap="round"/><rect x="112" y="190" width="288" height="206" rx="34" fill="#8b5e3c" stroke="#2a241c" stroke-width="12"/><rect x="132" y="210" width="248" height="166" rx="22" fill="none" stroke="#f3e3b5" stroke-width="4" stroke-dasharray="10 9" opacity=".75"/><path d="M112 262h288" stroke="#2a241c" stroke-width="8" opacity=".35"/><path d="M186 192v206M326 192v206" stroke="#c9973f" stroke-width="20"/><rect x="172" y="246" width="28" height="32" rx="5" fill="none" stroke="#f3e3b5" stroke-width="6"/><rect x="312" y="246" width="28" height="32" rx="5" fill="none" stroke="#f3e3b5" stroke-width="6"/><path d="M400 232c24 6 26 30 14 44" fill="none" stroke="#2a241c" stroke-width="6" stroke-linecap="round"/><rect x="392" y="270" width="44" height="60" rx="8" fill="#f3e3b5" stroke="#2a241c" stroke-width="7" transform="rotate(12 414 300)"/><circle cx="414" cy="284" r="5" fill="#2a241c" transform="rotate(12 414 300)"/></g></svg><svg class="wmb wmb-r" viewBox="90 120 380 310" aria-hidden="true"><path d="M104 168l12-20 12 20z" fill="#f7c548" stroke="#1d1d1f" stroke-width="5" stroke-linejoin="round"/><path d="M440 150v26M427 163h26" stroke="#1d1d1f" stroke-width="6" stroke-linecap="round"/><circle cx="452" cy="404" r="9" fill="#5fc4dc" stroke="#1d1d1f" stroke-width="5"/><path d="M98 380q10-12 20 0t20 0" fill="none" stroke="#1d1d1f" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-6 256 290)"><rect x="128" y="206" width="288" height="206" rx="40" fill="#f4878f"/><path d="M208 196v-30a24 24 0 0 1 24-24h48a24 24 0 0 1 24 24v30" fill="none" stroke="#1d1d1f" stroke-width="12" stroke-linecap="round"/><rect x="112" y="190" width="288" height="206" rx="40" fill="#fff" stroke="#1d1d1f" stroke-width="10"/><path d="M190 194v198M322 194v198" stroke="#5fc4dc" stroke-width="20"/><path d="M180 194v198M200 194v198M312 194v198M332 194v198" stroke="#1d1d1f" stroke-width="5"/><circle cx="256" cy="250" r="5" fill="#1d1d1f"/><circle cx="256" cy="292" r="5" fill="#1d1d1f"/><circle cx="256" cy="334" r="5" fill="#1d1d1f"/><path d="M400 232c24 6 26 30 14 44" fill="none" stroke="#1d1d1f" stroke-width="6" stroke-linecap="round"/><rect x="392" y="270" width="44" height="60" rx="8" fill="#f7c548" stroke="#1d1d1f" stroke-width="7" transform="rotate(14 414 300)"/></g></svg><svg class="wmb wmb-s" viewBox="100 130 350 290" aria-hidden="true"><defs><clipPath id="wmbsc"><rect x="112" y="190" width="288" height="206" rx="40"/></clipPath></defs><g transform="rotate(-6 256 290)"><path d="M208 196v-30a24 24 0 0 1 24-24h48a24 24 0 0 1 24 24v30" fill="none" stroke="#f4f1ea" stroke-width="14" stroke-linecap="round"/><rect x="112" y="190" width="288" height="206" rx="40" fill="#ef5a43"/><g clip-path="url(#wmbsc)" stroke="#f4f1ea" stroke-linecap="butt"><path d="M96 330L300 170" stroke-width="22"/><path d="M220 420L430 250" stroke-width="9"/><path d="M150 420l70-70" stroke-width="5"/></g><rect x="112" y="190" width="288" height="206" rx="40" fill="none" stroke="#f4f1ea" stroke-width="10"/><path d="M400 232c24 6 26 30 14 44" fill="none" stroke="#f4f1ea" stroke-width="6" stroke-linecap="round"/><rect x="392" y="270" width="44" height="60" rx="8" fill="#c9a24a" stroke="#f4f1ea" stroke-width="7" transform="rotate(14 414 300)"/><path d="M408 290q8-14 18-4" fill="none" stroke="#5f8f3e" stroke-width="6" stroke-linecap="round" transform="rotate(14 414 300)"/></g></svg><span class="tx">حَقَائِبُ الْمُسَافِرِ</span></h1><p class="tag">الاستعداد للسفر… فالقلم لا يتوقّف</p><div class="hlinks"><button class="hlk" data-about>قبل أن تسافر</button><button class="hlk" data-learn>ماذا في الحقائب؟</button>${progLine()}</div></div>
 <button class="dly" data-daily><span class="dl">زادُ اليوم</span><span class="dp"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></svg></span></button>
 ${window.HQ_ROAD_OFF?'':`<button class="rdb" data-road><span><b>طريق المسافر</b><small>${roadAt()>=roadList().length?'أتممتَ الطريق':'المحطّة '+ar(roadAt()+1)+' من '+ar(roadList().length)}، وفي آخره امتحان</small></span><i style="--p:${roadN()/roadList().length*100}%"></i></button>`}
 ${S.showRv===false/*RVON*/?'':(n=>n?`<button class="rvp" data-review>مراجعة ما قد تنساه <em>${ar(n)}</em></button>`:`<p class="rv0">المراجعة: لا شيء ينتظرك اليوم</p>`)(reviewCount())}
 <div class="bags">${BAGS.map((b,i)=>`<button class="bagc" data-bag="${i}" style="--c:${b.color}"><span class="ic"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span><span class="bn">${b.name}</span>${BSUB[b.id]?`<small class="bsub">${BSUB[b.id]}</small>`:''}</button>`).join('')}</div>
 <div class="abls"></div><p class="ver">${APPVER}</p></section>`}

const EMO={s1:'🔑📖',s2:'🐄❓❓❓',s12:'✨☀️🌙🕳️',s18:'⛰️🐕💤',s19:'🌴💧',s27:'🐜🐦👑',s29:'🕸️🏠',s33:'⛺️🌬️',s57:'⚙️🔩',s67:'🌌🐦💧',s105:'🐘🐦🪨',s108:'🏞️🥛✨',s112:'☝️⅓'};
const EMOR={s1:'مفتاح الكتاب: بها يُفتتح المصحف',s2:'بقرةٌ… وأسئلةٌ كثيرة من بني إسرائيل',s12:'أحد عشر كوكبًا، والشمس والقمر… والبئر',s18:'فتيةٌ في كهف… ﴿وَكَلۡبُهُم بَٰسِطࣱ ذِرَاعَيۡهِ﴾… وناموا سنين',s19:'﴿وَهُزِّيٓ إِلَيۡكِ بِجِذۡعِ ٱلنَّخۡلَةِ﴾… ﴿قَدۡ جَعَلَ رَبُّكِ تَحۡتَكِ سَرِيࣰّا﴾',s27:'نملةٌ، وهدهد، وملكة سبأ',s29:'﴿وَإِنَّ أَوۡهَنَ ٱلۡبُيُوتِ لَبَيۡتُ ٱلۡعَنكَبُوتِۚ﴾',s33:'معسكر الأحزاب… وريحٌ أرسلها الله عليهم',s57:'﴿وَأَنزَلۡنَا ٱلۡحَدِيدَ فِيهِ بَأۡسࣱ شَدِيدࣱ﴾',s67:'السماء، و﴿وَٱلطَّيۡرُ صَـٰٓفَّـٰتࣲۖ﴾، و﴿ماءٍ معين﴾',s105:'فيلٌ، وطيرٌ أبابيل، وحجارةٌ من سجّيل',s108:'نهرٌ في الجنّة… حوضٌ ماؤه أبيض من اللبن',s112:'﴿قُلۡ هُوَ ٱللَّهُ أَحَدٌ﴾… وتعدل ثلث القرآن'};
const CROSS=[
 {q:'أيّ هذه السور مقصدها الثبات عند الابتلاء والفتن؟',o:['العنكبوت','الفيل','الكوثر','الفاتحة'],r:'تبدأ: ﴿أَحَسِبَ ٱلنَّاسُ أَن يُتۡرَكُوٓاْ أَن يَقُولُوٓاْ ءَامَنَّا وَهُمۡ لَا يُفۡتَنُونَ﴾',s:'«المختصر في التفسير»'},
 {q:'أيّ هذه السور مقصدها تربية المؤمن على مراقبة الله؟',o:['المجادلة','البقرة','الفيل','يوسف'],r:'﴿مَا يَكُونُ مِن نَّجۡوَىٰ ثَلَٰثَةٍ إِلَّا هُوَ رَابِعُهُمۡ﴾',s:'«المختصر في التفسير»'},
 {q:'أيّ هذه السور مقصدها التمكين بعد الابتلاء؟',o:['يوسف','الكهف','الملك','الإخلاص'],r:'بئرٌ، ثم رِقّ، ثم سجن… ثم على خزائن مصر',s:'«المختصر في التفسير»'},
 {q:'أيّ هذه السور تكاد تكون قصّةً واحدة عن نبيٍّ واحد؟',o:['يوسف','الكهف','مريم','النمل'],r:'﴿نَحۡنُ نَقُصُّ عَلَيۡكَ أَحۡسَنَ ٱلۡقَصَصِ﴾… من الرؤيا إلى تأويلها',s:'سورة يوسف'},
 {q:'في أيّ هذه السور أُمرت امرأةٌ في أضعف حالاتها أن تأخذ بالأسباب؟',o:['مريم','المجادلة','النمل','الأحزاب'],r:'﴿وَهُزِّيٓ إِلَيۡكِ بِجِذۡعِ ٱلنَّخۡلَةِ تُسَٰقِطۡ عَلَيۡكِ رُطَبࣰا جَنِيࣰّا﴾',s:'مريم: ٢٥'},
 {q:'أيّ هذه السور ثبت في السنّة فضلُ قراءتها يوم الجمعة؟',o:['الكهف','يس','الملك','الواقعة'],r:'«مَن قرأ سورة الكهف في يوم الجمعة أضاء له من النور ما بين الجمعتين»',s:'رواه الحاكم والبيهقي، وصحّحه الألباني'},
 {q:'أيّ هذه السور ثبت أنّها «المانعة» من عذاب القبر؟',o:['الملك','يس','الواقعة','الدخان'],r:'«سورةُ تبارك هي المانعةُ من عذاب القبر»',s:'صحّحه الألباني في صحيح الجامع'},
 {q:'أيّ هذه السور ثبت أنّ مَن حفظ أوّلها عُصم من الدجّال؟',o:['الكهف','البقرة','الملك','يس'],r:'«مَن حفظ عشر آياتٍ من أوّل سورة الكهف عُصم من الدجّال»',s:'رواه مسلم'}
];
function randPick(i){const b=BAGS[i];S.rv=S.rv||{};let seen=(S.rv[b.id]||[]).filter(id=>b.titles.some(t=>t.id===id));
 let pool=b.titles.filter(t=>!seen.includes(t.id));if(!pool.length){seen=G&&G.t?[G.t.id]:[];pool=b.titles.filter(t=>!seen.includes(t.id));if(!pool.length)pool=b.titles}
 const t=pool[Math.random()*pool.length|0];seen.push(t.id);S.rv[b.id]=seen;save();play(i,b.titles.indexOf(t))}
function mixSel(i){const b=BAGS[i];S.mix=S.mix||{};S.mixK=S.mixK||{};let a=S.mix[b.id];if(!Array.isArray(a))a=S.mix[b.id]=b.titles.map(t=>t.id);
 const k=S.mixK[b.id]||(S.mixK[b.id]=a.slice());b.titles.forEach(t=>{if(!k.includes(t.id)){k.push(t.id);if(!a.includes(t.id))a.push(t.id)}});return a}
function mixPick(i){stop();const b=BAGS[i],sel=mixSel(i),all=sel.length===b.titles.length;
 app.innerHTML=`<section class="scr open pop mixp"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${b.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${b.name}</h2><p class="sub">اختر السور</p>
 <button class="mxall${all?' on':''}" data-mixall="${i}">${all?'إلغاء الكلّ':'اختيار الكلّ'}</button>
 ${b.titles.map((t,j)=>`<button class="ti pk${sel.includes(t.id)?' on':''}" data-mix="${i}.${j}"><span class="n">${sel.includes(t.id)?'✓':ar(b.titles[j].no||j+1)}</span><span><h3>${t.name}</h3></span></button>`).join('')}
 <div class="mxgo"><button class="cta" data-mixgo="${i}" ${sel.length?'':'disabled'}>ابدأ بالسور المختارة</button></div>
 </section>`}
function mixSync(i){const b=BAGS[i],sel=mixSel(i);
 document.querySelectorAll('[data-mix]').forEach(el=>{const j=+el.dataset.mix.split('.')[1],on=sel.includes(b.titles[j].id);el.classList.toggle('on',on);el.querySelector('.n').textContent=on?'✓':ar(b.titles[j].no||j+1)});
 const all=sel.length===b.titles.length,a=document.querySelector('[data-mixall]');a.classList.toggle('on',all);a.textContent=all?'إلغاء الكلّ':'اختيار الكلّ';
 document.querySelector('[data-mixgo]').disabled=!sel.length}
function mixToggle(i,j){const b=BAGS[i],sel=mixSel(i),id=b.titles[j].id,k=sel.indexOf(id);if(k>=0)sel.splice(k,1);else sel.push(id);save();mixSync(i)}
function mixAll(i){const b=BAGS[i];S.mix[b.id]=mixSel(i).length===b.titles.length?[]:b.titles.map(t=>t.id);save();mixSync(i)}
function mixGo(i){const b=BAGS[i],sel=mixSel(i),selT=b.titles.filter(t=>sel.includes(t.id));if(!selT.length)return;
 S.mixSeen=S.mixSeen||{};const seen=S.mixSeen,bgs=['teal','night','gold','plum','green','rose'];
 // pick up to 6 surahs, least-seen first
 const ts=shuffle(selT).sort((x,y)=>(seen[x.id]||0)-(seen[y.id]||0)).slice(0,6);
 const few=ts.length<=3,lanes=ts.map(t=>{let c=t.cards.map(c=>({...c,_s:t.id,...(c.t==='reel'?{from:'سورة '+t.name}:{})}));
  if(!few){const head=c[0],rest=shuffle(c.slice(1)).slice(0,2);c=[head,...c.slice(1).filter(x=>rest.includes(x))]}return c});
 // review: riddles + clues (session surahs and surahs met before)
 const names=selT.map(t=>t.name),opts=t=>{let pool=names.filter(n=>n!==t.name);if(pool.length<2)pool=pool.concat(b.titles.map(x=>x.name).filter(n=>n!==t.name&&!pool.includes(n)));return shuffle([t.name,...shuffle(pool).slice(0,2)])};
 const prev=selT.filter(t=>!ts.includes(t)&&seen[t.id]),revT=shuffle(ts).slice(0,3).concat(shuffle(prev).slice(0,2)),rev=[];
 revT.forEach((t,n)=>{const o=opts(t),useE=EMO[t.id]&&(n%2===0||!t.cl);
  if(useE)rev.push({t:'game',k:'لغز',bg:bgs[(n+2)%6],q:`<span class="emo">${EMO[t.id]}</span>أيّ سورةٍ هذه؟`,o,a:o.indexOf(t.name),r:EMOR[t.id],s:'سورة '+t.name,qf:true,_s:t.id,_after:ts.includes(t)});
  else{const c=t.cl[Math.random()*t.cl.length|0];rev.push({t:'game',k:'أيّ سورة؟',bg:bgs[(n+4)%6],q:c.q+'… أيّ سورةٍ هي؟',o,a:o.indexOf(t.name),r:c.r,s:c.s,qf:true,_s:t.id,_after:ts.includes(t)})}});
 shuffle(CROSS.filter(x=>names.includes(x.o[0]))).slice(0,2).forEach((cx,n)=>{const o=shuffle(cx.o);rev.push({t:'game',k:'تحدٍّ',bg:n?'plum':'gold',q:cx.q,o,a:o.indexOf(cx.o[0]),r:cx.r,s:cx.s,qf:true,_s:'x'+n})});
 // sequence: never same surah twice in a row, avoid same kind twice in a row
 const cards=[],done=new Set(),L=lanes.map(l=>l.slice()),R=rev.slice();
 const total=L.reduce((x,l)=>x+l.length,0)+R.length;
 while(cards.length<total){const p1=cards[cards.length-1],p2=cards[cards.length-2],p3=cards[cards.length-3],cand=[];
  L.forEach((l,k)=>{if(l.length)cand.push({c:l[0],k})});
  R.forEach((c,k)=>{if(!cards.length)return;const ln=L.find(l=>l.length&&l[0]._s===c._s);if(c._after&&ln&&ln.length>1)return;cand.push({c,r:k})});
  if(!cand.length){R.forEach((c,k)=>cand.push({c,r:k}))}
  let best=null,bs=1e9;cand.forEach(x=>{let sc=Math.random()*2;if(p1&&x.c._s===p1._s)sc+=100;if(p1&&x.c.k===p1.k)sc+=20;if(p2&&x.c.k===p2.k)sc+=12;if(p3&&x.c.k===p3.k)sc+=4;if(p1&&x.c.t===p1.t&&x.c.t==='reel')sc+=4;if(x.r!==undefined)sc+=1.5;else sc-=L[x.k].length*2.5;if(sc<bs){bs=sc;best=x}});
  const c=best.c;cards.push(c);if(best.r!==undefined)R.splice(best.r,1);else{L[best.k].shift();if(!L[best.k].length)done.add(c._s)}}
 // final pass: separate any review cards of the same type that ended up adjacent
 const bad=(arr,k)=>k>0&&k<arr.length&&(arr[k].k===arr[k-1].k||arr[k]._s===arr[k-1]._s);
 for(let i=1;i<cards.length;i++){if(!bad(cards,i))continue;const c=cards[i];if(!rev.includes(c))continue;
  const last=cards.reduce((m,x,k)=>x._s===c._s&&!rev.includes(x)?k:m,-1);
  for(let j=i-2;j>last;j--){const t=cards.slice();t.splice(i,1);t.splice(j,0,c);if(![j,j+1,i,i+1].some(k=>bad(t,k))){cards.splice(0,cards.length,...t);break}}}
 ts.forEach(t=>seen[t.id]=(seen[t.id]||0)+1);save();
 run({id:'mix-'+b.id,name:b.name,cards},{bi:i,mix:true})}
function bag(i){stop();ROAD=null;const b=BAGS[i];
 if(b.kind==='prizes')return prizes(i);
 if(b.kind==='mix')return mixPick(i);
 if(b.kind==='random')return randPick(i);
 if(b.kind==='puzzle')return pzlHome(i);
 app.innerHTML=`<section class="scr open pop"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${b.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${b.name}</h2><p class="sub">ما في داخل الحقيبة</p>
 ${b.titles.length?'':'<div class="empty"><span class="orn2"></span><p>الحقيبة فارغة الآن…</p><small>قريبًا بإذن الله</small></div>'}
 ${b.lv?lvList(i):b.titles.map((t,j)=>{const r=S[tkey(b,t)],n=nGames(t);return `<button class="ti" data-play="${i}.${j}"><span class="n" style="background:${b.color}">${ar(j+1)}</span><span><h3>${t.name}</h3>${t.list?`<p>${ar(SLN)} سنّة… تبدأ معك من جديد كلّ يوم</p>`:''}</span></button>`}).join('')}
 </section>`}