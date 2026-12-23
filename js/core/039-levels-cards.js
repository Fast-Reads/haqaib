
const LVB=['b13','b14','b12','b3','b8','b11'];BAGS.forEach(b=>{if(LVB.includes(b.id))b.lv=1});
const nLv=t=>t.cards.filter(c=>isQ(c)||c.t==='sort'||c.t==='num').length;
const lvSt=(sc,n)=>!n?3:sc>=n?3:n<=1?1:sc/n>=.7?2:sc/n>=.5?1:0;
function lvStars(t){/*LVONE*/const v=(S.lvd||{})[t.id];if(v!=null)return v<1&&nLv(t)<=1?1:v;const r=dupId(t.id)?null:S[t.id];return r&&r.last?lvSt(r.best||0,nLv(t)):-1}
/*NOLOCK: كلّ الأبواب مفتوحة (طلب إسماعيل ١٢-٢٣)*/function lvLocked(bi,ti){return false}
function lvList(i){const b=BAGS[i],T=b.titles,ss=T.map(lvStars),open=T.map(()=>true),cur=open.findIndex((o,j)=>o&&ss[j]<1),done=ss.filter(s=>s>=1).length;
 return `<div class="lvh2"><b>${ar(done)}</b> من ${ar(T.length)} مستويات اجتزتَها<div class="slbar"><i style="width:${done/T.length*100}%"></i></div></div>`+T.map((t,j)=>{const s=ss[j],op=open[j];
  return `<button class="ti lvt${op?'':' lk'}${j===cur?' cu':''}" data-play="${i}.${j}"><span class="n">${op?(s>=1?'✓':ar(j+1)):'<svg class="lki" viewBox="0 0 24 24" aria-label="مقفل"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'}</span><span><h3>${t.name}</h3><p>${op?(s>=0?(nLv(t)?`<span class="stars">${ar(Math.min((S[tkey(b,t)]||{}).best||0,nLv(t)))} من ${ar(nLv(t))}</span>`:'تمّ'):(j===cur?'ابدأ من هنا':'')):'يُفتح بعد «'+T[j-1].name+'»'}</p></span></button>`}).join('')}
function treeHTML(){const n=(x,c)=>`<span class="trn${c?' '+c:''}">${x}</span>`,l=x=>`<span class="trl">${x}</span>`;
 return `<span class="kind">شجرة الأنبياء</span><div class="tr">${n('نوح')}<i class="trv dot"></i>${n('إبراهيم','mn')}<i class="trv"></i>
 <div class="trsp"><div class="trc"><i class="trv"></i>${n('إسماعيل')}<i class="trv dot"></i>${n('محمّد ﷺ','mn')}</div><div class="trc"><i class="trv"></i>${n('إسحاق')}<i class="trv"></i>${n('يعقوب')}<i class="trv"></i>${n('يوسف')}</div></div>
 <div class="trrow sep">${n('لوط')}${l('آمن لإبراهيم')}</div>
 <div class="trrow">${n('موسى')}${l('أخوان')}${n('هارون')}</div>
 <div class="trrow">${n('داود')}${l('ابنه ←')}${n('سليمان')}</div>
 <div class="trrow">${n('زكريّا')}${l('ابنه ←')}${n('يحيى')}${l('ابنا خالة')}${n('عيسى')}${l('→ ابنها')}${n('مريم','wm')}</div></div>
 <p class="trcap">ما ثبت في القرآن والحديث الصحيح فقط · الخطّ المنقّط: أجيالٌ بينهما</p>`}
const canFlip=c=>c.t==='game'&&!c.fix&&c.o&&!/أيّها|أيّ هذه|أيّ هؤلاء|ليس منها|ليست من/.test(c.q||c.v||'');
function flipHTML(c,i){return `<span class="kind">من ذاكرتك</span>${c.from?`<span class="frm">${c.from}</span>`:''}${c.v?`<p class="qv">﴿${c.v}﴾</p>`:`<p class="gq">${c.q}</p>`}<div class="flp"><p class="flh">أجب في نفسك… ثم اقلب البطاقة</p><button class="cta" data-flip="${i}">اقلب البطاقة ↻</button></div><div class="rv"></div>`}
function flipShow(i){const c=G.t.cards[i],sl=document.querySelector(`.sl[data-i="${i}"]`);
 sl.querySelector('.flp').innerHTML=`<div class="rev pop"><b>${c.o[c.a]}</b><p${c.qf?' class="qr"':''}>${c.r}</p><small>${c.s}</small></div><div class="flr"><button class="cta" data-flr="${i}|1">عرفتُها</button><button class="ghost" data-flr="${i}|0">لم أعرفها</button></div>`}
