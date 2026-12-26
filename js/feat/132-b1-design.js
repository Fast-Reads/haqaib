/* «كأنّك معه ﷺ» (b1): تصميم «نعناع» ولون لكلّ باب. يضع html[data-bk=b1][data-b1=<باب>] عند فتح باب من الحقيبة،
   ويضيف لكلّ بطاقة مربّع العنوان فوق، و«N من M» مع «يتبع» تحت. */
(function(){
const ARW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>';
const IDS=/^(hub|g[1-9])$/;
const on=()=>document.documentElement.dataset.bk==='b1';
const D=n=>{try{return ar(n)}catch(e){return String(n)}};
function deco(){if(!on())return;try{const f=document.getElementById('feed');if(!f||!G||!G.t)return;const B=BAGS.find(b=>b.id==='b1');
 const S=[...f.querySelectorAll('.sl:not([data-i="end"])')];S.forEach((sl,k)=>{const inn=sl.querySelector('.in');if(!inn||inn.querySelector('.b1h'))return;
  const h=document.createElement('div');h.className='b1h';h.innerHTML=`<small>${B.name}</small><b>${G.t.name}</b>`;inn.prepend(h);
  const ft=document.createElement('div');ft.className='b1f';ft.innerHTML=`<span>${D(k+1)} من ${D(S.length)}</span><button data-b1nx aria-label="البطاقة التالية">يتبع${ARW}</button>`;inn.append(ft);
  const t=h.querySelector('b');let fs=0;while(t.scrollWidth>t.clientWidth+1&&fs++<10)t.style.fontSize=(parseFloat(getComputedStyle(t).fontSize)-1)+'px'})}catch(e){}}
const _r=run;
run=function(t,o){const b=o&&o.bi!=null&&BAGS[o.bi],d=document.documentElement;
 if(b&&b.id==='b1'&&t&&IDS.test(t.id||'')){d.dataset.bk='b1';d.dataset.b1=t.id}else if(d.dataset.bk==='b1'){delete d.dataset.bk;delete d.dataset.b1}
 const r=_r.apply(this,arguments);if(on()){deco();setTimeout(()=>{deco();try{fitAll()}catch(e){}},30)}return r};
/* القصّة تُعيد رسم بطاقتها بعد كلّ اختيار، فيضيع مربّع العنوان والهوامش: نرجّعهما (ولا تصغير هنا، فالبطاقة تنزل) */
const _sf=stFit;stFit=function(sl){if(!on())return _sf.apply(this,arguments);const inn=sl&&sl.querySelector('.in');if(inn)inn.style.padding='';deco()};
const _b=bag;bag=function(){const d=document.documentElement;if(d.dataset.bk==='b1'){delete d.dataset.bk;delete d.dataset.b1}return _b.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-b1nx]');if(!b)return;e.stopPropagation();const f=document.getElementById('feed');if(f)f.scrollBy({top:f.clientHeight,behavior:'smooth'})},true);
})();
