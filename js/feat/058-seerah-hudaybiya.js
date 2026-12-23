/*SEERAH-HUDAYBIYA*/(function(){
/* الحديبية: من «الرحيق المختوم» (تجربة)
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت)، ص٢٩٣–٣١٨، بصياغتنا.
   الخرائط رسمٌ توضيحيّ: لا تظهر فيها إلّا أماكن وتحرّكاتٌ يذكرها الكتاب، وفي بطاقات الانتقال وحدها.
   s: الصفحة في المطبوع. pt: أوّل بطاقةٍ في قسم: [الاسم، جملة الربط].
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟].
   الشرح تحت الكلمات المنقّطة من معاجم اللغة، ويُذكر المعجم والمادّة. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqHudaybiya',HOST='bs',BOOK='الرحيق المختوم';
const G={
 hinta:{n:'حبّة الحنطة',w:'«لا يأتيكم من اليمامة حبّة حنطةٍ حتى يأذن فيها رسول الله ﷺ»',s:295,ic:'<path d="M50 88V26"/><path d="M50 30c-10-4-14-12-12-20 8 2 12 10 12 20zM50 30c10-4 14-12 12-20-8 2-12 10-12 20z"/><path d="M50 48c-10-4-14-12-12-20 8 2 12 10 12 20zM50 48c10-4 14-12 12-20-8 2-12 10-12 20z"/><path d="M50 66c-10-4-14-12-12-20 8 2 12 10 12 20zM50 66c10-4 14-12 12-20-8 2-12 10-12 20z"/>'},
 anbar:{n:'ضلع العنبر',w:'نصبه أبو عبيدة، فمرّ تحته أطول رجلٍ على أطول جمل',s:297,ic:'<path d="M18 86C22 44 46 16 84 14"/><path d="M30 86C34 52 54 30 84 26"/><path d="M12 86h24"/>'},
 qilada:{n:'العِقد',w:'رجعت عائشة تلتمسه، فمضى الجيش',s:303,ic:'<path d="M20 22c0 40 14 58 30 58s30-18 30-58"/><circle cx="24" cy="46" r="4"/><circle cx="32" cy="64" r="4"/><circle cx="50" cy="80" r="6"/><circle cx="68" cy="64" r="4"/><circle cx="76" cy="46" r="4"/>'},
 imama:{n:'عمامة ابن عوف',w:'عمّمه بها ﷺ بيده قبل أن يبعثه إلى دومة الجندل',s:306,ic:'<path d="M18 58c0-24 14-38 32-38s32 14 32 38"/><path d="M18 58c10 8 54 8 64 0"/><path d="M22 46c14-6 42-6 56 0M26 34c12-6 36-6 48 0"/><path d="M76 60c4 10 2 20-4 26"/>'},
 hady:{n:'قلادة الهدي',w:'قلّد ﷺ الهدي وأشعره بذي الحليفة، ليعلم الناس أنّه جاء معتمرًا',s:308,ic:'<path d="M26 20c0 26 10 40 24 40s24-14 24-40"/><path d="M50 60v8"/><path d="M38 68h24l-4 18H42z"/>'},
 sahm:{n:'سهم الحديبية',w:'وُضع في الثَّمَد، فما زال يجيش بالماء حتى صدروا عنه',s:309,ic:'<path d="M50 12v58"/><path d="M42 22l8-10 8 10"/><path d="M44 62l6 8 6-8M44 54l6 8 6-8"/><path d="M18 82c10-6 22-6 32 0s22 6 32 0"/><path d="M26 92c8-4 16-4 24 0s16 4 24 0"/>'},
 shajara:{n:'الشجرة',w:'بايعه الصحابة تحتها، فأنزل الله: ﴿لَّقَدۡ رَضِيَ ٱللَّهُ عَنِ ٱلۡمُؤۡمِنِينَ﴾',s:312,ic:'<path d="M50 90V54"/><path d="M50 54c-24 0-34-16-26-30 6-10 18-12 26-4 8-8 20-6 26 4 8 14-2 30-26 30z"/><path d="M50 70l-12-8M50 64l10-8"/>'},
 kitab:{n:'كتاب الصلح',w:'«باسمك اللهمّ… هذا ما صالح عليه محمّد بن عبد الله»',s:313,ic:'<path d="M28 14h36l12 12v60H28z"/><path d="M64 14v12h12"/><path d="M38 40h28M38 52h28M38 64h18"/>'},
 qayd:{n:'قيد أبي جندل',w:'«اصبر واحتسب، فإنّ الله جاعلٌ لك فرجًا ومخرجًا»',s:314,ic:'<circle cx="30" cy="62" r="14"/><circle cx="70" cy="62" r="14"/><path d="M44 62h12"/><path d="M30 48V30M70 48V30"/>'}};
const GK=Object.keys(G);
const SC=[
 {pl:1,h:'الحديبية',x:'رجعت الأحزاب خائبة، وقال ﷺ: «الآن نغزوهم ولا يغزوننا». فأخذت السرايا تخرج من المدينة، وأخذ أعداء المسلمين يتراجعون.',y:'وهذه القصّة من بعد قريظة: من ثُمامة والعنبر، إلى المريسيع وحديث الإفك، إلى الحديبية والصلح الذي سمّاه الله فتحًا مبينًا.',s:[293,294]},
 {pt:['بعد قريظة','كانت أولى السرايا بعد الأحزاب وقريظة إلى نجد:'],d:'المحرّم ٦هـ',h:'ثُمامة بن أُثال',x:'بعث ﷺ محمّد بن مسلمة في ثلاثين راكبًا إلى القُرطاء بنجد، فرجعوا ومعهم ثُمامة بن أُثال الحنفيّ، سيّد بني حنيفة، فربطوه بساريةٍ من سواري المسجد.',y:'فخرج إليه ﷺ فقال: «ما عندك يا ثُمامة؟» فقال: «عندي خيرٌ يا محمّد: إن تقتل تقتل ذا دم، وإن تُنعم تُنعم على شاكر، وإن كنت تريد المال فسَل تُعطَ منه ما شئت».',s:[294,295]},
 {k:'p',q:'فتركه ﷺ، ثم سأله في اليوم التالي فقال مثل ذلك، ثم في الثالث. فماذا أمر ﷺ بعد الثالثة؟',o:['«أبقوه حتى يُفدى»','«أطلقوا ثُمامة»','«خذوه إلى المدينة أسيرًا»'],a:1,x:'فأطلقوه، فذهب إلى نخلٍ قريبٍ من المسجد فاغتسل، ثم جاء فأسلم، وقال:',hd:'والله ما كان على وجه الأرض وجهٌ أبغض إليّ من وجهك، فقد أصبح وجهك أحبّ الوجوه إليّ',s:295},
 {k:'p',g:'hinta',q:'وكان ثُمامة خرج يريد العمرة، فأمره ﷺ أن يعتمر. فلمّا قدم مكّة قالوا: صبوتَ يا ثُمامة! فبماذا أجاب؟',o:['«لا، ما زلتُ على دينكم»','«لا والله، ولكنّي أسلمتُ مع محمّد ﷺ. ولا والله لا يأتيكم من اليمامة حبّة حنطةٍ حتى يأذن فيها رسول الله ﷺ»','«جئتُ أعتمر فقط»'],a:1,x:'وكانت اليمامة ريف مكّة، فلمّا جهدت قريشٌ كتبوا إلى رسول الله ﷺ يسألونه بأرحامهم أن يكتب إلى ثُمامة يُخلّي لهم حَمْل الطعام، ففعل ﷺ.',s:295},
 {k:'mv',d:'٦هـ',h:'إلى بطن غُران',r:['med','ghr','usf'],x:'وخرج ﷺ في مئتين من أصحابه إلى بني لِحيان، الذين غدروا بأصحاب الرجيع، وأظهر أنّه يريد الشام. فلمّا انتهى إلى بطن غُران، حيث أُصيب أصحابه، ترحّم عليهم ودعا لهم.',y:'فهربت لِحيان في رؤوس الجبال، فأقام يومين، ثم سار إلى عُسفان، وبعث عشرة فوارس إلى كُراع الغميم لتسمع بهم قريش، ثم رجع.',s:[295,296]},
 {h:'زينب وأبو العاص',x:'وبعث ﷺ زيد بن حارثة في مئةٍ وسبعين راكبًا إلى العِيص، فأخذوا أموال عيرٍ لقريش، وكان قائدها أبو العاص، ختن رسول الله ﷺ. فأفلت أبو العاص، فأتى زينب فاستجار بها، وسألها أن تطلب من رسول الله ﷺ ردّ أموال العير.',y:'ففعلت، فأشار ﷺ على الناس بردّها من غير أن يُكرههم، فردّوا الصغير والكبير. فرجع أبو العاص إلى مكّة، فأدّى الودائع إلى أهلها، ثم أسلم وهاجر، وردّ عليه ﷺ زينب بالنكاح الأوّل.',s:296},
 {h:'سريّة الخَبَط',x:'وبعث ﷺ أبا عبيدة بن الجرّاح في ثلاثمئة راكبٍ يرصدون عيرًا لقريش، فأصابهم جوعٌ شديد حتى أكلوا الخَبَط، فسُمّي الجيش جيش الخَبَط.',y:'ونحر رجلٌ ثلاث جزائر، ثم ثلاثًا، ثم ثلاثًا، ثم نهاه أبو عبيدة.',s:297},
 {k:'p',g:'anbar',q:'ثم ألقى البحر إليهم دابّةً يقال لها: العنبر، فأكلوا منها نصف شهر. فماذا فعل أبو عبيدة بضلعٍ منها؟',o:['رمى به في البحر','نصبه، ونظر إلى أطول رجلٍ على أطول جمل، فمرّ تحته','حمله إلى المدينة'],a:1,x:'وتزوّدوا من لحمها، فلمّا قدموا ذكروا ذلك للنبيّ ﷺ فقال:',hd:'هو رزقٌ أخرجه الله لكم، فهل معكم من لحمه شيءٌ تُطعمونا؟',y:'فأرسلوا إليه ﷺ منه.',s:297},
 {pt:['المريسيع','ثم بلغه ﷺ أنّ قومًا يجمعون لحربه:'],h:'بنو المصطلق',x:'بلغه ﷺ أنّ رئيس بني المصطلق، الحارث بن أبي ضرار، سار في قومه ومن قدر عليه من العرب يريدون حربه، فبعث بُريدة بن الحُصيب الأسلميّ يتحقّق الخبر، فرجع فأخبره بصحّته.',y:'فندب ﷺ الناس فأسرعوا، وخرج لليلتين خلتا من شعبان، وخرج معه جماعةٌ من المنافقين لم يخرجوا في غزاةٍ قبلها.',s:298},
 {k:'mv',h:'إلى المريسيع',r:['med','mrs'],x:'وكان القوم قد نزلوا على ماءٍ يقال له: المريسيع، من ناحية قُديد إلى الساحل.',y:'فدفع ﷺ راية المهاجرين إلى أبي بكر، وراية الأنصار إلى سعد بن عبادة.',s:298},
 {h:'على الماء',x:'وأغار عليهم ﷺ وهم غافلون، وأنعامهم تُسقى على الماء، فنصر الله المسلمين، وسبوا منهم.',s:298,r:'صحيح البخاري'},
 {k:'p',q:'وكان في السبي جويرية بنت الحارث، سيّد القوم، فوقعت في سهم ثابت بن قيس، فكاتبها. فماذا كان؟',o:['ردّها إلى قومها','أدّى عنها ﷺ كتابتها وتزوّجها، فأعتق المسلمون مئة أهل بيتٍ من بني المصطلق قد أسلموا','بقيت عند ثابت'],a:1,x:'وقالوا:',hd:'أصهار رسول الله ﷺ',s:299},
 {pt:['عند الماء','وبينما المسلمون على ماء المريسيع:'],h:'يا للأنصار!',x:'ازدحم على الماء جهجاه، أجيرٌ لعمر بن الخطّاب، وسنانٌ الجهنيّ، فاختصما. فصرخ الجهنيّ: يا معشر الأنصار! وصرخ جهجاه: يا معشر المهاجرين!',s:302},
 {k:'p',q:'فماذا قال رسول الله ﷺ حين سمع النداءين؟',o:['«أبدعوى الجاهليّة وأنا بين أظهركم؟ دعوها فإنّها مُنتنة»','«انصروا أخاكم»','«اقضوا بينهما»'],a:0,x:'فسمّاها ﷺ دعوى الجاهليّة، وإن كانت باسمَي المهاجرين والأنصار.',s:302},
 {h:'الأعزّ والأذلّ',x:'وبلغ ذلك عبد الله بن أُبيّ بن سلول، فغضب، وكان عنده رهطٌ من قومه، فيهم زيد بن أرقم، وهو غلام، فقال:',hd:'أوَقد فعلوها… أما والله لئن رجعنا إلى المدينة ليُخرجنّ الأعزّ منها الأذلّ',y:'فأخبر زيدٌ عمَّه، فأخبر عمُّه رسول الله ﷺ.',s:302},
 {k:'p',q:'وكان عنده عمر، فقال: مُر عبّاد بن بشرٍ فليقتله. فبماذا أجابه ﷺ؟',o:['«افعل»','«فكيف يا عمر إذا تحدّث الناس أنّ محمّدًا يقتل أصحابه؟ لا، ولكن أذّن بالرحيل»','«دعه حتى نرجع»'],a:1,x:'وذلك في ساعةٍ لم يكن ﷺ يرتحل فيها. فلقيه أُسيد بن حُضير فقال: يا رسول الله، ارفق به، فوالله لقد جاءنا الله بك وإنّ قومه لينظمون له الخرز ليتوّجوه، فإنّه يرى أنّك استلبته مُلكًا.',s:302},
 {h:'مسيرٌ طويل',x:'فمشى ﷺ بالناس يومهم ذلك حتى أمسى، وليلتهم حتى أصبح، وصدر يومهم حتى آذتهم الشمس، ثم نزل بهم، فما إن وجدوا مسّ الأرض حتى وقعوا نيامًا.',y:'وإنّما فعل ذلك ليشغل الناس عن الحديث الذي كان بالأمس.',s:303},
 {k:'p',q:'وحلف ابن أُبيّ ما قال ذلك، فقال بعض الأنصار: لعلّ الغلام أوهم. قال زيد: فأصابني همٌّ لم يصبني مثله قطّ، فجلستُ في بيتي. فماذا كان؟',o:['اعتذر زيد عمّا قال','أنزل الله سورة المنافقين، فبعث ﷺ إلى زيدٍ فقرأها عليه، وقال: «إنّ الله قد صدّقك»','نُسي الأمر'],a:1,x:'فبعث ﷺ إلى زيدٍ فقرأها عليه، وقال: «إنّ الله قد صدّقك». ومنها:',v:[`المنافقون`,8,`يَقُولُونَ لَئِن رَّجَعۡنَآ إِلَى ٱلۡمَدِينَةِ لَيُخۡرِجَنَّ ٱلۡأَعَزُّ مِنۡهَا ٱلۡأَذَلَّۚ وَلِلَّهِ ٱلۡعِزَّةُ وَلِرَسُولِهِۦ وَلِلۡمُؤۡمِنِينَ وَلَٰكِنَّ ٱلۡمُنَٰفِقِينَ لَا يَعۡلَمُونَ`,0,0],s:303},
 {k:'p',q:'ووقف ابن عبد الله بن أُبيّ، واسمه عبد الله وكان رجلًا صالحًا من الصحابة، على باب المدينة، واستلّ سيفه. فماذا قال لأبيه؟',o:['«ادخل يا أبي»','«والله لا تجوز من ههنا حتى يأذن لك رسول الله ﷺ، فإنّه العزيز وأنت الذليل»','«ارجع إلى المريسيع»'],a:1,x:'فلمّا جاء النبيّ ﷺ أذن له، فخلّى سبيله.',s:303},
 {pt:['حديث الإفك','وفي هذه الغزوة كانت قصّة الإفك:'],h:'العِقد',x:'كان ﷺ إذا أراد سفرًا أقرع بين نسائه، فخرجت القرعة لعائشة. فلمّا كانوا في طريق الرجوع خرجت لبعض حاجتها، ففقدت عِقدًا لأختها كانت أعارتها إيّاه، فرجعت تلتمسه.',y:'وجاء الذين يرحلون هودجها فظنّوها فيه، فحملوه ولم يستنكروا خفّته، لأنّها كانت فتيّةً خفيفة، ولأنّ النفر الذين حملوه كانوا جماعة. ثم ساروا.',g:'qilada',s:303},
 {h:'صفوان',x:'فرجعت إلى العسكر، وما فيه داعٍ ولا مجيب، فقعدت في المنزل وظنّت أنّهم سيفقدونها فيرجعون إليها، فغلبتها عيناها فنامت.',y:'فلم تستيقظ إلّا بقول صفوان بن المعطّل: «إنّا لله وإنّا إليه راجعون، زوجة رسول الله ﷺ!». وكان يتأخّر في مؤخّرة الجيش، وكان قد رآها قبل الحجاب.',s:304},
 {k:'p',q:'فماذا صنع صفوان؟',o:['سألها عمّا حدث','أناخ راحلته فركبتها، وما كلّمها كلمةً واحدة، ولم تسمع منه إلّا استرجاعه','ذهب يبحث عن الجيش وتركها'],a:1,x:'ثم سار يقود بها حتى قدم بها الجيش وقد نزلوا في نحر الظهيرة.',y:'فتكلّم أهل الإفك، وكان أكثرَ من أشاعه عبدُ الله بن أُبيّ.',s:304},
 {h:'شهرٌ من الألم',x:'وقدموا المدينة، فاشتكت عائشة شهرًا لا تدري بشيء، إلّا أنّها لم تكن ترى من رسول الله ﷺ اللطف الذي كانت تعرفه. وكان ﷺ ساكتًا، واستلبث الوحي.',y:'ثم خرجت ليلةً مع أمّ مِسطح، فأخبرتها الخبر، فرجعت تبكي، واستأذنت رسول الله ﷺ أن تأتي أبويها.',s:304},
 {h:'صبرٌ جميل',x:'فقال لها ﷺ: «أمّا بعد يا عائشة، فإنّه قد بلغني عنكِ كذا وكذا، فإن كنتِ بريئةً فسيبرّئكِ الله…». فقلص دمعها، وقالت: والله ما أجد لكم مثلًا إلّا قول أبي يوسف:',v:[`يوسف`,18,`فَصَبۡرࣱ جَمِيلࣱۖ وَٱللَّهُ ٱلۡمُسۡتَعَانُ عَلَىٰ مَا تَصِفُونَ`,1,0],y:'ثم تحوّلت فاضطجعت.',s:[304,305]},
 {k:'p',q:'فنزل الوحي ساعتئذٍ، فسُرّي عنه ﷺ وهو يضحك. فما أوّل كلمةٍ تكلّم بها؟',o:['«يا عائشة، أمّا الله فقد برّأكِ»','«قد كفانا الله»','«الحمد لله»'],a:0,x:'فقالت أمّها: قومي إليه. فقالت:',hd:'والله لا أقوم إليه، ولا أحمد إلّا الله',v:[`النور`,11,`إِنَّ ٱلَّذِينَ جَآءُو بِٱلۡإِفۡكِ عُصۡبَةࣱ مِّنكُمۡۚ لَا تَحۡسَبُوهُ شَرࣰّا لَّكُمۖ بَلۡ هُوَ خَيۡرࣱ لَّكُمۡۚ`,0,1],s:305},
 {h:'أعظم بركة',x:'ولمّا انقشعت سحابة الإفك افتُضح ابن أُبيّ، فصار قومه يعاتبونه. فقال ﷺ لعمر: «كيف ترى يا عمر؟ أما والله لو قتلتُه يوم قلتَ لي اقتله لأُرعدت له آنُف، لو أمرتُها اليوم بقتله لقتلته».',hd:'قد والله علمتُ لَأمرُ رسول الله ﷺ أعظمُ بركةً من أمري',s:305},
 {pt:['بعد المريسيع','ثم خرجت سرايا أخرى، لم يكن فيها قتالٌ شديد:'],d:'شعبان ٦هـ',g:'imama',h:'عمامة ابن عوف',x:'بعث ﷺ عبد الرحمن بن عوف إلى بني كلب بدومة الجندل، وأقعده بين يديه، وعمّمه بيده الشريفة.',y:'فمكث فيهم ثلاثة أيّامٍ يدعوهم إلى الإسلام، فأسلم القوم، وتزوّج تُماضر بنت الأصبغ.',s:306},
 {h:'الاعتراف',x:'يقول الكتاب: لم يجرِ في هذه السرايا قتالٌ مرير، وإنّما كانت دوريّات استطلاعٍ وتأديب، وأخذت معنويّات الأعداء تنهار.',y:'ثم ظهر ذلك جليًّا في صلح الحديبية:',hd:'فلم تكن الهدنة إلّا الاعتراف بقوّة الإسلام',s:307},
 {pt:['الرؤيا','ثم رأى ﷺ رؤيا في المدينة:'],d:'ذو القعدة ٦هـ',h:'الرؤيا',x:'أُري ﷺ وهو بالمدينة أنّه دخل هو وأصحابه المسجد الحرام، وأخذ مفتاح الكعبة، وطافوا واعتمروا، وحلق بعضهم وقصّر بعضهم.',y:'فأخبر بذلك أصحابه ففرحوا، وحسبوا أنّهم داخلو مكّة عامهم ذلك. وأخبرهم أنّه معتمر، فتجهّزوا للسفر.',s:308},
 {h:'القصواء',x:'واستنفر ﷺ العرب ومن حوله من أهل البوادي، فأبطأ كثيرٌ منهم. وغسل ثيابه، وركب ناقته القصواء، وخرج يوم الاثنين غرّة ذي القعدة سنة ٦هـ، ومعه زوجه أمّ سلمة.',st:['١٤٠٠','صحابيٍّ تقريبًا'],y:'ولم يخرج معهم بسلاحٍ إلّا سلاح المسافر: السيوف في القُرُب.',s:308},
 {k:'p',g:'hady',q:'فلمّا كان بذي الحليفة، ماذا فعل ﷺ؟',o:['لبس لأمة الحرب','قلّد الهدي وأشعره، وأحرم بالعمرة، ليأمن الناس من حربه','أرسل إلى قريشٍ يستأذنها'],a:1,x:'وبعث بين يديه عينًا له من خزاعة يخبره عن قريش.',s:308},
 {k:'mv',h:'إلى ذي الحليفة',r:['med','dhl','usf'],x:'حتى إذا كان قريبًا من عُسفان أتاه عينه، فأخبره أنّ قريشًا جمعت له الأحابيش وجموعًا، وأنّهم مقاتلوه وصادّوه عن البيت.',s:308},
 {k:'p',q:'فاستشار ﷺ أصحابه، فقال أبو بكر: «الله ورسوله أعلم…». ثم ماذا قال؟',o:['«إنّما جئنا معتمرين، ولم نجئ لقتال أحد، ولكن من حال بيننا وبين البيت قاتلناه»','«نرجع إلى المدينة»','«نُغير عليهم قبل أن يتجهّزوا»'],a:0,x:'فقال ﷺ:',hd:'فرُوحوا',s:309},
 {pt:['الطريق','وكانت قريشٌ قد قرّرت أن تصدّه عن البيت:'],k:'mv',m:'l',h:'خالد بكُراع الغميم',r:['usf','kgm'],ex:['thn','hdb'],x:'نزلت قريشٌ بذي طُوى، وبعثت خالد بن الوليد في مئتي فارسٍ فأقاموا بكُراع الغميم، على الطريق الرئيس الذي يوصل إلى مكّة.',y:'ورأى خالدٌ المسلمين في صلاة الظهر، فعزم أن يُغير عليهم في صلاة العصر، فأنزل الله حكم صلاة الخوف.',s:309},
 {k:'mv',m:'l',h:'ثنيّة المرار',r:['usf','thn','hdb'],ex:['kgm'],x:'وأخذ ﷺ طريقًا وعرًا بين شعاب، ذات اليمين، حتى خرج على ثنيّة المرار، مهبط الحديبية من أسفل مكّة. وترك الطريق الرئيس.',y:'فلمّا رأى خالدٌ الجيش الإسلاميّ قد خالفوا عن طريقه، انطلق يركض نذيرًا لقريش.',s:309},
 {k:'p',q:'فلمّا كان بثنيّة المرار بركت ناقته، فقال الناس: «خلأت القصواء». فماذا قال ﷺ؟',o:['«انزلوا ههنا»','«ما خلأت القصواء، وما ذاك لها بخلُق، ولكن حبسها حابس الفيل»','«دعوها فإنّها مأمورة»'],a:1,x:'ثم قال:',hd:'والذي نفسي بيده، لا يسألوني خطّةً يعظّمون فيها حرمات الله إلّا أعطيتهم إيّاها',y:'ثم زجرها فوثبت.',s:309},
 {k:'p',g:'sahm',q:'ونزل ﷺ بأقصى الحديبية على ثَمَدٍ قليل الماء، فلم يلبث الناس أن نزحوه، فشكوا إليه العطش. فماذا فعل؟',o:['أمرهم بالرحيل إلى ماءٍ آخر','انتزع سهمًا من كنانته، وأمرهم أن يجعلوه فيه','دعا بماءٍ من مكّة'],a:1,x:'فوالله ما زال يجيش لهم بالرِّيّ حتى صدروا عنه.',s:309},
 {pt:['الرسل','ثم جاءت رسل قريشٍ واحدًا بعد واحد:'],h:'بُديل بن ورقاء',x:'جاء بُديل بن ورقاء الخزاعيّ في نفرٍ من خزاعة، وكانت خزاعة عيبة نصح رسول الله ﷺ، فقال: إنّ قريشًا نزلوا أعداد مياه الحديبية، ومعهم العُوذ المطافيل، وهم مقاتلوك وصادّوك عن البيت.',s:310},
 {h:'إنّا لم نجئ لقتال',x:'فقال ﷺ:',hd:'إنّا لم نجئ لقتال أحد، ولكن جئنا معتمرين، وإنّ قريشًا قد نهكتهم الحرب وأضرّت بهم، فإن شاءوا ماددتُهم…',y:'فبلّغ بُديلٌ قريشًا ذلك. ثم بعثوا مِكرز بن حفص، فقال له ﷺ نحوًا ممّا قال لبُديل.',s:310},
 {k:'p',q:'ثم بعثوا الحُليس بن علقمة من كنانة، فقال ﷺ: «إنّ هذا من قومٍ يعظّمون البُدن، فابعثوها». فلمّا رأى الحُليس الهدي، والناس يستقبلونه يلبّون، ماذا قال؟',o:['«سبحان الله، ما ينبغي لهؤلاء أن يُصدّوا عن البيت»','«هذه مكيدة»','«لن يدخلوا مكّة أبدًا»'],a:0,x:'فرجع إلى أصحابه فأخبرهم بما رأى.',s:310},
 {h:'عروة بن مسعود',x:'ثم قام عروة بن مسعود الثقفيّ فقال لقريش: إنّ هذا قد عرض عليكم خطّة رُشدٍ فاقبلوها، ودعوني آته. فأتاه فجعل يكلّمه، وكلّما كلّمه أخذ بلحيته.',y:'والمغيرة بن شعبة قائمٌ عند رأس النبيّ ﷺ، ومعه السيف وعليه المِغفر، فضرب يده بنعل السيف وقال: أخِّر يدك عن لحية رسول الله ﷺ.',s:[310,311]},
 {k:'p',q:'فرجع عروة إلى أصحابه. فماذا قال لهم؟',o:['«محمّدٌ ملكٌ كسائر الملوك»','«والله لقد وفدتُ على الملوك، على قيصر وكسرى والنجاشي، والله ما رأيت ملكًا يعظّمه أصحابه ما يعظّم أصحابُ محمّدٍ محمّدًا»','«لم أرَ منهم شيئًا»'],a:1,x:'«…إذا أمرهم ابتدروا أمره، وإذا توضّأ كادوا يقتتلون على وَضوئه، وإذا تكلّم خفضوا أصواتهم عنده، وما يُحِدّون إليه النظر تعظيمًا له، وإنّه قد عرض عليكم خطّة رُشدٍ فاقبلوها».',s:311},
 {h:'كفّ أيديهم',x:'ونزل سبعون أو ثمانون من شباب قريشٍ الطائشين من جبل التنعيم ليلًا، يريدون أن يتسلّلوا إلى معسكر المسلمين ويُحدثوا حدثًا يُشعل الحرب. فأخذهم محمّد بن مسلمة، قائد الحرس، جميعًا.',y:'فأطلقهم ﷺ وعفا عنهم، رغبةً في الصلح. وفي ذلك نزل:',v:[`الفتح`,24,`وَهُوَ ٱلَّذِي كَفَّ أَيۡدِيَهُمۡ عَنكُمۡ وَأَيۡدِيَكُمۡ عَنۡهُم بِبَطۡنِ مَكَّةَ مِنۢ بَعۡدِ أَنۡ أَظۡفَرَكُمۡ عَلَيۡهِمۡۚ`,0,1],s:311},
 {pt:['بيعة الرضوان','ثم أراد ﷺ أن يبعث رسولًا إلى قريش:'],h:'عثمان سفيرًا',x:'دعا ﷺ عمر ليبعثه إلى قريش، فاعتذر عمر بأنّه ليس له بمكّة من بني كعب أحدٌ يدفع عنه إن أوذي، وأشار بعثمان بن عفّان، فإنّ عشيرته بها.',y:'فبعث ﷺ عثمان وقال: «أخبرهم أنّا لم نأتِ لقتال، وإنّما جئنا عُمّارًا، وادعهم إلى الإسلام». وأمره أن يبشّر المؤمنين والمؤمنات بمكّة بالفتح قريبًا.',s:[311,312]},
 {k:'p',q:'فلقيه أبان بن سعيد فأجاره، وحمله على فرسه إلى مكّة، فبلّغ الرسالة. فعرضت عليه قريشٌ أن يطوف بالبيت. فماذا قال عثمان؟',o:['طاف ثم رجع','أبى أن يطوف حتى يطوف رسول الله ﷺ','قال: أطوف عنه'],a:1,x:'واحتبسته قريشٌ عندها، فطالت غيبته.',s:312},
 {h:'لا نبرح',x:'وشاع أنّ عثمان قد قُتل. فقال ﷺ لمّا بلغته الإشاعة: «لا نبرح حتى نناجز القوم». ثم دعا أصحابه إلى البيعة.',y:'فثاروا إليه يبايعونه على ألّا يفرّوا، وبايعته جماعةٌ على الموت. وأوّل من بايعه أبو سنان الأسديّ، وبايعه سلمة بن الأكوع ثلاث مرّات: في أوّل الناس ووسطهم وآخرهم.',s:312},
 {k:'p',q:'وكان عثمان غائبًا عن البيعة. فماذا صنع ﷺ؟',o:['أخّر بيعته حتى يرجع','وضع يده على يده وقال: «هذه عن عثمان»','بايع عنه عمر'],a:1,x:'فلمّا تمّت البيعة رجع عثمان، فبايعه. ولم يتخلّف عن البيعة إلّا رجلٌ من المنافقين يقال له: جدّ بن قيس.',s:312},
 {g:'shajara',h:'تحت الشجرة',x:'وكانت البيعة تحت شجرة، وكان عمر آخذًا بيده ﷺ، ومعقل بن يسار آخذًا بغصن الشجرة يرفعه عنه.',y:'وهي بيعة الرضوان التي أنزل الله فيها:',v:[`الفتح`,18,`لَّقَدۡ رَضِيَ ٱللَّهُ عَنِ ٱلۡمُؤۡمِنِينَ إِذۡ يُبَايِعُونَكَ تَحۡتَ ٱلشَّجَرَةِ فَعَلِمَ مَا فِي قُلُوبِهِمۡ`,0,1],s:312},
 {pt:['الصلح','وعلمت قريشٌ بالبيعة، فأسرعت إلى الصلح:'],h:'سهيل بن عمرو',x:'بعثت قريشٌ سهيل بن عمرو لعقد الصلح، وأكّدت له ألّا يكون في الصلح إلّا أن يرجع ﷺ عنهم عامه هذا، لئلّا تتحدّث العرب أنّه دخلها عنوة. فلمّا رآه ﷺ قال:',hd:'قد سهُل لكم أمركم، أراد القوم الصلح حين بعثوا هذا الرجل',s:312},
 {h:'البنود',x:'فتمّ الاتّفاق على: أن يرجع ﷺ عامه هذا فلا يدخل مكّة، ويدخلها المسلمون العام القابل فيقيمون بها ثلاثة أيّام، معهم السيوف في القُرُب. ووضع الحرب عشر سنين يأمن فيها الناس.',y:'ومن أحبّ أن يدخل في عقد محمّدٍ دخل فيه، ومن أحبّ أن يدخل في عقد قريشٍ دخل فيه. ومن أتى محمّدًا من قريشٍ من غير إذن وليّه ردّه إليهم، ومن جاء قريشًا ممّن مع محمّدٍ لم يُردّ إليه.',st:['١٠','سنين بلا حرب'],s:[312,313]},
 {k:'p',g:'kitab',q:'ودعا ﷺ عليًّا فأملى عليه: «بسم الله الرحمن الرحيم». فقال سهيل: أمّا الرحمن فوالله لا ندري ما هو. فماذا كُتب؟',o:['«بسم الله الرحمن الرحيم» كما هي','«باسمك اللهمّ»','لم يُكتب شيء'],a:1,x:'ثم أملى: «هذا ما صالح عليه محمّدٌ رسول الله». فقال سهيل: لو نعلم أنّك رسول الله ما صددناك عن البيت، ولكن اكتب: محمّد بن عبد الله. فقال ﷺ: «إنّي رسول الله وإن كذّبتموني».',y:'وأمر عليًّا أن يمحو «رسول الله»، فأبى عليٌّ أن يمحوه، فمحاه ﷺ بيده.',s:313},
 {h:'خزاعة وبكر',x:'ودخلت خزاعة في عهد رسول الله ﷺ، وكانت حليف بني هاشم منذ عهد عبد المطّلب، ودخلت بنو بكرٍ في عهد قريش.',s:313},
 {k:'p',g:'qayd',q:'وبينما الكتاب يُكتب جاء أبو جندل بن سهيلٍ يرسف في قيوده، قد خرج من أسفل مكّة، فقال سهيل: هذا أوّل ما أقاضيك عليه أن تردّه. فقال ﷺ: «إنّا لم نقضِ الكتاب بعد». فماذا قال سهيل؟',o:['«خذه، هو لك»','«إذن والله لا أصالحك على شيءٍ أبدًا»','«نؤخّره حتى نتمّ الكتاب»'],a:1,x:'فقال أبو جندل: يا معشر المسلمين، أأُردّ إلى المشركين يفتنوني في ديني؟ فقال ﷺ:',hd:'يا أبا جندل، اصبر واحتسب، فإنّ الله جاعلٌ لك ولمن معك من المستضعفين فرجًا ومخرجًا. إنّا قد عقدنا بيننا وبين القوم صلحًا… وأعطونا عهد الله، فلا نغدر بهم',s:[313,314]},
 {pt:['فتحٌ مبين','ثم تحلّل ﷺ من عمرته:'],k:'p',q:'قال ﷺ لأصحابه: «قوموا فانحروا». فما قام منهم رجل، حتى قالها ثلاث مرّات. فدخل على أمّ سلمة. فبماذا أشارت عليه؟',o:['أن يعيد عليهم الأمر','«اخرج، ثم لا تكلّم أحدًا منهم كلمةً حتى تنحر بُدنك، وتدعو حالقك فيحلقك»','أن يتركهم'],a:1,x:'فخرج ففعل، فلمّا رأوا ذلك قاموا فنحروا، وجعل بعضهم يحلق بعضًا، حتى كاد بعضهم يقتل بعضًا غمًّا.',y:'ودعا ﷺ للمحلّقين ثلاثًا، وللمقصّرين مرّة.',s:314},
 {h:'المهاجرات',x:'ثم جاءت نسوةٌ مؤمنات، فسأل أولياؤهنّ أن يردّوهنّ بالعهد، فأبى ﷺ، لأنّ الكتاب كان فيه: «لا يأتيك منّا رجل…» فلم تدخل النساء في العقد.',y:'وأنزل الله في ذلك:',v:[`الممتحنة`,10,`يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓاْ إِذَا جَآءَكُمُ ٱلۡمُؤۡمِنَٰتُ مُهَٰجِرَٰتࣲ فَٱمۡتَحِنُوهُنَّۖ ٱللَّهُ أَعۡلَمُ بِإِيمَٰنِهِنَّۖ فَإِنۡ عَلِمۡتُمُوهُنَّ مُؤۡمِنَٰتࣲ فَلَا تَرۡجِعُوهُنَّ إِلَى ٱلۡكُفَّارِۖ`,0,1],s:314},
 {h:'لماذا رضوا؟',x:'يقول الكتاب: كان هذا الصلح فتحًا عظيمًا للمسلمين. فقريشٌ لم تكن تعترف بالمسلمين، فلمّا صالحتهم اعترفت بقوّتهم. وبالبند الثالث تنازلت عن صدارتها الدينيّة، فلا يهمّها إلّا نفسها.',y:'وقد كان المسلمون قبل الصلح لا يزيدون على ثلاثة آلاف، فلمّا خرجوا لفتح مكّة بعد سنتين كانوا عشرة آلاف.',st:['٣٠٠٠ ← ١٠٬٠٠٠','في سنتين'],s:315},
 {h:'البند الرابع',x:'ويرى الكتاب أنّ البند الرابع، ردَّ من جاء من قريشٍ مسلمًا، أمرٌ هيّن؛ فالمسلم لا يفرّ من الله ورسوله. وقد قال ﷺ:',hd:'إنّه من ذهب منّا إليهم فأبعده الله، ومن جاءنا منهم سيجعل الله له فرجًا ومخرجًا',s:316},
 {k:'p',q:'وحزن المسلمون لهذه البنود، فأتى عمر رسول الله ﷺ فقال: ألسنا على حقٍّ وهم على باطل؟ قال: «بلى». قال: ففيم نعطي الدنيّة في ديننا؟ فبماذا أجابه ﷺ؟',o:['«يا ابن الخطّاب، إنّي رسول الله، ولستُ أعصيه، وهو ناصري، ولن يضيّعني أبدًا»','«إنّما فعلتُ ذلك لضعفنا»','سكت ولم يُجبه'],a:0,x:'قال: أوَليس كنتَ تحدّثنا أنّا سنأتي البيت فنطوف به؟ قال: «بلى، فأخبرتُك أنّا نأتيه العام؟» قال: لا. قال: «فإنّك آتيه ومطّوّفٌ به».',s:[316,317]},
 {h:'جواب أبي بكر',x:'ثم انطلق عمر إلى أبي بكرٍ فقال له مثل ما قال لرسول الله ﷺ، فردّ عليه أبو بكرٍ كما ردّ عليه رسول الله ﷺ سواءً، وزاد:',hd:'فاستمسك بغرزه حتى تموت، فوالله إنّه لعلى الحقّ',s:317},
 {k:'p',q:'ثم نزل: ﴿إِنَّا فَتَحۡنَا لَكَ فَتۡحࣰا مُّبِينࣰا﴾، فأرسل ﷺ إلى عمر فأقرأه إيّاها. فقال: يا رسول الله، أوَفتحٌ هو؟ فماذا قال ﷺ؟',o:['«نعم»','«سيكون»','«الله أعلم»'],a:0,v:[`الفتح`,1,`إِنَّا فَتَحۡنَا لَكَ فَتۡحࣰا مُّبِينࣰا`,0,0],x:'فطابت نفسه ورجع. ثم ندم عمر على ما فرط منه ندمًا شديدًا، قال: فعملتُ لذلك أعمالًا، ما زلتُ أتصدّق وأصوم وأصلّي وأُعتق من الذي صنعتُ يومئذ، حتى رجوتُ أن يكون خيرًا.',s:317},
 {h:'أبو بصير',x:'ثم انفلت أبو بصيرٍ من مكّة إلى المدينة، فأرسلت قريشٌ في طلبه رجلين، فدفعه ﷺ إليهما، وفاءً بالعهد. فلمّا بلغوا ذا الحليفة نجا منهما، ورجع إلى المدينة فقال: يا نبيّ الله، قد والله أوفى الله ذمّتك، قد رددتني إليهم ثم أنجاني الله منهم.',y:'فقال ﷺ: «ويلُ أمّه مِسعَرُ حربٍ لو كان له أحد». فعرف أنّه سيردّه إليهم، فخرج حتى أتى سِيف البحر.',s:[317,318]},
 {k:'mv',h:'إلى سِيف البحر',r:['med','dhl','sif'],x:'وانفلت أبو جندلٍ فلحق بأبي بصير، وجعل لا يخرج من قريشٍ رجلٌ قد أسلم إلّا لحق بهم، حتى اجتمعت منهم عصابة، فجعلوا يعترضون عِير قريشٍ إلى الشام.',y:'فأرسلت قريشٌ إلى النبيّ ﷺ تناشده الله والرحم لمّا أرسل إليهم، فمن أتاه فهو آمن. فأرسل إليهم ﷺ، فقدموا المدينة.',s:318},
 {h:'أفلاذ كبدها',x:'وفي أوائل سنة ٧هـ أسلم عمرو بن العاص، وخالد بن الوليد، وعثمان بن طلحة. فقال ﷺ:',hd:'إنّ مكّة قد ألقت إلينا أفلاذ كبدها',y:'وبهذا انتهت مرحلةٌ من الكفاح الدامي، وبدأ طورٌ جديد.',s:318},
 {k:'o',h:'رتّب الطريق إلى الحديبية',q:'اضغطها بترتيبها، كما جاءت في الكتاب:',o:['ضلع العنبر','«دعوها فإنّها مُنتنة»','صبرٌ جميل','«حبسها حابس الفيل»','«هذه عن عثمان»','«باسمك اللهمّ»']},
 {k:'e',h:'الحديبية'}];

/* أجزاء القصّة: أجزاءٌ مرقّمة، يضمّ كلٌّ منها أقسامًا متتالية؛ وقبل كلّ جزءٍ بطاقةٌ تقول أين نحن. */
const CH=[[0, "بعد قريظة", "انتهت الأحزاب وقريظة… وصار المسلمون يخرجون في سرايا.", "<path d=\"M12 44V6\"/><path d=\"M12 8h24l-6 8 6 8H12\"/>"], [1, "غزوة المريسيع", "خرجت السرايا إلى نجد وما حولها… ثم جاء خبرٌ عن قومٍ يجمعون للحرب.", "<path d=\"M24 6c8 12 14 19 14 26a14 14 0 0 1-28 0c0-7 6-14 14-26z\"/>"], [3, "حديث الإفك", "انتصر المسلمون في المريسيع… لكنّ المنافقين أثاروا فتنةً عند الماء.", "<path d=\"M8 10c0 16 8 26 16 26s16-10 16-26\"/><circle cx=\"24\" cy=\"40\" r=\"4\"/><circle cx=\"14\" cy=\"30\" r=\"2\"/><circle cx=\"34\" cy=\"30\" r=\"2\"/>"], [5, "الطريق إلى مكّة", "برّأ الله عائشة رضي الله عنها، وخرجت سرايا أخرى… ثم جاءت رؤيا.", "<path d=\"M10 16l14-6 14 6v22l-14 6-14-6z\"/><path d=\"M10 16l14 6 14-6M24 22v22M10 24l14 6 14-6\"/>"], [8, "البيعة والصلح", "منعت قريشٌ المسلمين من مكّة، وتتابعت رسلها… فكيف انتهى الأمر؟", "<path d=\"M24 44V26\"/><circle cx=\"24\" cy=\"17\" r=\"11\"/><path d=\"M18 44h12\"/>"]];
const INS=[];{const pts=SC.map((c,i)=>c.pt?i:-1).filter(i=>i>=0);const at=CH.map(c=>pts[c[0]]);
 for(let k=CH.length-1;k>=0;k--)SC.splice(at[k],0,{k:'ch',ci:k});at.forEach(a=>INS.push(a))}
/* من حُفظ موضعه قبل إضافة بطاقات الأجزاء: نُزيحه بعددها */
try{const o=JSON.parse(localStorage.getItem(KEY))||{};if(o.i!=null&&!o.ch){o.i+=INS.filter(a=>a<=o.i).length;o.ch=1;localStorage.setItem(KEY,JSON.stringify(o))}else if(!o.ch){o.ch=1;localStorage.setItem(KEY,JSON.stringify(o))}}catch(e){}
const CHI=SC.map((c,i)=>c.k==='ch'?i:-1).filter(i=>i>=0);
const chAt=i=>{if(i<CHI[0]||i>=SC.length-2)return -1;let r=-1;CHI.forEach((a,k)=>{if(i>=a)r=k});return r};
const chEnd=k=>k+1<CHI.length?CHI[k+1]:SC.length-2;
const CHN=CH.map((c,k)=>{const a=CHI[k],b=chEnd(k);return SC.slice(a,b).filter(x=>x.pt).map(x=>x.pt[0])});
const chIcon=(k,cl)=>`<svg class="${cl}" viewBox="0 0 48 48" aria-hidden="true">${CH[k][3]}</svg>`;
const chDots=k=>`<div class="hbdots">${CH.map((_,j)=>`<i class="${j<k?'on':j===k?'cur':''}"></i>`).join('')}</div>`;
const chCard=k=>`<div class="hbch">${chIcon(k,'hbchi')}<span class="hbchn">الجزء ${ar(k+1)} من ${ar(CH.length)}</span><h3 class="hbh">${CH[k][1]}</h3>${chDots(k)}<p class="hbp sm">${CH[k][2]}</p><p class="hbnote">في هذا الجزء: ${CHN[k].join(' · ')}</p></div>`;
const PARTS=SC.map((c,i)=>c.pt?[i,c.pt[0],c.pt[1]]:null).filter(Boolean);
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="hbparts">${CH.map((c,k)=>`<li><b>${ar(k+1)}</b>${chIcon(k,'hbpi')}${c[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="hbbr">${p[2]}</p>`:''};
const css=`.hb .hbgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.hb .hbgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.hb .hbgwh{margin:14px 0 0}
.hb{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#5e4f99;--acr:94,79,153}
.hb:focus{outline:none}
.hb .hbtop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.hb .hbx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.hbt{text-align:center;font:700 19px/1.3 "Amiri",serif}
.hbpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.hbpt:empty{display:none}
.hbbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.hbbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.hbparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.hbparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.hbparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.hbbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.hbbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.hbbagb.bump{animation:hbbump .5s}
@keyframes hbbump{40%{transform:scale(1.15)}}
.hbw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.hbmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.hbd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.hbd:empty{visibility:hidden}
.hbseg{display:flex;gap:4px;margin:6px 0 0}.hbseg i{flex:1;height:4px;border-radius:3px;background:var(--k-e2d8c4);overflow:hidden}.hbseg i.cur{background:rgba(var(--acr),.22)}.hbseg b{display:block;height:100%;width:0;background:var(--ac);border-radius:3px;transition:width .4s}
.hbpti{width:14px;height:14px;vertical-align:-2px;margin-inline-end:4px;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.hbch{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.hbchi{width:76px;height:76px;padding:16px;border-radius:50%;background:rgba(var(--acr),.08);border:1px solid rgba(var(--acr),.3);fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.hbchn{font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.hbch .hbh{font-size:31px}
.hbdots{display:flex;gap:7px;justify-content:center}.hbdots i{width:8px;height:8px;border-radius:50%;background:var(--k-e2d8c4)}.hbdots i.on{background:rgba(var(--acr),.55)}.hbdots i.cur{width:22px;border-radius:4px;background:var(--ac)}
.hbpi{width:20px;height:20px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hbn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.hbbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.hbbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.hbc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.hbc::-webkit-scrollbar{display:none}
.hbin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.hb .hbc{touch-action:pan-y}.hbin.drag{transition:none}.hbin.snap{transition:transform .2s}
.hbin.fw{animation:hbfw .45s cubic-bezier(.2,.8,.3,1) both}.hbin.bk{animation:hbbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes hbfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes hbbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.hbh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.hbp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.hbp.sm{font-size:16px;color:var(--k-5a4f40)}
.hbnote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.hbv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.hbv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.hbv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.hbv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.hbhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.hbst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.hbst b{font:700 40px/1 "Amiri",serif}.hbst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.hbq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.hb .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.hb .op{margin:0}.hb .op:disabled{cursor:default}
.hb .rev{margin:0}
.hbsrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.hbsrc span{border:0!important}.hbsrc button,.hbsrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.hbsrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.hbsrc small[hidden]{display:none}
.hbg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:hbgin .6s cubic-bezier(.2,.8,.3,1) both}
.hbg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hbg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.hbg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes hbgin{from{opacity:0;transform:scale(.85)}}
.hbord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.hbord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.hbord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.hbord button.bad{animation:shake .4s;border-color:#e08a8a}
.hbord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.hbend{display:grid;gap:10px}.hbend .cta,.hbend .ghost{margin:0}
.hbstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.hbstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.hbstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.hbstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbnav{display:none!important} .hbbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .hb:has(.hbend) .hbbk{display:none}
.hbnav .cta,.hbnav .ghost{margin:0}
.hbnav .ghost{flex:0 0 34%}.hbnav .cta{flex:1}
.hbnav .cta.off{opacity:.35}
.hbnav [hidden],.hbnav[hidden]{display:none!important}
.hbhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.hbhint.sh{animation:shake .4s}.hbhint:empty{display:none}
.hbsheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:hbfade .25s both}
@keyframes hbfade{from{opacity:0}}
.hbsheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:hbup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes hbup{from{transform:translateY(40px)}}
.hbsheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.hbsheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbitems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.hbitem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.hbitem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hbitem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.hbitem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbitem.lk{opacity:.45}.hbitem.lk svg{stroke:var(--k-b9a687)}
.hbsheet .ghost{margin-top:14px}
.hbban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.hbban:active{transform:scale(.98)}
.hbban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.hbban span{flex:1}
.hbban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.hbban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hbban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
.hbmap{position:relative;margin:2px 0}
.hbmap svg{direction:ltr;display:block;width:100%;height:auto;max-height:40vh;margin:0 auto}
.hbmap .rt{fill:none;stroke:var(--k-cdbb9c);stroke-width:2;stroke-dasharray:3 5;stroke-linecap:round;stroke-linejoin:round}
.hbmap .dn{fill:none;stroke:var(--ac);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.hbmap .pt{fill:var(--k-f5efe3);stroke:var(--k-b9a687);stroke-width:1.5}.hbmap .pt.on{fill:var(--ac);stroke:var(--ac)}.hbmap .pt.an{fill:var(--k-e8dfcd);stroke:var(--k-c9b99c)}
.hbmap .lb{font:600 11px "Noto Naskh Arabic",serif;fill:var(--k-6f6352)}.hbmap .lb.an{fill:var(--k-a89b84);font-weight:500}
.hbmap .mt{fill:#ece3d2;stroke:var(--k-cdbb9c);stroke-width:1.5;stroke-linejoin:round}.hbmap .mtl{font:600 10px "Noto Naskh Arabic",serif;fill:#a08c6c}
.hbmap .sea{font:500 10px "Noto Naskh Arabic",serif;fill:#9fb3bf}
.hbmap .wv{fill:none;stroke:#bccbd3;stroke-width:1.2;stroke-linecap:round}
.hbmap .me circle{fill:var(--ac)}.hbmap .me .rg{fill:none;stroke:var(--ac);stroke-width:1.5;opacity:.5;transform-box:fill-box;transform-origin:center;animation:hbrg 1.8s infinite}
@keyframes hbrg{0%{transform:scale(.6);opacity:.7}100%{transform:scale(1.6);opacity:0}}
@media (max-height:640px){.hbh{font-size:25px}.hbp{font-size:17.5px;line-height:1.85}.hbin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
const P={med:[262,28,'المدينة',-8,4,'end'],mak:[252,146,'مكّة',-8,4,'end'],dhl:[236,50,'ذو الحليفة',-8,-6,'end'],mrs:[120,120,'المريسيع',0,16,'middle'],ghr:[168,110,'غُران',-8,4,'end'],usf:[200,128,'عُسفان',-8,4,'end'],sif:[48,70,'سِيف البحر',0,18,'middle']};
const PL={mak:[250,140,'مكّة',-8,4,'end'],usf:[60,28,'عُسفان',8,4,'start'],kgm:[160,70,'كُراع الغميم',8,4,'start'],thn:[76,104,'ثنيّة المرار',-8,4,'end'],hdb:[136,140,'الحديبية',0,16,'middle']};
const PT=c=>c.m==='l'?PL:P;
function mapSvg(c){const L=c.m==='l',PP=PT(c),R=c.r,ks=[...new Set((L?['mak']:['med','mak']).concat(c.ex||[],R))],d='M'+R.map(k=>PP[k][0]+' '+PP[k][1]).join(' L');
 return `<svg viewBox="0 0 300 160" aria-hidden="true">
 ${L?``:`<path class="wv" d="M14 40q6-4 12 0t12 0M10 76q6-4 12 0t12 0M16 112q6-4 12 0t12 0M12 146q6-4 12 0t12 0"/>
 <text class="sea" x="8" y="94" text-anchor="middle" transform="rotate(-90 8 94)">البحر الأحمر</text>`}
 <path class="rt" d="${d}"/><path class="dn" d="${d}"/>
 ${ks.map(k=>{const p=PP[k],i=R.indexOf(k);return `${p[2]||i<0?`<circle class="pt${i<0?' an':''}" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="${i<0?3:4}"/>`:''}${p[2]?`<text class="lb${i<0?' an':''}" x="${p[0]+p[3]}" y="${p[1]+p[4]}" text-anchor="${p[5]}">${p[2]}</text>`:''}`}).join('')}
 <g class="me"><circle class="rg" cx="0" cy="0" r="9"/><circle cx="0" cy="0" r="5.5"/></g></svg>`}
function mapRun(box,c){const svg=box.querySelector('.hbmap svg');if(!svg)return;const dn=svg.querySelector('.dn'),me=svg.querySelector('.me'),T=dn.getTotalLength(),R=c.r,PP=PT(c);
 const cum=[0];for(let i=1;i<R.length;i++)cum.push(cum[i-1]+Math.hypot(PP[R[i]][0]-PP[R[i-1]][0],PP[R[i]][1]-PP[R[i-1]][1]));const sc=T/(cum[cum.length-1]||1);
 dn.style.strokeDasharray=T;
 const put=l=>{dn.style.strokeDashoffset=T-l;const q=dn.getPointAtLength(l);me.setAttribute('transform',`translate(${q.x} ${q.y})`);svg.querySelectorAll('.pt').forEach(e=>{const i=+e.dataset.i;if(i>=0)e.classList.toggle('on',cum[i]*sc<=l+0.5)})};
 put(0);if(matchMedia('(prefers-reduced-motion: reduce)').matches){put(T);return}
 const t0=performance.now()+350,D=Math.min(2600,1300+R.length*300);const step=t=>{if(!svg.isConnected)return;const u=Math.min(1,Math.max(0,(t-t0)/D)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;put(T*e);if(u<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
const dateAt=i=>SC[i].d||'';
const aya=v=>`<p class="hbv">${v[3]?'…&nbsp;':''}${v[2]}${v[4]?'&nbsp;…':''}&nbsp;<span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('hudaybiya',gl(c)):gl(c).map(k=>`<div class="hbg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.hbbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-hbo="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["الخَبَط", "الخَبَط", "ما خُبط بالعصيّ ونُفض من ورق الشجر، تأكله الإبل", "لسان العرب لابن منظور، مادّة (خبط)"], ["ختن", "الخَتَن", "كلّ من كان من قِبَل المرأة، كالأب والأخ. وعند العامّة: خَتَن الرجل زوج ابنته", "النهاية لابن الأثير، مادّة (ختن)"], ["هودجها", "الهَودج", "مركبٌ من مراكب النساء", "لسان العرب لابن منظور، مادّة (هدج)"], ["استلبث", "استلبث", "أبطأ وتأخّر", "النهاية لابن الأثير، مادّة (لبث)"], ["القُرُب", "القِراب", "شبه الجِراب، يطرح فيه الراكب سيفه بغمده", "النهاية لابن الأثير، مادّة (قرب)"], ["الأحابيش", "الأحابيش", "حلفاء قريش من القبائل", "النهاية لابن الأثير، مادّة (حبش)"], ["خلأت", "خلأت الناقة", "بركت وحرنت من غير علّة", "النهاية لابن الأثير، مادّة (خلأ)"], ["ثَمَدٍ", "الثَّمَد", "الماء القليل", "النهاية لابن الأثير، مادّة (ثمد)"], ["كنانته", "الكِنانة", "جعبة السهام", "النهاية لابن الأثير، مادّة (كنن)"], ["يجيش", "يجيش", "يفور ماؤه ويرتفع", "النهاية لابن الأثير، مادّة (جيش)"], ["عيبة", "العَيبة", "وعاءٌ تُحفظ فيه الثياب، ثم قيل لموضع السرّ والأمانة: عيبة", "النهاية لابن الأثير، مادّة (عيب)"], ["العُوذ المطافيل", "العُوذ المطافيل", "العُوذ: النوق حديثات النِّتاج، والمطافيل: التي معها أطفالها. يريد أنّهم خرجوا بذوات الألبان ليتزوّدوا بألبانها، ولا يرجعوا حتى يمنعوه", "النهاية لابن الأثير، مادّة (عوذ)"], ["نهكتهم", "نهكتهم الحرب", "أضرّت بهم وأثّرت فيهم", "النهاية لابن الأثير، مادّة (نهك)"], ["البُدن", "البَدَنة", "تقع على الجمل والناقة والبقرة، وهي بالإبل أشبه، وسُمّيت بدنةً لعظمها وسمنها", "النهاية لابن الأثير، مادّة (بدن)"], ["المِغفر", "المِغفر", "ما يلبسه الدارع على رأسه من الزَّرد ونحوه", "النهاية لابن الأثير، مادّة (غفر)"], ["يُحِدّون", "أحدّ النظر", "حدّق فيه وأدامه", "لسان العرب لابن منظور، مادّة (حدد)"], ["يرسف", "الرَّسْف", "مشي المقيَّد، يتحامل برجله مع القيد", "النهاية لابن الأثير، مادّة (رسف)"], ["الدنيّة", "الدنيّة", "الخصلة المذمومة", "النهاية لابن الأثير، مادّة (دنأ)"], ["بغرزه", "الغَرز", "رِكاب كور الجمل إذا كان من جلدٍ أو خشب. واستمسك بغرزه: اتّبع قوله وفعله ولا تخالفه", "النهاية لابن الأثير، مادّة (غرز)"], ["مِسعَرُ حربٍ", "مِسعَر حرب", "المِسعر: ما تُحمى به النار من حديدٍ أو خشب. يصفه بالمبالغة في الحرب والنجدة", "النهاية لابن الأثير، مادّة (سعر)"], ["سِيف", "السِّيف", "ساحل البحر", "النهاية لابن الأثير، مادّة (سيف)"], ["أفلاذ", "أفلاذ كبدها", "الأفلاذ: القِطَع، أراد صميم قريشٍ ولُبابها وأشرافها", "النهاية لابن الأثير، مادّة (فلذ)"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.hbp,.hbhd,.hbq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='hbgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="hbp">${c.y}</p>`:''}${c.z?`<p class="hbp sm">${c.z}</p>`:''}${c.n?`<p class="hbnote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="hbh">${c.h}</h3><p class="hbp">${c.x}</p>${c.hd?`<p class="hbhd">«${c.hd}»</p>`:''}${c.st?`<div class="hbst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="hbp sm">تمرّ القصّة بخمسة أجزاء، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;

 if(c.k==='ch')return chCard(c.ci);
 if(c.k==='mv')return `${br}<span class="hbk">${c.t||'على الطريق'}</span><h3 class="hbh">${c.h}</h3><div class="hbmap">${mapSvg(c)}</div><p class="hbp">${c.x}</p>${c.y?`<p class="hbp sm">${c.y}</p>`:''}`;
 if(c.k==='p'){const a=ans[i];return `${br}<span class="hbk">توقّع</span><p class="hbq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="hbp">${c.x}</p>${c.hd?`<p class="hbhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="hbh">${c.h}</h3><p class="hbq">${c.q}</p><div class="hbord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-hbord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="hbh">${c.h}</h3><p class="hbp">من بعد قريظة إلى صلح الحديبية: خرج النبيّ ﷺ معتمرًا فصدّته قريش، فبايعه أصحابه تحت الشجرة، ثم كان الصلح الذي سمّاه الله فتحًا مبينًا.</p>
 <div class="hbstats"><div><b>١٤٠٠</b><span>مع النبيّ ﷺ في الحديبية</span></div><div><b>١٠</b><span>سنين بلا حرب</span></div><div><b>١٠٬٠٠٠</b><span>في فتح مكّة</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="hbnote">كلّ ما في هذه القصّة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص٢٩٣–٣١٨، بصياغتنا.</p>
 <div class="hbend"><button class="ghost" data-hbbag>افتح حقيبة الحديبية</button><button class="cta" data-hbagain>اقرأها من جديد ↺</button><button class="ghost" data-hbx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.hbhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.hbbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=chAt(cur);ov.querySelector('.hbpt').innerHTML=k<0?'':`${chIcon(k,'hbpti')}الجزء ${ar(k+1)} من ${ar(CH.length)} · ${CH[k][1]}`;ov.querySelectorAll('.hbseg i').forEach((el,j)=>{const a=CHI[j],b=chEnd(j);el.firstChild.style.width=(cur>=b||k<0&&cur>=SC.length-2?100:cur<a?0:(cur-a+1)/(b-a)*100)+'%';el.classList.toggle('cur',j===k)});ov.querySelector('.hbn').textContent=k<0?'':ar(cur-CHI[k]+1)+' من '+ar(chEnd(k)-CHI[k])}
 ov.querySelector('.hbd').textContent=dateAt(cur);

 const box=ov.querySelector('.hbc');box.innerHTML=`<div class="hbin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;
 if(!c.k)give(c);if(c.k==='mv')mapRun(box,c);bagCount();
 const nx=ov.querySelector('.hbnx'),pv=ov.querySelector('.hbpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.hbnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('hudaybiya',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='hbsheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة الحديبية"><h3>حقيبة الحديبية</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من الطريق إلى الحديبية'}</p>
 <div class="hbitems">${GK.map(k=>/*SHOWALL*/true?`<div class="hbitem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="hbitem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-hbshx>متابعة القراءة</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.hbsheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('hbgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.hbc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.hbsheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='hb';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','الحديبية');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="hbtop"><button class="x hbx" data-hbx aria-label="إغلاق">✕</button><span class="hbt">الحديبية<small class="hbpt"></small></span><button class="hbbagb" data-hbbag aria-label="حقيبة الحديبية">${BAGI}<span></span></button></div>
 <div class="hbw"><div class="hbmeta"><span class="hbd"></span><span class="hbn"></span></div><div class="hbseg">${CH.map(()=>'<i><b></b></i>').join('')}</div><div class="hbc" aria-live="polite"></div>
 <div class="hbnav"><button class="ghost hbpv" data-hbpv>→ السابق</button><button class="cta hbnx" data-hbnx>التالي ←</button></div><p class="hbhint"></p><button class="hbbk" data-hbx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.hbsheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.hbin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.hbin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.hbsheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,hbrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(hbrag){hbrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.hbsheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;hbrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>hbrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.hbsheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.hbc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.hbgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.hbsheet');
  if(sh){if(t.closest('[data-hbshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-hbx]'))return close();
  if(t.closest('[data-hbbag]'))return sheet();
  if(t.closest('[data-hbnx]'))return go(1);
  if(t.closest('[data-hbpv]'))return go(-1);
  if(t.closest('[data-hbagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-hbsrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-hbo]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.hbo;give(SC[cur]);dir='';draw();const b=ov.querySelector('.hbc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-hbord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.hbord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.hbc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 const at=document.querySelector('.scr [data-ahzab]')||document.querySelector('.scr [data-uhud]')||sub;
 at.insertAdjacentHTML('afterend',`<button class="hbban" data-hudaybiya><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 90V56"/><path d="M50 56c-26 0-36-18-27-32 6-10 19-12 27-4 8-8 21-6 27 4 9 14-1 32-27 32z"/><path d="M50 72l-12-8M50 66l10-8"/></svg><span><b>الحديبية</b><small>${s.done?'قرأتها كلّها · اقرأها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'من بني المصطلق إلى صلح الحديبية'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-hudaybiya]'))open()});
window.HUDAYBIYA={open,SC,G};
})();