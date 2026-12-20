/*ZK-SPLIT*/(function(){
/* الإخلاص والمعوّذتان: كلّ سورة في بطاقة لحالها (النوم والرقية) */
const b=typeof BAGS!=='undefined'&&BAGS.find(x=>x.id==='b7');if(!b)return;
const NM=['سورة الإخلاص','سورة الفلق','سورة الناس'],BG=['teal','gold','green'];
b.titles.forEach(t=>{if(!t.hisn)return;const out=[];t.cards.forEach(c=>{
 if(c.t!=='zk'||!/^(n3|r7)$/.test(c.id)){out.push(c);return}
 const parts=c.x.split(/(?=بِسۡمِ )/).map(x=>x.trim()).filter(Boolean);
 if(parts.length!==3){out.push(c);return}
 if(c.id==='n3'){for(let r=1;r<=3;r++)parts.forEach((x,k)=>{const d={...c,id:c.id+'abc'[k]+r,h:NM[k],x,bg:BG[k],n:1,rd:r,rdN:3};if(k||r>1)delete d.f;if(k===2)d.f2='ثمّ امسح بكفّيك ما استطعت من جسدك، تبدأ برأسك ووجهك';out.push(d)});return}
 parts.forEach((x,k)=>{const d={...c,id:c.id+'abc'[k],h:NM[k],x,bg:BG[k]};if(k)delete d.f;out.push(d)})});
 t.cards=out});
const _p=zkPrep;zkPrep=function(t){if(!t.cards.some(c=>c.rd>1))return _p.apply(this,arguments);const r=_p.call(this,{...t,cards:t.cards.filter(c=>!(c.rd>1))});return{...t,cards:[...t.cards,r.cards[r.cards.length-1]]}};
})();