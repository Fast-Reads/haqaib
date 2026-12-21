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
function scan(){const bi=typeof BAGS!=='undefined'?BAGS.findIndex(b=>b.id==='b7'):-1;if(bi<0)return;const sc=document.querySelector('#app .scr.open');if(!sc||sc.querySelector('.zdseg')||!sc.querySelector(`[data-play^="${bi}."]`))return;const sub=sc.querySelector('.sub');if(sub)sub.insertAdjacentHTML('afterend',seg()+seg2())}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zdset]');if(!b)return;e.stopPropagation();localStorage.setItem(K,b.dataset.zdset);
 const g=b.parentNode;g.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})},true);
const app=document.getElementById('app');if(app)new MutationObserver(scan).observe(app,{childList:true});scan();
})();