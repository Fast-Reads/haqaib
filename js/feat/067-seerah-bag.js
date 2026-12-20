/*SEERAH-BAG*/(function(){if(typeof BAGS==='undefined'||typeof bag!=='function'||BAGS.some(b=>b.id==='bs'))return;
const i1=BAGS.findIndex(b=>b.id==='b1');BAGS.splice(i1+1,0,{id:'bs',name:'على خُطاه ﷺ',color:'#8a5a2b',titles:[]});
try{if(typeof BSUB!=='undefined')BSUB.bs='السيرة محطّةً محطّة'}catch(e){}
const _bag=bag;bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!=='bs')return r;
 const sub=document.querySelector('.scr .sub');if(sub)sub.textContent='سيرة النبي ﷺ، محطّةً بعد محطّة';document.querySelectorAll('.scr .empty').forEach(e=>e.remove());
 const bs=[...document.querySelectorAll('.mkban,.hjban,.mdban,.bdban,.uhban,.azban,.hbban')];if(!bs.length)return r;
 const w=document.createElement('div');w.className='sbroad';bs[0].before(w);
 bs.forEach((x,k)=>{const st=document.createElement('div');st.className='sbst';st.innerHTML='<span class="sbn">'+ar(k+1)+'</span>';x.querySelectorAll('em').forEach(e=>e.remove());st.appendChild(x);w.appendChild(st)});
 w.insertAdjacentHTML('afterend','<p class="sbsrc">من «الرحيق المختوم» للمباركفوري</p>');return r};
if(document.querySelector('.home'))home();})();