function flipRate(i,ok){const c=G.t.cards[i],sl=document.querySelector(`.sl[data-i="${i}"]`);if(i in G.ans)return;G.ans[i]=!!ok;if(ok)G.sc++;srsMark(c,!!ok);
 sl.querySelector('.flr').outerHTML=`<p class="flh">${ok?'ثبتت… وستعود إليك بعد مدّةٍ أطول.':'لا بأس… ستعود إليك قريبًا حتى تثبت.'}</p>`;sl.classList.add('fin')}
function numHTML(c,i){const mid=Math.round(((c.min+c.max)/2)/c.step)*c.step;return `<span class="kind">قدّر</span><p class="gq nq">${c.q}</p><div class="nmv"><b id="nmv${i}">${ar(mid)}</b><span>${c.u||''}</span></div><input type="range" class="nmr" id="nmr${i}" min="${c.min}" max="${c.max}" step="${c.step}" value="${mid}" data-nm="${i}"><div class="nme"><span>${ar(c.min)}</span><span>${ar(c.max)}</span></div><button class="cta" data-nmgo="${i}">هذا تقديري</button><div class="rv"></div>`}
function numGo(i){const c=G.t.cards[i],sl=document.querySelector(`.sl[data-i="${i}"]`),inp=document.getElementById('nmr'+i);if(inp.disabled)return;const v=+inp.value,d=Math.abs(v-c.a),tol=c.tol!=null?c.tol:(c.max-c.min)*.05,far=Math.max(tol*3,(c.max-c.min)*.15);
 inp.disabled=true;sl.querySelector('[data-nmgo]').remove();const vd=d===0?'بالضبط!':d<=tol?'قريبٌ جدًّا':d<=far?'اقتربت':'أبعد ممّا ظننت';
 sl.querySelector('.rv').innerHTML=`<div class="rev pop${d<=tol?'':' no'}"><b>${vd}</b><p class="nma">${ar(c.a)} ${c.u||''}</p><p>${c.r}</p><small>${c.s}</small></div>`;sl.classList.add('fin')}
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.nm!==undefined)document.getElementById('nmv'+t.dataset.nm).textContent=ar(+t.value)});
function buildHTML(c,i){setTimeout(()=>buildDraw(i),0);return `<span class="kind">${c.k||'ابنِ الآية'}</span><p class="gq bq">${c.q}</p><div class="bdl" id="bdl${i}"></div><div class="bdb" id="bdb${i}"></div><div class="rv"></div>`}
function buildDraw(i){const c=G.t.cards[i];G.bd=G.bd||{};const st=G.bd[i]||(G.bd[i]={n:0,bank:shuffle(c.w.map((_,k)=>k))});const L=document.getElementById('bdl'+i);if(!L)return;
 const q=c.k?['« ',' »']:['﴿ ',' ﴾'];L.innerHTML='<span>'+q[0]+c.w.slice(0,st.n).join(' ')+(st.n<c.w.length?' <i>…</i>':'')+q[1]+'</span>';document.getElementById('bdb'+i).innerHTML=st.bank.map(k=>`<button class="bw${c.qf?' qf':''}" data-bw="${i}|${k}">${c.w[k]}</button>`).join('')}
function buildTap(i,k,btn){const c=G.t.cards[i],st=G.bd[i],sl=document.querySelector(`.sl[data-i="${i}"]`);
 if(c.w[k]===c.w[st.n]){st.n++;st.bank.splice(st.bank.indexOf(k),1);buildDraw(i);if(st.n===c.w.length){sl.querySelector('.rv').innerHTML=`<div class="rev pop"><b>اكتملت</b><small>${c.s}</small></div>`;sl.classList.add('fin')}}
 else{btn.classList.remove('bad');void btn.offsetWidth;btn.classList.add('bad')}}
