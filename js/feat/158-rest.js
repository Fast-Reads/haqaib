/* «استراحة المسافر» (b10): خمس ألعاب جديدة مكان الألغاز السبعة.
   belt سير الحقائب · word حروف مسافرة · lamp حبل الفوانيس · line خطّ القطار · tags بطاقات الأمتعة
   المحتوى يُجمع من BAGS عند فتح اللعبة (دالّة POOL)، فكلّ حقيبة جديدة تدخل وحدها. الزيادات اليدويّة في js/data/157-rest-extra.js.
   المحفوظ: S.pzl[id]={n مرّات اللعب، st أفضل نجوم}، وS.rst={from الحقيبة المختارة، seen، miss}. الألغاز القديمة باقية في 034-puzzles.js (يستعملها «الطريق»). */
(()=>{
const IX=BAGS.findIndex(b=>b.id==='b10');if(IX<0)return;const B10=BAGS[IX];
const GM=[
 {id:'belt',n:'سير الحقائب',d:'التقط الحقيبة التي تحمل الجواب',N:7},
 {id:'word',n:'حروف مسافرة',d:'صِل الحروف لتكتمل الكلمة',N:4},
 {id:'tags',n:'بطاقات الأمتعة',d:'اربط كلّ حقيبةٍ ببطاقتها',N:3},
 {id:'lamp',n:'حبل الفوانيس',d:'أضئ الدعاء كلمةً بعد كلمة',N:3},
 {id:'line',n:'خطّ القطار',d:'رتّب المحطّات… ثم أطلق القطار',N:3}];
B10.items=GM;
const st=()=>S.rst||(S.rst={from:'',seen:{},miss:{}});
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const bare=s=>s.replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g,'').replace(/ٱ/g,'ا');
const isMus=s=>/[ٱࣰࣱࣲۡ]/.test(s);
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const el=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- جمع المحتوى من الحقائب ---------- */
const OKSRC=/البخاري|مسلم|صحيح|صح[ّ]?ح|صحّح|حس[ّ]?ن|متّفق/,BADSRC=/ضعيف|ضعّف|لم أعرف|راوٍ لم|مختلف/;
/* «رحلات» المقفلة بكلمة سرّ لا تظهر أسئلتها هنا حتى تُفتح (156-rihlat-pass.js) */
const shut=id=>id==='b17'&&!!window.RIHPASS&&!RIHPASS.open();
function cards(f){BAGS.forEach(b=>{if(b.rest===0||shut(b.id)||b.kind==='puzzle')return;(b.titles||[]).forEach(t=>{if(t.rest!==0)(t.cards||[]).forEach(c=>{if(c.rest!==0)f(c,b.id)})})})}
const clean=s=>typeof s==='string'&&!/[<>]/.test(s);
function chunks(w){const n=w.length<=7?w.length:Math.min(7,Math.max(5,Math.round(w.length/3))),o=[];for(let k=0;k<n;k++)o.push(w.slice(Math.round(k*w.length/n),Math.round((k+1)*w.length/n)).join(' '));return o}
const okLamp=o=>o.length>=4&&new Set(o).size===o.length&&o.every(x=>x.length<=42);
const POOLS={
 belt(add){cards((c,b)=>{if(c.t==='game'&&!c.tz&&clean(c.q)&&c.q.length<=130&&c.o&&c.o.length>=2&&c.o.every(x=>clean(x)&&x.length<=38))add({b,q:c.q,o:c.o,a:c.a,r:c.r,s:c.s,k:c.q})})},
 word(add){const ok=w=>/^[ء-ي]{3,7}$/.test(w)&&!/^(ال|و|ب)?(الله|لله|محمد)$/.test(w);
  cards((c,b)=>{
   if(c.t==='dua'&&c.g&&OKSRC.test(c.s||'')&&!BADSRC.test(c.s))c.g.forEach(([w,m])=>{const p=bare(w).trim();if(ok(p)&&c.x.includes(w)){const W=c.x.split(/\s+/),i=W.findIndex(x=>x.includes(w));if(i<0)return;const f=W.slice(Math.max(0,i-5),i+5).join(' ');add({b,w:p,v:w,m,q:(i>5?'…':'')+f.replace(w,'ـــ')+(i+5<W.length?'…':''),s:c.s,k:f})}});
   if(c.t==='game'&&!c.tz&&clean(c.q)&&c.o&&c.q.length<=110){const p=bare(c.o[c.a]||'').trim();if(ok(p))add({b,w:p,v:c.o[c.a],q:c.q,s:c.s,r:c.r,k:c.q})}});
  if(typeof WD!=='undefined')WD.forEach(([w,q,s])=>{if(ok(w))add({b:'b6',w,v:w,q,s,k:q})})},
 lamp(add){cards((c,b)=>{
   if((c.t==='dua'||c.t==='zk')&&clean(c.x)&&!/[﴿ٱ]/.test(c.x)&&OKSRC.test(c.s||'')&&!BADSRC.test((c.s||'')+(c.g||''))){const w=c.x.trim().split(/\s+/);if(w.length<7||w.length>22)return;const o=chunks(w);if(okLamp(o))add({b,h:c.h||'أضئ الدعاء بترتيبه',o,x:c.x,s:c.s,k:c.x})}
   if(c.t==='build'&&c.w.length>=4){const o=chunks(c.w);if(okLamp(o))add({b,h:c.q.replace(/:$/,''),o,x:c.w.join(' '),s:c.s,k:c.w.join(' ')})}})},
 line(add){cards((c,b)=>{if(c.t==='order'&&c.o.length>=4&&c.o.length<=6&&c.o.every(clean))add({b,q:c.q.replace(/:$/,''),o:c.o,r:c.r,s:c.s,k:c.q})});
  PATHS.forEach(p=>{const n=Math.min(5,p.s.length);for(let i=0;i+n<=p.s.length;i+=Math.max(1,p.s.length-n)){add({b:'b6',q:p.n+': رتّب السنن',o:p.s.slice(i,i+n).map(x=>x[0]),s:[...new Set(p.s.slice(i,i+n).map(x=>x[1]))].join('، '),k:p.n+i});if(p.s.length===n)break}});
  const su=(BAGS.find(b=>b.id==='b4')||{titles:[]}).titles.filter(t=>t.no);if(su.length>=5)for(let k=0;k<3;k++){const p=shuffle(su).slice(0,5).sort((a,b)=>a.no-b.no);add({b:'b4',q:'رتّب السور كما في المصحف',o:p.map(t=>'سورة '+t.name),s:p.map(t=>t.name+' '+ar(t.no)).join('، '),k:'sura'+k})}},
 tags(add){cards((c,b)=>{if(c.t==='match'&&c.p.length>=3&&new Set(c.p.map(x=>x[1])).size===c.p.length&&c.p.flat().every(x=>clean(x)&&x.length<=62))add({b,q:(c.q||'').replace(/:$/,''),p:c.p.slice(0,5),s:c.s,k:c.q})});
  const pz=BAGS.find(b=>b.kind==='prizes');if(pz&&pz.rest!==0){const L=shuffle(pz.items.filter(x=>x.p.length<=44&&x.d.length<=62));for(let k=0;k<6;k++){const g=new Set(),p=[];L.slice(k*3).concat(L).forEach(x=>{if(p.length<4&&!g.has(x.g)&&!p.some(y=>y[1]===x.p)){g.add(x.g);p.push([x.d,x.p,x.s])}});if(p.length>=3)add({b:pz.id,q:'صِل كلّ عملٍ بجائزته',p,s:[...new Set(p.map(x=>x[2]))].join('، '),k:'pz'+p[0][0]})}}}
};
function pool(id,from){const o=[],k=new Set();const add=x=>{if((!from||x.b===from)&&!k.has(x.k)){k.add(x.k);o.push(x)}};POOLS[id](add);((typeof REST_EXTRA!=='undefined'&&REST_EXTRA[id])||[]).filter(x=>!shut(x.b)).forEach(x=>add({...x,k:x.q||x.x||x.w,...(id==='lamp'?{h:x.h||'رتّب',o:chunks(x.x.trim().split(/\s+/))}:id==='word'?{w:bare(x.w),v:x.w}:{})}));return o}
/* ما أخطأتَ فيه يعود أوّلًا، ثم ما لم تره */
function draw(id,n){const s=st(),P=shuffle(pool(id,s.from)),seen=s.seen[id]||[],miss=s.miss[id]||[],key=x=>x.k.slice(0,60);
 const rank=x=>miss.includes(key(x))?0:seen.includes(key(x))?2+seen.indexOf(key(x))/1e4:1;
 const L=P.map(x=>[rank(x),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),two=L.filter(x=>rank(x)===0).slice(0,2),pick=two.concat(L.filter(x=>!two.includes(x))).slice(0,n);
 s.seen[id]=seen.filter(k=>!pick.some(x=>key(x)===k)).concat(pick.map(key)).slice(-300);save();return shuffle(pick)}
function mark(id,x,ok){const s=st(),k=x.k.slice(0,60),m=(s.miss[id]||[]).filter(y=>y!==k);if(!ok)m.push(k);s.miss[id]=m.slice(-40);save()}
const srcBags=()=>BAGS.filter(b=>b.id!=='b10'&&!shut(b.id)&&GM.some(g=>pool(g.id,b.id).length));

/* ---------- صفحة الاستراحة ---------- */
/* الرسم خلفيّةُ البطاقة نفسها: يملؤها ويخرج من حوافّها، بخطوطٍ رفيعة ودرجات لونها */
const W=n=>`stroke="#fff" stroke-opacity="${n}"`,seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const lan=(x,y,k,on)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="#E2B65A" stroke-width="${1.5/k}" stroke-linejoin="round"${on?'':' stroke-opacity=".5"'}><path d="M0-160V0M-5 0H5L16 16H-16z"/><path d="M-16 16H16L25 34 18 74H-18L-25 34z" ${on?'fill="url(#rlg)"':''}/><path d="M-25 34H25M-16 16-9 34-7 74M16 16 9 34 7 74M0 16V74M-13 74-9 82H9L13 74M0 82v9"/></g>`;
const ART={
 belt:`<svg viewBox="0 0 354 156" preserveAspectRatio="xMinYMax slice"><path d="M0 128H354M0 140H354" stroke="#1E2A33" stroke-width="1.5" stroke-opacity=".55"/>${seq(24,i=>`<path d="M${i*16-6} 140l9-12" stroke="#1E2A33" stroke-width="1.2" stroke-opacity=".4"/>`)}<path d="M26 38V25q0-5 5-5h40q5 0 5 5v13" fill="none" stroke="#1E2A33" stroke-width="3"/><rect x="-34" y="38" width="170" height="86" rx="13" fill="#1E2A33"/>${seq(12,i=>`<path d="M${-22+i*13.2} 46V116" stroke="#D8A53C" stroke-opacity=".38" stroke-width="1.4"/>`)}<path d="M-34 81H136" stroke="#1E2A33" stroke-width="5"/><path d="M-34 81H136" stroke="#D8A53C" stroke-width="1.2"/></svg>`,
 word:`<svg viewBox="0 0 171 240" preserveAspectRatio="xMidYMax slice"><text x="80" y="196" text-anchor="middle" font-family="Noto Naskh Arabic" font-weight="500" font-size="118" fill="#fff" fill-opacity=".2">سفر</text><path d="M-4 226C40 226 44 212 84 212S130 226 176 226" fill="none" stroke="#E2B65A" stroke-width="1.6"/></svg>`,
 tags:`<svg viewBox="0 0 171 240" preserveAspectRatio="xMidYMax slice"><path d="M176 142C146 138 126 148 106 156S74 168 72 160 86 148 97 158" fill="none" stroke="#E2B65A" stroke-width="1.6"/><g transform="translate(98 160) rotate(24)" fill="none" ${W(.75)} stroke-width="1.3"><path d="M-14-14H14L30 6V128H-30V6z" fill="#fff" fill-opacity=".1"/><circle r="5.5"/><path d="M-19 30H19M-19 42H19M-19 54H4" stroke-opacity=".45"/><path d="M-30 66H30" stroke-dasharray="3 4" stroke-opacity=".6"/></g></svg>`,
 lamp:`<svg viewBox="0 0 354 156" preserveAspectRatio="xMinYMin slice"><defs><radialGradient id="rlg"><stop stop-color="#FFE3A0"/><stop offset="1" stop-color="#D8A53C" stop-opacity=".55"/></radialGradient><radialGradient id="rlh"><stop stop-color="#E2B65A" stop-opacity=".42"/><stop offset="1" stop-color="#E2B65A" stop-opacity="0"/></radialGradient></defs><circle cx="84" cy="88" r="128" fill="url(#rlh)"/>${lan(30,12,.72,0)}${lan(84,36,1.12,1)}${lan(141,4,.72,0)}</svg>`,
 line:`<svg viewBox="0 0 354 156" preserveAspectRatio="xMinYMax slice"><g fill="none" stroke="#12464F"><path d="M-6 34H46C84 34 82 130 124 130H360" stroke-width="4"/><path d="M-6 58H28C62 58 60 146 112 146H360" stroke-width="1.2" stroke-opacity=".5"/></g><g fill="#BFD2C5" stroke="#12464F" stroke-width="2.4"><circle cx="24" cy="34" r="6"/><circle cx="83" cy="86" r="6"/><circle cx="160" cy="130" r="6"/><circle cx="240" cy="130" r="6"/></g><circle cx="320" cy="130" r="8" fill="#7C2F3A"/></svg>`};
/* النجمة المثمّنة */
const cntS=n=>'<span class="rs" aria-label="'+ar(n)+' من ٣ نجوم">'+[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?'on':''}"><path d="M12 1l3.2 3.2h4.6v4.6L23 12l-3.2 3.2v4.6h-4.6L12 23l-3.2-3.2H4.2v-4.6L1 12l3.2-3.2V4.2h4.6z"/></svg>`).join('')+'</span>';
pzlHome=function(i){stop();stopG();const b=BAGS[i];if(st().from&&(shut(st().from)||!BAGS.some(x=>x.id===st().from)))st().from='';const f=st().from,fb=BAGS.find(x=>x.id===f);
 app.innerHTML=`<section class="scr open pop rh"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${b.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${b.name}</h2><button class="rfrom" data-rfrom><span>الأسئلة من</span> <b>${fb?fb.name:'كلّ الحقائب'}</b><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
 <div class="rgrid">${GM.map(g=>{const s=pzlStat(g.id),ok=pool(g.id,st().from).length>0;return `<button class="rt rt-${g.id}" data-rg="${g.id}" ${ok?'':'disabled'}><span class="rtx"><b>${g.n}</b><span>${ok?g.d:'لا أسئلة لها في هذه الحقيبة'}</span>${s.n&&ok?cntS(s.st||0):''}</span><i aria-hidden="true">${ART[g.id]}</i></button>`}).join('')}</div></section>`};
function picker(){const L=srcBags(),f=st().from;const e=document.createElement('div');e.className='rpk';e.innerHTML=`<div role="dialog" aria-modal="true" aria-label="الأسئلة من أيّ حقيبة؟"><h3>الأسئلة من أيّ حقيبة؟</h3><div>${[{id:'',name:'كلّ الحقائب'}].concat(L).map(b=>`<button data-rset="${b.id}" class="${b.id===f?'on':''}">${b.name}</button>`).join('')}</div></div>`;document.body.appendChild(e);const o=el('.on',e);o&&o.focus()}

/* ---------- هيكل اللعبة ---------- */
let R=null,raf=0;
function stopG(){cancelAnimationFrame(raf);raf=0;all('.rpk').forEach(x=>x.remove())}
function start(id){stop();stopG();const g=GM.find(x=>x.id===id),L=draw(id,g.N);if(!L.length)return;R={g,L,i:0,bad:0,log:[]};next()}
function shell(q,body,foot=''){app.innerHTML=`<section class="rg rg-${R.g.id}"><header><button class="x" data-bag="${IX}" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h2>${R.g.n}</h2><span class="rp" aria-label="${ar(R.i+1)} من ${ar(R.L.length)}">${R.L.map((_,k)=>`<i class="${k<R.i?'on':k===R.i?'me':''}"></i>`).join('')}</span></header>
 <div class="rq">${q}</div><div class="rb">${body}</div>${foot}<div class="rf" hidden></div></section>`;window.scrollTo(0,0)}
function next(){stopG();const x=R.L[R.i];R.err=0;R.done=false;PLAY[R.g.id](x)}
function after(x,ok,head,html,rec){if(R.done)return;R.done=true;mark(R.g.id,x,ok);if(!ok)R.bad++;R.log.push({...rec,s:x.s,ok});
 const f=el('.rf');f.innerHTML=`<h3>${head}</h3>${html}${x.s?`<small>${x.s}</small>`:''}<button class="rgo" data-rnext>${R.i+1<R.L.length?'التالي':'أنهِ الجولة'}</button>`;f.hidden=false;f.classList.toggle('no',!ok);buzz(ok?18:[30,40,30]);const b=el('[data-rnext]');setTimeout(()=>b&&b.isConnected&&b.focus({preventScroll:true}),60)}
function finish(){stopG();const n=R.L.length,s3=R.bad===0?3:R.bad<=n/2?2:1,s=pzlStat(R.g.id);s.n++;s.st=Math.max(s.st||0,s3);dayMark();save();
 app.innerHTML=`<section class="rg rg-${R.g.id} rend"><header><button class="x" data-bag="${IX}" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h2>${R.g.n}</h2><span class="rp"></span></header>
 <div class="rwin">${cntS(s3)}<h3>${R.bad===0?'جولةٌ بلا خطأ':`أصبتَ ${ar(n-R.bad)} من ${ar(n)}`}</h3>${R.bad?'<p>ما أخطأتَ فيه يعود إليك في جولةٍ قادمة.</p>':''}</div>
 <ul class="rlog">${R.log.map(l=>`<li class="${l.ok?'':'no'}"><span>${l.t}</span><b class="${isMus(l.a)?'mus':''}">${l.a}</b>${l.s?`<small>${l.s}</small>`:''}</li>`).join('')}</ul>
 <div class="rbt"><button class="rgo" data-rg="${R.g.id}">جولةٌ أخرى</button><button class="rgh" data-bag="${IX}">ألعابٌ أخرى</button></div></section>`;window.scrollTo(0,0)}

const PLAY={
/* سير الحقائب: ثلاث حقائب تدور على السير، والتقاط الصحيحة يضعها على العربة */
belt(x){const O=shuffle(x.o.map((t,k)=>({t,ok:k===x.a}))),C=['#7C2F3A','#1D6470','#4C527F','#4F6B57'];
 shell(`<p>${x.q}</p>`,`<div class="blt"><div class="bsl"></div>${O.map((o,k)=>`<button class="bcs" data-k="${k}" style="--c:${C[k%4]}"><span>${o.t}</span></button>`).join('')}</div>`);
 const w=el('.blt'),cs=all('.bcs',w),sl=el('.bsl',w);let y=0,last=0;
 const put=()=>{const H=w.clientHeight,h=cs[0].offsetHeight,g=Math.max(h+20,(H+h+8)/cs.length),T=g*cs.length;cs.forEach((c,k)=>{if(!c.dataset.f)c.style.transform=`translateY(${((y+k*g+g*.35)%T)-h}px)`});sl.style.backgroundPositionY=y+'px'};
 const still=()=>{w.classList.add('still')};
 if(RM)still();else{const tick=t=>{if(!w.isConnected||R.done)return;if(last)y+=Math.min(50,t-last)*.05;last=t;put();raf=requestAnimationFrame(tick)};put();raf=requestAnimationFrame(tick)}
 cs.forEach((c,k)=>c.onclick=()=>{if(R.done||c.disabled)return;const ok=O[k].ok;
  if(ok)c.classList.add('ok');else{c.classList.add('no');cs[O.findIndex(o=>o.ok)].classList.add('ok')}
  cancelAnimationFrame(raf);still();cs.forEach((b,j)=>{b.style.transform='';b.disabled=true;if(!O[j].ok&&j!==k)b.classList.add('dim')});
  after(x,ok,ok?'هذه هي':'الجواب: '+x.o[x.a],x.r?`<p>${x.r}</p>`:'',{t:x.q,a:x.o[x.a]})})},

/* حروف مسافرة: سحبٌ بين الحروف، أو ضغطها واحدًا واحدًا */
word(x){const W=[...x.w],n=W.length;let L=shuffle(W),tr=0;while(L.join('')===x.w&&tr++<9)L=shuffle(W);
 shell(`<p class="${isMus(x.q)?'mus':''}">${x.q.replace('ـــ','<u></u>')}</p>${x.m?`<p class="mean">معناها: ${x.m}</p>`:''}`,`<div class="wsl">${W.map(()=>'<i></i>').join('')}</div><div class="whl"><svg viewBox="0 0 300 300" aria-hidden="true"><polyline points=""/></svg>${L.map((c,k)=>{const a=-Math.PI/2+k*2*Math.PI/n;return `<button data-k="${k}" style="left:${50+36*Math.cos(a)}%;top:${50+36*Math.sin(a)}%">${c}</button>`}).join('')}</div><button class="rgh" data-h>اكشف حرفًا</button>`);
 const wh=el('.whl'),bt=all('button',wh),pl=el('polyline',wh),sl=all('.wsl i');let sel=[],hold=false,moved=false,hint=0,px=null;
 const ctr=k=>{const a=-Math.PI/2+k*2*Math.PI/n;return[150+108*Math.cos(a),150+108*Math.sin(a)]};
 const paint=()=>{bt.forEach((b,k)=>b.classList.toggle('on',sel.includes(k)));sl.forEach((s,k)=>{s.textContent=sel[k]!=null?L[sel[k]]:k<hint?W[k]:'';s.className=sel[k]!=null?'on':k<hint?'h':''});pl.setAttribute('points',sel.map(ctr).concat(hold&&px&&sel.length?[px]:[]).map(p=>p.join(',')).join(' '))};
 const check=()=>{const g=sel.map(k=>L[k]).join('');if(g===x.w){paint();const ok=R.err<2;wh.classList.add('ok');const u=el('.rq u');if(u)u.outerHTML=`<b>${x.v}</b>`;after(x,ok,`<span class="${isMus(x.v)?'mus':''}">${x.v}</span>`,x.m?`<p>${x.m}</p>`:x.r?`<p>${x.r}</p>`:'',{t:x.m||x.q.replace('ـــ','…'),a:x.v});return}
  R.err++;const q=el('.wsl');q.classList.remove('bad');void q.offsetWidth;q.classList.add('bad');buzz(30);sel=[];setTimeout(()=>!R.done&&paint(),RM?0:260)};
 const push=k=>{const at=sel.indexOf(k);if(at===sel.length-2&&at>=0&&moved)sel.pop();else if(at<0&&sel.length<n){sel.push(k);buzz(6)}else return;paint()};
 const pos=e=>{const r=wh.getBoundingClientRect();return[(e.clientX-r.left)/r.width*300,(e.clientY-r.top)/r.height*300]};
 const hit=p=>L.findIndex((_,k)=>{const c=ctr(k);return Math.hypot(c[0]-p[0],c[1]-p[1])<(n>5?30:36)});
 wh.onpointerdown=e=>{if(R.done)return;const p=pos(e),k=hit(p);if(k<0){sel=[];paint();return}e.preventDefault();try{wh.setPointerCapture(e.pointerId)}catch(_){}hold=true;moved=false;px=p;wh.dataset.d=k;if(sel.length&&sel[sel.length-1]===k){sel.pop();paint();hold=false;return}push(k)};
 wh.onpointermove=e=>{if(!hold||R.done)return;px=pos(e);const k=hit(px);if(k>=0&&k!==sel[sel.length-1]){moved=true;push(k)}paint()};
 const up=()=>{if(!hold)return;hold=false;px=null;if(sel.length===n)return check();if(moved)sel=[];paint()};wh.onpointerup=up;wh.onpointercancel=up;
 bt.forEach((b,k)=>b.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!R.done){e.preventDefault();push(k);if(sel.length===n)check()}});
 el('[data-h]').onclick=()=>{if(R.done||hint>=n-1)return;hint++;R.err+=.5;sel=[];paint();if(hint>=n-1)el('[data-h]').disabled=true};paint()},

