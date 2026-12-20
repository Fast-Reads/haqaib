/*QURAN-FONT*/(function(){
const SK=/^(SCRIPT|STYLE|TEXTAREA|INPUT|SVG|svg)$/;
function run(root){
 if(!root||root.nodeType!==1||SK.test(root.nodeName))return;
 if(!(root.textContent||'').includes('\uFD3F'))return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{let e=n.parentNode;while(e&&e!==root){if(SK.test(e.nodeName))return 2;e=e.parentNode}return 1}});
 const ns=[];let n;while(n=tw.nextNode())ns.push(n);
 let inq=false;
 for(const t of ns){
  const d=t.data;if(!d)continue;
  const has=/[\uFD3E\uFD3F]/.test(d);
  if(!has){if(inq&&d.trim()&&t.parentNode&&!t.parentNode.closest('.qa'))mark(t);continue}
  const segs=[];let cur='',ci=inq;
  for(const ch of d){
   if(ch==='\uFD3F'&&!ci){if(cur)segs.push([cur,false]);cur=ch;ci=true}
   else if(ch==='\uFD3E'&&ci){cur+=ch;segs.push([cur,true]);cur='';ci=false}
   else cur+=ch}
  if(cur)segs.push([cur,ci]);inq=ci;
  if(t.parentNode&&t.parentNode.closest('.qa'))continue;
  if(segs.every(x=>x[1]||!x[0].trim())){mark(t);continue}
  if(!segs.some(x=>x[1]))continue;
  const f=document.createDocumentFragment();
  for(const [x,q] of segs){if(q){const sp=document.createElement('span');sp.className='qa';sp.textContent=x;f.appendChild(sp)}else f.appendChild(document.createTextNode(x))}
  t.parentNode.replaceChild(f,t)}
}
function mark(t){const p=t.parentNode;if(!p)return;
 const only=[...p.childNodes].every(c=>c===t||(c.nodeType===3&&!c.data.trim()));
 if(only&&p!==document.body&&!/^(P|DIV|LI|SECTION|ARTICLE|BUTTON|LABEL)$/.test(p.nodeName)){p.classList.add('qa');return}
 if(only&&p.nodeName!=='BODY'){p.classList.add('qa');return}
 const sp=document.createElement('span');sp.className='qa';p.replaceChild(sp,t);sp.appendChild(t)}
let q=new Set(),pend=false;
function flush(){pend=false;const a=[...q];q.clear();for(const r of a)if(r.isConnected&&!a.some(o=>o!==r&&o.contains(r)))run(r)}
new MutationObserver(ms=>{for(const m of ms)for(const x of m.addedNodes){if(x.nodeType===1)q.add(x);else if(x.nodeType===3&&x.parentNode)q.add(x.parentNode)}if(q.size&&!pend){pend=true;requestAnimationFrame(flush)}}).observe(document.documentElement,{childList:true,subtree:true});
const go=()=>run(document.body);document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();