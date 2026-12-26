/*STORY-YUSUF*/(function(){
/* قصّة يوسف… مشهدًا مشهدًا (تجربة)
   كلّ مشهد شاشة، وبين المشاهد وقفاتٌ «توقّع» قبل أن تكمل.
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟]. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqStoryYusuf';
const IC={
 stars:'<path d="M70 18a16 16 0 1 0 12 26 13 13 0 1 1-12-26z"/><circle cx="22" cy="20" r="2"/><circle cx="40" cy="12" r="1.6"/><circle cx="14" cy="44" r="1.6"/><circle cx="34" cy="36" r="2.2"/><circle cx="88" cy="62" r="1.6"/><circle cx="56" cy="50" r="1.4"/>',
 well:'<ellipse cx="50" cy="72" rx="30" ry="9"/><path d="M20 72v14c0 5 13 9 30 9s30-4 30-9V72M26 30h48M30 30v42M70 30v42M50 30v26"/><path d="M45 56h10v8H45z"/>',
 shirt:'<path d="M36 18l-18 12 8 14 8-5v44h32V39l8 5 8-14-18-12c-3 6-8 9-14 9s-11-3-14-9z"/>',
 door:'<path d="M28 92V40a22 22 0 0 1 44 0v52zM50 18v74M44 58h-4M60 58h-4"/>',
 bars:'<path d="M20 18h60v74H20zM32 18v74M44 18v74M56 18v74M68 18v74"/>',
 wheat:'<path d="M50 94V20M50 30c-8-2-12 2-12 2s4 6 12 4M50 30c8-2 12 2 12 2s-4 6-12 4M50 46c-8-2-12 2-12 2s4 6 12 4M50 46c8-2 12 2 12 2s-4 6-12 4M50 62c-8-2-12 2-12 2s4 6 12 4M50 62c8-2 12 2 12 2s-4 6-12 4"/>',
 crown:'<path d="M18 72l6-36 16 18 10-26 10 26 16-18 6 36zM18 82h64"/>',
 road:'<path d="M10 90c20-10 30-30 40-40s30-20 40-40"/><circle cx="20" cy="84" r="3"/><circle cx="50" cy="50" r="3"/><circle cx="84" cy="16" r="3"/>',
 sun:'<circle cx="50" cy="50" r="16"/><path d="M50 14v10M50 76v10M14 50h10M76 50h10M25 25l7 7M68 68l7 7M75 25l-7 7M32 68l-7 7"/>'};
const SC=[
 {k:'n',ic:'stars',h:'رؤيا',x:'ليلةٌ عادية… وفتًى صغير يستيقظ من حلمٍ عجيب، فيركض إلى أبيه يعقوب:',v:[4,'يَـٰٓأَبَتِ إِنِّي رَأَيۡتُ أَحَدَ عَشَرَ كَوۡكَبࣰا وَٱلشَّمۡسَ وَٱلۡقَمَرَ رَأَيۡتُهُمۡ لِي سَٰجِدِينَ',1,0]},
 {k:'p',ic:'stars',q:'لو كنتَ مكان أبيه… بماذا تنصحه؟',o:['احكِها لإخوتك','لا تحكِها لإخوتك','انسَها، مجرّد حلم'],a:1,x:'عرف يعقوب أنّ لابنه شأنًا… وخاف عليه من أقرب الناس إليه:',rv:[5,'يَٰبُنَيَّ لَا تَقۡصُصۡ رُءۡيَاكَ عَلَىٰٓ إِخۡوَتِكَ فَيَكِيدُواْ لَكَ كَيۡدًاۖ',1,1]},
 {k:'n',ic:'road',h:'الغَيرة',x:'لكنّ الإخوة كانوا يرون شيئًا آخر:',v:[8,'لَيُوسُفُ وَأَخُوهُ أَحَبُّ إِلَىٰٓ أَبِينَا مِنَّا وَنَحۡنُ عُصۡبَةٌ',1,1]},
 {k:'n',ic:'road',x:'ثمّ صار الكلام خطّة:',v:[9,'ٱقۡتُلُواْ يُوسُفَ أَوِ ٱطۡرَحُوهُ أَرۡضࣰا يَخۡلُ لَكُمۡ وَجۡهُ أَبِيكُمۡ',0,1]},
 {k:'p',ic:'well',q:'ماذا فعلوا به في النهاية؟',o:['قتلوه','ألقوه في البئر','تركوه في الصحراء'],a:1,x:'قال واحدٌ منهم: لا تقتلوه…',rv:[10,'وَأَلۡقُوهُ فِي غَيَٰبَتِ ٱلۡجُبِّ يَلۡتَقِطۡهُ بَعۡضُ ٱلسَّيَّارَةِ',1,1]},
 {k:'n',ic:'well',h:'في قاع البئر',x:'غلامٌ وحده في بئرٍ مظلمة… والذين ألقوه إخوته. وفي تلك الظلمة جاءه ما يثبّته:',v:[15,'وَأَوۡحَيۡنَآ إِلَيۡهِ لَتُنَبِّئَنَّهُم بِأَمۡرِهِمۡ هَٰذَا وَهُمۡ لَا يَشۡعُرُونَ',1,0]},
 {k:'n',ic:'shirt',h:'قميصٌ ودمع',x:'وفي المساء عادوا إلى أبيهم يبكون، ومعهم قصّة الذئب… ودليلٌ مصنوع:',v:[18,'وَجَآءُو عَلَىٰ قَمِيصِهِۦ بِدَمࣲ كَذِبࣲۚ',0,1]},
 {k:'p',ic:'shirt',q:'لم يصدّقهم يعقوب. ماذا قال؟',o:['«فصبرٌ جميل»','«سأعاقبكم»','«لن أكلّمكم أبدًا»'],a:0,x:'لم يصرخ، ولم ييأس:',rv:[18,'فَصَبۡرࣱ جَمِيلࣱۖ وَٱللَّهُ ٱلۡمُسۡتَعَانُ عَلَىٰ مَا تَصِفُونَ',1,0]},
 {k:'n',ic:'road',h:'دراهم معدودة',x:'مرّت قافلة، فأخرجوه من البئر… ثمّ بِيع بلا ثمنٍ يُذكر:',v:[20,'وَشَرَوۡهُ بِثَمَنِۭ بَخۡسࣲ دَرَٰهِمَ مَعۡدُودَةࣲ وَكَانُواْ فِيهِ مِنَ ٱلزَّـٰهِدِينَ',0,0],y:'ووصل إلى مصر… إلى بيت العزيز.'},
 {k:'n',ic:'door',h:'الأبواب المغلّقة',x:'كبر يوسف في ذلك البيت. ثمّ جاء الامتحان الأصعب: امرأة العزيز أغلقت الأبواب ودعته إلى نفسها.'},
 {k:'p',ic:'door',q:'ماذا قال يوسف؟',o:['«معاذ الله»','«أخاف أن يرانا أحد»','سكت ولم يقل شيئًا'],a:0,x:'قالها فورًا:',rv:[23,'وَرَٰوَدَتۡهُ ٱلَّتِي هُوَ فِي بَيۡتِهَا عَن نَّفۡسِهِۦ وَغَلَّقَتِ ٱلۡأَبۡوَٰبَ وَقَالَتۡ هَيۡتَ لَكَۚ قَالَ مَعَاذَ ٱللَّهِۖ',0,1]},
 {k:'n',ic:'bars',h:'السجن أحبّ',x:'ثمّ جاء التهديد صريحًا: إمّا أن يطيع، أو السجن. فاختار:',v:[33,'قَالَ رَبِّ ٱلسِّجۡنُ أَحَبُّ إِلَيَّ مِمَّا يَدۡعُونَنِيٓ إِلَيۡهِۖ',0,1]},
 {k:'n',ic:'bars',h:'صاحبا السجن',x:'في السجن سأله صاحباه عن رؤياهما. وقبل أن يفسّر… بدأ بما هو أهمّ:',v:[39,'يَٰصَٰحِبَيِ ٱلسِّجۡنِ ءَأَرۡبَابࣱ مُّتَفَرِّقُونَ خَيۡرٌ أَمِ ٱللَّهُ ٱلۡوَٰحِدُ ٱلۡقَهَّارُ',0,0],y:'ثمّ طلب من الناجي أن يذكره عند الملك… فنسي. ولبث يوسف في السجن بضع سنين.'},
 {k:'n',ic:'wheat',h:'رؤيا الملك',x:'ثمّ رأى الملك رؤيا حيّرت الجميع:',v:[43,'إِنِّيٓ أَرَىٰ سَبۡعَ بَقَرَٰتࣲ سِمَانࣲ يَأۡكُلُهُنَّ سَبۡعٌ عِجَافࣱ',1,1],y:'وهنا فقط تذكّر الناجي صاحبه في السجن.'},
 {k:'p',ic:'wheat',q:'فسّرها يوسف. ماذا تتوقّع أن تعني؟',o:['سنين خيرٍ ثمّ سنين قحط','حربٌ قادمة','ملكٌ جديد'],a:0,x:'سبع سنين خير، ثمّ سبعٌ شداد… ومعها الحلّ:',rv:[47,'تَزۡرَعُونَ سَبۡعَ سِنِينَ دَأَبࣰا فَمَا حَصَدتُّمۡ فَذَرُوهُ فِي سُنۢبُلِهِۦٓ',1,1]},
 {k:'p',ic:'bars',q:'أرسل الملك يطلبه. ماذا فعل يوسف؟',o:['خرج من السجن فورًا','رفض أن يخرج قبل أن تظهر براءته','طلب مالًا'],a:1,x:'قال لرسول الملك:',rv:[50,'ٱرۡجِعۡ إِلَىٰ رَبِّكَ فَسۡـَٔلۡهُ مَا بَالُ ٱلنِّسۡوَةِ ٱلَّـٰتِي قَطَّعۡنَ أَيۡدِيَهُنَّۚ',1,1]},
 {k:'n',ic:'sun',x:'فسُئلن… وظهر الحقّ على لسان امرأة العزيز نفسها:',v:[51,'ٱلۡـَٰٔنَ حَصۡحَصَ ٱلۡحَقُّ أَنَا۠ رَٰوَدتُّهُۥ عَن نَّفۡسِهِۦ وَإِنَّهُۥ لَمِنَ ٱلصَّـٰدِقِينَ',1,0]},
 {k:'n',ic:'crown',h:'خزائن الأرض',x:'ومن السجن… إلى خزائن مصر كلّها:',v:[56,'وَكَذَٰلِكَ مَكَّنَّا لِيُوسُفَ فِي ٱلۡأَرۡضِ يَتَبَوَّأُ مِنۡهَا حَيۡثُ يَشَآءُۚ',0,1]},
 {k:'n',ic:'wheat',h:'الإخوة من جديد',x:'وجاءت سنوات القحط، وجاء إخوته يطلبون الطعام:',v:[58,'وَجَآءَ إِخۡوَةُ يُوسُفَ فَدَخَلُواْ عَلَيۡهِ فَعَرَفَهُمۡ وَهُمۡ لَهُۥ مُنكِرُونَ',0,0]},
 {k:'n',ic:'stars',h:'أبٌ لا ييأس',x:'وفي البعيد، ابيضّت عينا يعقوب من الحزن… لكنّه قال لأبنائه:',v:[87,'يَٰبَنِيَّ ٱذۡهَبُواْ فَتَحَسَّسُواْ مِن يُوسُفَ وَأَخِيهِ وَلَا تَاْيۡـَٔسُواْ مِن رَّوۡحِ ٱللَّهِۖ',0,1]},
 {k:'n',ic:'crown',x:'وعاد الإخوة إليه منكسرين، فسألهم:',v:[89,'هَلۡ عَلِمۡتُم مَّا فَعَلۡتُم بِيُوسُفَ وَأَخِيهِ',1,1]},
 {k:'n',ic:'crown',x:'فعرفوه أخيرًا:',v:[90,'قَالُوٓاْ أَءِنَّكَ لَأَنتَ يُوسُفُۖ قَالَ أَنَا۠ يُوسُفُ وَهَٰذَآ أَخِيۖ قَدۡ مَنَّ ٱللَّهُ عَلَيۡنَآۖ',0,1]},
 {k:'p',ic:'crown',q:'صار بيده أن ينتقم منهم. ماذا فعل؟',o:['سجنهم','عفا عنهم','طردهم من مصر'],a:1,x:'بلا عتاب:',rv:[92,'لَا تَثۡرِيبَ عَلَيۡكُمُ ٱلۡيَوۡمَۖ يَغۡفِرُ ٱللَّهُ لَكُمۡۖ وَهُوَ أَرۡحَمُ ٱلرَّـٰحِمِينَ',1,0]},
 {k:'n',ic:'sun',h:'تأويل الرؤيا',x:'وارتدّ يعقوب بصيرًا، واجتمعت العائلة كلّها… وتحقّقت الرؤيا التي بدأت بها القصّة:',v:[100,'وَخَرُّواْ لَهُۥ سُجَّدࣰاۖ وَقَالَ يَـٰٓأَبَتِ هَٰذَا تَأۡوِيلُ رُءۡيَٰيَ مِن قَبۡلُ قَدۡ جَعَلَهَا رَبِّي حَقࣰّاۖ',1,1]},
 {k:'e',ic:'road',h:'من البئر… إلى العرش',x:'الصبر والتقوى لا يضيعان، ولو طال الطريق.',q:'بماذا ردّ يعقوب حين جاؤوه بالقميص؟',o:['«فصبرٌ جميل»','«يا ليتني»','«لا عليكم»'],a:0}];

const css=`.sty{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain}
.sty:focus{outline:none}
.sty .sttop{display:grid;grid-template-columns:42px 1fr 42px;align-items:center;gap:10px;width:100%;max-width:520px;margin:0 auto;padding:max(20px,calc(env(safe-area-inset-top) + 8px)) 20px 0}
.sty .stx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.sty .stt{text-align:center;font:700 19px/1.3 "Amiri",serif;color:var(--k-2a241c)}
.sty .stw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:520px;margin:0 auto;padding:12px 24px max(16px,env(safe-area-inset-bottom))}
.stbar{display:flex;gap:3px}.stbar i{flex:1;height:2px;border-radius:2px;background:var(--k-e2d8c4)}.stbar i.on{background:var(--ac)}
.stn{align-self:center;display:flex;align-items:center;gap:10px;margin:10px 0 0;font:600 13px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.stn::before,.stn::after{content:"";width:28px;height:1px;background:var(--k-e2d8c4)}
.stc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;position:relative;scrollbar-width:none;padding:6px 2px}
.stc::-webkit-scrollbar{display:none}
.stin:not(.in){margin:auto 0;display:flex;flex-direction:column;gap:14px;padding:10px 0}
.stin.fw{animation:stfw .45s cubic-bezier(.2,.8,.3,1) both}.stin.bk{animation:stbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes stfw{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes stbk{from{opacity:0;transform:translateY(-28px)}to{opacity:1;transform:none}}
.stic{position:absolute;top:0;left:50%;width:min(52vw,220px);transform:translateX(-50%);opacity:.09;fill:none;stroke:var(--ac);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.sth{margin:0;text-align:center;font:700 30px/1.3 "Amiri",serif;color:var(--ac)}
.stp{margin:0;text-align:center;font:400 19px/1.9 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.stv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,6vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.stv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.stv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.stv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.stk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.stq{margin:0;text-align:center;font:700 clamp(23px,6.4vw,28px)/1.6 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.sty .opts{margin:4px 0 0;padding:0}
.sty .op:disabled{cursor:default}
.sty .rev{margin:0}
.stl{margin:0;text-align:center;font:700 23px/1.8 "Amiri",serif;color:var(--k-2a241c)}
.stend{display:grid;gap:0}
.stnav{display:none!important} .stbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .sty:has(.stend) .stbk{display:none}
.stnav .cta,.stnav .ghost{margin:0}
.stnav .ghost{flex:0 0 34%}.stnav .cta{flex:1}
.stnav .cta.off{opacity:.35}
.stnav [hidden],.stnav[hidden]{display:none!important}
.sthint{margin:8px 0 0;min-height:20px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.sthint.sh{animation:shake .4s}
.stban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.stban:active{transform:scale(.98)}
.stban svg{width:40px;height:40px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.stban span{flex:1}
.stban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.stban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.stban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const icon=k=>`<svg class="stic" viewBox="0 0 100 100" aria-hidden="true">${IC[k]||''}</svg>`;
/* الآية كما في صفحات السور: النصّ العثمانيّ ثمّ رقمها */
const aya=v=>`<p class="stv">${v[2]?'…\u00a0':''}${v[1]}${v[3]?'\u00a0…':''}\u00a0<span class="mn">﴿${ar(v[0])}﴾</span><small>سورة يوسف</small></p>`;
const locked=()=>SC[cur].k!=='n'&&ans[cur]==null;
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-sto="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function body(c,i){
 if(c.k==='n')return `${c.h?`<h3 class="sth">${c.h}</h3>`:''}${c.x?`<p class="stp">${c.x}</p>`:''}${c.v?aya(c.v):''}${c.y?`<p class="stp">${c.y}</p>`:''}`;
 const a=ans[i],E=c.k==='e',res=a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':(E?'ليس هذا… الجواب الصحيح بالأخضر':'ليس هذا… بل:')}</b></div>`;
 if(c.k==='p')return `<span class="stk">توقّع</span><p class="stq">${c.q}</p>${opts(c,i)}${a==null?'':`${res}${c.x?`<p class="stp">${c.x}</p>`:''}${aya(c.rv)}`}`;
 return `<h3 class="sth">${c.h}</h3><p class="stl">${c.x}</p><span class="stk">تذكّر</span><p class="stq">${c.q}</p>${opts(c,i)}${a==null?'':`${res}<div class="stend"><button class="cta" data-stgo>اقرأها من جديد ↺</button><button class="ghost" data-stx>رجوع إلى الحقيبة</button></div>`}`}
function hint(t,shake){const h=ov.querySelector('.sthint');h.textContent=t;h.classList.remove('sh');if(shake){void h.offsetWidth;h.classList.add('sh')}}
function draw(){const c=SC[cur],L=locked();
 ov.querySelector('.stbar').innerHTML=SC.map((_,k)=>`<i class="${k<=cur?'on':''}"></i>`).join('');
 ov.querySelector('.stn').textContent=ar(cur+1)+' / '+ar(SC.length);
 const box=ov.querySelector('.stc');box.innerHTML=icon(c.ic)+`<div class="stin ${dir}">${body(c,cur)}</div>`;box.scrollTop=0;
 const nx=ov.querySelector('.stnx'),pv=ov.querySelector('.stpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||(c.k==='e'&&ans[cur]!=null);ov.querySelector('.stnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?'اختر جوابًا لتكمل':'');
 const s=ld();s.i=cur;if(c.k==='e'&&ans[cur]!=null)s.done=1;sv(s)}
function go(d){if(d>0&&locked()){hint('اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw();}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id==='b12');if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 if(k==='Escape')close();
 else if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
/* هل يمكن للمحتوى أن يتحرّك في هذا الاتجاه؟ (لا نقلب المشهد قبل أن يُقرأ آخره) */
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
/* k: هل كان المحتوى قابلًا للتمرير لحظة بدء السحب؟ حتى لا يقلب سحبٌ واحد المشهدَ بعد أن مرّره إلى آخره */
const edge=()=>{const box=ov.querySelector('.stc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){
 if(Math.abs(dy)>50&&Math.abs(dy)>Math.abs(dx)*1.2){const d=dy<0?1:-1;if(!k[d])go(d)}
 else if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx<0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};dir='fw';
 setAc(null);
 ov=document.createElement('section');ov.className='sty';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','قصّة يوسف');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="sttop"><button class="x stx" data-stx aria-label="إغلاق">✕</button><span class="stt">قصّة يوسف</span><span></span></div>
 <div class="stw"><div class="stbar" aria-hidden="true"></div><span class="stn"></span><div class="stc" aria-live="polite"></div>
 <div class="stnav"><button class="ghost stpv" data-stpv>→ السابق</button><button class="cta stnx" data-stnx>التالي ←</button></div><p class="sthint"></p><button class="stbk" data-stx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchend',e=>{if(!p0)return;const t=e.changedTouches[0];swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0){const dx=e.clientX-m0.x,dy=e.clientY-m0.y,sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dy)>50&&Math.abs(dy)>Math.abs(dx)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{const box=ov.querySelector('.stc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-stx]'))return close();
  if(t.closest('[data-stnx]'))return go(1);
  if(t.closest('[data-stpv]'))return go(-1);
  if(t.closest('[data-stgo]')){ans={};cur=0;dir='fw';const s=ld();s.done=0;sv(s);draw();return}
  const o=t.closest('[data-sto]');if(o&&ans[cur]==null){ans[cur]=+o.dataset.sto;dir='';draw();const b=ov.querySelector('.stc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!=='b12')return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld();
 sub.insertAdjacentHTML('afterend',`<button class="stban" data-story><svg viewBox="0 0 100 100" aria-hidden="true">${IC.stars}</svg><span><b>قصّة يوسف… مشهدًا مشهدًا</b><small>${s.done?'أتممتَها · اقرأها من جديد':ar(SC.length)+' مشهدًا قصيرًا، تتوقّع فيها ماذا حدث'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-story]'))open()});
window.STORY={open,SC};
})();