/* بطاقات الأمتعة: خيطٌ من كلّ حقيبة إلى بطاقتها */
tags(x){const P=x.p,ri=shuffle(P.map((_,k)=>k)),C=['#E2B65A','#9CC9CF','#FFFFFF','#BFD2C5','#D9B8C9'];let got=new Set(),cur=null,drag=null;
 shell(`<p>${x.q}</p>`,`<div class="tgs"><svg aria-hidden="true"></svg><div>${P.map((p,k)=>`<button class="tl0 ${isMus(p[0])?'mus':''}" data-a="${k}"><span>${p[0]}</span></button>`).join('')}</div><div>${ri.map(k=>`<button class="tr0 ${isMus(P[k][1])?'mus':''}" data-z="${k}"><span>${P[k][1]}</span></button>`).join('')}</div></div>`);
 const w=el('.tgs'),sv=el('svg',w),A=k=>el(`[data-a="${k}"]`,w),Z=k=>el(`[data-z="${k}"]`,w);
 const pt=(b,side)=>{const r=b.getBoundingClientRect(),o=w.getBoundingClientRect();return[(side==='a'?r.left:r.right)-o.left,r.top-o.top+r.height/2]};
 const path=(p,q)=>{const m=(p[0]+q[0])/2;return `M${p[0]} ${p[1]}C${m-4} ${p[1]+16} ${m+4} ${q[1]+16} ${q[0]} ${q[1]}`};
 const paint=()=>{sv.innerHTML=[...got].map(k=>`<path d="${path(pt(A(k),'a'),pt(Z(k),'z'))}" stroke="${C[k%5]}"/>`).join('')+(drag?`<path d="${path(drag.p,drag.q)}" stroke="#fff"/>`:'');all('button',w).forEach(b=>b.classList.toggle('on',cur===b))};
 const join=(a,z)=>{if(a===z){got.add(a);[A(a),Z(a)].forEach(b=>{b.classList.add('ok');b.style.setProperty('--c',C[a%5]);b.disabled=true});buzz(14);cur=null;paint();
   if(got.size===P.length){const ok=R.err===0;after(x,ok,ok?'كلّ بطاقةٍ في مكانها':'اكتمل الربط','',{t:x.q,a:P.map(p=>p[0]+' ← '+p[1]).join('<br>')})}}
  else{R.err++;[A(a),Z(z)].forEach(b=>{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')});buzz(30);cur=null;paint()}};
 const sideOf=b=>b.dataset.a!=null?'a':'z',num=b=>+(b.dataset.a!=null?b.dataset.a:b.dataset.z);
 const pair=(b,c)=>sideOf(b)===sideOf(c)?false:(sideOf(b)==='a'?join(num(b),num(c)):join(num(c),num(b)),true);
 const loc=e=>{const o=w.getBoundingClientRect();return[e.clientX-o.left,e.clientY-o.top]};
 w.onpointerdown=e=>{const b=e.target.closest('button');if(!b||b.disabled||R.done)return;try{b.releasePointerCapture&&b.hasPointerCapture&&b.hasPointerCapture(e.pointerId)&&b.releasePointerCapture(e.pointerId)}catch(_){}try{w.setPointerCapture(e.pointerId)}catch(_){}drag={b,p:pt(b,sideOf(b)),q:loc(e),x0:e.clientX,y0:e.clientY,mv:false}};
 w.onpointermove=e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)>12)drag.mv=true;if(drag.mv){drag.q=loc(e);cur=drag.b;paint()}};
 w.onpointerup=e=>{if(!drag)return;const d=drag;drag=null;if(d.mv){const t=document.elementFromPoint(e.clientX,e.clientY),c=t&&t.closest&&t.closest('.tgs button');cur=null;if(!(c&&!c.disabled&&pair(d.b,c)))paint();return}
  tap(d.b)};w.onpointercancel=()=>{drag=null;cur=null;paint()};
 const tap=b=>{if(cur&&cur!==b&&pair(cur,b))return;cur=cur===b?null:b;paint()};
 w.onkeydown=e=>{const b=e.target.closest('button');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tap(b)}};
 const ro=new ResizeObserver(()=>{if(!w.isConnected)ro.disconnect();else{/* شاشةٌ قصيرة: يبقى التمرير ممكنًا، والربط بالضغط */w.classList.toggle('sc',document.documentElement.scrollHeight>innerHeight+4);paint()}});ro.observe(w)},

