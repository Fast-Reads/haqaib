
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};/*LOCALDAY*/
function tbState(k){S.tb=S.tb||{};let t=S.tb[k];if(!t||t.d!==today())t=S.tb[k]={d:today(),st:0,c:0};return t}
function tbDraw(i,k){const x=BAGS[i].items[k],t=tbState(x.p),el=document.getElementById('tb');if(!el)return;
 const done=t.st>=x.m.length,cur=x.m[Math.min(t.st,x.m.length-1)],c=done?cur.n:t.c,pct=c/cur.n,R=88,L=2*Math.PI*R;
 el.innerHTML=`<span class="lab">المسبحة</span>
 ${x.m.length>1?`<div class="tbs">${x.m.map((m,j)=>`<i class="${j<t.st||done?'d':j===t.st?'a':''}"></i>`).join('')}</div>`:''}
 <button class="tbb${done?' fin':''}" data-tb="${i}.${k}" aria-label="تسبيحة">
 <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="${R}" class="tr"/><circle cx="100" cy="100" r="${R}" class="tp" style="stroke-dasharray:${L};stroke-dashoffset:${L*(1-pct)}"/></svg>
 <span class="tbt">${done?'تمّت بحمد الله':cur.t}</span><span class="tbc">${done?'✓':ar(c)+' <small>/ '+ar(cur.n)+'</small>'}</span></button>
 <button class="tbr" data-tbr="${i}.${k}">من جديد ↺</button>`}
function tbTap(i,k){const x=BAGS[i].items[k],t=tbState(x.p);if(t.st>=x.m.length)return;
 t.c++;try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
 if(t.c>=x.m[t.st].n){t.st++;t.c=0;try{navigator.vibrate&&navigator.vibrate([40,60,40])}catch(e){}if(t.st>=x.m.length)burst(30)}
 save();tbDraw(i,k)}
