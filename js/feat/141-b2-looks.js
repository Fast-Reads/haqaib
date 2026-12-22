/* «حقيبةٌ ثقيلة» (b2): شكل جديد + عرض «عملٌ خفيف ← أجرٌ ثقيل».
   الشكل من html[data-pzv]: honey (المعتمد) | gold | terra (التجربة: localStorage hq-pzv) */
(()=>{const D=document.documentElement,LOOK=()=>localStorage.getItem('hq-pzv')||'honey';
const on=i=>{const b=BAGS[i];if(b&&b.id==='b2'){D.dataset.bk='b2';D.dataset.pzv=LOOK()}};
const off=()=>{if(D.dataset.bk==='b2'){delete D.dataset.bk;delete D.dataset.pzv}};
const _p=prizes;prizes=function(i){on(i);return _p.apply(this,arguments)};
const _z=prize;prize=function(i){on(i);return _z.apply(this,arguments)};
const _b=bag;bag=function(i){const b=BAGS[i];if(!b||b.id!=='b2')off();return _b.apply(this,arguments)};
const _h=home;home=function(){off();return _h.apply(this,arguments)};
const _r=run;run=function(){off();return _r.apply(this,arguments)};
const _v=pzReveal;pzReveal=function(i,k){const r=_v.apply(this,arguments);
 if(D.dataset.bk!=='b2')return r;const el=document.getElementById('pzb'),pp=document.querySelector('#ov .pzs .pp');if(!el||!pp)return r;
 const lab=el.querySelector('.lab'),dd=el.querySelector('.dd'),tb=el.querySelector('.tb');
 const c=document.createElement('div');c.className='b2c';
 const top=document.createElement('div');top.className='b2t';if(lab){lab.textContent='عملٌ خفيف';top.appendChild(lab)}if(dd)top.appendChild(dd);if(tb)top.appendChild(tb);
 const bot=document.createElement('div');bot.className='b2w';bot.innerHTML='<span class="lab">أجرٌ ثقيل</span>';bot.appendChild(pp.cloneNode(true));
 c.append(top,document.createElement('i'),bot);el.prepend(c);pp.style.display='none';
 const orn=document.querySelector('#ov .pzs .orn');if(orn)orn.style.display='none';
 return r};
})();