/* حبل الفوانيس: كلّ عبارةٍ في مكانها تضيء فانوسًا */
lamp(x){const n=x.o.length;let k=0;
 shell(`<p>${x.h}</p>`,`<div class="lps">${x.o.map((_,j)=>`<div class="lp" data-j="${j}"><span></span></div>`).join('')}</div><div class="ltr">${shuffle(x.o.map((_,j)=>j)).map(j=>`<button data-j="${j}" class="${isMus(x.o[j])?'mus':''}">${x.o[j]}</button>`).join('')}</div>`);
 const lp=all('.lp');lp[0].classList.add('nx');
 all('.ltr button').forEach(b=>b.onclick=()=>{if(R.done)return;const j=+b.dataset.j;
  if(j!==k){R.err++;b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');buzz(30);if(R.err>=2)all('.ltr button').forEach(c=>c.classList.toggle('hint',+c.dataset.j===k));return}
  b.classList.add('gone');b.disabled=true;all('.ltr .hint').forEach(c=>c.classList.remove('hint'));const s=el('span',lp[k]);s.textContent=x.o[k];if(isMus(x.o[k]))s.className='mus';lp[k].classList.remove('nx');lp[k].classList.add('on');buzz(8);k++;
  if(k<n){lp[k].classList.add('nx');return}el('.ltr').remove();el('section.rg').classList.add('lit');const ok=R.err<2;after(x,ok,ok?'أضاء الحبل كلّه':'اكتمل الحبل',`<p class="${isMus(x.x)?'mus':''}">${x.x}</p>`,{t:x.h,a:x.x})})},

/* خطّ القطار: ترتيبٌ بالسحب، ثم يمرّ القطار ويقف عند أوّل محطّة ليست في مكانها */
line(x){const n=x.o.length;let O=shuffle(x.o.map((_,k)=>k)),fix=0,busy=false,t=0;while(O.every((v,k)=>v===k)&&t++<9)O=shuffle(O);
 shell(`<p>${x.q}</p>`,`<div class="lin"><i class="rtrk"></i><i class="rtrn"><svg viewBox="0 0 40 52"><rect x="9" y="3" width="22" height="46" rx="11" fill="#7C2F3A"/><rect x="13.5" y="9" width="13" height="8" rx="4" fill="#fff"/><path d="M20 23V43" stroke="#fff" stroke-opacity=".45" stroke-width="1.4"/></svg></i><ol></ol></div>`,`<button class="rgo" data-go>أطلق القطار</button>`);
 const ol=el('.lin ol'),tn=el('.rtrn'),go=el('[data-go]');
 const paint=()=>{ol.innerHTML=O.map((v,k)=>`<li data-k="${k}" tabindex="${k<fix?-1:0}" class="${k<fix?'ok':''}"><u></u><span>${x.o[v]}</span>${k<fix?'':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h14M5 15h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'}</li>`).join('')};paint();
 const L=()=>all('li',ol);
 ol.onpointerdown=e=>{const li=e.target.closest('li');if(!li||busy||R.done||+li.dataset.k<fix)return;e.preventDefault();const from=+li.dataset.k,ls=L(),tops=ls.map(l=>l.offsetTop),hs=ls.map(l=>l.offsetHeight),gap=n>1?tops[1]-tops[0]-hs[0]:0,y0=e.clientY;let to=from;li.classList.add('dr');ls.forEach(l=>l.classList.remove('stop'));try{ol.setPointerCapture(e.pointerId)}catch(_){}
  const mv=ev=>{const dy=ev.clientY-y0;li.style.transform=`translateY(${dy}px)`;const c=tops[from]+hs[from]/2+dy;to=fix;for(let k=fix;k<n;k++)if(k!==from&&c>tops[k]+hs[k]/2)to++;ls.forEach((l,k)=>{if(k===from)return;const s=k>from&&k<=to?-1:k<from&&k>=to?1:0;l.style.transform=s?`translateY(${s*(hs[from]+gap)}px)`:''})};
  const up=()=>{ol.removeEventListener('pointermove',mv);ol.removeEventListener('pointerup',up);ol.removeEventListener('pointercancel',up);const v=O.splice(from,1)[0];O.splice(to,0,v);paint();if(to!==from)buzz(8)};
  ol.addEventListener('pointermove',mv);ol.addEventListener('pointerup',up);ol.addEventListener('pointercancel',up)};
 ol.onkeydown=e=>{const li=e.target.closest('li');if(!li||busy||R.done)return;const k=+li.dataset.k,d=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0,j=k+d;if(!d||j<fix||j>=n||k<fix)return;e.preventDefault();[O[k],O[j]]=[O[j],O[k]];paint();L()[j].focus()};
 const wait=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
 go.onclick=async()=>{if(busy||R.done)return;busy=true;go.disabled=true;
  for(let k=fix;k<n;k++){const li=L()[k];if(!li)return;tn.style.transform=`translateY(${li.offsetTop+li.offsetHeight/2-26}px)`;await wait(430);if(!tn.isConnected)return;
   if(O[k]!==k){R.err++;fix=k;paint();const s=L()[k];s.classList.add('stop');buzz([30,40,30]);el('.rq p').innerHTML=k?'توقّف القطار هنا… أعد ترتيب ما بقي':'لم يغادر القطار… ابدأ بمحطّةٍ أخرى';
    if(R.err>=3){O=O.map((_,j)=>j);fix=n;paint();after(x,false,'هذا هو الترتيب',x.r?`<p>${x.r}</p>`:'',{t:x.q,a:x.o.join(' ← ')});go.remove();return}
    busy=false;go.disabled=false;return}
   li.classList.add('ok')}
  fix=n;paint();go.remove();el('.rq p').innerHTML=x.q;const ok=R.err<2;after(x,ok,R.err?'وصل القطار':'وصل من أوّل مرّة',x.r?`<p>${x.r}</p>`:'',{t:x.q,a:x.o.join(' ← ')})}}
};

document.addEventListener('click',e=>{const p=e.target.closest('.rpk');if(p&&e.target===p){p.remove();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.rg)return start(b.dataset.rg);
 if(b.hasAttribute('data-rfrom'))return picker();
 if(b.dataset.rset!==undefined){st().from=b.dataset.rset;save();all('.rpk').forEach(x=>x.remove());return pzlHome(IX)}
 if(b.hasAttribute('data-rnext')){if(!R)return;R.i++;return R.i<R.L.length?next():finish()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')all('.rpk').forEach(x=>x.remove())});
window.REST={pool,GM,start,bags:srcBags};
})();
