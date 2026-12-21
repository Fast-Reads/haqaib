/*ZK-SHOW*/(function(){
/* طمأنينة: النصّ ظاهر دائمًا، والذكر يتّسع كلّه في البطاقة بلا تمرير: أكبر خطّ يتّسع له */
zkM=function(){return 0};
const MAX=40,MIN=12;
function fits(z,sl,inn){return z.scrollHeight<=z.clientHeight+1&&z.scrollWidth<=z.clientWidth+1&&inn.scrollHeight<=inn.clientHeight+1&&inn.getBoundingClientRect().bottom<=sl.getBoundingClientRect().bottom+1}
function grow(sl){const z=sl.querySelector('.zx'),inn=sl.querySelector('.in');if(!z||!inn||!z.isConnected||!sl.clientHeight)return;
 inn.style.zoom='';z.classList.remove('zov');
 let lo=MIN,hi=MAX;z.style.fontSize=lo+'px';if(!fits(z,sl,inn))return;
 while(hi-lo>.5){const mid=(lo+hi)/2;z.style.fontSize=mid+'px';if(fits(z,sl,inn))lo=mid;else hi=mid}
 z.style.fontSize=Math.floor(lo*2)/2+'px';
 if(lo<24&&!sl.classList.contains('ztight')){sl.classList.add('ztight');const was=lo;grow(sl);if(parseFloat(z.style.fontSize)<=was+.5){sl.classList.remove('ztight');grow1(sl)}}}
function grow1(sl){const z=sl.querySelector('.zx'),inn=sl.querySelector('.in');let lo=MIN,hi=MAX;z.style.fontSize=lo+'px';if(!fits(z,sl,inn))return;while(hi-lo>.5){const mid=(lo+hi)/2;z.style.fontSize=mid+'px';if(fits(z,sl,inn))lo=mid;else hi=mid}z.style.fontSize=Math.floor(lo*2)/2+'px'}
function all(){try{document.querySelectorAll('#feed .sl[data-t="zk"]').forEach(sl=>{sl.classList.remove('ztight');grow(sl)})}catch(e){}}
const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);all();return r};
if(document.fonts)document.fonts.addEventListener('loadingdone',()=>{clearTimeout(all.t);all.t=setTimeout(all,60)});
let lastW=0,lastH=0;addEventListener('resize',()=>{if(innerWidth===lastW&&innerHeight===lastH)return;lastW=innerWidth;lastH=innerHeight;clearTimeout(all.r);all.r=setTimeout(all,200)});
/* خيار طريقة العرض في صفحة الحقيبة */
const K='hqZkDir',IV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4"/></svg>',IH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>';
function seg(){const h=localStorage.getItem(K)==='h';return `<p class="zdlbl">طريقة عرض الأذكار</p><div class="zdseg" role="group" aria-label="طريقة عرض الأذكار"><button data-zdset="v" class="${h?'':'on'}" aria-pressed="${!h}">${IV}من الأعلى للأسفل</button><button data-zdset="h" class="${h?'on':''}" aria-pressed="${h}">${IH}جنبًا إلى جنب</button></div>`}
/* أذكار الصباح والمساء: «الصحيح» أو «الصحيح + المختلف فيه» */
function seg2(){const all=localStorage.getItem('hqZkAll')==='1';return `<p class="zdlbl">أذكار الصباح والمساء</p><div class="zdseg" role="group" aria-label="أذكار الصباح والمساء"><button data-zkall="0" class="${all?'':'on'}" aria-pressed="${!all}">الصحيح</button><button data-zkall="1" class="${all?'on':''}" aria-pressed="${all}">الصحيح + المختلف فيه</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zkall]');if(!b)return;e.stopPropagation();localStorage.setItem('hqZkAll',b.dataset.zkall);
 b.parentNode.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 if(typeof toast==='function')toast(b.dataset.zkall==='1'?'سيظهر المختلف فيه بعد الصحيح':'سيظهر الصحيح فقط')},true);
/* الإعدادات خلف أيقونة الحقيبة في أعلى صفحة طمأنينة: طريقة العرض، والصحيح أو الصحيح + المختلف فيه */
const GEAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
function zsClose(){document.querySelectorAll('.zkset').forEach(x=>x.remove())}
function zsOpen(){zsClose();const el=document.createElement('div');el.className='zkset';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','إعدادات الأذكار');
 el.innerHTML=`<div class="zkset-c"><div class="zkset-h"><b>إعدادات الأذكار</b><button class="zkset-x" data-zksetx aria-label="إغلاق">✕</button></div>${seg()}${seg2()}</div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'))}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('.hic.zkset-btn')){e.stopPropagation();zsOpen();return}
 const p=t.closest('.zkset');if(p&&(t.closest('[data-zksetx]')||!t.closest('.zkset-c'))){e.stopPropagation();zsClose()}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')zsClose();if((e.key==='Enter'||e.key===' ')&&document.activeElement&&document.activeElement.classList&&document.activeElement.classList.contains('zkset-btn')){e.preventDefault();zsOpen()}});
function scan(){const bi=typeof BAGS!=='undefined'?BAGS.findIndex(b=>b.id==='b7'):-1;if(bi<0)return;const sc=document.querySelector('#app .scr.open');if(!sc){zsClose();return}if(!sc.querySelector(`[data-play^="${bi}."]`)){zsClose();return}
 const h=sc.querySelector('.bar .hic');if(!h||h.classList.contains('zkset-btn'))return;h.classList.add('zkset-btn');h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-label','إعدادات الأذكار');h.insertAdjacentHTML('beforeend','<i class="zkset-g" aria-hidden="true">'+GEAR+'</i>')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zdset]');if(!b)return;e.stopPropagation();localStorage.setItem(K,b.dataset.zdset);
 const g=b.parentNode;g.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})},true);
const app=document.getElementById('app');if(app)new MutationObserver(scan).observe(app,{childList:true});scan();
})();