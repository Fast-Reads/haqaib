/*ZK-DIR*/(function(){
const K='hqZkDir',on=()=>localStorage.getItem(K)==='h';
const IC={h:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>',
v:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4"/></svg>'};
function btn(b){const h=on();b.innerHTML=h?IC.v:IC.h;b.setAttribute('aria-label',h?'اعرض الأذكار من الأعلى إلى الأسفل':'اعرض الأذكار جنبًا إلى جنب')}
function apply(f){if(!f)return;const h=on();f.classList.toggle('zkh',h);
 f.scrollBy=function(o){if(f.classList.contains('zkh')&&o&&typeof o==='object'&&o.top!=null&&o.left==null)o={left:(o.top<0?1:-1)*f.clientWidth,behavior:o.behavior};return Element.prototype.scrollBy.call(f,o)};
 f.scrollTo=function(o){if(f.classList.contains('zkh')&&o&&typeof o==='object'&&o.top!=null&&o.left==null)o={left:-Math.round(o.top/(f.clientHeight||1))*f.clientWidth,behavior:o.behavior};return Element.prototype.scrollTo.call(f,o)}}
const _fit=fitAll;fitAll=function(){const r=_fit.apply(this,arguments);try{document.querySelectorAll('#feed .zx').forEach(z=>z.classList.toggle('zov',z.scrollHeight>z.clientHeight+2&&z.scrollTop+z.clientHeight<z.scrollHeight-4))}catch(e){}return r};
document.addEventListener('scroll',e=>{const z=e.target;if(z&&z.classList&&z.classList.contains('zx'))z.classList.toggle('zov',z.scrollTop+z.clientHeight<z.scrollHeight-4)},true);
const _run=run;
run=function(t,o){const r=_run.apply(this,arguments);
 try{if(G&&G.t&&G.t.hisn){const f=document.getElementById('feed'),top=document.querySelector('#app .top');apply(f);
  if(top&&!top.querySelector('.zdir')){const b=document.createElement('button');b.className='x zdir';btn(b);top.appendChild(b)}}}catch(e){}
 return r};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.zdir');if(!b)return;e.stopPropagation();
 const f=document.getElementById('feed');if(!f)return;const cur=G&&G.cur!=null?f.querySelector(`.sl[data-i="${G.cur}"]`):null;
 localStorage.setItem(K,on()?'v':'h');apply(f);btn(b);
 if(cur)cur.scrollIntoView({behavior:'instant',block:'start',inline:'start'});
 if(typeof toast==='function')toast(on()?'صارت الأذكار جنبًا إلى جنب: اسحب يمينًا ويسارًا':'رجعت الأذكار من الأعلى إلى الأسفل');
 if(typeof fitAll==='function')setTimeout(fitAll,120)},true);
})();