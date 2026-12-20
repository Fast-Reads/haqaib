/*ZK-THEME*/(function(){
/* تصميم أذكار الصباح والمساء والنوم: ورد اليوم، عنوان بخطّ الرقعة، بطاقة بعلامة اقتباس، شارتا العدد والمصدر */
const TH={h0:'m',h1:'e',h2:'n'};
const ICON={m:'<svg viewBox="0 0 24 24" fill="none" stroke="#ee8a55" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="#ee8a55"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></svg>',
e:'<svg viewBox="0 0 24 24"><path d="M15.5 3.2A9 9 0 1 0 20.8 16 7.2 7.2 0 0 1 15.5 3.2z" fill="#e9c46a"/></svg>',
n:'<svg viewBox="0 0 24 24"><path d="M14.5 3.5A8.5 8.5 0 1 0 20.5 15 6.8 6.8 0 0 1 14.5 3.5z" fill="#e9c46a"/><path d="M19 3.6l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" fill="#c9b6ff"/></svg>'};
const QUOTE='<svg viewBox="0 0 24 24"><path d="M10 6.5C6.6 7.6 4.5 10.3 4.5 13.9v3.6h5.2v-5.2H7.3c.2-1.9 1.4-3.3 3.3-3.9zm9.5 0c-3.4 1.1-5.5 3.8-5.5 7.4v3.6h5.2v-5.2h-2.4c.2-1.9 1.4-3.3 3.3-3.9z"/></svg>';
const W={1:'مرّة واحدة',2:'مرّتان',3:'ثلاث مرّات',4:'أربع مرّات',5:'خمس مرّات',6:'ستّ مرّات',7:'سبع مرّات',8:'ثماني مرّات',9:'تسع مرّات',10:'عشر مرّات',100:'مئة مرّة'};
const times=n=>W[n]||(ar(n)+(n<=10?' مرّات':' مرّة'));
const th=()=>G&&G.t&&TH[G.t.id];
const _h=zkHTML;
zkHTML=function(c,i){const k=th();if(!k)return _h.apply(this,arguments);
 const L=zkList(G.t),p=L.findIndex(x=>x.c===c),q=!!c.q;
 const dots=c.n>1&&c.n<=7?`<span class="zt-dots">${'<i></i>'.repeat(c.n)}</span>`:'';
 return `<div class="ztin"><p class="zt-top">${ICON[k]}<span>وِرد اليوم</span></p>
 <h2 class="zt-title">${G.t.name}</h2>
 <div class="zt-card"><span class="zt-q">${QUOTE}</span><p class="zt-h">${c.h}</p>
 <div class="zx${q?' zq':''}">${c.x}</div>
 <div class="zt-chips"><span class="zt-n">${c.rd?`الجولة ${ar(c.rd)} من ${ar(c.rdN)}`:times(c.n)}${dots}</span><span class="zt-s">رواه ${c.s}${c.g==='صحيح'&&!c.ng?'<b class="zt-g">صحيح</b>':''}</span></div>
 ${c.f?`<p class="zt-f">${c.f}</p>`:''}${c.f2?`<p class="zt-f">${c.f2}</p>`:''}</div>
 <div class="zb"><button class="zc" data-zc="${i}"><span class="z0">اضغط</span><small>من ${ar(c.n)}</small></button></div>
 <div class="zt-foot"><span class="zt-pg"><span>${G.t.name}</span><b>${ar(p+1)} من ${ar(L.length)}</b></span><button class="zt-nx" data-ztnx>${p+1<L.length?'يتبع <span class="ztar" aria-hidden="true"></span>':'تمّ ✓'}</button></div></div>`};
const _t=zkTap;
zkTap=function(i){const r=_t.apply(this,arguments);try{const sl=document.querySelector(`#feed .sl[data-i="${i}"]`),n=(G.zk||{})[i]||0;if(sl)sl.querySelectorAll('.zt-dots i').forEach((d,j)=>d.classList.toggle('on',j<n))}catch(e){}return r};
const need=(sl,lim=19)=>{const z=sl.querySelector('.zx'),inn=sl.querySelector('.in');if(!z||!inn)return false;return parseFloat(z.style.fontSize||'99')<lim||z.scrollHeight>z.clientHeight+1||inn.getBoundingClientRect().bottom>sl.getBoundingClientRect().bottom+1};
const _fa=fitAll;fitAll=function(){if(!th())return _fa.apply(this,arguments);const S=[...document.querySelectorAll('#feed .sl[data-t="zk"]')];S.forEach(sl=>sl.classList.remove('zt2','zt3'));let r=_fa.apply(this,arguments);let again=false;S.forEach(sl=>{if(need(sl)){sl.classList.add('zt2');again=true}});if(again){r=_fa.apply(this,arguments);again=false;S.forEach(sl=>{if(sl.classList.contains('zt2')&&need(sl,15)){sl.classList.add('zt3');again=true}});if(again)r=_fa.apply(this,arguments)}return r};
const _r=run;
run=function(t,o){const k=t&&TH[t.id];if(k)document.documentElement.dataset.zt=k;else delete document.documentElement.dataset.zt;return _r.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ztnx]');if(!b)return;e.stopPropagation();const f=document.getElementById('feed');if(f)f.scrollBy({top:f.clientHeight,behavior:'smooth'})},true);
const app=document.getElementById('app');if(app)new MutationObserver(()=>{if(!document.getElementById('feed'))delete document.documentElement.dataset.zt}).observe(app,{childList:true});
})();