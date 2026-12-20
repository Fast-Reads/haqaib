/*SYSBACK*/(function(){
/* زرّ الرجوع في الهاتف (أندرويد، وسحبة الرجوع في آيفون داخل المتصفّح):
   يفعل ما يفعله زرّ الرجوع الظاهر في الشاشة، خطوةً واحدة كلّ مرّة.
   في الرئيسية لا يُمسك شيئًا، فيخرج الرجوع من التطبيق كالعادة. */
if(!window.history||!history.pushState)return;
try{history.scrollRestoration='manual'}catch(e){}
const vis=e=>!!e&&e.getClientRects().length>0;
function act(){
 const g=document.getElementById('gwp');if(g&&g.classList.contains('s'))return()=>g.classList.remove('s');
 const L=['.mksheet [data-mkshx]','body>.mk [data-mkx]','.hjsheet [data-hjshx]','.mdsheet [data-mdshx]','.bdsheet [data-bdshx]','.uhsheet [data-uhshx]','.azsheet [data-azshx]','.hbsheet [data-hbshx]','body>.hj [data-hjx]','body>.md [data-mdx]','body>.bd [data-bdx]','body>.uh [data-uhx]','body>.az [data-azx]','body>.hb [data-hbx]','body>.sty [data-stx]','[data-pzclose]'];
 for(const s of L){const e=[...document.querySelectorAll(s)].find(vis);if(e)return()=>e.click()}
 const e=[...document.querySelectorAll('#app [aria-label="رجوع"],#app [aria-label="خروج"]')].find(vis);
 return e?()=>e.click():null}
const armed=()=>!!(history.state&&history.state.hqb===1);
let skip=false;
function sync(){try{const need=!!act();
 if(need&&!armed())history.pushState({hqb:1},'');
 else if(!need&&armed()){skip=true;history.back()}}catch(e){}}
addEventListener('popstate',()=>{if(skip){skip=false;return}const f=act();if(f){f();setTimeout(sync,60)}});
document.addEventListener('click',()=>setTimeout(sync,60));
document.addEventListener('keyup',()=>setTimeout(sync,60));
window.SYSBACK={sync};setTimeout(sync,300);
})();