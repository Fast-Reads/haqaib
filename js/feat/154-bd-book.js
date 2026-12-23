/*BD-BOOK*/(function(){
/* «بينَ الدفّتين» (b17): «إعدادات بينَ الدفّتين» خلف أيقونة الحقيبة، وفيها طريقة القراءة: «الكتاب كاملًا» (الأصل) أو «بطاقات».
   الكتاب: نصّ «المفيد في علوم الكتاب المجيد» مع مراجعة وتمرين واختبار لكلّ باب، من books/bayna-daffatayn.enc (مشفَّر بكلمة سرّ «رحلات»، يُنزَّل عند الطلب فقط).
   يُحفظ على الجهاز: hqBdMode، hqBdBook (التقدّم). لا يمسّ البطاقات ولا تقدّمها.
   والقارئ نفسه يعرض كتابًا ثانيًا: «أصلها ثابت» (توحيد ربّ العبيد)، من زرّ [data-asl] في «رحلات». الكتابان في BK، و use() يبدّل بينهما. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iB=()=>BAGS.findIndex(b=>b.id==='b17');if(iB()<0)return;
const app=document.getElementById('app'),KM='hqBdMode';
/* الأصل: الكتاب كاملًا. البطاقات لمن اختارها من الترس */
const mode=()=>{try{return localStorage.getItem(KM)!=='cards'}catch(e){return true}};
const BK={
 bd:{data:'books/bayna-daffatayn.enc?v=dd42a2fa28',ks:'hqBdBook',N:30,cls:'',t:'بين الدفّتين',sub:'المفيد في علوم الكتاب المجيد',small:'طبعة ٢٠٢٧',gear:1},
 asl:{data:'books/asluha-thabit.enc?v=f311ddee04',ks:'hqAslBook',N:7,cls:' bk-asl',t:'أصلها ثابت',sub:'توحيد ربّ العبيد',tree:1,nh:/^(وفي حديث|وقد نظم|يقول |نشرت|اما المسلم|في كلمه)/}};
for(const k in BK){const o=BK[k];o.S={d:{},last:0};try{o.S=Object.assign(o.S,JSON.parse(localStorage.getItem(o.ks)||'{}'))}catch(e){}}
let B=BK.bd,S=B.S,N=B.N,D=null;const use=k=>{B=BK[k];S=B.S;N=B.N;D=B.D||null};
const save=()=>{try{localStorage.setItem(B.ks,JSON.stringify(S))}catch(e){}};
const ar=x=>String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[c]);
const ay=s=>ar(esc(s)).replace(/﴿(?![٠-٩])[^﴾]*﴾/g,'<span class="bk-ay">$&</span>');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.replace(/[\u064b-\u065f\u0670\u0640\u06d6-\u06ed\u200e\u200f]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const ORD='الأوّل الثاني الثالث الرابع الخامس السادس السابع الثامن التاسع العاشر'.split(' '),ONE='الحادي الثاني الثالث الرابع الخامس السادس السابع الثامن التاسع'.split(' ');
const bab=c=>'الباب '+(c<=10?ORD[c-1]:c<20?ONE[c-11]+' عشر':c===20?'العشرون':c<30?ONE[c-21]+' والعشرون':'الثلاثون');
let cur=0,tab='r',jump=null,ret=0;
const load=()=>{const o=B;return o.P||(o.P=fetch(o.data).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>RIHPASS.dec(t)).then(t=>{o.D=JSON.parse(t);if(B===o)D=o.D}).catch(e=>{o.P=null;throw e}))};
const nam=c=>c?D.l[c].n:'مقدّمة';
const $=s=>app.querySelector(s);

/* ===== الإعدادات ===== */
const GEAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>';
const close=()=>document.querySelectorAll('.bdset').forEach(x=>x.remove());
function openSet(){close();const b=mode(),el=document.createElement('div');el.className='bdset';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','إعدادات بينَ الدفّتين');
 el.innerHTML=`<div class="bdset-c"><div class="bdset-h"><b>إعدادات بينَ الدفّتين</b><button class="bdset-x" data-bdx aria-label="إغلاق">✕</button></div><p class="zdlbl">طريقة القراءة</p><div class="zdseg bdskin" role="group" aria-label="طريقة القراءة"><button data-bdm="" class="${b?'':'on'}" aria-pressed="${!b}"><i class="zsk c1" aria-hidden="true"></i>بطاقات</button><button data-bdm="book" class="${b?'on':''}" aria-pressed="${b}"><i class="zsk c2" aria-hidden="true"></i>الكتاب كاملًا</button></div></div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'))}

/* ===== الغلاف والفهرس: صفحة مستقلّة بشكل الكتاب، لا بشكل الحقيبة ===== */
function font(){if(document.getElementById('bkfont'))return;const l=document.createElement('link');l.id='bkfont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&display=swap';document.head.appendChild(l)}
function home(){font();app.innerHTML=`<section class="bkf${B.cls}"><div class="bkf-bar"><button class="bk-lk" data-bkout aria-label="رجوع">رحلات</button>${B.gear?`<button class="bk-gear" data-bkset aria-label="إعدادات بينَ الدفّتين">${GEAR}</button>`:''}</div><header class="bk-cover">${B.tree?`<svg viewBox="0 0 300 236" aria-hidden="true"></svg>`:''}<h1>${B.t}</h1><h2>${B.sub}</h2><p>حسن علي عبد الرحمن</p><small>${B.small||''}</small></header><div class="bkf-idx"><p class="bk-wait">يُحمَّل الكتاب…</p></div></section>`;
 const w=$('.bkf-idx'),y=ret;ret=0;scrollTo(0,0);if(window.SYSBACK)SYSBACK.sync();
 load().then(()=>{if(!w.isConnected)return;const row=(c,n)=>`<button class="bk-row" data-bk="${c}"><span>${nam(c)}</span><i></i><span>${S.d[c]!=null?'تمّ':n}</span></button>`;
  w.innerHTML=`<input type="search" placeholder="بحث في الكتاب" aria-label="بحث في الكتاب"><div class="bkf-h"></div><nav class="bkf-l" aria-label="فهرس الكتاب">${S.last?`<p class="bk-last"><button class="bk-lk" data-bk="${S.last}">تابع من: ${nam(S.last)}</button></p>`:''}<h2>الفهرس</h2>${row(0,'')}${D.p.map(p=>`<h3>${p.n}</h3>`+p.c.map(c=>typeof c==='string'?`<div class="bk-row bk-off"><span>${c}</span><i></i><span>لاحقًا</span></div>`:row(c,ar(c))).join('')).join('')}</nav><div class="bk-foot"><button class="bk-lk" data-bkmix>اختبار من الكتاب كلّه</button></div>`;
  let tm;w.querySelector('input').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>find(w,e.target.value),200)};
  if(B.tree)tree();if(y)scrollTo(0,y)},()=>{w.innerHTML='<p class="bk-wait">لم يُحمَّل الكتاب. تأكّد من الاتصال، ثم أعد فتح الصفحة.</p>'})}
const _bag=bag;bag=function(i){if(+i===iB()){use('bd');if(mode()){close();home();return}}return _bag.apply(this,arguments)};
function mixed(){const all=[];for(let c=1;c<=N;c++)D.l[c].q.forEach(q=>all.push(q));
 app.innerHTML='<section class="bkf'+B.cls+'"><header class="bkf-top"><div><button class="bk-lk" data-bkx aria-label="رجوع">الفهرس</button><span>'+B.t+'</span></div><h1>اختبار عام</h1></header><div class="bkf-b bk-solo" aria-live="polite"></div></section>';quiz(mix(all).slice(0,10));scrollTo(0,0);if(window.SYSBACK)SYSBACK.sync()}
function find(w,q){const v=norm(q.trim()),on=v.length>1;w.querySelector('.bkf-l').hidden=on;const h=w.querySelector('.bkf-h');if(!on){h.innerHTML='';return}
 const r=D.b.map((x,i)=>[x,i]).filter(([x])=>norm(x[1]).includes(v));
 h.innerHTML=`<p>${r.length?`عدد المواضع: ${ar(r.length)}${r.length>40?'، وهذه الأربعون الأولى':''}`:'لا نتائج.'}</p>`+r.slice(0,40).map(([x,i])=>`<button class="bk-hit" data-bkh="${i}"><small>${nam(x[0])}</small>${ar(esc(x[1].length>170?x[1].slice(0,170)+'…':x[1]))}</button>`).join('')}

/* شجرة الغلاف: ورقة لكلّ باب، تمتلئ حين يتمّ اختباره */
const SV=al=>{let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,tips=[];let d='',rt='';
 const seg=(x,y,a,l,w,dep)=>{const b=(R()-.5)*.5,mx=x+Math.cos(a+b)*l*.55,my=y+Math.sin(a+b)*l*.55,ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;
  d+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`;
  if(dep<3)tips.push([ex,ey,a]);if(!dep)return;const n=dep===4?3:2;for(let i=0;i<n;i++){const s=(i-(n-1)/2)*(dep===4?.72:.78)+(R()-.5)*.25;seg(ex,ey,a+s,l*(.74+R()*.12),w*.62,dep-1)}};
 seg(150,186,-Math.PI/2,52,7,4);
 const root=(x,y,a,l,w,dep)=>{const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l*.62;rt+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${(x+Math.cos(a)*l*.6).toFixed(1)} ${(y+2).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`;if(dep){root(ex,ey,a-.4,l*.62,w*.55,dep-1);root(ex,ey,a+.45,l*.6,w*.55,dep-1)}};
 [[.25,44],[.95,32],[1.57,34],[2.2,32],[2.89,44]].forEach(([a,l])=>root(150,186,a,l,3.4,2));
 tips.sort((a,b)=>b[1]-a[1]);const st=tips.length/al,pick=[];for(let i=0;i<al;i++)pick.push(tips[Math.floor(i*st)]);
 return n=>`<g fill="none" stroke="currentColor" stroke-linecap="round">${rt}${d}<path d="M30 187H270" stroke-width=".7" stroke-dasharray="1 4"/></g>`+pick.map(([x,y,a],i)=>`<path class="bk-lf${i<n?' on':''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a*57.3).toFixed(0)})" d="M0 0C3-5 9-5 13 0C9 5 3 5 0 0Z"/>`).join('')};
function tree(){const al=D.p.reduce((a,p)=>a+p.c.length,0),n=Object.keys(S.d).length;$('.bk-cover svg').innerHTML=SV(al)(n);$('.bk-cover small').textContent=n?`اكتملت ${ar(n)} من ${ar(al)}`:'مع كلّ باب تتمّه تمتلئ ورقة'}

/* ===== الباب ===== */
function show(c,t){cur=c;tab=t||'r';if(c){S.last=c;save()}const l=D.l[c];
 const T=c?[['r','المتن'],['f','مراجعة'],...(l.g?[['g','تمرين']]:[]),['q','اختبار']]:[];
 app.innerHTML=`<section class="bkf${B.cls}"><header class="bkf-top"><div><button class="bk-lk" data-bkx aria-label="رجوع">الفهرس</button><span>${B.t}</span></div>${c?`<p>${bab(c)}</p>`:''}<h1>${nam(c)}</h1></header>${c?`<div class="bkf-tabs" role="tablist">${T.map(([k,n])=>`<button role="tab" data-bkt="${k}" aria-selected="${k===tab}">${n}</button>`).join('')}</div>`:''}<div class="bkf-b${c?'':' bk-solo'}" aria-live="polite"></div></section>`;
 ({r:read,f:rev,g:l&&l.g&&l.g.k==='order'?order:sort,q:quiz})[tab]();
 if(jump==null)scrollTo(0,0);else{const e=document.getElementById('bk'+jump);jump=null;if(e){e.classList.add('bk-here');e.scrollIntoView({block:'center'})}}
 if(window.SYSBACK)SYSBACK.sync()}
const body=h=>{const b=$('.bkf-b');b.innerHTML=h;return b};
function read(){const c=cur,hs=[];const t=D.b.map((r,i)=>[r,i]).filter(([r])=>r[0]===c).map(([r,i])=>{const p=r[1],h=/[:؟]$/.test(p)&&p.length<75&&!(B.nh&&B.nh.test(norm(p)))&&!/^[-\d]/.test(p)&&!/[﴿«]/.test(p);if(h)hs.push([i,p.replace(/:$/,'')]);
  return h?`<h3 id="bk${i}">${ay(p.replace(/:$/,''))}</h3>`:`<p id="bk${i}"${/^(-|\d+[-.])/.test(p)?' class="bk-li"':''}>${ay(p.replace(/^-\s*/,'– '))}</p>`}).join('');
 body(`<div class="bk-rd">${hs.length>4?`<details class="bk-toc"><summary>عناوين الباب</summary>${hs.map(([i,x])=>`<button data-bkto="${i}">${ar(esc(x))}</button>`).join('')}</details>`:''}${t}<div class="bk-nx">${c?`<button class="bk-lk" data-bk="${c-1}">السابق</button>`:'<span></span>'}${c<N?`<button class="bk-lk" data-bk="${c+1}">${nam(c+1)}</button>`:''}</div></div>`)}
function rev(){body('<p class="bk-key">أسئلة مبسّطة على أهمّ ما في الباب، وليست من نصّ المؤلّف. اضغط على السؤال لترى جوابه.</p>'+D.l[cur].f.map(([a,b])=>`<details class="bk-qa"><summary>${ay(a)}</summary><p><b>الجواب:</b> ${ay(b)}</p></details>`).join(''))}
const again='<button class="bk-btn" data-bkt="g">إعادة</button>';
function sort(){const g=D.l[cur].g,it=mix(g.i);let k=0,m=0;
 const b=body(`<div><h2>${g.t}</h2><div class="bk-now"></div><p class="bk-msg">اختر الخانة المناسبة.</p><div class="bk-bk">${g.b.map((x,i)=>`<div><button data-bkfb="${i}">${ay(x)}</button><ul></ul></div>`).join('')}</div><div class="bk-fin"></div></div>`),q=s=>b.querySelector(s),st=()=>{q('.bk-now').innerHTML=ay(it[k][0])};st();
 b.firstChild.onclick=e=>{const x=e.target.closest('[data-bkfb]');if(!x||k>=it.length)return;if(+x.dataset.bkfb!==it[k][1]){m++;q('.bk-msg').textContent='غير صحيح.';return}
  x.nextElementSibling.insertAdjacentHTML('beforeend',`<li>${ay(it[k][0])}</li>`);k++;q('.bk-msg').textContent=k<it.length?`صحيح. بقي ${ar(it.length-k)}.`:'';if(k<it.length)st();else{q('.bk-now').textContent=m?`انتهى التمرين. عدد الأخطاء: ${ar(m)}`:'انتهى التمرين بلا خطأ';q('.bk-fin').innerHTML=again}}}
function order(){const g=D.l[cur].g;let k=0;
 const b=body(`<div><h2>${g.t}</h2><p class="bk-msg">اختر الأوّل، ثم الذي يليه.</p>${mix(g.i).map(x=>`<button class="bk-opt" data-bkfm="–" data-bkfo="${g.i.indexOf(x)}"><span>${ay(x)}</span></button>`).join('')}<div class="bk-fin"></div></div>`),q=s=>b.querySelector(s);
 b.firstChild.onclick=e=>{const x=e.target.closest('[data-bkfo]');if(!x||x.dataset.bkfok)return;if(+x.dataset.bkfo!==k){q('.bk-msg').textContent='غير صحيح. هناك ما يسبقه.';return}
  k++;x.dataset.bkfok=1;x.dataset.bkfm=ar(k);x.style.fontWeight=700;q('.bk-msg').textContent=k<g.i.length?'صحيح. ما الذي يليه؟':'انتهى الترتيب.';if(k===g.i.length){[...b.querySelectorAll('[data-bkfo]')].sort((a,c)=>a.dataset.bkfo-c.dataset.bkfo).forEach(y=>q('.bk-fin').before(y));q('.bk-fin').innerHTML=again}}}
function quiz(m10){const c=m10?0:cur,qs=m10||D.l[c].q;let k=0,ok=0;
 const draw=()=>{const Q=qs[k],b=body(`<div><p class="bk-n">السؤال ${ar(k+1)} من ${ar(qs.length)}</p><h2>${ay(Q[0])}</h2>${mix([1,2,3]).map((i,m)=>`<button class="bk-opt" data-bkfm="${'أبج'[m]}" data-bkfi="${i}"><span>${ay(Q[i])}</span></button>`).join('')}<div class="bk-msg"></div></div>`);
  b.firstChild.onclick=e=>{const x=e.target.closest('[data-bkfi]');if(!x||x.disabled)return;const r=x.dataset.bkfi==='1';b.querySelectorAll('[data-bkfi]').forEach(y=>{y.disabled=true;if(y.dataset.bkfi==='1')y.classList.add('bk-good')});if(r)ok++;else x.classList.add('bk-bad');
   const m=b.querySelector('.bk-msg');m.innerHTML=`<p><b>${r?'صحيح.':'خطأ.'}</b> ${ay(Q[4])}</p><button class="bk-btn">${k+1<qs.length?'السؤال التالي':'النتيجة'}</button>`;m.querySelector('.bk-btn').onclick=()=>{k++;k<qs.length?draw():end()}}};
 const end=()=>{if(c){S.d[c]=Math.max(S.d[c]||0,ok);save()}body(`<p>النتيجة: <b>${ar(ok)} من ${ar(qs.length)}</b></p>${c&&c<N?`<button class="bk-btn" data-bk="${c+1}">${nam(c+1)}</button>`:''}${c?'<button class="bk-btn" data-bkt="q">إعادة الاختبار</button>':'<button class="bk-btn" data-bkmix>اختبار جديد</button>'}`)};draw()}

/* ===== الربط ===== */
function scan(){const s=$(':scope>.scr.open');if(!s||!s.querySelector(`[data-play^="${iB()}."]`)){if(!s)close();return}
 const h=s.querySelector('.bar .hic');if(h&&!h.classList.contains('bdset-btn')){h.classList.add('bdset-btn');h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-label','إعدادات بينَ الدفّتين');h.insertAdjacentHTML('beforeend','<i class="zkset-g" aria-hidden="true">'+GEAR+'</i>')}}
document.addEventListener('click',e=>{const x=s=>e.target.closest&&e.target.closest(s);let b;const stop=()=>{e.stopPropagation();e.preventDefault()};
 if(x('.hic.bdset-btn')||x('[data-bkset]')){stop();openSet();return}
 if(b=x('[data-bdm]')){stop();try{if(b.dataset.bdm)localStorage.setItem(KM,'book');else localStorage.setItem(KM,'cards')}catch(_){}close();bag(iB());return}
 const p=x('.bdset');if(p&&(x('[data-bdx]')||!x('.bdset-c'))){stop();close();return}
 if(x('[data-bkout]')){stop();if(window.RIHLAT)RIHLAT.open();return}
 if(x('[data-bkmix]')){e.stopPropagation();mixed();return}
 if(x('[data-asl]')){stop();if(window.RIHPASS&&!RIHPASS.open())return;use('asl');home();return}
 if(x('[data-bkx]')){e.stopPropagation();if(B===BK.bd)bag(iB());else home();return}
 /* html[data-bk=…] اسم الحقيبة المفتوحة في تصاميم b1 b2 b3 b8 b14: ليس زرًّا */
 if(b=x('[data-bk]:not(html)')){e.stopPropagation();if(b.closest('.bkf-idx'))ret=scrollY;show(+b.dataset.bk);return}
 if(b=x('[data-bkh]')){e.stopPropagation();jump=+b.dataset.bkh;show(D.b[jump][0]);return}
 if(b=x('[data-bkt]')){e.stopPropagation();show(cur,b.dataset.bkt);return}
 if(b=x('[data-bkto]')){e.stopPropagation();$('.bkf .bk-toc').open=false;document.getElementById('bk'+b.dataset.bkto).scrollIntoView({block:'start'})}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')close();const a=document.activeElement;if((e.key==='Enter'||e.key===' ')&&a&&a.classList&&a.classList.contains('bdset-btn')){e.preventDefault();openSet()}});
new MutationObserver(scan).observe(app,{childList:true});scan();
})();
