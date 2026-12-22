/*ZK-ALIGN*/(function(){
/* محاذاة نصّ الذكر: ضبطٌ (justify) حين تمتلئ الأسطر، ووسطٌ حين يترك الضبط فراغاتٍ واسعة بين الكلمات */
const MAX=.6;/* أوسع فراغ زائد مقبول بين كلمتين، بنسبة حجم الخطّ */
function gap(zxi){const cs=getComputedStyle(zxi),fs=parseFloat(cs.fontSize)||16;
 const W=zxi.getBoundingClientRect().width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);if(!(W>0))return -1;
 const sa=zxi.style.textAlign,sl=zxi.style.textAlignLast;zxi.style.textAlign='right';zxi.style.textAlignLast='right';
 const L=[];try{const tw=document.createTreeWalker(zxi,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest('.zbs')?2:1});let n;
  while(n=tw.nextNode()){const re=/\S+/g;let m;while(m=re.exec(n.data)){const rg=document.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);
   for(const x of rg.getClientRects()){if(!(x.width>0))continue;const cy=x.top+x.height/2;let l=L.find(l=>Math.abs(l.cy-cy)<fs*.55);if(!l){l={cy,a:x.left,z:x.right,n:0};L.push(l)}l.a=Math.min(l.a,x.left);l.z=Math.max(l.z,x.right);l.n++}}}}
 finally{zxi.style.textAlign=sa;zxi.style.textAlignLast=sl}
 L.sort((a,b)=>a.cy-b.cy);let g=0;for(let i=0;i<L.length-1;i++){const l=L[i];if(l.n>1)g=Math.max(g,(W-(l.z-l.a))/(l.n-1)/fs)}return g}
function all(){if(!document.documentElement.hasAttribute('data-zt'))return;
 document.querySelectorAll('#feed .sl[data-t="zk"] .zx').forEach(zx=>{const zxi=zx.querySelector(':scope>.zxi');if(!zxi)return;const g=gap(zxi);if(g<0)return;zx.classList.toggle('zta',g>MAX)})}
const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);try{all()}catch(e){}return r};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{try{all()}catch(e){}});
})();
