
function fitAll(){if(!feed)return;feed.querySelectorAll('.sl').forEach(sl=>{const inn=sl.querySelector('.in');if(!inn)return;
  sl.querySelectorAll('.zx,.dux,.tale,.gate,.mus').forEach(el=>{let fs=parseFloat(getComputedStyle(el).fontSize),n=0;
   const over=()=>el.scrollHeight>el.clientHeight+1||inn.scrollHeight>inn.clientHeight+1||inn.getBoundingClientRect().bottom>sl.getBoundingClientRect().bottom+1;
   const lo=el.classList.contains('zx')?20:12.5;/*ZK-BIG*/while(over()&&fs-.75>=lo&&n++<40){fs-=.75;el.style.fontSize=fs+'px';if(fs<17)el.style.lineHeight='1.7'}});
  let z=1;const ov=()=>inn.scrollHeight>inn.clientHeight+1||inn.getBoundingClientRect().bottom>sl.getBoundingClientRect().bottom+1;inn.style.zoom='';if(!/^(zk|tale|mus|dua|sum|tree|reel|gate|zmap|card)$/.test(sl.dataset.t||''))return;
  while(ov()&&z>.62){z-=.04;inn.style.zoom=z}})}
addEventListener('resize',()=>{clearTimeout(fitAll.t);fitAll.t=setTimeout(fitAll,150)});
function setAc(c){const r=document.documentElement.style;if(!c||c[0]!=='#'){r.removeProperty('--ac');r.removeProperty('--acr');return}const n=parseInt(c.slice(1),16);r.setProperty('--ac',c);r.setProperty('--acr',[(n>>16)&255,(n>>8)&255,n&255].join(','))}
function run(t,o){RB=o&&o.bi!=null&&BAGS[o.bi]?BAGS[o.bi].id:null;setAc(o&&o.bi!=null&&BAGS[o.bi]?BAGS[o.bi].color:null);
 stop();const bi=o.bi;if(!t.hisn)t=withReview(t);else t=zkPrep(t);
 G={...o,t,r:rec(tkey(BAGS[o.bi],t)),sc:0,ans:{},cur:-1,step:{},m:null};
 if(!G.r.likes)G.r.likes={};
 app.innerHTML=`<div class="top"><button class="x" ${o.daily||o.rev||(BAGS[bi]&&BAGS[bi].kind==='random')?'data-home':`data-bag="${bi}"`} aria-label="خروج">✕</button><span class="ttl">${t.name}</span><button class="x tsh" id="tsh" aria-label="مشاركة" hidden><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v5.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
 <div class="feed" id="feed">${t.cards.map(slideHTML).join('')}<section class="sl" data-i="end" style="--base:#0c2e33;--acc:#c8a24a"><div class="bgx"></div><div class="in" id="endin"></div></section></div>`;
 feed=document.getElementById('feed');
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>=.6)enter(e.target)}),{root:feed,threshold:[.6]});
 feed.querySelectorAll('.sl').forEach(s=>io.observe(s));
 fitAll();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitAll);setTimeout(fitAll,700);
 feed.addEventListener('click',e=>{const sl=e.target.closest('.sl');if(!sl||e.target.closest('button'))return;
  });
}
function rng(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
 return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
function buildDaily(){/*DAILY2*/
 const R=rng('zad'+(window.__zd||today())),sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const P={reel:[],game:[],x:[]},XT=['num','build','match','sort','order','spot'];
 const alone=(c,b)=>c.t==='reel'?(c.k!=='جرّب بصوتك'&&c.l.some(l=>l&&l.q&&l.s)&&!(typeof c.l[0]==='string'&&c.l[0].length<14)&&(b.id!=='b12'||c.l.every(l=>typeof l!=='string'))):c.t==='game'?!(c.k==='ماذا حدث؟'&&(c.q||'').length<45):true;
 BAGS.forEach(b=>{
  (b.titles||[]).forEach(t=>{if(t.hisn||t.list||b.id==='b11')return;t.cards.concat(t.more||[]).forEach((c,ci)=>{if(!alone(c,b))return;const k=tkey(b,t)+':'+ci,cc={...c,from:b.name,key:k,_k:k,_b:b.id,_t:t.id};
   if(c.t==='reel'||c.t==='dua')P.reel.push(cc);else if(c.t==='game')P.game.push(cc);else if(XT.includes(c.t))P.x.push(cc)})});
  (b.kind==='prizes'?b.items:[]).forEach(x=>{/*PZONLY*/if(!x.p||!x.d)return;const others=sh(b.items.filter(y=>y.d!==x.d)).slice(0,2).map(y=>y.d),o=sh([x.d,...others]);
   P.game.push({t:'game',k:'خمّن العمل',bg:'gold',q:`جائزتُه: «${x.p}»… فما العمل؟`,o,a:o.indexOf(x.d),r:x.t,s:x.s,from:b.name,key:'pz:'+x.p,_b:b.id,_t:'pz'+x.p})});
 });
 const usedT=new Set(),cntB={},usedK=new Set();
 const take=(pool,n,kindOnce)=>{const out=[];for(const c of sh(pool)){if(out.length>=n)break;if(usedT.has(c._t)||(cntB[c._b]||0)>=2||(kindOnce&&usedK.has(c.t)))continue;usedT.add(c._t);cntB[c._b]=(cntB[c._b]||0)+1;usedK.add(c.t);out.push(c)}return out};
 const x=take(P.x,3,true),r=take(P.reel,3),g=take(P.game,5-x.length),cards=[];
 const q=[...g,...x].sort(()=>R()-.5);let ri=0,qi=0;
 while(ri<r.length||qi<q.length){if(ri<r.length)cards.push(r[ri++]);if(qi<q.length)cards.push(q[qi++]);if(qi<q.length&&ri>=r.length)cards.push(q[qi++])}
 return{id:'daily',name:'زادُ اليوم',cards};
}
function startDaily(){S.daily=today();save();run(buildDaily(),{daily:true,bi:0})}
function stop(){clearTimeout(timer);timer=null;if(io)io.disconnect();io=null;feed=null}
function enter(sl){
 clearTimeout(timer);
 const i=sl.dataset.i;G.cur=i;const sh=document.getElementById('tsh');if(sh)sh.hidden=sl.dataset.t!=='reel';
 if(i==='end'){end();return}
 if(sl.dataset.t==='reel')sl.classList.add('fin');if(sl.dataset.t==='card'){sl.classList.add('fin');if(!lvURL[i])lvRender(i)}
}
function advance(sl,manual){
 const i=sl.dataset.i,ls=sl.querySelectorAll('.ln'),bars=sl.querySelectorAll('.sb i');
 if(G.step[i]>=ls.length-1){if(manual)feed.scrollBy({top:feed.clientHeight,behavior:'smooth'});return}
 clearTimeout(timer);
 G.step[i]++;const k=G.step[i];
 ls.forEach((l,j)=>{l.classList.toggle('s',j<=k);l.classList.toggle('cur',j===k)});
 bars.forEach((b,j)=>{b.classList.toggle('d',j<k);b.classList.remove('a')});
 const dur=Math.max(1800,Math.min(4200,ls[k].textContent.length*70));
 if(k<ls.length-1){void bars[k].offsetWidth;bars[k].style.setProperty('--t',dur+'ms');bars[k].classList.add('a');
  timer=setTimeout(()=>{if(G&&G.cur===i)advance(sl)},dur)}
 else{bars[k].classList.add('d');sl.classList.add('fin');sl.querySelector('.lines').classList.add('done');const tn=sl.querySelector('.tapn');if(tn)tn.style.opacity=0}
}
function answer(btn){
 const i=+btn.dataset.i,c=G.t.cards[i],ok=+btn.dataset.o===c.a,sl=btn.closest('.sl');
 if(i in G.ans)return;G.ans[i]=ok;
 sl.querySelectorAll('.op').forEach(b=>{b.disabled=true;if(+b.dataset.o===c.a)b.classList.add('ok');else if(b!==btn)b.classList.add('dim')});
 if(!ok)btn.classList.add('bad');else G.sc++;
 srsMark(c,ok);
 
 sl.querySelector('.rv').innerHTML=`<div class="rev pop${ok?'':' no'}"><b>${ok?'صحيح!':'الجواب الصحيح:'}</b><p${c.qf?' class="qr"':''}>${c.r}</p><small>${c.s}</small></div>`;
 sl.classList.add('fin');
}
function pickMission(btn){
 const sl=btn.closest('.sl');sl.querySelectorAll('.op').forEach(b=>b.classList.toggle('pick',b===btn));
 G.m=+btn.dataset.m;sl.classList.add('fin');
 setTimeout(()=>feed&&feed.scrollBy({top:feed.clientHeight,behavior:'smooth'}),500);
}
function end(){
 if(ROAD!=null){roadDone();setTimeout(()=>{const e=document.querySelector('#endin .endc');if(e){e.querySelectorAll('button').forEach(b=>b.remove());e.insertAdjacentHTML('beforeend',roadBtns())}},0)}
 markDone();dayMark();
 if(G.rev){const left=reviewCount();document.getElementById('endin').innerHTML=`<div class="endc pop"><h2 class="rvh">تمّت المراجعة</h2><p>${left?'بقي '+cnt(left,['بطاقةٌ واحدة','بطاقتان','بطاقات','بطاقة'])+' تنتظرك.':'لا شيء آخر ينتظرك اليوم.'}</p>${left?'<button class="cta" data-review>أكمل المراجعة</button>':''}<button class="${left?'ghost':'cta'}" data-home>إلى الحقائب</button></div>`;return}
 const t=G.t,r=G.r,n=nGames(t),games=t.cards.map((c,i)=>isQ(c)?i:-1).filter(i=>i>=0);
 const played=games.filter(i=>i in G.ans).length;
 if(played){r.best=Math.max(r.best||0,G.sc);r.last=Date.now();r.miss=games.filter(i=>G.ans[i]!==true);if(G.m!=null)r.m=G.m;save()}
 if(G.daily){const dm=new Set(S.dmiss||[]);games.forEach(i=>{const k=t.cards[i].key;if(G.ans[i]===false)dm.add(k);else if(G.ans[i]===true)dm.delete(k)});S.dmiss=[...dm];save()}
 const st=starOf(G.sc,n),m=G.m!=null?G.m:r.m,mc=t.cards.find(c=>c.t==='mission');
 if(t.hisn){document.getElementById('endin').innerHTML=`<div class="endc pop"><h2 class="rvh">${t.name}</h2><p>في حفظ الله… وكلّ يومٍ يختفي من النصّ أكثر، حتى تحفظه.</p><button class="cta" data-home>إلى الحقائب</button><button class="ghost" data-bag="${G.bi}">رجوع إلى الحقيبة</button></div>`;return}
 const rb=!G.daily&&BAGS[G.bi]&&BAGS[G.bi].kind==='random';
 if(rb){document.getElementById('endin').innerHTML=`<div class="endc pop"><h2 class="rvh">${t.name}</h2><p>لا تنسَ عملَ اليوم.</p><button class="cta" data-rand="${G.bi}">آيةٌ أخرى</button><button class="ghost" data-home>إلى الحقائب</button></div>`;return}
 const LB=BAGS[G.bi];if(!G.daily&&!G.mix&&LB&&LB.lv&&G.ti!=null&&LB.titles[G.ti]&&LB.titles[G.ti].id===t.id){const n2=nLv(t),s2=lvSt(G.sc,n2),pv=lvStars(t);S.lvd=S.lvd||{};S.lvd[t.id]=Math.max(s2,pv);save();
  const nx=LB.titles[G.ti+1],pass=Math.max(s2,pv)>=1,newly=s2>=1&&pv<1&&nx;
  document.getElementById('endin').innerHTML=`<div class="endc pop"><span class="lvk">المستوى ${ar(G.ti+1)} من ${ar(LB.titles.length)}</span><h2 class="rvh">${t.name}</h2>${n2?`<div class="big lvsc">${ar(G.sc)}<small>من ${ar(n2)}</small></div>`:''}<p${pass?' class="lvok"':''}>${s2<1?(pv>=1?'نجحتَ فيه من قبل':'جرّب مرّةً أخرى… أو أكمل'):nx?'وبعده العنوان التالي':'أتممتَ الحقيبة كلّها… ما شاء الله'}</p>${nx?`<button class="cta" data-play="${G.bi}.${G.ti+1}">التالي: ${nx.name} ←</button>`:''}<button class="${nx?'ghost':'cta'}" data-again>${s2>=3?'من جديد ↺':'حاول من جديد ↺'}</button><button class="ghost" data-bag="${G.bi}">خريطة الحقيبة</button></div>`;return}
 const missed=games.some(i=>G.ans[i]===false);
 document.getElementById('endin').innerHTML=`<div class="endc pop"><h2 class="rvh">${G.daily?'زادُ اليوم':t.name}</h2>
 <p>${G.daily?'نلقاك غدًا بزادٍ جديد.':!games.length?(t.cards.some(c=>c.t==='dua')?(BAGS[G.bi].titles[G.ti+1]?'اللهمّ تقبّل… وبعدها أدعيةٌ أخرى.':'اللهمّ تقبّل. أتممتَ الأدعية كلّها.'):(BAGS[G.bi]&&BAGS[G.bi].titles[G.ti+1]?'وللحديث بقيّة…':(BAGS[G.bi]&&BAGS[G.bi].id==='b8'?'اللهمّ إنّا نسألك الفردوس.':'تمّت. تقبّل الله منك.'))):missed?'ما فاتك ينتظرك في «المراجعة»… متى شئت.':'وما عرفتَه سيظهر في «المراجعة» بعد أيّام… ليبقى.'}</p>
 ${m!=null&&mc?`<div class="m">مهمّتك اليوم: <b>${mc.o[m]}</b></div>`:''}
 ${G.daily?'<button class="cta" data-home>إلى الحقائب</button>':(()=>{const nx=!G.mix&&BAGS[G.bi]&&BAGS[G.bi].titles[G.ti+1];return nx?`<button class="cta" data-nxt>أكمل: ${nx.name} ←</button><button class="ghost" data-again>من جديد ↺</button><button class="ghost" data-bag="${G.bi}">رجوع إلى الحقيبة</button>`:`<button class="cta" data-again>من جديد ↺</button><button class="ghost" data-bag="${G.bi}">رجوع إلى الحقيبة</button>`})()}</div>`;

}
async function share(i){
 const c=G.t.cards[i],t=c.l.map(txt).join('\n')+'\n\n— حقائب المسافر';
 try{if(navigator.share){await navigator.share({text:t});return}}catch(e){return}
 try{await navigator.clipboard.writeText(t);toast('تم النسخ')}catch(e){toast('لم يسمح المتصفّح بالنسخ')}
}
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('s');setTimeout(()=>t.classList.remove('s'),1800)}
function burst(n){return;if(RM)return;const c=document.getElementById('conf'),cols=['#f2b544','#7fd39b','#ff6f91','#fff','#5fc3d6'];
 for(let i=0;i<n;i++){const e=document.createElement('i');e.style.left=Math.random()*100+'vw';e.style.background=cols[i%5];e.style.animationDelay=Math.random()*.4+'s';e.style.animationDuration=1.2+Math.random()*.9+'s';c.appendChild(e);setTimeout(()=>e.remove(),2600)}}