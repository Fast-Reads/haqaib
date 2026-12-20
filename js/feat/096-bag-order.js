/*BAG-ORDER*/(function(){
const ORD=['b7','b5','sura','nabi','b13','b9','last','b2','b14','b16','b10'];const GRP={b1:'nabi',bs:'nabi',b6:'nabi',b4:'sura',b12:'sura',b11:'sura',b15:'sura',b3:'last',b8:'last',b17:'b16'};
window.BAGRANK=id=>{const k=ORD.indexOf(GRP[id]||id);return k<0?ORD.length-1.5:k};
const key=e=>e.hasAttribute('data-nabi')?'nabi':e.hasAttribute('data-laststop')?'last':e.hasAttribute('data-sura')?'sura':e.hasAttribute('data-rihlat')?'b16':(e.dataset.bag!=null&&typeof BAGS!=='undefined'&&BAGS[+e.dataset.bag]?BAGS[+e.dataset.bag].id:'?');
const rank=e=>BAGRANK(key(e));
function srt(a){if(a.length<2)return;const r=a.map(rank);if(r.every((v,i)=>!i||r[i-1]<=v))return;const w=a[0].parentNode,anchor=a[a.length-1].nextSibling;a.map((e,i)=>[r[i],i,e]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]).forEach(x=>w.insertBefore(x[2],anchor))}
function fix(){const w=document.querySelector('#app .bags');if(w)srt([...w.children]);const L=[...document.querySelectorAll('#app .lrr[data-bag]')];if(L.length&&L.every(e=>e.parentNode===L[0].parentNode))srt(L)}
const app=document.getElementById('app');if(app)new MutationObserver(fix).observe(app,{childList:true,subtree:true});fix();
})();