/*ZK-THEME*/(function(){
/* تصميم أذكار الصباح والمساء والنوم: ورد اليوم، عنوان بخطّ الرقعة، بطاقة بعلامة اقتباس، شارتا العدد والمصدر */
const TH={h0:'m',h1:'e',h2:'n',h3:'r',h4:'r'};
const ICON={m:'<svg viewBox="0 0 24 24" fill="none" stroke="#ee8a55" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="#ee8a55"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></svg>',
e:'<svg viewBox="0 0 24 24"><path d="M15.5 3.2A9 9 0 1 0 20.8 16 7.2 7.2 0 0 1 15.5 3.2z" fill="#e9c46a"/></svg>',
n:'<svg viewBox="0 0 24 24"><path d="M14.5 3.5A8.5 8.5 0 1 0 20.5 15 6.8 6.8 0 0 1 14.5 3.5z" fill="#e9c46a"/><path d="M19 3.6l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" fill="#c9b6ff"/></svg>'};
ICON.r='<svg viewBox="0 0 24 24"><path d="M12 3.2c3.4 3.6 5.6 6.8 5.6 9.6a5.6 5.6 0 0 1-11.2 0c0-2.8 2.2-6 5.6-9.6z" fill="#3f9c88"/><path d="M9.6 13.4a2.6 2.6 0 0 0 2.4 2.6" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
ICON.s='<svg viewBox="0 0 24 24" fill="none" stroke="#3f9c88" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11.5" rx="2.5"/><path d="M9 8V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6V8M8.5 8v11.5M15.5 8v11.5"/></svg>';
const BOOK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 7.5h7M9 11h5"/></svg>';
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const QUOTE='<svg viewBox="0 0 24 24"><path d="M10 6.5C6.6 7.6 4.5 10.3 4.5 13.9v3.6h5.2v-5.2H7.3c.2-1.9 1.4-3.3 3.3-3.9zm9.5 0c-3.4 1.1-5.5 3.8-5.5 7.4v3.6h5.2v-5.2h-2.4c.2-1.9 1.4-3.3 3.3-3.9z"/></svg>';
const W={1:'مرّة واحدة',2:'مرّتان',3:'ثلاث مرّات',4:'أربع مرّات',5:'خمس مرّات',6:'ستّ مرّات',7:'سبع مرّات',8:'ثماني مرّات',9:'تسع مرّات',10:'عشر مرّات',100:'مئة مرّة'};
const times=n=>W[n]||(ar(n)+(n<=10?' مرّات':' مرّة'));
const th=()=>G&&G.t&&G.t.hisn&&TH[G.t.id];/* hisn: أبواب «المُضغة» لها المعرّفات نفسها h1–h3 */
const _h=zkHTML;
zkHTML=function(c,i){const k=th();if(!k)return _h.apply(this,arguments);
 const L=zkList(G.t),p=L.findIndex(x=>x.c===c),q=!!c.q;
 const src=/﴿/.test(c.s)||ref(c.s)||/^سورة /.test(c.s)?c.s:'رواه '+c.s,ok=c.g==='صحيح'&&!c.ng;
 const lbl=c.rd?`الجولة ${ar(c.rd)} من ${ar(c.rdN)}`:times(c.n);
 return `<div class="ztin"><p class="zt-top">${G.t.id==='h4'?ICON.s:ICON[k]}<span>${G.t.top||'وِرد اليوم'}</span></p>
 <h2 class="zt-title">${G.t.name}</h2>
 <div class="zt-card"><span class="zt-q">${QUOTE}</span><p class="zt-h">${c.h}</p>
 <div class="zx${q?' zq':''}${c.x.split(/\s+/).length<=7?' ztc':''}">${c.x}</div>
 <div class="zt-meta"><button class="zt-src" data-ztsrc="${i}" aria-label="المصدر${c.f||c.f2?' والفائدة':''}">${BOOK}</button>${ok?'<b class="zt-g">صحيح</b>':c.g==='مختلف فيه'?'<b class="zt-g zt-mx">مختلف فيه</b>':''}</div></div>
 <div class="zt-pr" data-zl="${esc(lbl)}" data-zh="${p===0?'1':''}"><div class="zt-line"><i></i></div><span class="zt-cnt">${lbl}${p===0?' · اضغط على البطاقة':''}</span></div>
 <button class="zc" data-zc="${i}" hidden><span class="z0">اضغط</span><small>من ${ar(c.n)}</small></button>
 <div class="zt-foot"><span class="zt-pg"><span>${G.t.name}</span><b>${ar(p+1)} من ${ar(L.length)}</b></span><button class="zt-nx" data-ztnx>${p+1<L.length?'يتبع <span class="ztar" aria-hidden="true"></span>':'تمّ ✓'}</button></div></div>`};
const _t=zkTap;
/* العدّ: خطّ رفيع يمتلئ مع كلّ ضغطة، وبعد آخر مرّة ينتقل وحده إلى الذكر التالي (zkTap الأصلي يفعل ذلك) */
zkTap=function(i){S.hz=S.hz||{};/* كان ينقصها فيتوقّف الانتقال بعد آخر مرّة */const r=_t.apply(this,arguments);try{const sl=document.querySelector(`#feed .sl[data-i="${i}"]`),c=G.t.cards[i],n=(G.zk||{})[i]||0;if(sl&&c){const pr=sl.querySelector('.zt-pr');if(pr){pr.querySelector('.zt-line i').style.width=Math.min(100,n/c.n*100)+'%';const t=pr.querySelector('.zt-cnt');t.textContent=n>=c.n?'✓':c.n>1?`${ar(n)} من ${ar(c.n)}`:pr.dataset.zl;pr.classList.toggle('done',n>=c.n);pr.classList.remove('bump');void pr.offsetWidth;pr.classList.add('bump')}}}catch(e){}return r};
/* الضغط في أيّ مكان على بطاقة الذكر يُعدّ */
document.addEventListener('click',e=>{if(!th())return;const t=e.target;if(!t.closest)return;const sl=t.closest('#feed .sl[data-t="zk"]');if(!sl)return;
 if(t.closest('button,a,input,textarea,.gw,[role="button"],#gwp,.ztsp'))return;if(String(window.getSelection&&getSelection()||'').length>1)return;
 const i=+sl.dataset.i;if(!isNaN(i))zkTap(i)});
/* المصدر والفائدة خلف أيقونة الكتاب */
function srcPop(i){const c=G.t.cards[i];if(!c)return;close();const src=/﴿/.test(c.s)||ref(c.s)||/^سورة /.test(c.s)?c.s:'رواه '+c.s;
 const el=document.createElement('div');el.className='ztsp';el.setAttribute('role','dialog');el.setAttribute('aria-label','المصدر');
 el.innerHTML=`<div class="ztsp-c"><p class="ztsp-k">${BOOK}<span>المصدر</span></p><p class="ztsp-s">${src}${c.g?` · <b class="${c.g==='صحيح'?'ok':'mx'}">${c.g}</b>`:''}</p>${c.f?`<p class="ztsp-f">${c.f}</p>`:''}${c.f2?`<p class="ztsp-f">${c.f2}</p>`:''}<button class="ztsp-x" data-ztspx>حسنًا</button></div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'))}
function close(){document.querySelectorAll('.ztsp').forEach(x=>x.remove())}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const b=t.closest('[data-ztsrc]');if(b){e.stopPropagation();srcPop(+b.dataset.ztsrc);return}
 const p=t.closest('.ztsp');if(p&&(t.closest('[data-ztspx]')||!t.closest('.ztsp-c'))){e.stopPropagation();close()}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const need=(sl,lim=19)=>{const z=sl.querySelector('.zx'),inn=sl.querySelector('.in');if(!z||!inn)return false;return parseFloat(z.style.fontSize||'99')<lim||z.scrollHeight>z.clientHeight+1||inn.getBoundingClientRect().bottom>sl.getBoundingClientRect().bottom+1};
const _fa=fitAll;fitAll=function(){if(!th())return _fa.apply(this,arguments);const S=[...document.querySelectorAll('#feed .sl[data-t="zk"]')];S.forEach(sl=>sl.classList.remove('zt2','zt3'));let r=_fa.apply(this,arguments);let again=false;S.forEach(sl=>{if(need(sl)){sl.classList.add('zt2');again=true}});if(again){r=_fa.apply(this,arguments);again=false;S.forEach(sl=>{if(sl.classList.contains('zt2')&&need(sl,15)){sl.classList.add('zt3');again=true}});if(again)r=_fa.apply(this,arguments)}return r};
/* بطاقات المقاطع (من آداب النوم، إذا أعجبك شيء) بنفس تصميم بطاقة الذكر */
const ref=x=>/:\s*[٠-٩]/.test(x||'')&&!/رواه|عليه|حديث/.test(x||'');
const _sh=slideHTML;
slideHTML=function(c,i){const h=_sh.apply(this,arguments);const k=th();if(!k||!c||c.t!=='reel')return h;
 try{const w=document.createElement('div');w.innerHTML=h;const inn=w.querySelector('.in');if(!inn)return h;
  const last=i===G.t.cards.length-1;
  const L=c.l.map(l=>typeof l==='string'?`<div class="zt-rq"><p class="zt-rx">${l}</p></div>`:l.q?`<div class="zt-rq"><p class="zt-rx${/:\s*[٠-٩]/.test(l.s||'')&&!/رواه|عليه|حديث/.test(l.s||'')?' qa':''}">${l.q}</p>${l.s?`<span class="zt-s">${ref(l.s)?l.s:'رواه '+l.s}</span>`:''}</div>`:`<p class="zt-f">${l.sm}</p>`).join('');
  inn.innerHTML=`<div class="ztin ztrl"><p class="zt-top">${ICON[k]}<span>${G.t.name}</span></p><h2 class="zt-title">${c.k}</h2>
  <div class="zt-card"><span class="zt-q">${QUOTE}</span><div class="zt-rls">${L}</div></div>
  <div class="zt-foot"><span class="zt-pg"><span>${G.t.name}</span></span><button class="zt-nx" data-ztnx>${last?'تمّ ✓':'يتبع <span class="ztar" aria-hidden="true"></span>'}</button></div></div>`;
  return w.innerHTML}catch(e){return h}};
function rlFit(){if(!th())return;document.querySelectorAll('#feed .sl[data-t="reel"] .zt-rls').forEach(x=>{const sl=x.closest('.sl'),inn=sl.querySelector('.in');
 const ok=()=>x.scrollHeight<=x.clientHeight+1&&inn.scrollHeight<=inn.clientHeight+1&&inn.getBoundingClientRect().bottom<=sl.getBoundingClientRect().bottom+1;
 let lo=12,hi=26;x.style.fontSize=lo+'px';if(!ok())return;while(hi-lo>.5){const m=(lo+hi)/2;x.style.fontSize=m+'px';if(ok())lo=m;else hi=m}x.style.fontSize=Math.floor(lo*2)/2+'px'})}
const _fa2=fitAll;fitAll=function(){const r=_fa2.apply(this,arguments);try{rlFit()}catch(e){}return r};
if(document.fonts)document.fonts.addEventListener('loadingdone',()=>{clearTimeout(rlFit.t);rlFit.t=setTimeout(rlFit,80)});
/* بطاقة النهاية: أيقونة القسم فوق العنوان */
const _e=end;end=function(){const r=_e.apply(this,arguments);const k=th();if(k){const e=document.querySelector('#endin .endc');if(e&&!e.querySelector('.zt-top'))e.insertAdjacentHTML('afterbegin',`<p class="zt-top">${ICON[k]}<span>طمأنينة</span></p>`)}return r};
const _r=run;
run=function(t,o){const k=t&&t.hisn&&TH[t.id];if(k)document.documentElement.dataset.zt=k;else delete document.documentElement.dataset.zt;return _r.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ztnx]');if(!b)return;e.stopPropagation();const f=document.getElementById('feed');if(f)f.scrollBy({top:f.clientHeight,behavior:'smooth'})},true);
const app=document.getElementById('app');if(app)new MutationObserver(()=>{if(!document.getElementById('feed'))delete document.documentElement.dataset.zt}).observe(app,{childList:true});
})();