/*ZAHI-MOTION*/(function(){
/* «زاهي»: حين تظهر البطاقة يدخل محتواها بلطف، مرّةً واحدة */
if(!('IntersectionObserver' in window))return;
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&document.documentElement.dataset.hqfl!==undefined){e.target.classList.add('zin');io.unobserve(e.target)}})},{threshold:.55});
function scan(){document.querySelectorAll('.sl:not([data-zo])').forEach(sl=>{sl.dataset.zo='';io.observe(sl)})}
/* قصص السيرة: كلّ بطاقة جديدة بلونٍ آخر، وتدخل بلطف */
const seen=new WeakMap();
function dlg(){document.querySelectorAll('body>section[role=dialog]').forEach(d=>{const p=d.classList[0];if(!p)return;const c=d.querySelector('.'+p+'c');const k=c&&c.firstElementChild;if(!k)return;
 const o=seen.get(d);if(o&&o.k===k)return;const n=o?o.n+1:0;seen.set(d,{k,n});d.dataset.zc=String(n%5);
 if(o&&document.documentElement.dataset.hqfl!==undefined){k.classList.remove('zpop');void k.offsetWidth;k.classList.add('zpop')}})}
let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;scan()})}).observe(document.body,{childList:true,subtree:true});scan();
new MutationObserver(()=>requestAnimationFrame(dlg)).observe(document.body,{childList:true,subtree:true});
})();