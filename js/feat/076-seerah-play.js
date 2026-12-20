/*SEERAH-PLAY*/(function(){
/* قصص السيرة أكثر تفاعلًا: نصٌّ أقلّ في كلّ مرّة (زرّ «تابع»)، وسؤالٌ عن معنى كلمةٍ منقّطة، وأسئلةٌ للكبار.
   أسئلة الكبار مبنيّةٌ على ما في البطاقة نفسها، أو على آيةٍ أو حديثٍ صحيح، بلا مسائل خلافيّة. */
const PX=['hj','md','bd','uh','az','hb','mk'];
const lj=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const sj=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* [القصّة، نصٌّ في البطاقة، السؤال، الجواب الصحيح، خطأ، خطأ، الشرح] */
const AD=[
['mk','فطلب ﷺ رداءً','لماذا جعل ﷺ رؤساء القبائل كلّهم يمسكون بأطراف الرداء؟','ليشترك الجميع في الشرف، فتنطفئ الفتنة','لأنّ الحجر كان أثقل من أن يحمله واحد','لأنّه لم يُرد أن يحمله بنفسه','كادت القبائل تقتتل على شرف وضع الحجر. فلمّا أشرك الجميع في رفعه رضي كلّ واحدٍ منهم، ثم وضعه ﷺ بيده. حكمةٌ أطفأت حربًا بلا غالبٍ ولا مغلوب.'],
['mk','وتُعين على نوائب الحقّ','بماذا استدلّت خديجة على أنّ الله لن يخزيه؟','بأخلاقه وإحسانه إلى الناس','برؤيا رأتها في منامها','بكلام كاهنٍ من قريش','عدّدت صلته للرحم، وحمله الكَلّ، وإكرامه الضيف، وعونه على نوائب الحقّ. فمن كانت هذه أخلاقه لا يخذله الله.'],
['mk','أُطبق عليهم الأخشبين','آذاه أهل الطائف، ثم عُرض عليه أن يُهلكوا فأبى. ما الذي يدلّ عليه جوابه؟','رحمته، ورجاؤه هداية من يأتي بعدهم','أنّه لم يغضب ممّا أصابه','أنّه خاف من قومهم','لم يطلب ﷺ الانتقام لنفسه، بل رجا أن يُخرج الله من أصلابهم من يعبد الله وحده. وهكذا يفكّر الداعية في الغد، لا في ألم اليوم.'],
['hj','مكثا في الغار ثلاث ليال','اختبأ ﷺ في الغار، واتّخذ دليلًا وراعيًا يمحو الأثر، وهو موقنٌ بنصر الله. ماذا نتعلّم؟','الأخذ بالأسباب مع التوكّل على الله','أنّ التوكّل يغني عن الأسباب','أنّ الأسباب وحدها تكفي','أعدّ ﷺ كلّ ما يستطيع من الأسباب، ثم قال لصاحبه: «لا تحزن إنّ الله معنا». فالسبب عمل اليد، والتوكّل عمل القلب.'],
['hj','استأجرا دليلًا ماهرًا','كان الدليل على دين قريش، ومع ذلك استأجراه ووثقا به. ماذا يُفهم من ذلك؟','أنّ الخبير الأمين يُستعان به ولو لم يكن مسلمًا','أنّه لم يكن في المسلمين من يعرف الطرق','أنّ الأمانة لا تُعرف إلّا في المسلم','اختارا الأخبر بالطريق والأوفى بالعهد. فالمعتبر في الأجير الخبرة والأمانة.'],
['hj','يردّ الودائع','ترك ﷺ عليًّا في مكّة يردّ ودائع قريش إلى أهلها، وهم يريدون قتله. على ماذا يدلّ ذلك؟','على أمانته ﷺ حتى مع أعدائه','على أنّه كان يخشى قريشًا','على أنّ الودائع كانت قليلة','كانت قريش تكذّبه، وهي تأتمنه على أموالها في الوقت نفسه. فردّها إليهم ولم يجعل عداوتهم سببًا لخيانتهم.'],
['md','ينقل اللَّبِن والحجارة','لماذا زاد عمله ﷺ بيده في بناء المسجد أصحابه نشاطًا؟','لأنّ القائد إذا عمل مع أصحابه هان عليهم التعب','لأنّه لم يجد من يعمل','لأنّ البناء كان صغيرًا','رأوه ينقل اللَّبِن معهم، فقال أحدهم: لئن قعدنا والنبيّ يعمل لذاك منّا العمل المضلَّل. فالقدوة بالفعل أبلغ من الأمر بالقول.'],
['md','أفشوا السلام، وأطعموا الطعام','بماذا بدأ ﷺ بناء المجتمع الجديد في أوّل كلامه بالمدينة؟','بما يؤلّف القلوب: السلام والطعام وصلة الأرحام','بجمع المال وتجهيز الجيش','ببناء الأسواق','قبل الأنظمة والقوانين بدأ ﷺ بما يقرّب الناس بعضهم من بعض، ثم بقيام الليل الذي يصل القلب بالله.'],
['bd','لو استعرضتَ بنا هذا البحر','لماذا استشار ﷺ أصحابه قبل بدر، وهو نبيٌّ يأتيه الوحي؟','ليطيّب نفوسهم، ويعلّم الأمّة الشورى','لأنّه لم يكن يدري ما يفعل','لأنّ قريشًا طلبت ذلك','كان خروجهم للعير لا للقتال، فأراد أن يسمع منهم قبل لقاء الجيش. فلمّا تكلّم سعد سُرّ ﷺ ونشط. والشورى تجمع القلوب على القرار.'],
['bd','نحن حويناها','اختلف الجيش في الغنائم، فنزلت الآية. بماذا أمرتهم؟','بتقوى الله وإصلاح ذات البين وطاعة الله ورسوله','بأن تكون الغنائم لمن جمعها','بأن تُترك الغنائم كلّها','﴿فَٱتَّقُواْ ٱللَّهَ وَأَصۡلِحُواْ ذَاتَ بَيۡنِكُمۡۖ﴾: فسلامة القلوب بين المسلمين أغلى من أيّ غنيمة.'],
['uh','حتى انهزم المشركون وولّوا الأدبار','انهزم المشركون في أوّل المعركة. فما الذي قلب الموقف بعد ذلك؟','مخالفة أكثر الرماة أمر النبيّ ﷺ ونزولهم من الجبل','وصول جيشٍ آخر لنجدة قريش','نفاد السلاح عند المسلمين','قال تعالى: ﴿حَتَّىٰٓ إِذَا فَشِلۡتُمۡ وَتَنَٰزَعۡتُمۡ فِي ٱلۡأَمۡرِ وَعَصَيۡتُم مِّنۢ بَعۡدِ مَآ أَرَىٰكُم مَّا تُحِبُّونَۚ﴾. فمعصيةٌ واحدة في موقعٍ واحد غيّرت يومًا كاملًا.'],
['uh','حسبنا الله ونعم الوكيل','هدّدهم أبو سفيان بالرجوع لاستئصالهم. فماذا زادهم التهديد؟','زادهم إيمانًا وتوكّلًا على الله','أخافهم فرجعوا إلى المدينة','جعلهم يطلبون الصلح','﴿فَزَادَهُمۡ إِيمَٰنࣰا وَقَالُواْ حَسۡبُنَا ٱللَّهُ وَنِعۡمَ ٱلۡوَكِيلُ﴾، ثم قال: ﴿فَٱنقَلَبُواْ بِنِعۡمَةࣲ مِّنَ ٱللَّهِ وَفَضۡلࣲ لَّمۡ يَمۡسَسۡهُمۡ سُوٓءࣱ﴾.'],
['az','فخذّل عنّا ما استطعت','قال ﷺ لنُعيم: «إنّما أنت رجلٌ واحد، فخذّل عنّا ما استطعت». ماذا نتعلّم؟','أنّ الرجل الواحد قد يغيّر الموقف بحسن التدبير','أنّ القتال هو الطريق الوحيد','أنّ نُعيمًا لم يكن له شأن','لم يطلب منه ﷺ أن يقاتل، بل أن ينفع بما يستطيع. فزرع نُعيم الشكّ بين الأحزاب حتى لم يثق بعضهم ببعض.'],
['az','جندًا من الريح','ماذا أنهى حصار الأحزاب للمدينة؟','ريحٌ وجنودٌ أرسلها الله، بعد أن تفرّقت كلمتهم','معركةٌ كبيرة هُزموا فيها','صلحٌ كتبوه مع المسلمين','﴿وَرَدَّ ٱللَّهُ ٱلَّذِينَ كَفَرُواْ بِغَيۡظِهِمۡ لَمۡ يَنَالُواْ خَيۡرࣰاۚ وَكَفَى ٱللَّهُ ٱلۡمُؤۡمِنِينَ ٱلۡقِتَالَۚ﴾. صبر المسلمون وحفروا ودعوا، فجاء النصر من حيث لم يحتسبوا.'],
['hb','وكانت البيعة تحت شجرة','قال تعالى في أهل البيعة: ﴿فَعَلِمَ مَا فِي قُلُوبِهِمۡ﴾. ماذا تعلّمنا الآية؟','أنّ الله رضي عنهم لصدق ما في قلوبهم','أنّ البيعة كانت على المال','أنّ البيعة كانت سرًّا','بايعوا على الموت دون تردّد، فرضي الله عنهم وأنزل السكينة عليهم. فالعمل يُوزن بما في القلب.'],
['hb','فاستمسك بغرزه','اعترض عمر على الصلح، فأجابه أبو بكرٍ بما أجابه به النبيّ ﷺ. ماذا نتعلّم من جواب أبي بكر؟','الثقة بأمر الله ورسوله وإن خفيت الحكمة','أنّ الاعتراض على النبيّ ﷺ واجب','أنّ أبا بكر لم يفهم ما جرى','لم يكن أبو بكر يعرف كلّ ما سيأتي، لكنّه كان يعرف من يتبع. ثم ظهرت الحكمة فسمّى الله الصلح فتحًا مبينًا.'],
['hb','كان هذا الصلح فتحًا عظيمًا','ماذا يعلّمنا صلح الحديبية عن الشروط التي تبدو خسارة؟','قد يكون في ظاهر الخسارة فتحٌ كبير','أنّ الصلح خسارةٌ دائمًا','أنّ الشروط لا قيمة لها','بدت الشروط ثقيلة، لكنّ الأمن الذي جاء بعدها فتح الطريق للدعوة، فكانوا ثلاثة آلاف ثم صاروا عشرة آلاف في سنتين.'],
];
const AK='hqSgAd',QK='hqSgQ';
const mix=n=>{const a=[...Array(n).keys()];for(let k=n-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}return a};
const DN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
function box(cls,lab,q,o,x,key,store){const ord=mix(o.length),ci=ord.indexOf(0),el=document.createElement('div');el.className='plq '+cls;
 el.innerHTML=`<span class="plk">${lab}</span><p class="plqq">${q}</p><div class="plo">${ord.map(k=>`<button type="button">${o[k]}</button>`).join('')}</div><p class="plx" hidden></p>`;
 const bs=[...el.querySelectorAll('.plo button')],xp=el.querySelector('.plx');
 const show=j=>{bs.forEach((b,k)=>{b.disabled=true;b.classList.add(k===ci?'ok':k===j?'bad':'dim')});xp.innerHTML=`<b>${j===ci?'أحسنت.':j<0?'':'ليس هذا.'}</b> ${x}`;xp.hidden=false};
 bs.forEach((b,j)=>b.addEventListener('click',e=>{e.stopPropagation();show(j);if(j===ci){const a=lj(store,[]);if(!a.includes(key)){a.push(key);sj(store,a)}}}));
 if(store===AK&&lj(AK,[]).includes(key))show(-1);
 return el}
function wordQ(inEl){const D=window.SGD;if(!D)return null;const ok=lj(QK,[]);
 for(const w of inEl.querySelectorAll('.sgw')){const p=w.dataset.sp,k=+w.dataset.sg,e=D.IDX[p]&&D.IDX[p][k];if(!e)continue;const key=p+':'+e.n;if(ok.includes(key))continue;
  let pool=D.IDX[p].filter(z=>z.t===e.t&&z.m!==e.m);if(pool.length<2)pool=pool.concat(...PX.filter(q=>q!==p).map(q=>D.IDX[q].filter(z=>z.t===e.t&&z.m!==e.m)));
  if(pool.length<2)continue;const pk=mix(pool.length).slice(0,2).map(i=>pool[i].m);
  const q=e.t==='person'||e.t==='group'?`مَن ${e.h}؟`:e.t===''?`ما معنى «${e.h}»؟`:`ما «${e.h}»؟`;
  return box('w','كلمةٌ من القصّة',q,[e.m].concat(pk),`«${e.h}»: ${e.m}`,key,QK)}
 return null}
let since=2;const OPEN=new Set();
function deco(inEl,p){if(inEl.dataset.pl)return;inEl.dataset.pl=1;
 const P=s=>inEl.querySelector('.'+p+s);
 if(inEl.querySelector('.opts')&&!inEl.querySelector('.rev'))return;
 if(P('ord')||P('end')||!P('p'))return;
 const txt=inEl.textContent,isQ=!!P('q'),extra=[];
 const ad=AD.find(a=>a[0]===p&&txt.includes(a[1]));
 if(ad)extra.push(box('ad','تأمّل',ad[2],ad.slice(3,6),ad[6],p+':'+ad[1],AK));
 else if(!isQ&&P('h')&&since>=2){const w=wordQ(inEl);if(w){extra.push(w);since=0}}
 since++;
 const kids=[...inEl.children],first=kids.findIndex(e=>e.classList.contains(p+'p'));let i=first+1;
 while(kids[i]&&(kids[i].classList.contains(p+'hd')||kids[i].classList.contains(p+'st')))i++;
 const steps=[];kids.slice(i).forEach(e=>{if(e.matches(`.${p}p,.${p}hd,.${p}v,.${p}note`))steps.push([e]);else if(steps.length)steps[steps.length-1].push(e)});
 const gi=inEl.querySelector(`.${p}g,.rwgift`);extra.forEach(x=>{gi&&gi.parentElement===inEl?gi.before(x):inEl.appendChild(x);steps.push([x])});
 const key=p+'|'+txt.slice(0,80);if(!steps.length||OPEN.has(key))return;
 steps.flat().forEach(e=>e.classList.add('plh'));
 const bt=document.createElement('button');bt.type='button';bt.className='plnx';bt.innerHTML=`<span>تابع</span>${DN}`;steps[0][0].before(bt);
 let k=0;bt.addEventListener('click',e=>{e.stopPropagation();const st=steps[k++];st.forEach(x=>{x.classList.remove('plh');x.classList.add('plin')});
  if(k>=steps.length){bt.remove();OPEN.add(key)}else st[st.length-1].after(bt);
  const bx=inEl.parentElement,r=(k>=steps.length?st[st.length-1]:bt).getBoundingClientRect(),br=bx.getBoundingClientRect();if(r.bottom>br.bottom-24)bx.scrollBy({top:r.bottom-br.bottom+60,behavior:'smooth'})})}
const SEL=PX.map(p=>'.'+p+'in').join(',');
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;const L=n.matches(SEL)?[n]:[...n.querySelectorAll(SEL)];
 L.forEach(el=>{const p=PX.find(q=>el.classList.contains(q+'in'));setTimeout(()=>deco(el,p),40)})}}).observe(document.body,{childList:true,subtree:true});
