
// ---- اختر نهايتك
function stEnds(c){return Object.values(c.nodes).filter(n=>'end' in n).length}
function stHTML(c,i,nid){const n=c.nodes[nid],S2=S.st=S.st||{},found=(S2[c.id]||[]).length;
 const ln=n.x.join('').length,fs=n.end!==undefined?(ln<150?20:ln<230?18.5:17):(ln<140?25:ln<220?22.5:20.5);
 let h=`<span class="kind">اختر نهايتك</span><span class="frm">${c.k}</span><div class="stx${n.end!==undefined?' fin':''}" style="--fs:${fs}px">${n.x.map(l=>`<p>${l}</p>`).join('')}</div>`;
 if(n.end===undefined)h+=`<div class="stc">${n.c.map(o=>`<button class="op stb" data-sc="${i}|${o[1]}">${o[0]}</button>`).join('')}</div>`;
 else h+=`<div class="ste"><b class="${n.end?'best':''}">${n.end?'النهاية الأجمل':'نهايةٌ أخرى'}</b><p>${n.h}</p><small>${n.s}</small></div>
  <div class="stf"><button class="ghost" data-sr="${i}">جرّب خيارًا آخر ↺</button><span>اكتشفتَ ${ar(found)} من ${ar(stEnds(c))} نهايات</span></div>`;
 return h}
function stGo(i,nid){const c=G.t.cards[i],n=c.nodes[nid],sl=document.querySelector(`.sl[data-i="${i}"]`),inn=sl.querySelector('.in');
 if(n.end!==undefined){S.st=S.st||{};const f=new Set(S.st[c.id]||[]);f.add(nid);S.st[c.id]=[...f];save();sl.classList.add('fin')}
 inn.classList.remove('stin');void inn.offsetWidth;inn.innerHTML=stHTML(c,i,nid);inn.classList.add('stin');stFit(sl);setTimeout(()=>stFit(sl),450)}
/*STFIT*/function stFit(sl){const inn=sl&&sl.querySelector('.in');if(!inn)return;const x=inn.querySelector('.stx'),e=inn.querySelector('.ste p');const over=()=>inn.scrollHeight>inn.clientHeight+1||(x&&x.scrollHeight>x.clientHeight+1)||inn.getBoundingClientRect().bottom>sl.getBoundingClientRect().bottom+1;
let n=0;
 while(over()&&n++<60){let f=x?parseFloat(getComputedStyle(x).fontSize):0,g=e?parseFloat(getComputedStyle(e).fontSize):0;
  if(x&&f>14.5){x.style.setProperty('--fs',(f-.75)+'px');x.style.fontSize=(f-.75)+'px'}else if(e&&g>13){e.style.fontSize=(g-.5)+'px'}else break}
 if(over())inn.style.overflowY='auto'}
// ---- محادثة / وصّل / اكتشف الخطأ / تحدّي اليوم
function chatHTML(c,i){return `<span class="kind">محادثة</span><span class="frm">${c.k}</span>
 <div class="cht" id="cht${i}">${c.m.map((m,k)=>`<div class="cm ${m[0]}${k?' hid':''}">${m[0]==='p'?'<i>'+(c.who&&c.who.p||'النبي ﷺ')+'</i>':m[0]==='a'?'<i>'+(c.who&&c.who.a||'رجل')+'</i>':''}<span>${m[1]}</span></div>`).join('')}</div>
 <div class="rv"></div><button class="cta chn" data-cn="${i}">التالي</button>`}
