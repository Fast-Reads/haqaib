/*MASBAHA*/(function(){
/* «المسبحة» داخل «طمأنينة» (b7): كلّ ضغطة تنقل حبّة واحدة على الخيط، والرقم فوقها.
   العدد يختاره المستخدم (٣٣، ٩٩، ١٠٠، رقم من عنده، أو بلا حدّ)، ويمكن إخفاء الرقم.
   المحفوظ في S.msb: n العدد الحاليّ، g الهدف (0 = بلا حدّ)، r الجولات التامّة، b مجموع الحبّات المنقولة (لمكان الحبّات)، h إخفاء الرقم. */
if(typeof BAGS==='undefined'||typeof bag!=='function'||typeof S==='undefined')return;
const i7=()=>BAGS.findIndex(b=>b.id==='b7');if(i7()<0)return;
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),app=document.getElementById('app');
const N=33,OPT=[33,99,100,0];
const M=()=>{const m=S.msb;return m&&typeof m==='object'?m:(S.msb={n:0,g:33,r:0,b:0,h:0})};
let undo=null,raf=0,geo=null,shown=0;
const PEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/></svg>',
 GEAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';
const goal=g=>g?`من ${ar(g)}`:'بلا حدّ';
const rounds=r=>r===1?'أتممتَ جولة':r===2?'أتممتَ جولتين':r<11?`أتممتَ ${ar(r)} جولات`:`أتممتَ ${ar(r)} جولة`;

/* المسبحة: خيط مغلق بشكل قطرة، في أسفله المئذنة والشرّابة، وبين الحبّات فراغ واحد تنتقل عبره الحبّة */
const D='M170 372C120 340 28 268 28 158C28 72 92 22 170 22C248 22 312 72 312 158C312 268 220 340 170 372Z';
function svg(){return `<svg viewBox="0 0 340 468" aria-hidden="true"><defs>
 <radialGradient id="msbB" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#F6C684"/><stop offset=".38" stop-color="#CE7A35"/><stop offset="1" stop-color="#7E3718"/></radialGradient>
 <linearGradient id="msbI" x1="0" x2="1"><stop offset="0" stop-color="#7E3718"/><stop offset=".4" stop-color="#E39A50"/><stop offset="1" stop-color="#7E3718"/></linearGradient></defs>
 <path id="msbP" d="${D}" fill="none" stroke="#8A5A44" stroke-width="2"/>
 <g id="msbG"></g>
 <path d="M170 364c-9 0-12 6-11 13l3 25h16l3-25c1-7-2-13-11-13z" fill="url(#msbI)"/><rect x="159" y="402" width="22" height="7" rx="3.5" fill="#5A2C26"/>
 <path d="M161 409h18l5 50h-28z" fill="#A4502C"/><path d="M164 411l-3 47M170 411v47M176 411l3 47" stroke="#7E3718" stroke-width="1.4" fill="none"/></svg>`}
function build(){const P=document.getElementById('msbP'),G=document.getElementById('msbG');if(!P||!G)return;const L=P.getTotalLength(),pad=17,gap=92,sep=9;
 const pitch=(L-pad*2-gap-sep*2)/N,xs=[],sx=[];let x=pad+pitch/2;
 for(let k=0;k<N;k++){if(k===11||k===22){sx.push(x-pitch/2+sep/2);x+=sep}xs.push(x);x+=pitch}
 G.innerHTML=xs.map(()=>`<circle r="${(pitch/2-.25).toFixed(2)}" fill="url(#msbB)"/>`).join('')+sx.map(()=>'<circle r="5" fill="#5A2C26"/>').join('');
 geo={P,xs,sx,gap,el:[...G.children]}}
/* كم حبّة انتقلت من آخر الخيط: ذهابًا في الجولة الأولى، ورجوعًا في التي بعدها، كما تُقلَب المسبحة في اليد */
const moved=b=>{const m=((b%(2*N))+2*N)%(2*N);return m<=N?m:2*N-m};
function draw(c){if(!geo)return;const at=(el,x)=>{const p=geo.P.getPointAtLength(x);el.setAttribute('transform',`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`)};
 const sl=k=>Math.max(0,Math.min(1,c-(N-1-k)))*geo.gap;/* الفراغ في آخر الخيط، فآخر حبّة تنتقل أوّلًا */
 geo.xs.forEach((x,k)=>at(geo.el[k],x+sl(k)));geo.sx.forEach((x,j)=>at(geo.el[N+j],x+sl(j?22:11)));shown=c}
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(to){cancelAnimationFrame(raf);const a=shown;if(still()||a===to){draw(to);return}const t0=performance.now(),T=Math.abs(to-a)>2?420:190;
 const f=t=>{const p=Math.min(1,(t-t0)/T),e=1-Math.pow(1-p,3);draw(a+(to-a)*e);if(p<1&&geo)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}

function text(){const m=M(),q=s=>document.querySelector('.msb '+s);if(!q('.msb-n'))return;const full=m.g&&m.n>=m.g;
 q('.msb-n').textContent=ar(m.n);q('.msb-of span').textContent=m.h?(m.g?`العدد ${ar(m.g)}`:'بلا حدّ'):goal(m.g);
 q('.msb-st').textContent=full?'اكتمل العدد. اضغط لتبدأ جولة جديدة':m.r?rounds(m.r):!m.n?'اضغط في أيّ مكان لتسبّح':'';
 document.querySelector('.msb').classList.toggle('msb-nohide',!!m.h);
 q('[data-msbu]').disabled=!undo&&!m.n;q('[data-msbr]').disabled=!m.n&&!m.r;
 q('.msb-ring').setAttribute('aria-label',`سبّح. وصلتَ إلى ${ar(m.n)}`)}
const buzz=v=>{try{navigator.vibrate&&navigator.vibrate(v)}catch(e){}};
function tap(){const m=M();undo=null;if(m.g&&m.n>=m.g)m.n=0;m.n++;m.b=(m.b+1)%(2*N);
 if(m.g&&m.n>=m.g){m.r++;buzz([45,60,45])}else buzz(12);save();text();go(moved(m.b))}
function back(){const m=M();if(undo){Object.assign(m,undo);undo=null}else if(m.n){if(m.g&&m.n>=m.g&&m.r)m.r--;m.n--;m.b=(m.b+2*N-1)%(2*N)}save();text();go(moved(m.b))}
function reset(){const m=M();undo={n:m.n,r:m.r,b:m.b};m.n=0;m.r=0;m.b=0;save();text();go(0)}

function open(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}undo=null;
 app.innerHTML=`<section class="scr open msb"><div class="msb-bar"><button data-msbx aria-label="رجوع إلى طمأنينة">›</button><h2>المسبحة</h2><button data-msbs aria-label="اختيار العدد">${GEAR}</button></div>
 <div class="msb-top"><b class="msb-n" aria-live="off"></b><button class="msb-of" data-msbs><span></span>${PEN}</button><p class="msb-st" role="status"></p></div>
 <button class="msb-ring" data-msbt>${svg()}</button>
 <div class="msb-foot"><button data-msbu>تراجع</button><button data-msbr>من الصفر</button></div></section>`;
 window.scrollTo(0,0);build();text();draw(moved(M().b))}

/* لوحة العدد */
let pick=33;
function sheet(){const m=M();close();pick=m.g;const own=!OPT.includes(m.g),el=document.createElement('div');el.className='msb-sh';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','كم تسبيحة؟');
 el.innerHTML=`<div><h3>كم تسبيحة؟</h3><div class="msb-opt">${OPT.map(g=>`<button data-msbg="${g}" class="${g===m.g?'on':''}">${g?ar(g):'بلا حدّ'}</button>`).join('')}</div>
 <label class="msb-own"><span>رقم آخر</span><input type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="اكتب العدد" value="${own?ar(m.g):''}"></label>
 <button class="msb-sw" role="switch" aria-checked="${!m.h}"><span>إظهار الرقم فوق المسبحة</span><i></i></button><button class="msb-ok">تمّ</button></div>`;
 document.body.appendChild(el);const inp=el.querySelector('input'),sw=el.querySelector('.msb-sw');
 const mark=()=>el.querySelectorAll('[data-msbg]').forEach(b=>b.classList.toggle('on',+b.dataset.msbg===pick&&!inp.value));
 inp.addEventListener('input',()=>{const d=inp.value.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/\D/g,'').replace(/^0+/,'');inp.value=ar(d);pick=d?+d:M().g;mark()});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter')el.querySelector('.msb-ok').click()});
 el.addEventListener('click',e=>{const t=e.target,g=t.closest('[data-msbg]');if(g){inp.value='';pick=+g.dataset.msbg;mark();return}
  if(t.closest('.msb-sw')){sw.setAttribute('aria-checked',sw.getAttribute('aria-checked')!=='true');return}
  if(t.closest('.msb-ok')){const m=M();m.h=sw.getAttribute('aria-checked')==='true'?0:1;if(pick!==m.g){m.g=pick;m.n=0;m.r=0;m.b=0;undo=null}save();close();text();go(moved(m.b));return}
  if(t===el)close()})}