const css=`.plh{display:none!important}
.plin{animation:plin .35s ease}
@keyframes plin{from{opacity:0;transform:translateY(8px)}}
.plnx{display:flex;align-items:center;gap:6px;margin:16px auto 6px;padding:8px 20px;border-radius:99px;border:1px solid rgba(var(--acr),.45);background:rgba(var(--k-paperr),.9);color:var(--ac);font:600 15px "Noto Naskh Arabic",serif;box-shadow:0 2px 10px rgba(var(--k-inkr),.08)}
.plnx svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;animation:pldn 1.4s ease-in-out infinite}
@keyframes pldn{50%{transform:translateY(3px)}}
.plq{margin:16px 0 8px;padding:12px 12px 12px;border-radius:16px;background:rgba(var(--acr),.07);border:1px solid rgba(var(--acr),.25);text-align:start}
.plq.ad{background:rgba(var(--k-inkr),.045);border:1px solid rgba(var(--k-inkr),.18)}
.plk{display:inline-block;padding:2px 10px;border-radius:99px;font:600 12.5px "Noto Naskh Arabic",serif;color:var(--ac);background:rgba(var(--acr),.13)}
.plq.ad .plk{color:rgba(var(--k-inkr),.8);background:rgba(var(--k-inkr),.08)}
.plqq{margin:8px 2px 10px;font:600 16.5px/1.8 "Noto Naskh Arabic",serif}
.plo{display:flex;flex-direction:column;gap:8px}
.plo button{text-align:start;padding:10px 12px;border-radius:12px;border:1px solid rgba(var(--k-inkr),.16);background:rgba(var(--k-paperr),.9);color:inherit;font:500 15px/1.7 "Noto Naskh Arabic",serif}
.plo button.ok{border-color:#3f8f5a;background:rgba(63,143,90,.13)}
.plo button.bad{border-color:#b5523b;background:rgba(181,82,59,.11)}
.plo button.dim{opacity:.5}
.plx{margin:10px 2px 0;font:500 15px/1.85 "Noto Naskh Arabic",serif}
.plx b{color:var(--ac)}
@media (prefers-reduced-motion:reduce){.plin,.plnx svg{animation:none}}`;
document.head.insertAdjacentHTML('beforeend','<style id="plcss">'+css+'</style>');
})();