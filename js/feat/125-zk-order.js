/*ZK-ORDER*/(function(){
/* أذكار الصباح والمساء: كلّ مستخدم يرتّبها كما يحبّ من «إعدادات الأذكار»، ويُحفظ ترتيبه على جهازه (hqZkOrd_h0 / hqZkOrd_h1).
   لا يتغيّر نصّ ولا عدد ولا تقدّم: يتغيّر ترتيب البطاقات فقط. الصحيح يُرتَّب بين الصحيح، والمختلف فيه بين المختلف فيه (ويبقى بعد الصحيح). */
const TT={h0:'أذكار الصباح',h1:'أذكار المساء'},KEY=id=>'hqZkOrd_'+id;
const b7=()=>typeof BAGS!=='undefined'&&BAGS.find(b=>b.id==='b7');
const ttl=id=>{const b=b7();return b&&(b.titles||[]).find(t=>t.id===id)};
const zks=id=>{const t=ttl(id);return t?t.cards.filter(c=>c.t==='zk'&&c.id):[]};
const mx=c=>c.g==='مختلف فيه';
function load(id){try{const a=JSON.parse(localStorage.getItem(KEY(id))||'null');return Array.isArray(a)?a.filter(x=>typeof x==='string'):null}catch(e){return null}}
/* ترتيب المستخدم + أيّ ذكر جديد يُضاف لاحقًا يأخذ مكانه بعد الذكر الذي يسبقه في الترتيب الأصلي */
function merge(def,saved){if(!saved)return def.slice();const set=new Set(def),out=[];saved.forEach(x=>{if(set.has(x)&&!out.includes(x))out.push(x)});
 def.forEach((x,k)=>{if(out.includes(x))return;let p=k-1;while(p>=0&&!out.includes(def[p]))p--;out.splice(p<0?0:out.indexOf(def[p])+1,0,x)});return out}
function cur(id){const L=zks(id),def=L.map(c=>c.id),o=merge(def,load(id)),by={};L.forEach(c=>by[c.id]=c);
 /* الصحيح أوّلًا ثمّ المختلف فيه، كلٌّ بترتيبه */
 const cs=o.map(x=>by[x]);if(ttl(id).mix)return o;/* mix: قائمة واحدة، المختلف فيه في مكانه */return [...cs.filter(c=>!mx(c)),...cs.filter(mx)].map(c=>c.id)}
function isDef(id,o){const d=zks(id).map(c=>c.id);return o.length===d.length&&o.every((x,k)=>x===d[k])}
function store(id,o){try{if(isDef(id,o))localStorage.removeItem(KEY(id));else localStorage.setItem(KEY(id),JSON.stringify(o))}catch(e){}}
window.zkOrder={cur,load,merge};
/* تطبيق الترتيب عند فتح الأذكار (قبل فصل المختلف فيه) */
if(typeof zkPrep==='function'){const _p=zkPrep;zkPrep=function(t){try{if(t&&t.hisn&&TT[t.id]&&ttl(t.id)&&load(t.id)){const o=cur(t.id),pos={};o.forEach((x,k)=>pos[x]=k);
  const z=t.cards.filter(c=>c.t==='zk'&&c.id in pos).sort((a,b)=>pos[a.id]-pos[b.id]);let k=0;
  t={...t,cards:t.cards.map(c=>c.t==='zk'&&c.id in pos?z[k++]:c)}}}catch(e){}return _p(t)}}

/* ---------- الواجهة ---------- */
const I={
 ord:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M3.5 7.5 7 4l3.5 3.5M3.5 16.5 7 20l3.5-3.5M13 7h8M13 12h8M13 17h8"/></svg>',
 up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
 dn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
 grip:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
 chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>'};
const A=n=>typeof ar==='function'?ar(n):String(n);
const anyOwn=()=>!!(load('h0')||load('h1'));
/* سطر في «إعدادات الأذكار» يفتح صفحة الترتيب */
function rowHTML(){return `<button class="zko-open" data-zkord><span class="zko-oi">${I.ord}</span><span class="zko-ot"><b>ترتيب أذكار الصباح والمساء</b><small>${anyOwn()?'ترتيبك الخاص':'الترتيب الأصلي'}</small></span><span class="zko-oc">${I.chev}</span></button>`}
function addRow(){document.querySelectorAll('.zkset .zkset-c').forEach(c=>{if(c.querySelector('.zko-open'))return;c.insertAdjacentHTML('beforeend','<p class="zdlbl">ترتيب الأذكار</p>'+rowHTML())})}
new MutationObserver(addRow).observe(document.body,{childList:true});

let tab='h0';
function close(){document.querySelectorAll('.zko').forEach(x=>x.remove())}
function open(){close();document.querySelectorAll('.zkset').forEach(x=>x.remove());
 const el=document.createElement('div');el.className='zko';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','ترتيب الأذكار');
 el.innerHTML=`<div class="zko-c"><div class="zko-h"><button class="zko-bk" data-zkobk aria-label="رجوع إلى الإعدادات">${I.back}</button><b>ترتيب الأذكار</b><button class="zkset-x" data-zkox aria-label="إغلاق">✕</button></div>
  <div class="zdseg zko-tabs" role="group" aria-label="أيّ الأذكار">${Object.keys(TT).map(k=>`<button data-zkotab="${k}" class="${k===tab?'on':''}" aria-pressed="${k===tab}">${TT[k]}</button>`).join('')}</div>
  <p class="zko-hint">اسحب من <span class="zko-gi">${I.grip}</span> أو استعمل الأسهم. يُحفظ ترتيبك على هذا الجهاز.</p>
  <div class="zko-l" id="zkol"></div>
  <div class="zko-f"><button class="zko-rs" data-zkors>الترتيب الأصلي</button><button class="zko-ok" data-zkox>تمّ</button></div></div>`;
 document.body.appendChild(el);draw();requestAnimationFrame(()=>el.classList.add('on'))}
function rows(o,by,off){return o.map((x,k)=>{const c=by[x],d=mx(c);return `<li class="zko-r${d?' mx':''}${d&&off?' off':''}" data-id="${x}"><span class="zko-n">${A(k+1)}</span><span class="zko-t">${c.h}${c.n>1?`<small>×${A(c.n)}</small>`:''}${d&&ttl(tab).mix?'<em class="zko-mx">مختلف فيه</em>':''}</span>
  <button class="zko-m" data-zkomv="-1" aria-label="ارفع «${c.h}»" ${k?'':'disabled'}>${I.up}</button><button class="zko-m" data-zkomv="1" aria-label="أنزل «${c.h}»" ${k<o.length-1?'':'disabled'}>${I.dn}</button>
  <span class="zko-g" data-zkog aria-hidden="true">${I.grip}</span></li>`}).join('')}
function draw(flash){const box=document.getElementById('zkol');if(!box)return;const st=box.scrollTop,L=zks(tab),by={};L.forEach(c=>by[c.id]=c);
 const o=cur(tab),ok=o.filter(x=>!mx(by[x])),no=o.filter(x=>mx(by[x])),all=localStorage.getItem('hqZkAll')==='1';
 if(ttl(tab).mix){box.innerHTML=`<ol class="zko-ol" data-grp="all">${rows(o,by,!all)}</ol>${no.length&&!all?'<p class="zko-sep"><small>الباهت مختلف فيه، ولا يظهر إلّا إذا اخترت «الصحيح + المختلف فيه»</small></p>':''}`}else box.innerHTML=`<ol class="zko-ol" data-grp="ok">${rows(ok,by)}</ol>${no.length?`<p class="zko-sep">المختلف فيه<small>${all?'يظهر بعد الصحيح':'لا يظهر إلّا إذا اخترت «الصحيح + المختلف فيه»'}</small></p><ol class="zko-ol${all?'':' off'}" data-grp="no">${rows(no,by)}</ol>`:''}`;
 box.scrollTop=st;const rs=document.querySelector('.zko-rs');if(rs){rs.disabled=isDef(tab,o);rs.textContent='الترتيب الأصلي';delete rs.dataset.sure}
 if(flash){const r=box.querySelector(`.zko-r[data-id="${flash}"]`);if(r){r.classList.add('fl');const rb=r.getBoundingClientRect(),bb=box.getBoundingClientRect();if(rb.top<bb.top||rb.bottom>bb.bottom)r.scrollIntoView({block:'nearest'})}}}
function readDOM(){const out=[];document.querySelectorAll('#zkol .zko-r').forEach(r=>out.push(r.dataset.id));return out}
function move(id,d){const box=document.getElementById('zkol');const r=box.querySelector(`.zko-r[data-id="${id}"]`);if(!r)return;const s=d<0?r.previousElementSibling:r.nextElementSibling;if(!s)return;
 if(d<0)r.parentNode.insertBefore(r,s);else r.parentNode.insertBefore(s,r);store(tab,readDOM());draw(id);
 const b=document.querySelector(`#zkol .zko-r[data-id="${id}"] [data-zkomv="${d}"]`);if(b&&!b.disabled)b.focus();else{const o=document.querySelector(`#zkol .zko-r[data-id="${id}"] [data-zkomv="${-d}"]`);o&&o.focus()}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('[data-zkord]')){e.stopPropagation();open();return}
 const z=t.closest('.zko');if(!z)return;e.stopPropagation();
 if(t.closest('[data-zkox]')||!t.closest('.zko-c')){close();if(typeof toast==='function'&&t.closest('[data-zkox]'))toast(anyOwn()?'سيظهر بترتيبك':'الترتيب الأصلي');return}
 if(t.closest('[data-zkobk]')){close();const h=document.querySelector('.hic.zkset-btn');h&&h.click();return}
 const tb=t.closest('[data-zkotab]');if(tb){tab=tb.dataset.zkotab;z.querySelectorAll('[data-zkotab]').forEach(x=>{const on=x===tb;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});document.getElementById('zkol').scrollTop=0;draw();return}
 const mv=t.closest('[data-zkomv]');if(mv&&!mv.disabled){move(mv.closest('.zko-r').dataset.id,+mv.dataset.zkomv);return}
 const rs=t.closest('[data-zkors]');if(rs&&!rs.disabled){if(!rs.dataset.sure){rs.dataset.sure='1';rs.textContent='متأكّد؟ اضغط مرّة ثانية';clearTimeout(rs._t);rs._t=setTimeout(()=>{if(rs.isConnected){delete rs.dataset.sure;rs.textContent='الترتيب الأصلي'}},3000);return}
  try{localStorage.removeItem(KEY(tab))}catch(e){}draw();if(typeof toast==='function')toast('رجع '+TT[tab]+' إلى الترتيب الأصلي')}},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.zko'))close()});

/* السحب من المقبض: يتحرّك الذكر مع الإصبع ويُترك في مكانه الجديد داخل مجموعته */
let D=null;
document.addEventListener('pointerdown',e=>{const g=e.target.closest&&e.target.closest('[data-zkog]');if(!g)return;const r=g.closest('.zko-r'),box=document.getElementById('zkol');if(!r||!box)return;
 e.preventDefault();try{g.setPointerCapture(e.pointerId)}catch(x){}
 D={r,box,g,y0:e.clientY,off:0,id:r.dataset.id,y:e.clientY,raf:0};r.classList.add('drag');document.body.classList.add('zko-dragging');tick()},true);
function place(){const{r}=D;r.style.transform=`translateY(${D.y-D.y0}px)`;
 let p=r.previousElementSibling,n=r.nextElementSibling;const mid=el=>{const b=el.getBoundingClientRect();return b.top+b.height/2};
 const rb=r.getBoundingClientRect(),c=rb.top+rb.height/2;
 if(p&&c<mid(p)){const h=p.getBoundingClientRect().height;r.parentNode.insertBefore(r,p);D.y0-=h;r.style.transform=`translateY(${D.y-D.y0}px)`}
 else if(n&&c>mid(n)){const h=n.getBoundingClientRect().height;r.parentNode.insertBefore(n,r);D.y0+=h;r.style.transform=`translateY(${D.y-D.y0}px)`}}
function tick(){if(!D)return;const bb=D.box.getBoundingClientRect(),E=48;let s=0;if(D.y<bb.top+E)s=-Math.ceil((bb.top+E-D.y)/6);else if(D.y>bb.bottom-E)s=Math.ceil((D.y-bb.bottom+E)/6);
 if(s){const b=D.box.scrollTop;D.box.scrollTop+=s;const m=D.box.scrollTop-b;if(m){D.y0-=m;place()}}D.raf=requestAnimationFrame(tick)}
document.addEventListener('pointermove',e=>{if(!D)return;e.preventDefault();D.y=e.clientY;place()},{passive:false,capture:true});
function end(){if(!D)return;cancelAnimationFrame(D.raf);const id=D.id;D.r.style.transform='';D.r.classList.remove('drag');document.body.classList.remove('zko-dragging');D=null;store(tab,readDOM());draw(id)}
document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
})();
/*ZK-ORDER*/