function chatNext(i){const c=G.t.cards[i],box=document.getElementById('cht'+i),nx=box.querySelector('.cm.hid'),btn=document.querySelector(`[data-cn="${i}"]`);if(!nx)return;
 btn.disabled=true;const ty=document.createElement('div');ty.className='cm ty '+(nx.classList.contains('p')?'p':nx.classList.contains('a')?'a':'n');ty.innerHTML='<span><b></b><b></b><b></b></span>';box.insertBefore(ty,nx);box.scrollTop=box.scrollHeight;
 setTimeout(()=>{ty.remove();nx.classList.remove('hid');nx.classList.add('pop');box.scrollTop=box.scrollHeight;btn.disabled=false;
  if(!box.querySelector('.cm.hid')){btn.remove();const sl=box.closest('.sl');sl.querySelector('.rv').innerHTML=`<p class="chs">${c.s}</p>`;sl.classList.add('fin')}},nx.classList.contains('n')?250:650)}
function matchHTML(c,i){const R=shuffle(c.p.map((x,k)=>({x:x[1],k})));
 return `<span class="kind">وصّل</span><p class="gq mq">${c.q}</p><div class="mtc"><div class="mcol">${c.p.map((x,k)=>`<button class="mi" data-ml="${i}|${k}">${x[0]}</button>`).join('')}</div>
 <div class="mcol r">${R.map(o=>`<button class="mi" data-mr="${i}|${o.k}">${o.x}</button>`).join('')}</div></div><div class="rv"></div>`}
function matchTap(i,side,k){const c=G.t.cards[i],sl=document.querySelector(`.sl[data-i="${i}"]`);G.mt=G.mt||{};const st=G.mt[i]||(G.mt[i]={sel:null,n:0});
 if(side==='l'){sl.querySelectorAll('[data-ml]').forEach(b=>b.classList.toggle('sel',b.dataset.ml===i+'|'+k&&!b.classList.contains('ok')));st.sel=k;return}
 const rb=sl.querySelector(`[data-mr="${i}|${k}"]`);if(rb.classList.contains('ok'))return;
 if(st.sel===null){rb.classList.remove('bad');void rb.offsetWidth;rb.classList.add('bad');return}
 if(+st.sel===+k){const lb=sl.querySelector(`[data-ml="${i}|${k}"]`);[lb,rb].forEach(b=>{b.classList.remove('sel');b.classList.add('ok');b.style.setProperty('--h',['#e9c46a','#8fd3a8','#9db7f0','#e7a3c0'][st.n%4])});st.n++;st.sel=null;
  if(st.n===c.p.length){sl.querySelector('.rv').innerHTML=`<div class="rev pop"><b>صحيح!</b><p>${c.p.map(x=>x[0].replace(/…$/,'')+' '+x[1]).join('، ')}</p><small>${c.s}</small></div>`;sl.classList.add('fin')}}
 else{rb.classList.remove('bad');void rb.offsetWidth;rb.classList.add('bad')}}
function spotHTML(c,i){return `<span class="kind">اكتشف الخطأ</span><p class="sph">في هذا الحديث كلمةٌ واحدة خطأ… اضغط عليها</p>
 <div class="spx">«${c.w.map((w,k)=>`<button class="spw" data-sp="${i}|${k}">${w}</button>`).join(' ')}»</div><div class="rv"></div>`}
function spotTap(i,k){const c=G.t.cards[i],sl=document.querySelector(`.sl[data-i="${i}"]`);if(sl.classList.contains('fin'))return;const b=sl.querySelector(`[data-sp="${i}|${k}"]`);
 if(+k===c.x){b.classList.add('wrong');b.insertAdjacentHTML('afterend',` <span class="spc pop">${c.cw}</span>`);sl.querySelector('.rv').innerHTML=`<div class="rev pop"><b>صحيح!</b><p>«${c.w.map((w,j)=>j===c.x?c.cw:w).join(' ')}»</p><small>${c.s}</small></div>`;sl.classList.add('fin')}
 else{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}}
function chalHTML(c,i){const r=(S.ch||{})[c.id],on=r&&r.d===today();
 return `<span class="kind">تحدّي اليوم</span><div class="chx"><p>${c.x}</p></div><button class="cta chb${on?' on':''}" data-ca="${i}">${on?'قبلتَه… وسنسألك غدًا':'أقبل التحدّي'}</button>`}
