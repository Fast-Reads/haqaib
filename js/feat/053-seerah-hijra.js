/*SEERAH-HIJRA*/(function(){
/* طريق الهجرة: من «الرحيق المختوم» (تجربة)
   كلّ محطّة شاشة: خريطةٌ صغيرة تتقدّم عليها القافلة، وتاريخٌ يتقدّم معها، ووقفاتُ «توقّع»، وتذكاراتٌ تُجمع في «حقيبة الهجرة».
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت، ٢٠٠٢)، بصياغتنا.
   s: الصفحة في المطبوع، r: من يعزو إليه الكتابُ الخبرَ.
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟]. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqHijra',HOST='bs',BOOK='الرحيق المختوم';
const A830=[`الأنفال`,30,`وَإِذۡ يَمۡكُرُ بِكَ ٱلَّذِينَ كَفَرُواْ لِيُثۡبِتُوكَ أَوۡ يَقۡتُلُوكَ أَوۡ يُخۡرِجُوكَۚ وَيَمۡكُرُونَ وَيَمۡكُرُ ٱللَّهُۖ وَٱللَّهُ خَيۡرُ ٱلۡمَٰكِرِينَ`,0,0],A369=[`يس`,9,`وَجَعَلۡنَا مِنۢ بَيۡنِ أَيۡدِيهِمۡ سَدࣰّا وَمِنۡ خَلۡفِهِمۡ سَدࣰّا فَأَغۡشَيۡنَٰهُمۡ فَهُمۡ لَا يُبۡصِرُونَ`,0,0],A940=[`التوبة`,40,`لَا تَحۡزَنۡ إِنَّ ٱللَّهَ مَعَنَاۖ`,1,1];
/* الخريطة: الشمال إلى أعلى، والبحر الأحمر إلى اليسار */
const P=[[214,104,'مكّة'],[222,128,'غار ثور'],[218,148,''],[100,148,''],[86,112,''],[90,70,''],[198,40,'قباء'],[222,20,'المدينة']];
const G={
 burd:{n:'البُرد الأخضر',w:'نام فيه عليّ في فراش النبيّ ﷺ ليلة الحصار',s:147,ic:'<path d="M30 20h40l10 14-10 6v42H30V40l-10-6z"/><path d="M40 20c2 6 18 6 20 0"/>'},
 izar:{n:'شِقّ الإزار',w:'سدّ به أبو بكر ثقبًا في غار ثور',s:149,ic:'<path d="M22 30c10-6 46-6 56 0l-6 44c-12 6-32 6-44 0z"/><path d="M50 26v50" stroke-dasharray="4 5"/>'},
 ghanam:{n:'غنم عامر',w:'محت آثار الأقدام عن طريق الغار',s:149,ic:'<ellipse cx="50" cy="52" rx="24" ry="15"/><circle cx="78" cy="44" r="8"/><path d="M36 66v14M48 67v14M60 67v14M68 64v14"/>'},
 nitaq:{n:'النطاقان',w:'شقّت أسماء نطاقها نصفين، فعلّقت بأحدهما الزاد',s:151,ic:'<path d="M18 40c20 10 44 10 64 0M18 58c20 10 44 10 64 0"/><path d="M40 46v20M60 46v20"/>'},
 aman:{n:'كتاب الأمان',w:'كتبه عامر بن فهيرة لسراقة في رقعةٍ من جلد',s:153,ic:'<path d="M28 16h44v68H28z"/><path d="M36 32h28M36 44h28M36 56h18"/><path d="M72 16c6 0 8 4 8 8H72"/>'},
 inaa:{n:'إناء أمّ معبد',w:'امتلأ لبنًا من شاةٍ هزيلة، وتُرك عندها ممتلئًا',s:153,ic:'<path d="M22 38h56l-6 34c-2 8-10 12-22 12s-20-4-22-12z"/><path d="M30 38c4-10 36-10 40 0"/>'},
 raya:{n:'عمامةٌ صارت راية',w:'عقدها أبو بريدة على رمحه بعد أن أسلم',s:154,ic:'<path d="M30 90V12"/><path d="M30 14c14 6 30-6 44 0v30c-14-6-30 6-44 0z"/>'},
 thiyab:{n:'الثياب البيضاء',w:'كسا بها الزبيرُ النبيَّ ﷺ وأبا بكر في الطريق',s:154,ic:'<path d="M36 18l-18 12 8 14 8-5v44h32V39l8 5 8-14-18-12c-3 6-8 9-14 9s-11-3-14-9z"/>'},
 zimam:{n:'زمام الناقة',w:'«خلّوا سبيلها فإنّها مأمورة»',s:156,ic:'<path d="M20 80c10-30 30-50 60-60"/><circle cx="80" cy="20" r="6"/><path d="M20 80l-6 8"/>'}};
const GK=Object.keys(G);
const SC=[
 {m:0,pl:1,h:'من مكّة… إلى المدينة',x:'بعد بيعة العقبة الثانية صار للإسلام وطنٌ ينتظره في يثرب. فأذن النبيّ ﷺ لأصحابه أن يهاجروا إليه.',y:'لم تكن الهجرة سفرًا عاديًّا: كان المهاجر يترك ماله ومصالحه، ويمضي إلى مستقبلٍ لا يدري ما فيه. وكانت قريش تحاول أن تمنع من يخرج.',s:140},
 {m:0,h:'أمّ سلمة',x:'هاجر أبو سلمة قبل بيعة العقبة الكبرى. فلمّا عزم على الخروج بزوجته وابنه، أخذ أهلُ زوجته أمَّ سلمة منه، وأخذ أهلُه ابنَه منها، فمضى إلى المدينة وحده.',y:'وبقيت أمّ سلمة نحو سنة تخرج كلّ صباح إلى الأبطح تبكي حتى المساء، حتى رقّ لها رجلٌ من أهلها، فتركوها تلحق بزوجها، واستردّت ابنها.',s:140,r:'ابن هشام'},
 {m:0,k:'p',q:'استردّت أمّ سلمة ابنها، وخرجت تريد المدينة وليس معها أحد، في رحلةٍ يقدّرها الكتاب بخمسمئة كيلومتر. ماذا تتوقّع أن حدث؟',o:['رجعت إلى مكّة خائفة','رافقها رجلٌ لقيته في الطريق حتى أوصلها','انتظرت قافلةً من المسلمين'],a:1,x:'لقيها عثمان بن طلحة عند التنعيم، فلمّا عرف حالها رافقها حتى أوصلها. ولمّا أشرفا على قباء قال لها: زوجك في هذه القرية، ثم رجع إلى مكّة.',s:140,r:'ابن هشام'},
 {m:0,k:'p',q:'قال المشركون لصُهيب: جئتنا فقيرًا وكثر مالك عندنا، ولن تخرج بنفسك ومالك. ماذا اختار؟',o:['بقي في مكّة ليحفظ ماله','ترك لهم ماله كلّه ومضى','أخذ نصف ماله وهرب'],a:1,x:'ترك لهم ماله ليخلّوا سبيله. فلمّا بلغ النبيَّ ﷺ ذلك قال:',hd:'ربح صهيب، ربح صهيب',s:141,r:'ابن هشام'},
 {m:0,h:'خدعة الأمّ',x:'تواعد عمر بن الخطّاب وعيّاش بن أبي ربيعة وهشام بن العاص على الهجرة معًا، فحُبس هشام، ووصل عمر وعيّاش إلى قباء.',y:'فلحق أبو جهل وأخوه الحارث بعيّاش، وقالا إنّ أمّه نذرت ألّا تمشط رأسها ولا تستظلّ حتى تراه. حذّره عمر، فأبى إلّا أن يرجع، فأعطاه عمر ناقته. وفي الطريق أوثقاه، وأدخلاه مكّة مقيّدًا في وضح النهار.',z:'وبقي أسيرًا مع هشام، حتى قال النبيّ ﷺ بعد هجرته: من لي بعيّاش وهشام؟ فدخل الوليد بن الوليد مكّة مستخفيًا، وتسوّر عليهما الجدار حين أمسى، فقطع قيديهما وحملهما على بعيره إلى المدينة.',s:141,r:'ابن هشام'},
 {m:0,k:'p',q:'خرج المسلمون جماعاتٍ يتبع بعضها بعضًا. وتجهّز أبو بكر للهجرة. فماذا قال له النبيّ ﷺ؟',o:['اسبقني إلى المدينة','تمهّل، فإنّي أرجو أن يُؤذن لي','ابقَ في مكّة لتحمي أهلنا'],a:1,x:'قال له: «على رِسْلك»، فإنّه يرجو أن يُؤذن له. فحبس أبو بكر نفسه ليصحبه، وعلف راحلتين عنده أربعة أشهر.',y:'وبعد شهرين وبضعة أيّام من بيعة العقبة، لم يبقَ في مكّة من المسلمين إلّا النبيّ ﷺ وأبو بكر وعليّ، ومن حبسه المشركون كرهًا.',s:[141,142],r:'صحيح البخاري، وزاد المعاد'},
 {m:0,d:'الخميس ٢٦ صفر · ١٤ من النبوّة',h:'دار الندوة',x:'رأت قريش أصحاب محمّدٍ ﷺ يخرجون بأهلهم وأموالهم إلى الأوس والخزرج، فخافت على دينها، وعلى تجارتها؛ فليثرب موقعٌ مهمّ على طريق التجارة الذي يمرّ بساحل البحر الأحمر من اليمن إلى الشام، ويذكر الكتاب أنّ تجارة أهل مكّة إلى الشام كانت تبلغ نحو ربع مليون دينار ذهبًا في السنة.',y:'فاجتمع زعماء قبائلها في دار الندوة، في أوّل النهار، يوم الخميس ٢٦ صفر من السنة الرابعة عشرة للنبوّة (١٢ سبتمبر ٦٢٢م).',z:'وعلى الباب وقف رجلٌ في هيئة شيخٍ جليل، قال إنّه شيخٌ من أهل نجد، فأدخلوه معهم. يقول الكتاب: كان إبليس.',s:[143,144],r:'رحمة للعالمين، وابن هشام'},
 {m:0,k:'p',q:'اقترح أحدهم أن يُنفى من مكّة، واقترح آخر أن يُسجن حتى يموت. فرفض الشيخ النجديّ الرأيين. على أيّ رأيٍ اتّفقوا؟',o:['أن يتركوه وشأنه','أن يقتله شبّانٌ من كلّ القبائل معًا','أن يعرضوا عليه المُلك'],a:1,x:'قال أبو جهل: تختار كلّ قبيلة شابًّا قويًّا بسيفه، فيضربونه ضربة رجلٍ واحد، فيتفرّق دمه في القبائل، ولا يقدر بنو عبد مناف على حربهم جميعًا. فأقرّوه بالإجماع.',v:A830,s:[144,145,147],r:'ابن هشام'},
 {m:0,h:'خبرٌ من السماء',x:'نزل جبريل عليه السلام بخبر المؤامرة، وبإذن الله لنبيّه ﷺ بالهجرة، وأمره ألّا يبيت تلك الليلة في فراشه.',y:'وفي الظهيرة جاء ﷺ إلى أبي بكر يرتّب معه الرحلة. سأله أبو بكر أن يصحبه، فقال: نعم. ثم رجع إلى بيته ينتظر الليل.',s:146,r:'ابن هشام، وزاد المعاد، وصحيح البخاري'},
 {m:0,h:'أحد عشر على الباب',x:'مع ظلام الليل اجتمع أحد عشر رجلًا من زعماء قريش على باب بيته، منهم أبو جهل وأبو لهب وأميّة بن خلف، ينتظرون أن ينام فيثبوا عليه. وكان موعدهم بعد منتصف الليل.',y:'وفي الداخل، أمر النبيّ ﷺ عليًّا رضي الله عنه أن ينام في فراشه، ويتغطّى ببُرده الحضرميّ الأخضر الذي كان ينام فيه.',g:'burd',s:[146,147],r:'ابن هشام، وزاد المعاد'},
 {m:0,k:'p',q:'البيت محاصر، والرجال مجتمعون على بابه يرصدونه. كيف خرج النبيّ ﷺ؟',o:['من نفقٍ تحت الأرض','خرج من بينهم وهم لا يرونه','انتظر حتى ناموا'],a:1,x:'خرج من بينهم وقد أخذ الله أبصارهم، فوضع على رؤوسهم التراب وهو يتلو:',v:A369,s:148,r:'ابن هشام، وزاد المعاد'},
 {m:0,d:'ليلة ٢٧ صفر · ١٢/١٣ سبتمبر ٦٢٢م',h:'نائمٌ في البُرد',x:'بقي المحاصرون ينتظرون، حتى مرّ بهم رجلٌ لم يكن معهم فأخبرهم أنّه خرج، ووضع التراب على رؤوسهم! نظروا من شقّ الباب فرأوا رجلًا نائمًا في البُرد، فظنّوه هو.',y:'وبقوا كذلك حتى الصباح، فقام عليٌّ من الفراش. سألوه عنه، فقال: لا علم لي به.',s:148,r:'ابن هشام، وزاد المعاد، ورحمة للعالمين'},
 {m:0,k:'p',q:'خرج ﷺ إلى بيت أبي بكر، فخرجا من بابٍ خلفيّ قبل الفجر. وقريش ستبحث أوّلًا في طريق المدينة شمالًا. أيّ طريقٍ سلكا؟',o:['طريق المدينة شمالًا بأقصى سرعة','عكسه تمامًا: جنوبًا نحو اليمن','شرقًا نحو نجد'],a:1,x:'سلكا الطريق المعاكس، جنوبًا نحو اليمن، نحو خمسة أميال، حتى بلغا جبل ثور: جبلٌ عالٍ، وعر الطريق، كثير الحجارة.',s:148,r:'رحمة للعالمين، ومختصر سيرة الرسول لعبد الله النجدي'},
 {k:'mv',f:0,t:1,h:'من مكّة… إلى غار ثور',x:'جنوبًا نحو اليمن، نحو خمسة أميال.'},
 {m:1,h:'إلى الغار',x:'كان الطريق وعرًا كثير الحجارة، فحفيت قدماه ﷺ، فحمله أبو بكر حين بلغا الجبل، حتى انتهى به إلى غارٍ في قمّته.',y:'وأصرّ أبو بكر أن يدخل قبله، وقال: «فإن كان فيه شيء أصابني دونك». كنس الغار، ووجد في جانبه ثقوبًا، فشقّ إزاره وسدّها به، وبقي منها اثنان فسدّهما برجليه.',g:'izar',s:[148,149],r:'رحمة للعالمين، ومختصر سيرة الرسول لعبد الله النجدي، ورزين عن عمر بن الخطّاب'},
 {m:1,k:'p',q:'نام النبيّ ﷺ ورأسه في حِجر أبي بكر، فلُدغت رِجل أبي بكر من أحد الثقوب. ماذا فعل؟',o:['سحب رجله فاستيقظ النبيّ ﷺ','لم يتحرّك حتى لا يوقظه','صرخ من الألم'],a:1,x:'لم يتحرّك، حتى سقطت دموعه على وجه النبيّ ﷺ، فسأله: ما لك؟ قال: «لُدغتُ، فداك أبي وأمّي». فتفل ﷺ، فذهب ما يجده.',s:149,r:'رزين عن عمر بن الخطّاب'},
 {m:1,d:'ليالي الجمعة والسبت والأحد',h:'ثلاث ليال',x:'مكثا في الغار ثلاث ليال. كان عبد الله بن أبي بكر، الشابّ الذكيّ، يبيت عندهما، ثم يعود قبل الفجر فيصبح بين قريش كأنّه نام في مكّة، يسمع ما يدبّرون، ويأتيهما بالخبر مع الظلام.',y:'وكان عامر بن فهيرة مولى أبي بكر يرعى غنمًا قربهما فيسقيهما من لبنها، ثم يسوقها على أثر عبد الله لتمحو آثار قدميه.',g:'ghanam',s:149,r:'صحيح البخاري، وابن هشام، وفتح الباري'},
 {m:1,h:'مئة ناقة',x:'جنّ جنون قريش: ضربوا عليًّا وحبسوه ساعة عند الكعبة. ثم قرعوا باب أبي بكر، فلمّا قالت أسماء إنّها لا تدري أين أبوها، لطمها أبو جهل لطمةً أسقطت قرطها.',y:'ووضعوا الطرق كلّها تحت حراسة مسلّحة، وجعلوا لمن يأتي بهما حيَّين أو ميّتَين مكافأة: مئة ناقة عن كلّ واحدٍ منهما.',st:['١٠٠','ناقة عن كلّ واحد'],s:[149,150],r:'رحمة للعالمين، وابن هشام، وصحيح البخاري'},
 {m:1,k:'p',q:'وصل المطاردون إلى باب الغار نفسه. قال أبو بكر: «يا نبيّ الله، لو أنّ بعضهم طأطأ بصره رآنا». بماذا ردّ عليه؟',o:['«اسكت يا أبا بكر، اثنان الله ثالثهما»','«اخرج إليهم قبل أن يدخلوا»','«لنخرج من الغار الآن»'],a:0,x:'ورجعوا، وما بينهم وبينه إلّا خطواتٌ معدودة. ولم يكن خوف أبي بكر على نفسه؛ فقد رُوي أنّه حين رأى من يتتبّعون الأثر اشتدّ حزنه على النبيّ ﷺ وقال: إن قُتلتُ فإنّما أنا رجلٌ واحد، وإن قُتلتَ أنت هلكت الأمّة. فقال له ﷺ:',v:A940,s:150,r:'صحيح البخاري، ومختصر سيرة الرسول لعبد الله النجدي'},
 {m:1,h:'الدليل',x:'بعد ثلاثة أيّام هدأ الطلب، وتوقّف التفتيش. وكانا قد استأجرا دليلًا ماهرًا بالطرق: عبد الله بن أريقط الليثي.',y:'كان على دين قريش، لكنّهما وثقا به، فسلّماه راحلتيهما، وواعداه عند غار ثور بعد ثلاث ليال.',s:[150,151],r:'صحيح البخاري، وابن هشام'},
 {m:1,k:'p',d:'ليلة الإثنين ١ ربيع الأوّل · ١٦ سبتمبر ٦٢٢م',q:'جاء الدليل بالراحلتين، فقدّم أبو بكر أفضلهما للنبيّ ﷺ. هل أخذها؟',o:['نعم، هديّةً من صاحبه','لا، إلّا بثمنها','لا، وركب مع أبي بكر'],a:1,x:'قال ﷺ: «بالثمن».',s:151,r:'صحيح البخاري، وابن هشام'},
 {m:1,h:'ذات النطاقين',x:'جاءت أسماء بنت أبي بكر بالزاد، ونسيت أن تجعل له ما يُعلَّق به. فشقّت نطاقها نصفين: علّقت الزاد بأحدهما، وشدّت الآخر على وسطها.',y:'فسُمّيت: «ذات النطاقين».',g:'nitaq',s:151,r:'صحيح البخاري، وابن هشام'},
 {k:'mv',f:1,t:3,h:'من غار ثور… إلى الساحل',x:'بعد ثلاث ليالٍ في الغار، أخذ بهم الدليل جنوبًا، ثم غربًا نحو الساحل.'},
 {m:2,h:'طريق الساحل',x:'انطلق الركب: النبيّ ﷺ وأبو بكر وعامر بن فهيرة، وأخذ بهم الدليل على طريق السواحل. اتّجه جنوبًا أوّلًا، ثم غربًا نحو الساحل، ثم شمالًا قرب شاطئ البحر الأحمر، في طريقٍ لا يكاد يسلكه أحد.',y:'ويعدّد ابن إسحاق المواضع التي مرّوا بها: أسفل عسفان، وأسفل أمج، وقُدَيد، والخرّار، وثنيّة المرّة، ولَقْف… والعَرْج، وبطن رئم، حتى قباء.',s:151,r:'ابن هشام'},
 {m:3,h:'ظلّ الصخرة',x:'ساروا ليلتهم ومن الغد حتى انتصف النهار، وخلا الطريق فلا يمرّ فيه أحد، فرأوا صخرةً طويلة لها ظلّ، فنزلوا عندها. سوّى أبو بكر للنبيّ ﷺ مكانًا ينام فيه، ثم خرج يتفقّد ما حوله.',y:'وأقبل راعٍ بغنمه إلى الصخرة يريد منها مثل ما أرادوا، فحلب لهما لبنًا. انتظر أبو بكر حتى استيقظ النبيّ ﷺ، وصبّ على اللبن شيئًا من الماء حتى برد، ثم سقاه.',z:'وكان أبو بكر معروفًا عند الناس، فإذا سأله أحدٌ عمّن معه قال: هذا يهديني الطريق. فيظنّ السائل أنّه يعني طريق السفر، وهو يعني طريق الخير.',s:[151,152],r:'صحيح البخاري'},
 {m:4,h:'سُراقة',x:'في بني مُدلج، قرب رابغ، جاء رجلٌ إلى مجلس سراقة بن مالك فقال: رأيت أشخاصًا على الساحل، أظنّهم محمّدًا وأصحابه.',y:'عرف سراقة أنّهم هم، لكنّه قال: ليسوا هم. ثم قام إلى بيته، وأخرج فرسه خفية، وانطلق في أثرهم. فلمّا دنا منهم عثرت به فرسه فسقط، فاستقسم بالأزلام: أيضرّهم أم لا؟ فخرج ما يكره، فعصاها وركب.',s:[152,153],r:'صحيح البخاري، وزاد المعاد'},
 {m:4,k:'p',q:'اقترب سراقة حتى سمع النبيّ ﷺ يقرأ، وهو لا يلتفت، وأبو بكر يكثر الالتفات. ماذا حدث؟',o:['أمسك بهما وعاد بهما إلى مكّة','غاصت يدا فرسه في الأرض','هربا منه في الرمال'],a:1,x:'غاصت يدا فرسه في الأرض حتى الركبتين، فسقط. فلمّا استوت قائمةً ارتفع من موضع يديها غبارٌ كالدخان. فناداهم سراقة بالأمان فوقفوا، وأخبرهم أنّ قريشًا جعلت فيهما الدية، وبما يريد الناس بهم، وعرض عليهم الزاد فلم يأخذا منه شيئًا، وقال له ﷺ: أَخفِ عنّا.',s:[152,153],r:'صحيح البخاري'},
 {m:4,h:'كتاب الأمان',x:'طلب سراقة أن يُكتب له كتاب أمان، فأمر النبيّ ﷺ عامر بن فهيرة فكتبه له في رقعةٍ من جلد.',y:'ورجع سراقة يقول لكلّ من يطلبهم: قد كفيتكم هذه الناحية. كان في أوّل النهار يطاردهما… وفي آخره يحرسهما.',g:'aman',s:153,r:'صحيح البخاري، وزاد المعاد'},
 {m:5,k:'p',q:'مرّوا بخيمة أمّ معبد الخزاعية. كانت سنة قحط، والغنم بعيدة في المرعى، وفي الخيمة شاةٌ هزيلة لا لبن فيها. ماذا حدث؟',o:['ذبحت لهم الشاة','مسح ﷺ ضرعها ودعا، فامتلأ لبنًا','لم يجدوا شيئًا فمضوا'],a:1,x:'استأذنها، فمسح ضرعها وسمّى الله ودعا، فدرّت. حلب في إناءٍ كبير، فسقاها حتى رويت، وسقى أصحابه، ثم شرب. ثم حلب مرّة أخرى، وترك الإناء ممتلئًا عندها.',y:'عاد زوجها أبو معبد فتعجّب من اللبن، فأخبرته أنّ رجلًا مباركًا مرّ بهم. فقال: أراه والله صاحبَ قريش الذي تطلبه! صِفيه لي. فلمّا وصفته قال: لقد هممتُ أن أصحبه.',g:'inaa',s:[153,154],r:'زاد المعاد'},
 {m:5,h:'صوتٌ في مكّة',x:'تقول أسماء: لم نكن ندري أين توجّه، حتى سمع الناس في مكّة صوتًا لا يرون صاحبه، ينشد أبياتًا عن الرفيقين اللذين نزلا خيمة أمّ معبد… فعرفنا أنّه يتّجه إلى المدينة.',s:154,r:'زاد المعاد'},
 {m:5,h:'رايةٌ وثياب',x:'في الطريق لقيه أبو بُريدة، سيّد قومه، وقد خرج يطلبه طمعًا في جائزة قريش. فلمّا كلّمه النبيّ ﷺ أسلم في مكانه مع سبعين رجلًا من قومه، ونزع عمامته فعقدها على رمحه رايةً.',y:'ولقيه الزبير في ركبٍ من المسلمين عائدين بتجارةٍ من الشام، فكسا النبيّ ﷺ وأبا بكر ثيابًا بيضاء.',g:['raya','thiyab'],s:154,r:'رحمة للعالمين، وصحيح البخاري'},
 {k:'mv',f:3,t:6,d:'الإثنين ٨ ربيع الأوّل · ٢٣ سبتمبر ٦٢٢م',h:'على طريق الساحل… إلى قباء',x:'شمالًا قرب شاطئ البحر الأحمر، حتى هبط بهم الدليل بطن رئم، ثم قدم بهم قباء.'},
 {m:6,k:'p',q:'كان المسلمون في المدينة يخرجون كلّ صباح إلى الحرّة ينتظرونه حتى يردّهم حرّ الظهيرة. وفي أحد الأيّام، بعد أن رجعوا… من رآه أوّلًا؟',o:['رجلٌ من اليهود فوق بناءٍ عالٍ من أبنيتهم','فتاةٌ من الأنصار','أبو أيّوب الأنصاري'],a:0,x:'صعد يهوديٌّ على أُطُمٍ لأمرٍ له، فرآهم بثيابهم البيض يلوح بهم السراب، فصاح بأعلى صوته: يا معشر العرب، هذا جَدُّكم الذي تنتظرون! فهبّ المسلمون إلى سلاحهم يستقبلونه.',s:155,r:'صحيح البخاري'},
 {m:6,k:'p',d:'الإثنين ٨ ربيع الأوّل · ٢٣ سبتمبر ٦٢٢م',q:'نزل ﷺ في قباء، عند بني عمرو بن عوف. وكان من الأنصار من لم يره من قبل. كيف عرفوه من بين الرجلين؟',o:['من ثيابه','حين قام أبو بكر يظلّله بردائه','عرّفهم به الدليل'],a:1,x:'جلس ﷺ صامتًا، وقام أبو بكر يستقبل الناس، فكان من لم يره يحيّي أبا بكر. حتى أصابت الشمسُ النبيَّ ﷺ، فقام أبو بكر يظلّله بردائه… فعرفه الناس.',y:'وكان ﷺ في ذلك اليوم قد أتمّ ثلاثًا وخمسين سنة.',s:[154,155],r:'صحيح البخاري، ورحمة للعالمين'},
 {m:6,h:'أوّل مسجد',x:'أقام ﷺ في قباء أيّامًا، وأسّس مسجد قباء وصلّى فيه، وهو أوّل مسجدٍ أُسّس على التقوى بعد النبوّة.',y:'وأقام عليٌّ في مكّة ثلاثة أيّام يردّ الودائع التي كانت عند النبيّ ﷺ إلى أصحابها، ثم هاجر ماشيًا على قدميه حتى لحق به في قباء.',s:[155,156],r:'ابن هشام، ورحمة للعالمين'},
 {k:'mv',f:6,t:7,d:'الجمعة',h:'من قباء… إلى المدينة',x:'أقام في قباء أربعة أيام، ثم سار يوم الجمعة نحو المدينة.'},
 {m:7,d:'الجمعة',h:'الجمعة الأولى',x:'يوم الجمعة ركب ﷺ وأبو بكر خلفه، وأرسل إلى أخواله بني النجّار فجاؤوا متقلّدين سيوفهم. وأدركته الجمعة في بني سالم بن عوف، فصلّى بهم الجمعة في المسجد الذي في بطن الوادي، وكانوا مئة رجل.',y:'ثم دخل المدينة. ومن ذلك اليوم سُمّيت يثرب: «مدينة الرسول» ﷺ، واختُصر الاسم إلى «المدينة».',st:['١٠٠','رجل في أوّل جمعة'],s:156,r:'صحيح البخاري، وزاد المعاد'},
 {m:7,k:'p',q:'كلّما مرّ بدارٍ من دور الأنصار أمسك أهلها بزمام ناقته: انزل عندنا! بماذا كان يجيبهم؟',o:['«خلّوا سبيلها فإنّها مأمورة»','نزل عند أوّل من دعاه','اختار أقربهم إلى المسجد'],a:0,x:'سارت حتى بركت في موضع المسجد النبويّ اليوم، ثم قامت ومشت قليلًا، ثم رجعت فبركت في مكانها الأوّل، في بني النجّار، أخواله ﷺ.',g:'zimam',s:[156,157],r:'رحمة للعالمين، وزاد المعاد'},
 {m:7,h:'المرء مع رحله',x:'تسابق الناس يدعونه إلى بيوتهم، فبادر أبو أيّوب الأنصاريّ فحمل رحله إلى داره، فقال ﷺ:',hd:'المرء مع رحله',y:'وأخذ أسعد بن زرارة بزمام ناقته فكانت عنده. وبعد أيّام لحقت به زوجته سودة، وابنتاه فاطمة وأمّ كلثوم، وأسامة بن زيد، وأمّ أيمن، وجاء عبد الله بن أبي بكر بأهل أبيه، ومنهم عائشة.',s:157,r:'رحمة للعالمين، وزاد المعاد، وصحيح البخاري'},
 {m:7,h:'حبُّ المدينة',x:'أصابت الحمّى أبا بكر وبلالًا بعد وصولهم، وكان بلال يحنّ في أبياته إلى وادٍ ومياهٍ كان يعرفها. فلمّا أخبرت عائشةُ النبيَّ ﷺ دعا:',hd:'اللهمّ حبّب إلينا المدينة كحبّنا مكّة أو أشدّ حبًّا',y:'ودعا أن يصحّحها الله ويبارك في صاعها ومدّها، وأن ينقل حمّاها إلى الجحفة. وبهذا يختم الكتاب الدور المكّيّ من السيرة.',s:157,r:'صحيح البخاري'},
 {m:7,k:'o',h:'رتّب الرحلة',q:'اضغط المحطّات بترتيبها، من الأولى إلى الأخيرة:',o:['دار الندوة','غار ثور','ذات النطاقين','سراقة','خيمة أمّ معبد','قباء','الجمعة في بني سالم']},
 {m:7,k:'e',h:'من مكّة… إلى المدينة'}];

const PARTS=[[1,'هجرة الصحابة','بدأ الصحابة يهاجرون، ولم يكن الخروج سهلًا:'],
 [6,'مؤامرة قريش','خرج الصحابة إلى المدينة… فماذا فعلت قريش؟'],
 [10,'الخروج من مكّة','قريشٌ على الباب، والإذن بالهجرة قد نزل:'],
 [13,'في غار ثور','خرجا من مكّة قبل الفجر:'],
 [22,'طريق الساحل','هدأ الطلب، وجاء الدليل بالراحلتين:'],
 [31,'قباء','بعد الطريق الطويل على الساحل:'],
 [35,'المدينة','وجاء يوم الجمعة:']];
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="hjparts">${PARTS.map((p,k)=>`<li><b>${ar(k+1)}</b>${p[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="hjbr">${p[2]}</p>`:''};
const css=`.hj .hjgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.hj .hjgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.hj .hjgwh{margin:14px 0 0}
.hj{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#c4486f;--acr:196,72,111}
.hj:focus{outline:none}
.hj .hjtop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.hj .hjx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.hjt{text-align:center;font:700 19px/1.3 "Amiri",serif}
.hjpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.hjpt:empty{display:none}
.hjbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.hjbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.hjparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.hjparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.hjparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.hjbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.hjbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.hjbagb.bump{animation:hjbump .5s}
@keyframes hjbump{40%{transform:scale(1.15)}}
.hjw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.hjmap{position:relative;margin:2px 0}
.hjmap svg{direction:ltr;display:block;width:100%;height:auto;max-height:42vh;margin:0 auto}
.hjmap .rt{fill:none;stroke:var(--k-cdbb9c);stroke-width:2;stroke-dasharray:3 5;stroke-linecap:round}
.hjmap .dn{fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round}
.hjmap .pt{fill:var(--k-f5efe3);stroke:var(--k-b9a687);stroke-width:1.5}.hjmap .pt.on{fill:var(--ac);stroke:var(--ac)}
.hjmap .lb{font:600 11px "Noto Naskh Arabic",serif;fill:var(--k-8a7d68)}
.hjmap .sea{font:500 10px "Noto Naskh Arabic",serif;fill:#9fb3bf}
.hjmap .wv{fill:none;stroke:#bccbd3;stroke-width:1.2;stroke-linecap:round}
.hjmap .me circle{fill:var(--ac)}.hjmap .me .rg{fill:none;stroke:var(--ac);stroke-width:1.5;opacity:.5;transform-box:fill-box;transform-origin:center;animation:hjrg 1.8s infinite}
@keyframes hjrg{from{transform:scale(.6);opacity:.7}to{transform:scale(1.8);opacity:0}}
.hjmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.hjd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.hjd:empty{visibility:hidden}
.hjn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.hjbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.hjbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.hjc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.hjc::-webkit-scrollbar{display:none}
.hjin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.hj .hjc{touch-action:pan-y}.hjin.drag{transition:none}.hjin.snap{transition:transform .2s}
.hjin.fw{animation:hjfw .45s cubic-bezier(.2,.8,.3,1) both}.hjin.bk{animation:hjbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes hjfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes hjbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.hjh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.hjp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.hjp.sm{font-size:16px;color:var(--k-5a4f40)}
.hjnote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.hjv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.hjv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.hjv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.hjv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.hjhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.hjst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.hjst b{font:700 40px/1 "Amiri",serif}.hjst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.hjq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.hj .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.hj .op{margin:0}.hj .op:disabled{cursor:default}
.hj .rev{margin:0}
.hjsrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.hjsrc span{border:0!important}.hjsrc button,.hjsrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.hjsrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.hjsrc small[hidden]{display:none}
.hjg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:hjgin .6s cubic-bezier(.2,.8,.3,1) both}
.hjg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hjg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.hjg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes hjgin{from{opacity:0;transform:scale(.85)}}
.hjord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.hjord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.hjord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.hjord button.bad{animation:shake .4s;border-color:#e08a8a}
.hjord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.hjend{display:grid;gap:10px}.hjend .cta,.hjend .ghost{margin:0}
.hjstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.hjstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.hjstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.hjstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjnav{display:none!important} .hjbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .hj:has(.hjend) .hjbk{display:none}
.hjnav .cta,.hjnav .ghost{margin:0}
.hjnav .ghost{flex:0 0 34%}.hjnav .cta{flex:1}
.hjnav .cta.off{opacity:.35}
.hjnav [hidden],.hjnav[hidden]{display:none!important}
.hjhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.hjhint.sh{animation:shake .4s}.hjhint:empty{display:none}
.hjsheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:hjfade .25s both}
@keyframes hjfade{from{opacity:0}}
.hjsheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:hjup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes hjup{from{transform:translateY(40px)}}
.hjsheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.hjsheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjitems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.hjitem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.hjitem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hjitem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.hjitem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjitem.lk{opacity:.45}.hjitem.lk svg{stroke:var(--k-b9a687)}
.hjsheet .ghost{margin-top:14px}
.hjban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.hjban:active{transform:scale(.98)}
.hjban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hjban span{flex:1}
.hjban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.hjban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hjban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
@media (max-height:640px){.hjmap svg{max-height:36vh}.hjh{font-size:25px}.hjp{font-size:17.5px;line-height:1.85}.hjin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
/* الطريق كلّه منحنًى واحد يمرّ بالمحطّات */
const rpath=n=>P.slice(0,n+1).map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ');
function mapSvg(){return `<svg viewBox="0 0 300 160" aria-hidden="true">
 <path class="wv" d="M30 40q6-4 12 0t12 0M26 76q6-4 12 0t12 0M32 112q6-4 12 0t12 0M28 146q6-4 12 0t12 0"/>
 <text class="sea" x="12" y="94" text-anchor="middle" transform="rotate(-90 12 94)">البحر الأحمر</text>
 <path class="rt" d="${rpath(P.length-1)}"/><path class="dn" d="${rpath(P.length-1)}"/>
 ${P.map((p,i)=>p[2]?`<circle class="pt" data-p="${i}" cx="${p[0]}" cy="${p[1]}" r="4"/>${p[2]?`<text class="lb" x="${i===6?p[0]:p[0]+(i===1?-10:10)}" y="${i===6?p[1]+20:p[1]+4}" text-anchor="${i===6?'middle':i===1?'end':'start'}">${p[2]}</text>`:''}`:'').join('')}
 <g class="me"><circle class="rg" cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="5.5"/></g></svg>`}
function mapRun(box,c){const svg=box.querySelector('.hjmapc svg');if(!svg)return;const dn=svg.querySelector('.dn'),me=svg.querySelector('.me'),T=dn.getTotalLength();
 const at=k=>{let L=0;for(let i=1;i<=k;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L};
 const a=at(c.f),b=at(c.t);dn.style.strokeDasharray=T;
 const put=l=>{dn.style.strokeDashoffset=T-l;const q=dn.getPointAtLength(l);me.setAttribute('transform',`translate(${q.x} ${q.y})`)};
 svg.querySelectorAll('.pt').forEach(e=>e.classList.toggle('on',+e.dataset.p<=c.f));
 put(a);if(matchMedia('(prefers-reduced-motion: reduce)').matches){put(b);svg.querySelectorAll('.pt').forEach(e=>e.classList.toggle('on',+e.dataset.p<=c.t));return}
 const t0=performance.now()+350,D=1700;const step=t=>{if(!svg.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/D)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;put(a+(b-a)*e);
  if(u>=1)svg.querySelectorAll('.pt').forEach(x=>x.classList.toggle('on',+x.dataset.p<=c.t));else requestAnimationFrame(step)};requestAnimationFrame(step)}
const dateAt=i=>{for(let k=i;k>=0;k--)if(SC[k].d)return SC[k].d;return ''};
const aya=v=>`<p class="hjv">${v[3]?'… ':''}${v[2]}${v[4]?' …':''} <span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('hijra',gl(c)):gl(c).map(k=>`<div class="hjg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.hjbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-hjo="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["الأبطح", "الأبطح", "مَسيلُ وادي مكّة", "النهاية لابن الأثير ١/ ١٣٤"], ["التنعيم", "التنعيم", "موضعٌ بمكة في الحِلّ بين مكة وسَرِف، يُحرِم منه المكّيون بالعمرة", "معجم البلدان لياقوت ٢/ ٤٩"], ["على رِسْلك", "على رِسْلك", "تمهَّلْ واتَّئِدْ", "النهاية لابن الأثير ٢/ ٢٢٢"], ["راحلتين", "راحلتين", "بعيرين قويَّين على الأسفار والأحمال", "النهاية لابن الأثير ٢/ ٢٠٩"], ["دار الندوة", "دار الندوة", "دارٌ بمكة كانت قريش تجتمع فيها وتتشاور", "النهاية لابن الأثير ٥/ ٣٧"], ["تسوّر", "تسوّر", "علا الجدارَ", "النهاية لابن الأثير ٢/ ٤٢٠"], ["بُرده", "بُرده", "نوعٌ من الثياب", "مختار الصحاح للرازي، ص٣٢"], ["حفيت", "حفيت", "رقّت قدماه من كثرة المشي", "مختار الصحاح للرازي، ص٧٧"], ["إزاره", "إزاره", "ثوبُه المعروف، وهو المِلْحَفة", "لسان العرب لابن منظور ٤/ ١٦"], ["حِجر", "حِجر", "الحِضْن", "النهاية لابن الأثير ١/ ٣٤٢"], ["الأزلام", "الأزلام", "قِداحٌ كُتب عليها في الجاهلية: افعلْ، لا تفعلْ", "النهاية لابن الأثير ٢/ ٣١١"], ["نطاقها", "نطاقها", "ما تشدّ به المرأة وسطها فوق ثوبها", "النهاية لابن الأثير ٥/ ٧٥"], ["أُطُمٍ", "أُطُم", "بناءٌ مرتفع كالحِصن", "النهاية لابن الأثير ١/ ٥٤"], ["جَدُّكم", "جَدُّكم", "حظُّكم وسعادتكم", "النهاية لابن الأثير ١/ ٢٤٤"], ["الحرّة", "الحرّة", "أرضٌ بظاهر المدينة ذاتُ حجارة سود كثيرة", "النهاية لابن الأثير ١/ ٣٦٥"], ["السراب", "السراب", "ما يُرى نصفَ النهار كأنه ماء", "مختار الصحاح للرازي، ص١٤٥"], ["زمام", "زمام", "ما تُقاد به الناقة", "النهاية لابن الأثير ٢/ ٣١٤"], ["رحله", "رحله", "مسكن الرجل وما يستصحبه من الأثاث", "مختار الصحاح للرازي، ص١٢٠"], ["صاعها ومدّها", "الصاع والمدّ", "مكيالان؛ الصاع يسع أربعة أمداد", "النهاية لابن الأثير ٣/ ٦٠"], ["الجحفة", "الجحفة", "كانت قرية كبيرة على طريق المدينة من مكة، وهي ميقات أهل مصر والشام", "معجم البلدان لياقوت ٢/ ١١١"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.hjp,.hjhd,.hjq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='hjgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="hjp">${c.y}</p>`:''}${c.z?`<p class="hjp sm">${c.z}</p>`:''}${c.n?`<p class="hjnote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="hjh">${c.h}</h3><p class="hjp">${c.x}</p>${c.hd?`<p class="hjhd">«${c.hd}»</p>`:''}${c.st?`<div class="hjst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="hjp sm">تمرّ الرحلة بسبعة أقسام، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;
 if(c.k==='mv')return `${br}<span class="hjk">على الطريق</span><h3 class="hjh">${c.h}</h3><div class="hjmap hjmapc">${mapSvg()}</div><p class="hjp">${c.x}</p>`;
 if(c.k==='p'){const a=ans[i];return `${br}<span class="hjk">توقّع</span><p class="hjq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="hjp">${c.x}</p>${c.hd?`<p class="hjhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="hjh">${c.h}</h3><p class="hjq">${c.q}</p><div class="hjord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-hjord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="hjh">${c.h}</h3><p class="hjp">من ليلة ٢٧ صفر إلى يوم الإثنين ٨ ربيع الأوّل: ثلاث ليالٍ في الغار، ثم طريقٌ طويل على الساحل… حتى قباء، ثم المدينة.</p>
 <div class="hjstats"><div><b>٣</b><span>ليالٍ في غار ثور</span></div><div><b>١٠٠</b><span>ناقة جائزة قريش عن كلّ واحد</span></div><div><b>٤</b><span>أيّام في قباء</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="hjnote">كلّ ما في هذه الرحلة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص١٤٠–١٥٧، بصياغتنا.</p>
 <div class="hjend"><button class="ghost" data-hjbag>افتح حقيبة الهجرة</button><button class="cta" data-hjagain>سافر معها من جديد ↺</button><button class="ghost" data-hjx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.hjhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.hjbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=partAt(cur);ov.querySelector('.hjpt').textContent=k<0?'':ar(k+1)+' · '+PARTS[k][1]}
 ov.querySelector('.hjd').textContent=dateAt(cur);
 ov.querySelector('.hjn').textContent=ar(cur+1)+' / '+ar(SC.length);ov.querySelector('.hjbar i').style.width=((cur+1)/SC.length*100)+'%';
 const box=ov.querySelector('.hjc');box.innerHTML=`<div class="hjin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;if(c.k==='mv')mapRun(box,c);
 if(!c.k)give(c);bagCount();
 const nx=ov.querySelector('.hjnx'),pv=ov.querySelector('.hjpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.hjnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('hijra',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='hjsheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة الهجرة"><h3>حقيبة الهجرة</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من الطريق'}</p>
 <div class="hjitems">${GK.map(k=>/*SHOWALL*/true?`<div class="hjitem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="hjitem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-hjshx>متابعة الطريق</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.hjsheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('hjgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.hjc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.hjsheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='hj';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','طريق الهجرة');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="hjtop"><button class="x hjx" data-hjx aria-label="إغلاق">✕</button><span class="hjt">طريق الهجرة<small class="hjpt"></small></span><button class="hjbagb" data-hjbag aria-label="حقيبة الهجرة">${BAGI}<span></span></button></div>
 <div class="hjw"><div class="hjmeta"><span class="hjd"></span><span class="hjn"></span></div><div class="hjbar"><i></i></div><div class="hjc" aria-live="polite"></div>
 <div class="hjnav"><button class="ghost hjpv" data-hjpv>→ السابق</button><button class="cta hjnx" data-hjnx>التالي ←</button></div><p class="hjhint"></p><button class="hjbk" data-hjx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.hjsheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.hjin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.hjin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.hjsheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,mdrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(mdrag){mdrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.hjsheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;mdrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>mdrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.hjsheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.hjc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.hjgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.hjsheet');
  if(sh){if(t.closest('[data-hjshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-hjx]'))return close();
  if(t.closest('[data-hjbag]'))return sheet();
  if(t.closest('[data-hjnx]'))return go(1);
  if(t.closest('[data-hjpv]'))return go(-1);
  if(t.closest('[data-hjagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-hjsrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-hjo]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.hjo;give(SC[cur]);dir='';draw();const b=ov.querySelector('.hjc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-hjord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.hjord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.hjc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 sub.insertAdjacentHTML('afterend',`<button class="hjban" data-hijra><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 80c18-6 22-26 40-30s26-24 32-36"/><circle cx="14" cy="80" r="4"/><circle cx="86" cy="14" r="4"/><path d="M54 50l-4-6"/></svg><span><b>طريق الهجرة</b><small>${s.done?'وصلتَ المدينة · سافر معها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'من مكّة إلى المدينة، محطّةً محطّة'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-hijra]'))open()});
window.HIJRA={open,SC,G};
})();