function gateHTML(c,i){const nq=G.t.cards.slice(i+1).filter(c=>c.t!=='sum').length,nx0=!G.daily&&!G.mix&&ROAD==null&&BAGS[G.bi]&&BAGS[G.bi].titles[G.ti+1],lk=nx0&&typeof lvLocked==='function'&&lvLocked(G.bi,G.ti+1),nx=lk?null:nx0;
 return `<div class="gate">${nx0?'<h3 class="tlh">انتهت الحلقة</h3>':'<span class="kind">انتهت الحلقة</span><h3 class="tlh">تمّت القصّة</h3>'}<p class="tlp">${lk?'أجب نصف الأسئلة على الأقلّ… لتُفتح «'+nx0.name+'».':'جرّب أن تستعيدها من ذاكرتك… فما تسترجعه يثبت.'}</p><button class="cta" data-zj="${i+1}">اختبر نفسك (${cnt(nq,['سؤالٌ واحد','سؤالان','أسئلة','سؤالًا'])}) ↓</button>${nx?`<button class="ghost" data-nxt>أكمل: ${nx.name} ←</button>`:''}</div>`}
function gwWrap(s,g,i,k){if(!g)return s;g.forEach((e,j)=>{const p=s.indexOf(e[0]);if(p>=0)s=s.slice(0,p)+`<span class="gw" role="button" tabindex="0" data-gw="${i}.${k}.${j}">${e[0]}</span>`+s.slice(p+e[0].length)});return s}
function gwShow(a){const [i,k,j]=a.split('.').map(Number),e=G.t.cards[i].l[k].g[j];let p=document.getElementById('gwp');if(!p){p=document.createElement('div');p.id='gwp';document.body.appendChild(p)}
 p.innerHTML=`<b>${e[0]}</b><span>${e[1]}</span><small>${e[2]}</small>`;p.classList.add('s');clearTimeout(gwShow.t);gwShow.t=setTimeout(()=>p.classList.remove('s'),6000)}
document.addEventListener('click',e=>{const g=e.target.closest('.gw');const p=document.getElementById('gwp');if(g){g.dataset.h?gwPop(g.textContent,g.dataset.h,'النهاية في غريب الحديث والأثر — ابن الأثير'):g.dataset.m?gwPop(g.textContent,g.dataset.m,'السراج في بيان غريب القرآن'):gwShow(g.dataset.gw);e.stopPropagation()}else if(p)p.classList.remove('s')},true);
function nxHint(i){const a=G.t.cards[i],b=G.t.cards[i+1];if(!b)return '';
 if(b.t==='tale'||b.t==='mus'||(b.t==='chat'&&(a.t==='tale'))){const same=b.t==='mus'?b.h===a.h:true;return `<button class="tlnx" data-nx="${i}">${a.t==='mus'?(same?'تتمّة الآيات':'المقطع التالي'):'يتبع'} <span>↓</span></button>`}
 return ''}
function musHTML(c,i){const ti=G.t.cards.filter(x=>x.t==='mus'),k=ti.indexOf(c);
 return `<span class="kind">${ar(k+1)} / ${ar(ti.length)}</span><div class="mus" style="font-size:25px">${c.top?`<h2 class="mut">${c.top}</h2><p class="mum">${c.meta||''}</p>`:''}<h3 class="muh">${c.h}<small>${c.sub||''}</small></h3><div class="mup">${c.bas?`<p class="mub">${c.bas}</p>`:''}<p class="muv">${c.v.map(x=>`<span class="mv">${x[1]}</span> <span class="mn">﴿${x[0]}﴾</span>`).join(' ')}</p></div>${c.top?'<p class="gwh">الكلمات المنقَّط تحتها… اضغطها لمعناها</p>':''}${nxHint(i)}</div>`}