// ---- حصنك: progressive hiding for memorisation
const ZL=['اقرأ','أكمل','تذكّر','من حفظك'];
function zkM(id){S.hz=S.hz||{};return (S.hz[id]||{m:0}).m}
function zkWords(c,m){const toks=c.x.split(/\s+/),hid=[];
 toks.forEach((w,k)=>{const core=w.replace(/[،؛:.*()﴿﴾«»\d٠-٩]/g,'');if(core.length>=3&&!/^بسم$|^الله$|^اللَّهِ$/.test(core))hid.push(k)});
 const R=rng('zk'+c.id+m),sh=hid.slice();for(let i=sh.length-1;i>0;i--){const j=R()*(i+1)|0;[sh[i],sh[j]]=[sh[j],sh[i]]}
 const cut=m===1?.3:m===2?.6:1,set=new Set(m?sh.slice(0,Math.ceil(sh.length*cut)):[]);
 return toks.map((w,k)=>{if(!set.has(k))return w;
  if(m===3){const ch=[...w];let f='';while(ch.length&&/[ً-ْٰ﴿«(]/.test(ch[0]))f+=ch.shift();f+=ch.shift()||'';while(ch.length&&/[ً-ْٰ]/.test(ch[0]))f+=ch.shift();return `<button class="zw h f" data-zw><b>${f}${ch.length?'\u200d':''}</b><i>${ch.length?'\u200d':''}${ch.join('')}</i></button>`}
  return `<button class="zw h" data-zw>${w}</button>`}).join(' ')}
// ---- حصنك: map + sequence
function zkList(t){return t.cards.map((c,i)=>({c,i})).filter(x=>x.c.t==='zk')}
/* طمأنينة بلا أسئلة: كان يُضاف هنا سؤال «رتّب» في آخر كلّ باب أذكار، وأُزيل */
/* أذكار الصباح والمساء: خياران يُحفظان على الجهاز (hqZkAll): «الصحيح» (الافتراضي)، أو «الصحيح + المختلف فيه» والمختلف فيه بعد الصحيح ببطاقة فاصلة */
const zkAll=()=>{try{return localStorage.getItem('hqZkAll')==='1'}catch(e){return false}};
function zkPrep(t){const mx=c=>c.t==='zk'&&c.g==='مختلف فيه';if(!t.cards.some(mx))return{...t,cards:[...t.cards]};
 if(!zkAll())return{...t,cards:t.cards.filter(c=>!mx(c))};
 if(t.mix)return{...t,cards:[...t.cards]};/* mix: المختلف فيه في مكانه بين الصحيح (أذكار الصباح، كترتيب «الباقيات») */
 const ok=t.cards.filter(c=>!mx(c)),no=t.cards.filter(mx);
 return{...t,cards:[...ok,{t:'reel',k:'المختلف فيه',bg:'night',l:['أذكارٌ اختلف أهل الحديث في صحّة أحاديثها.',{sm:'جعلناها بعد الصحيح، لمن أراد أن يزيد.'}]},...no]}}
function zmapHTML(i){const L=zkList(G.t);let sep=false;
 return `<span class="kind">الخريطة</span><p class="zmt">${G.t.name}</p><div class="zmap">${L.map((x,k)=>{const m=zkM(x.c.id),mx=x.c.g!=='صحيح'&&!sep?(sep=true,'<div class="zsep">ومما اختُلف في صحّته</div>'):'';
  return `${mx}<button class="znode${x.c.g!=='صحيح'?' mx':''}" data-zj="${x.i}"><span class="zdot" style="--p:${m*25}%">${ar(k+1)}</span><span class="znm">${x.c.h}</span><span class="zct">${x.c.n>1?'×'+ar(x.c.n):''}</span></button>`}).join('')}</div>
 <p class="zmh">اضغط على أيّ ذكر للانتقال إليه</p>`}
function zkNav(c){const L=zkList(G.t),k=L.findIndex(x=>x.c===c),nx=L[k+1],m=zkM(c.id);
 const dots=`<div class="zprog" role="progressbar" aria-valuemin="1" aria-valuemax="${L.length}" aria-valuenow="${k+1}"><div class="zpb"><i style="width:${(k+1)/L.length*100}%"></i></div><span class="zpn">${ar(k+1)} من ${ar(L.length)}</span></div>`;
 const next=nx?(m>=2?`<button class="znx" data-znx>ما التالي؟ <b>${nx.c.h}</b></button>`:`<p class="znx2">التالي: <b>${nx.c.h}</b></p>`):`<p class="znx2">آخر ${G.t.name}</p>`;
 return{dots,next}}
function zkHTML(c,i){const m=zkM(c.id),L=c.x.length,fs=L<70?34:L<160?30:L<300?27:24;/*ZK-BIG*/
 const nv=zkNav(c);return `<span class="kind">${ZL[m]}</span>${nv.dots}<p class="zh">${c.h}</p><span class="frm">${c.n>=3&&c.n<=10?'تُقال '+ar(c.n)+' مرّات':c.n>1?'تُقال '+ar(c.n)+' مرّة':'تُقال مرّة'}</span>
 <div class="zx" style="font-size:${fs}px">${zkWords(c,m)}</div>
 ${c.f?`<p class="zf">${c.f}</p>`:''}<p class="zs">${c.s} · <b class="${c.g==='صحيح'?'ok':'mx'}">${c.g}</b></p>
 ${nv.next}<div class="zb">${m?`<button class="zr" data-zr="${i}">أظهر النصّ</button>`:''}<button class="zc" data-zc="${i}"><span class="z0">اضغط</span><small>من ${ar(c.n)}</small></button></div>`}
function zkTap(i){const c=G.t.cards[i],sl=document.querySelector(`.sl[data-i="${i}"]`),b=sl.querySelector('.zc');G.zk=G.zk||{};
 const n=(G.zk[i]||0)+1;if(n>c.n)return;G.zk[i]=n;{const sp=b.querySelector('span');sp.textContent=ar(n);sp.classList.remove('z0')}b.classList.remove('pulse');void b.offsetWidth;b.classList.add('pulse');
 if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}
 if(n===c.n){b.classList.add('done');sl.classList.add('fin');
  const hid=sl.querySelectorAll('.zw').length,shown=sl.querySelectorAll('.zw.rv').length,r=S.hz[c.id]||{m:0,d:''};S.hz[c.id]=r;
  if(r.d!==today()&&!(hid&&shown>hid/2)){r.m=Math.min(r.m+1,3);r.d=today();save()}
  setTimeout(()=>feed&&feed.scrollBy({top:feed.clientHeight,behavior:'smooth'}),650)}}