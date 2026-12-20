
function orderTap(btn){const i=+btn.dataset.i,c=G.t.cards[i],sl=btn.closest('.sl');if(i in G.ans||btn.classList.contains('ok'))return;
 G.oc=G.oc||{};const st=G.oc[i]||(G.oc[i]={n:0,err:0});
 if(+btn.dataset.oc===st.n){btn.classList.add('ok');btn.querySelector('b').textContent=ar(st.n+1);st.n++;
  if(st.n===c.o.length){const ok=st.err===0;G.ans[i]=ok;if(ok)G.sc++;srsMark(c,ok);const L=sl.querySelector('.ordl');[...L.children].sort((x,y)=>x.dataset.oc-y.dataset.oc).forEach(e=>L.appendChild(e));
   sl.querySelector('.rv').innerHTML=`<div class="rev pop${ok?'':' no'}"><b>${ok?'صحيح!':'رتّبتَها'}</b><p>${c.r}</p><small>${c.s}</small></div>`;sl.classList.add('fin')}}
 else{st.err++;btn.classList.remove('bad');void btn.offsetWidth;btn.classList.add('bad')}}
// ---- spaced repetition: missed questions come back first; correct ones return after growing gaps
const dayN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const GAP=[0,2,5,12,30];
let REG=null;
function srsReg(){if(REG)return REG;REG={};BAGS.forEach(b=>(b.titles||[]).forEach(t=>t.cards.concat(t.more||[]).forEach((c,ci)=>{const k=tkey(b,t)+':'+ci;c._k=k;if(isQ(c))REG[k]={c,b,t}})));return REG}
function srsMark(c,ok){if(!c||!c._k)return;S.srs=S.srs||{};const r=S.srs[c._k]||{b:0},n=dayN();
 if(ok){r.b=Math.min((r.b||0)+1,GAP.length-1);r.d=n+GAP[r.b]}else{r.b=0;r.d=n}r.w=n;S.srs[c._k]=r;save()}
function srsDue(skip,max){const R=srsReg(),n=dayN(),srs=S.srs||{};
 return Object.keys(srs).filter(k=>R[k]&&!skip.has(k)&&srs[k].d<=n).sort((a,b)=>(srs[a].b-srs[b].b)||(srs[a].d-srs[b].d)).slice(0,max)
  .map(k=>({...R[k].c,from:'تعود إليك · '+R[k].b.name+(R[k].t&&R[k].t.name&&R[k].t.name!==R[k].b.name?' · '+R[k].t.name:''),_rev:1,flip:canFlip(R[k].c)?1:0}))}
function withReview(t){/*NOCHAL*/return{...t,cards:t.cards.filter(c=>c.t!=='chal'&&c.t!=='chk')};
 srsReg();const cards=t.cards.slice(),keys=new Set(cards.map(c=>c._k).filter(Boolean)),srs=S.srs||{},n=dayN();
 // due cards already in this session move to the top
 const inDue=cards.filter(c=>c._k&&isQ(c)&&srs[c._k]&&srs[c._k].d<=n&&srs[c._k].b===0),rest=cards.filter(c=>!inDue.includes(c));
 const max=Math.max(1,Math.min(3,Math.round(cards.length/4)))-inDue.length;
 const extra=max>0?srsDue(keys,max):[];
 const ck=chkCard();return{...t,cards:[...(ck?[ck]:[]),...extra,...inDue.map(c=>canFlip(c)?{...c,flip:1}:c),...rest]}}