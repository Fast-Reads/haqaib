/*SWIPE-CUE*/(function(){
const K='hqSwipeN',P=['hj','md','bd','uh','mk','ah','az','hb','sty'];
const n=()=>+(localStorage.getItem(K)||0);
function done(ov){const c=ov.querySelector('.swcue');if(c){c.classList.add('out');setTimeout(()=>c.remove(),300)}}
function bump(ov){localStorage.setItem(K,n()+1);done(ov)}
function setup(ov){if(ov._sw)return;ov._sw=1;
 if(n()>=3)return;
 const c=document.createElement('div');c.className='swcue';c.setAttribute('aria-hidden','true');
 c.innerHTML='<b>‹</b><span>اسحب يمينًا للتالي، ويسارًا للرجوع</span><i>👆</i><b>›</b>';
 ov.appendChild(c);
 const p=ov.className.split(' ')[0];
 setTimeout(()=>{const el=ov.querySelector('.'+p+'in');if(el&&el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{transform:'none'},{transform:'translateX(28px)'},{transform:'none'}],{duration:900,easing:'ease-in-out',iterations:2})},700);
 let x0=null;
 ov.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
 ov.addEventListener('touchend',e=>{if(x0==null)return;if(Math.abs(e.changedTouches[0].clientX-x0)>50)bump(ov);x0=null},{passive:true});
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')x0=e.clientX});
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&x0!=null){if(Math.abs(e.clientX-x0)>50)bump(ov);x0=null}});
 document.addEventListener('keydown',e=>{if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&ov.isConnected)bump(ov)});
 setTimeout(()=>{if(ov.isConnected)done(ov)},12000)}
new MutationObserver(ms=>{for(const m of ms)for(const a of m.addedNodes)if(a.nodeType===1&&a.tagName==='SECTION'&&P.includes(a.className.split(' ')[0]))setTimeout(()=>setup(a),60)}).observe(document.body,{childList:true});
})();