function chalAccept(i){const c=G.t.cards[i];S.ch=S.ch||{};S.ch[c.id]={d:today(),x:c.x,a:0,n:(S.ch[c.id]||{}).n||0};save();const b=document.querySelector(`[data-ca="${i}"]`);b.classList.add('on');b.textContent='قبلتَه… وسنسألك غدًا';b.closest('.sl').classList.add('fin')}
function chkCard(){return null;const ch=S.ch||{},k=Object.keys(ch).filter(k=>ch[k].d<today()&&!ch[k].a).sort((x,y)=>ch[y].d.localeCompare(ch[x].d))[0];return k?{t:'chk',id:k,bg:'gold',x:ch[k].x}:null}
function chkHTML(c,i){return `<span class="kind">تحدّي الأمس</span><div class="chx"><p>${c.x}</p></div><p class="chq">هل فعلتَه؟</p><div class="chy"><button class="cta" data-cy="${i}|1">فعلتُه</button><button class="ghost" data-cy="${i}|0">ليس بعد</button><button class="ghost" data-cy="${i}|2">لم تأتِ الفرصة</button></div><div class="rv"></div>`}
function chkAns(i,y){const c=G.t.cards[i],r=S.ch[c.id],sl=document.querySelector(`.sl[data-i="${i}"]`);if(y!==2)r.n=(r.n||0)+1;
 if(y===1||r.n>=2)r.a=1;else r.d=today();save();sl.querySelector('.chy').remove();sl.querySelector('.chq').remove();
 sl.querySelector('.rv').innerHTML=`<div class="rev pop"><p>${y===1?'تقبّل الله منك… وثبّتك عليه.':y===2?'خيرٌ إن شاء الله… التحدّي باقٍ معك حتى تأتي فرصته.':'لا بأس… اليوم فرصةٌ جديدة.'}</p></div>`;sl.classList.add('fin')}