function taleHTML(c,i){const n=c.l.reduce((s,x)=>s+(typeof x==='string'?x.length:(x.q||'').length*1.25),0),f=c.big?25:document.documentElement.dataset.wd==='b12'?20:(n<230?19:n<330?17.5:n<430?16.3:15.3);
 const ti=G.t.cards.filter(x=>x.t==='tale'),k=ti.indexOf(c);
 return `<span class="kind">${ar(k+1)} / ${ar(ti.length)}</span><div class="tale" style="font-size:${f}px"><h3 class="tlh">${c.h}</h3>${c.l.map((x,k)=>typeof x==='string'?`<p class="tlp">${x}</p>`:x.p?`<p class="tlp">${gwWrap(x.p,x.g,i,k)}</p>`:x.sm?`<p class="tlsm">${x.sm}</p>`:`<p class="tlq${x.h?' h':''}">${x.h?'«'+x.q+'»':'﴿'+x.q+'﴾'}<small>${x.s}</small></p>`).join('')}${c.l.some(x=>x&&x.g)&&k===0?'<p class="gwh">الكلمات المنقَّط تحتها… اضغطها لمعناها</p>':''}${nxHint(i)}</div>`}
function duaHTML(c,i){const n=c.x.length,f=n<60?36:n<120?30:n<220?25:n<340?21.5:n<470?19.5:18;
 return `<span class="kind">دعاء</span>${c.from?`<span class="frm">${c.from}</span>`:''}<p class="dux" style="font-size:${f}px">«${c.x}»</p><p class="dus">${c.s}</p><button class="ghost dush" data-dush="${i}">شارك الدعاء ↗</button>`}
function duaShare(i){const c=G.t.cards[i];shareTxt('«'+c.x+'»\n\n'+c.s+'\n\n— حقائب المسافر')}
function sumHTML(c,i){return `<span class="kind">على عَجَل</span><h3 class="sumt">${c.n}</h3><ol class="sum">${c.l.map(x=>`<li>${x[0]}<small>${x[1]}</small></li>`).join('')}</ol><button class="ghost sumsh" data-sumsh="${i}">شارك الملخّص ↗</button>`}
function sumShare(i){const c=G.t.cards[i];shareTxt(c.n+'\n\n'+c.l.map((x,k)=>ar(k+1)+'. '+x[0]+' ('+x[1]+')').join('\n')+'\n\n— حقائب المسافر')}
function sortHTML(c,i){setTimeout(()=>sortInit(i),0);return `<span class="kind">صنّف</span><p class="gq sq">${c.q}</p><div class="sow" id="sow${i}"></div><div class="sob n${c.b.length}">${c.b.map((x,k)=>`<button class="sb" data-sb="${i}|${k}">${x}</button>`).join('')}</div><div class="sod" id="sod${i}"></div><div class="rv"></div>`}
function sortInit(i){const c=G.t.cards[i];G.so=G.so||{};const st=G.so[i]||(G.so[i]={q:shuffle(c.w.slice()),n:0,e:0});const w=document.getElementById('sow'+i);if(!w)return;
 w.innerHTML=st.n<st.q.length?`<b class="pop">${st.q[st.n][0]}</b>`:'';document.getElementById('sod'+i).innerHTML=st.q.map((_,k)=>`<i class="${k<st.n?'on':''}"></i>`).join('')}
function sortTap(i,k){const c=G.t.cards[i],st=G.so[i],sl=document.querySelector(`.sl[data-i="${i}"]`),b=sl.querySelector(`[data-sb="${i}|${k}"]`);if(!st||st.n>=st.q.length)return;
 if(st.q[st.n][1]===k){b.classList.remove('good');void b.offsetWidth;b.classList.add('good');st.n++;sortInit(i);
  if(st.n===st.q.length){sl.querySelector('.sob').remove();sl.querySelector('.sow').remove();
   sl.querySelector('.rv').innerHTML=`<div class="rev pop"><b>${st.e?'أتممتَها':'بلا خطأ!'}</b>${c.b.map((x,j)=>`<p class="sog"><em>${x}</em>${c.w.filter(w=>w[1]===j).map(w=>w[0]).join(' · ')}</p>`).join('')}<small>${c.s}</small></div>`;sl.classList.add('fin')}}
 else{st.e++;b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}}