function close(){document.querySelectorAll('.msb-sh').forEach(x=>x.remove())}

document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-msb],[data-msbx],[data-msbs],[data-msbu],[data-msbr]');if(!t)return;e.stopPropagation();e.preventDefault();const d=t.dataset;
 if('msb'in d)open();else if('msbx'in d){cancelAnimationFrame(raf);geo=null;bag(i7());window.scrollTo(0,0)}else if('msbs'in d)sheet();else if('msbu'in d)back();else reset()},true);
/* العدّ عند اللمس نفسه لا بعد رفع الإصبع، ليلحق السريع؛ ومن لوحة المفاتيح بالضغط العادي */
document.addEventListener('pointerdown',e=>{const s=e.target.closest&&e.target.closest('.msb');if(!s||e.button>0||e.target.closest('button:not([data-msbt])'))return;tap()});
document.addEventListener('click',e=>{if(e.detail===0&&e.target.closest&&e.target.closest('[data-msbt]'))tap()});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});

/* صفّ في آخر صفحة «طمأنينة» */
function row(){const sec=document.querySelector('#app>section');if(!sec||sec.classList.contains('home')||sec.querySelector('[data-msb]'))return;if(!sec.querySelector(`.ti[data-play^="${i7()}."]`))return;const ts=sec.querySelectorAll('.ti');
 ts[ts.length-1].insertAdjacentHTML('afterend',`<button class="ti" data-msb><span class="n" style="background:${BAGS[i7()].color}">${ar(ts.length+1)}</span><span><h3>المسبحة</h3><p>سبّح بالعدد الذي تختاره</p></span></button>`)}
new MutationObserver(row).observe(app,{childList:true});row();
window.MASBAHA={open};
})();