function slideHTML(c,i){
 const [c1,c2]=BG[c.bg||'teal'];
 const rail='';
 let body='';
 if(c.t==='reel'){
  const kk=/قصّة|قصة/.test(c.k)?'book':c.k==='تخيّل'?'sun':c.k==='علامة'?'heart':c.k==='معلومة'?'bulb':'f'+(i%3);
  body=`<i class="rsc" style="--fwD:${c2}" data-kk="${kk}" aria-hidden="true">${RSC[kk]}</i><span class="kind">${c.k}</span>${c.from?`<span class="frm">${c.from}</span>`:''}
  <div class="lines done">${c.l.map(l=>typeof l==='string'?`<div class="ln s">${l}</div>`:l.q?`<div class="ln s qt${/:\s*[٠-٩]/.test(l.s||'')&&!/رواه|عليه|حديث/.test(l.s||'')?' qa':''}">${l.q}<small>${l.s||''}</small></div>`:`<div class="ln s sm">${l.sm}</div>`).join('')}</div>${c.src?`<p class="rsrc">${c.src}</p>`:''}`;
 }else if(c.t==='game'&&c.flip){
  body=flipHTML(c,i);
 }else if(c.t==='num'){
  body=numHTML(c,i);
 }else if(c.t==='build'){
  body=buildHTML(c,i);
 }else if(c.t==='game'){
  const sh=c.fix?c.o.map((x,j)=>({x,j})):shuffle(c.o.map((x,j)=>({x,j})));
  body=`<span class="kind">${c.k}</span>${c.from?`<span class="frm">${c.from}</span>`:''}${c.v?`<p class="qv">﴿${c.v}﴾</p>`:`<p class="gq">${c.q}</p>`}
  <div class="opts${c.fix?' tf':''}">${sh.map(o=>`<button class="op${c.qf?' qf':''}" data-o="${o.j}" data-i="${i}">${o.x}</button>`).join('')}</div><div class="rv"></div>`;
 }else if(c.t==='order'){
  const sh=shuffle(c.o.map((x,j)=>({x,j})));
  body=`<span class="kind">${c.k}</span>${c.from?`<span class="frm">${c.from}</span>`:''}<p class="gq">${c.q}</p>
  <div class="ordl">${sh.map(o=>`<button class="oc" data-oc="${o.j}" data-i="${i}"><b></b><span>${o.x}</span></button>`).join('')}</div><div class="rv"></div>`;
 }else if(c.t==='zk'){
  body=zkHTML(c,i);
 }else if(c.t==='chat'){
  body=chatHTML(c,i);
 }else if(c.t==='match'){
  body=matchHTML(c,i);
 }else if(c.t==='tree'){
  body=treeHTML();
 }else if(c.t==='gate'){
  body=gateHTML(c,i);
 }else if(c.t==='mus'){
  body=musHTML(c,i);
 }else if(c.t==='tale'){
  body=taleHTML(c,i);
 }else if(c.t==='dua'){
  body=duaHTML(c,i);
 }else if(c.t==='sum'){
  body=sumHTML(c,i);
 }else if(c.t==='sort'){
  body=sortHTML(c,i);
 }else if(c.t==='spot'){
  body=spotHTML(c,i);
 }else if(c.t==='chal'){
  body=chalHTML(c,i);
 }else if(c.t==='chk'){
  body=chkHTML(c,i);
 }else if(c.t==='story'){
  body=stHTML(c,i,c.start);
 }else if(c.t==='zmap'){
  body=zmapHTML(i);
 }else if(c.t==='card'){
  body=`<span class="kind">${c.k}</span><p class="gq" style="margin-top:12px;font-size:24px">قل لأخيك ما في قلبك…</p>
  <input class="lvn" id="lvn${i}" data-lv="${i}" placeholder="اسم صديقك" maxlength="30" autocomplete="off">
  <div class="lvimg"><img id="lvimg${i}" alt="بطاقة: إنّي أحبّك في الله"></div>
  <div class="lva"><button class="cta" data-lvsave="${i}">حفظ الصورة ومشاركتها</button><p class="lvh" id="lvh${i}" hidden>اضغط مطوّلًا على الصورة لحفظها أو مشاركتها</p></div>`;
 }else{
  body=`<span class="kind">مهمّتك اليوم</span><p class="gq">اختر عملًا واحدًا تفعله اليوم:</p>
  <div class="opts">${c.o.map((m,j)=>`<button class="op" data-m="${j}" style="font-size:17px">${m}</button>`).join('')}</div>`;
 }
 return `<section class="sl" data-i="${i}" data-t="${c.t}" style="--base:${c1};--acc:${c2}"><div class="bgx"></div><div class="in">${body}</div>${rail}<div class="swipe" role="img" aria-label="اسحب للأعلى للتالي"><b><svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7"/></svg></b></div></section>`;
}
const lvText=n=>`${n?n+'، ':''}إنّي أحبّك في الله.\n\nقال رسول الله ﷺ: «إذا أحبّ الرجلُ أخاه فليُخبره أنّه يحبّه» (رواه أبو داود والترمذي)`;
const DL={async save({filename,data}){const f=new File([data],filename,{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e&&e.name==='AbortError')throw{code:'declined'};throw e}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.appendChild(a);a.click();a.remove()}};const DLp=Promise.resolve(DL);
const STAR=new Path2D('M44.0 41.0A11 15.5 0 0 1 44.0 10.0A11 15.5 0 0 1 44.0 41.0ZM46.9 43.1A11 15.5 72 0 1 76.3 33.5A11 15.5 72 0 1 46.9 43.1ZM45.8 46.4A11 15.5 144 0 1 64.0 71.5A11 15.5 144 0 1 45.8 46.4ZM42.2 46.4A11 15.5 216 0 1 24.0 71.5A11 15.5 216 0 1 42.2 46.4ZM41.1 43.1A11 15.5 288 0 1 11.7 33.5A11 15.5 288 0 1 41.1 43.1ZM51 44A7 7 0 1 1 37 44A7 7 0 1 1 51 44Z');
async function drawCard(name){
 try{await Promise.all([document.fonts.load('700 120px Amiri'),document.fonts.load('400 40px Amiri'),document.fonts.load('500 30px "Noto Naskh Arabic"')])}catch(e){}
 const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2c1622');g.addColorStop(1,'#10070c');x.fillStyle=g;x.fillRect(0,0,W,H);
 g=x.createRadialGradient(W/2,0,0,W/2,0,900);g.addColorStop(0,'rgba(233,196,106,.32)');g.addColorStop(1,'rgba(233,196,106,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.strokeStyle='rgba(233,196,106,.08)';x.lineWidth=1.2;
 for(let yy=0;yy<H;yy+=132)for(let xx=0;xx<W;xx+=132){x.save();x.translate(xx,yy);x.scale(1.5,1.5);x.stroke(STAR);x.restore()}x.restore();
 x.strokeStyle='rgba(233,196,106,.55)';x.lineWidth=3;x.beginPath();x.roundRect(40,40,W-80,H-80,36);x.stroke();
 x.strokeStyle='rgba(233,196,106,.22)';x.lineWidth=1.5;x.beginPath();x.roundRect(58,58,W-116,H-116,26);x.stroke();
 x.direction='rtl';x.textAlign='center';x.textBaseline='middle';const cx=W/2;
 const line=(y,w)=>{const lg=x.createLinearGradient(cx-w,0,cx+w,0);lg.addColorStop(0,'rgba(233,196,106,0)');lg.addColorStop(.5,'rgba(233,196,106,.85)');lg.addColorStop(1,'rgba(233,196,106,0)');x.fillStyle=lg;x.fillRect(cx-w,y,w*2,2)};
 line(250,150);
 if(name){x.fillStyle='rgba(251,246,234,.9)';x.font='700 68px Amiri';x.fillText('يا '+name+'،',cx,380)}
 x.fillStyle='#e9c46a';x.font='700 150px Amiri';x.fillText('إنّي أحبّك',cx,name?560:500);x.fillText('في الله',cx,name?740:690);
 line(name?880:850,110);
 x.fillStyle='rgba(251,246,234,.88)';x.font='400 44px Amiri';
 const hy=name?975:945;x.fillText('«إذا أحبّ الرجلُ أخاه',cx,hy);x.fillText('فليُخبره أنّه يحبّه»',cx,hy+68);
 x.fillStyle='rgba(251,246,234,.55)';x.font='500 30px "Noto Naskh Arabic"';x.fillText('رواه أبو داود والترمذي',cx,hy+150);
 x.fillStyle='rgba(233,196,106,.6)';x.font='700 34px Amiri';x.fillText('حقائب المسافر',cx,H-120);
 return await new Promise(r=>cv.toBlob(r,'image/png'));
}
const lvURL={};let lvT;
async function lvRender(i){const el=document.getElementById('lvimg'+i);if(!el)return;const n=((document.getElementById('lvn'+i)||{}).value||'').trim();
 const b=await drawCard(n);if(!b)return;if(lvURL[i])URL.revokeObjectURL(lvURL[i]);lvURL[i]=URL.createObjectURL(b);el.src=lvURL[i]}
async function lvSave(i,btn){const n=((document.getElementById('lvn'+i)||{}).value||'').trim();const hint=document.getElementById('lvh'+i);
 const dl=DL===undefined?await DLp:DL;if(!dl){btn.hidden=true;hint.hidden=false;return}
 const b=await drawCard(n);
 try{await dl.save({filename:'إني أحبك في الله.png',data:b});toast('تمّ')}catch(e){const c=e&&e.code;if(c==='declined'||c==='rate_limited')return;btn.hidden=true;hint.hidden=false}}
document.addEventListener('input',e=>{const el=e.target;if(!el.dataset||el.dataset.lv===undefined)return;clearTimeout(lvT);lvT=setTimeout(()=>lvRender(el.dataset.lv),250)});