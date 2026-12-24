/*LEARN-FRESH*/(function(){
/* «ماذا في الحقائب؟» كما تبدو الحقائب الآن في الرئيسيّة: بترتيبها، والحقائب التي تجمع أبوابًا («١١٤» و«مع النبي ﷺ» و«المحطّة الأخيرة» و«رحلات») تظهر بأبوابها تحتها.
   الأوصاف بالرفع (لأنّ قبلها «وهذا ما تخرج به منها:»)، و«فإنّي قريب» بعدد أبوابها الحاليّ، و«السُّوَر» داخل «طمأنينة»، و«على خُطاه ﷺ» مضافة.
   «زاد اليوم» لا يظهر في «وكيف يبقى معك؟» ما دام مخفيًّا (HQ_DAILY_OFF في 048-boot.js). */
if(typeof learn!=='function'||typeof BAGS==='undefined'||typeof LEARN==='undefined')return;
const ix=id=>BAGS.findIndex(b=>b.id===id),nm=id=>{const i=ix(id);return i<0?'':BAGS[i].name};
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const nT=id=>{const i=ix(id);return i<0?0:(BAGS[i].titles||[]).length};
function fix(){
 LEARN.b7='أذكار الصباح والمساء والنوم، والرقية الشرعية، ودعاء السفر، ذكرًا ذكرًا مع مصدر كلٍّ منها. وفيها «'+(nm('b15')||'السُّوَر')+'»: سورتا الحجر والسجدة، تقرؤهما صفحةً صفحة، وتحفظهما خطوةً خطوة.';
 LEARN.b5='أدعيةٌ من القرآن والسنّة في '+ar(nT('b5'))+' بابًا: خمسون من جوامع دعاء النبي ﷺ، ومعها أبوابٌ من كتاب «من يدعوني؟»: مغفرة الذنوب، وصلاح القلب، وتفريج الهموم، والرزق، والعافية، والوالدان والأولاد…';
 LEARN.b9='آياتٌ تقف عند كلّ واحدةٍ منها: ما معناها، ومتى تحتاجها في يومك.';
 LEARN.b2='أعمالٌ يسيرة وجزاؤها كما ثبت في القرآن والسنّة الصحيحة، لتعرف كم يُعطى على القليل.';
 LEARN.b10='خمس ألعاب تراجع بها ما حملتَه معك: من الأحاديث والسور والأذكار والسنن والجوائز.';
 LEARN.bs='قصّة حياته ﷺ بالترتيب، محطّةً بعد محطّة، من مكّة إلى الحديبية.'}
fix();
const G={
 sura:{a:'data-sura',n:'١١٤',s:'سور القرآن وقصصه',d:[['b4','تعرّف على السور'],['b11'],['b12']]},
 nabi:{a:'data-nabi',n:'مع النبي ﷺ',s:'سيرتُه وهديُه',d:[['b1'],['bs'],['b6']]},
 last:{a:'data-laststop',n:'المحطّة الأخيرة',s:'الساعة، والجنّة',d:[['b3'],['b8']]},
 rih:{a:'data-rihlat',n:'رحلات',s:'رحلاتٌ أعمق من الحقائب',d:[['b17']]}};
const ORDER=['b7','b5','sura','nabi','b13','b9','last','b2','b14','rih','b10'];
const row=(id,name,cls)=>{const i=ix(id);return i<0||!LEARN[id]?'':`<button class="lrr${cls||''}" data-bag="${i}"><b>${name||BAGS[i].name}</b><span>${LEARN[id]}</span></button>`};
function list(){const seen=new Set();let h='';
 ORDER.forEach(k=>{const g=G[k];
  if(!g){seen.add(k);h+=row(k);return}
  const doors=g.d.map(([id,n])=>{seen.add(id);return row(id,n,' lrdr')}).join('');if(!doors)return;
  h+=`<div class="lrg"><button class="lrr lrgh" ${g.a}><b>${g.n}</b><span>${g.s}</span></button><div class="lrd">${doors}</div></div>`});
 /* حقيبةٌ جديدة لم تُذكر هنا بعد: تظهر في آخر القائمة كما كانت */
 BAGS.forEach(b=>{if(!seen.has(b.id)&&b.id!=='b15'&&b.id!=='b16')h+=row(b.id)});
 return h}
const prev=learn;
learn=function(){fix();
 const keep=(typeof HOW!=='undefined')?HOW.map(x=>x.slice()):null;
 if(keep){const L=HOW.filter(x=>!(x[0]==='زاد اليوم'&&window.HQ_DAILY_OFF));
  const r=L.findIndex(x=>x[0]==='المراجعة');if(!L.some(x=>x[0]==='الحفظ')&&ix('b15')>=0)L.splice(r<0?L.length:r+1,0,['الحفظ','في «'+nm('b15')+'» داخل «طمأنينة» تحفظ السورة مقطعًا مقطعًا، وتعود إليك المقاطع في وقتها.']);
  HOW.splice(0,HOW.length,...L)}
 let r;try{r=prev.apply(this,arguments)}finally{if(keep)HOW.splice(0,HOW.length,...keep)}
 const sec=document.querySelector('#app .lrn');
 if(sec){sec.querySelectorAll(':scope > .lrr[data-bag]').forEach(e=>e.remove());const p=sec.querySelector('.lrin');if(p)p.insertAdjacentHTML('afterend',list())}
 return r};
window.learn=learn;
})();
