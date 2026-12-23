/*SEERAH-MADINA*/(function(){
/* الحياة في المدينة: من «الرحيق المختوم» (تجربة)
   كلّ معلومة مأخوذة من «الرحيق المختوم» للمباركفوري (دار الهلال، بيروت)، ص١٥٨–١٧٤، بصياغتنا.
   s: الصفحة في المطبوع، r: من يعزو إليه الكتابُ الخبرَ.
   الآيات بالرسم العثمانيّ كما في صفحات «السُّوَر»: v=[السورة، رقم الآية، النصّ، مقتطعٌ من أوّلها؟، مقتطعٌ من آخرها؟]. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const KEY='hqMadina',HOST='bs',BOOK='الرحيق المختوم';
const A622=[`الجمعة`,2,`هُوَ ٱلَّذِي بَعَثَ فِي ٱلۡأُمِّيِّـۧنَ رَسُولࣰا مِّنۡهُمۡ يَتۡلُواْ عَلَيۡهِمۡ ءَايَٰتِهِۦ وَيُزَكِّيهِمۡ وَيُعَلِّمُهُمُ ٱلۡكِتَٰبَ وَٱلۡحِكۡمَةَ`,0,1],A875=[`الأنفال`,75,`وَأُوْلُواْ ٱلۡأَرۡحَامِ بَعۡضُهُمۡ أَوۡلَىٰ بِبَعۡضࣲ`,1,1];
const G={
 labin:{n:'لَبِنة',w:'كان ﷺ ينقل اللَّبِن بنفسه في بناء المسجد',s:166,ic:'<path d="M18 40l40-12 24 12-40 12z"/><path d="M18 40v18l24 12V52M82 40v18L42 70"/>'},
 jarid:{n:'جريد النخل',w:'منه سقف المسجد، وأعمدته من الجذوع',s:166,ic:'<path d="M50 90V20"/><path d="M50 30c-10-8-22-8-32-2M50 30c10-8 22-8 32-2M50 46c-10-8-22-8-32-2M50 46c10-8 22-8 32-2M50 62c-8-6-18-6-26-2M50 62c8-6 18-6 26-2"/>'},
 aqit:{n:'أقِطٌ وسمن',w:'أوّل ما رجع به عبد الرحمن من السوق',s:168,ic:'<path d="M24 46h52l-4 30c-1 6-8 10-22 10s-21-4-22-10z"/><path d="M30 46c2-10 38-10 40 0"/><circle cx="50" cy="30" r="6"/>'},
 nawat:{n:'نواةٌ من ذهب',w:'مهرُ عبد الرحمن حين تزوّج',s:168,ic:'<ellipse cx="50" cy="52" rx="16" ry="26"/><path d="M50 30c-4 14-4 30 0 44"/>'},
 thamar:{n:'ثمر النخل',w:'«تكفوننا المؤونة، ونَشركُكم في الثمرة»',s:168,ic:'<path d="M50 14v22"/><circle cx="40" cy="50" r="8"/><circle cx="60" cy="50" r="8"/><circle cx="50" cy="66" r="8"/><circle cx="34" cy="68" r="7"/><circle cx="66" cy="68" r="7"/>'},
 sahifa:{n:'الصحيفة',w:'ميثاقٌ جعل المؤمنين «أمّةً واحدةً من دون الناس»',s:168,ic:'<path d="M28 16h44v68H28z"/><path d="M36 30h28M36 42h28M36 54h28M36 66h16"/>'},
 tamra:{n:'شِقّ تمرة',w:'«اتّقوا النار ولو بشقّ تمرة»',s:171,ic:'<path d="M50 18c16 0 24 16 24 32S66 82 50 82"/><path d="M50 18c-16 0-24 16-24 32s8 32 24 32" stroke-dasharray="4 5"/><path d="M50 18v64"/>'}};
const GK=Object.keys(G);
const SC=[
 {pl:1,h:'الحياة في المدينة',x:'وصل النبيّ ﷺ إلى المدينة، وصار المسلمون لأوّل مرّةٍ أصحابَ أمرهم. فبدأ بناءُ مجتمعٍ جديد.',y:'يقسم الكتاب العهد المدنيّ ثلاث مراحل، آخرها تمتدّ إلى وفاته ﷺ في ربيع الأوّل سنة ١١ من الهجرة. وهذه القصّة من أوّل المرحلة الأولى.',s:158},
 {h:'ليست فرارًا فقط',x:'لم تكن الهجرة خلاصًا من الأذى والسخرية فحسب، بل تعاونًا على إقامة مجتمعٍ جديد في بلدٍ آمن. فصار على كلّ مسلمٍ قادرٍ أن يسهم في بنائه.',y:'وكان النبيّ ﷺ إمامَ هذا البناء وقائدَه. وكان أمامه في المدينة ثلاثة أصنافٍ من الناس، لكلّ صنفٍ مسائله: أصحابه، والمشركون من قبائل المدينة، واليهود.',s:160},
 {k:'p',q:'في مكّة كان المسلمون متفرّقين مقهورين، والأمر بيد أعدائهم. فما الذي تغيّر في المدينة؟',o:['بقوا تحت سلطان غيرهم','صار أمرهم بأيديهم منذ أوّل يوم','رجعوا إلى مكّة بعد قليل'],a:1,x:'صار أمرهم بأيديهم منذ أوّل يوم، فجاء وقت مسائل العمران والمعيشة والسياسة والسلم والحرب والحلال والحرام.',y:'وبناء مجتمعٍ كهذا لا يتمّ في يومٍ ولا شهرٍ ولا سنة، بل يتكامل شيئًا فشيئًا: الله يشرّع، والنبيّ ﷺ ينفّذ ويعلّم ويربّي.',v:A622,s:[160,161]},
 {h:'أنصارٌ ومهاجرون',x:'كان المسلمون قسمين: الأنصار في أرضهم وديارهم وأموالهم، وبينهم عداءٌ قديم. والمهاجرون نجوا بأنفسهم، بلا مأوى ولا عملٍ ولا مال، وعددهم يزيد يومًا بعد يوم.',y:'ولم تكن المدينة غنيّة، فاهتزّ ميزانها الاقتصاديّ. وفي هذه الساعة الحرجة فرض أعداء الإسلام عليها شبه مقاطعة، فقلّ ما يرد إليها.',s:161},
 {h:'تاجٌ لم يكتمل',x:'ومن مشركي قبائل المدينة من كان متردّدًا ثم أسلم بعد مدّةٍ قصيرة. ومنهم من أخفى عداوةً شديدة، وعلى رأسهم عبد الله بن أُبيّ.',y:'كانت الأوس والخزرج قد اجتمعتا على سيادته بعد حرب بُعاث، ونظموا له الخَرَز ليتوّجوه ملكًا. فجاء النبيّ ﷺ وانصرف قومه إليه، فرأى أنّه سلبه ملكه.',z:'ثم أظهر الإسلام بعد بدر، وبقي يُبطن الكفر ويكيد للمسلمين.',s:162},
 {h:'ثلاث قبائل',x:'وكان في يثرب ثلاث قبائل مشهورة من اليهود: بنو قينقاع، حلفاء الخزرج، وديارهم داخل المدينة. وبنو النضير وبنو قريظة، حلفاء الأوس، وديارهم في ضواحيها.',y:'وكانت بأيديهم تجارة الحبوب والتمر والخمر والثياب. ويذكر الكتاب أنّهم شاركوا في حرب بعاث، كلٌّ مع حلفائه.',s:[162,163]},
 {k:'p',q:'لمّا نزل النبيّ ﷺ قباء، ذهب إليه حُييّ بن أخطب وأخوه أبو ياسر في الغَلَس، ولم يرجعا إلّا مع الغروب. فسأل أبو ياسر أخاه: أهو هو؟ فبماذا أجاب؟',o:['لا، ليس هو','نعم والله','لا أدري بعد'],a:1,x:'تروي ابنته صفيّة أنّهما رجعا متعبَين مهمومَين، لم يلتفت إليها أحدهما. وسمعت عمّها يسأل: أتعرفه وتُثبته؟ قال: نعم. قال: فما في نفسك منه؟ قال:',hd:'عداوته والله ما بقيت',s:164,r:'ابن هشام'},
 {h:'عبد الله بن سلام',x:'كان حَبرًا من كبار علماء اليهود. لمّا سمع بمقدم النبيّ ﷺ في بني النجّار جاءه مسرعًا، فسأله أسئلةً لا يعلمها إلّا نبيّ، فلمّا سمع جوابه آمن في ساعته.',y:'ثم قال: إنّ اليهود قومٌ بُهت، إن علموا بإسلامي قبل أن تسألهم بهتوني عندك.',s:164,r:'البخاري'},
 {k:'p',q:'أرسل النبيّ ﷺ إلى اليهود فجاؤوا، ودخل عبد الله البيت. فسألهم: أيّ رجلٍ فيكم عبد الله بن سلام؟ فماذا قالوا؟',o:['لا نعرفه','سيّدنا وابن سيّدنا','رجلٌ من عامّتنا'],a:1,x:'قالوا: سيّدنا وابن سيّدنا، وفي لفظٍ آخر: أعلمنا وابن أعلمنا. فقال: أفرأيتم إن أسلم عبد الله؟ قالوا: أعاذه الله من ذلك. فخرج إليهم وشهد أن لا إله إلّا الله وأنّ محمّدًا رسول الله.',y:'فقالوا: شرّنا وابن شرّنا. ويقول الكتاب إنّها أوّل تجربةٍ لقيها النبيّ ﷺ من اليهود، في أوّل يومٍ دخل فيه المدينة.',s:[164,165],r:'البخاري'},
 {h:'قريش من بعيد',x:'وكانت أشدّ قوّةٍ على الإسلام من الخارج قريش. صادرت أرض المهاجرين وديارهم وأموالهم، وحالت بينهم وبين أزواجهم وأولادهم، وتآمرت على قتل النبيّ ﷺ.',y:'وبعد أن نجا المسلمون إلى أرضٍ تبعد عنها نحو خمسمئة كيلومتر، أغرت مشركي الجزيرة بأهل المدينة، حتى صارت في شبه مقاطعةٍ شديدة.',s:165},
 {d:'الجمعة ١٢ ربيع الأوّل ١هـ · ٢٧ سبتمبر ٦٢٢م',h:'ههنا المنزل',x:'نزل النبيّ ﷺ في بني النجّار يوم الجمعة، في أرضٍ أمام دار أبي أيّوب، وقال:',hd:'ههنا المنزل إن شاء الله',y:'ثم انتقل إلى بيت أبي أيّوب.',s:166},
 {k:'p',q:'ما أوّل خطوةٍ خطاها النبيّ ﷺ بعد نزوله؟',o:['بنى بيتًا لنفسه','بنى المسجد','جمع جيشًا'],a:1,x:'أمر ببناء المسجد في المكان الذي بركت فيه ناقته، واشتراه من غلامين يتيمين كانا يملكانه.',s:166},
 {h:'ينقل اللَّبِن بنفسه',x:'وشارك ﷺ في البناء بيده، فكان ينقل اللَّبِن والحجارة ويقول:',hd:'اللهمّ لا عيش إلّا عيش الآخرة، فاغفر للأنصار والمهاجرة',y:'فزاد ذلك الصحابة نشاطًا، حتى قال أحدهم: لئن قعدنا والنبيّ يعمل، لذاك منّا العملُ المضلَّل.',g:'labin',s:166},
 {h:'مسجدٌ من طينٍ وجريد',x:'كانت في المكان قبورٌ للمشركين وخِرَبٌ ونخلٌ وشجرة غَرْقَد. فنُبشت القبور، وسُوّيت الخِرَب، وقُطع النخل وصُفّ في قبلة المسجد، وكانت القبلة يومئذٍ إلى بيت المقدس.',y:'وبُنيت حيطانه من اللبن والطين، وسقفه من جريد النخل، وأعمدته من الجذوع، وفُرشت أرضه بالرمل والحَصْباء، وجُعلت له ثلاثة أبواب.',st:['١٠٠','ذراع طوله، من جهة القبلة إلى مؤخّره'],g:'jarid',s:166},
 {h:'حُجراتٌ إلى جانبه',x:'وبنى إلى جانب المسجد حُجَرًا باللَّبِن، سقفها الجريد والجذوع، هي حُجرات أزواجه ﷺ.',y:'فلمّا اكتملت انتقل إليها من بيت أبي أيّوب.',s:166},
 {k:'p',q:'هل كان المسجد مكانًا للصلاة وحدها؟',o:['نعم، للصلاة وحدها','للصلاة، وللتعليم والشورى وإدارة الأمور، وسكنه فقراء المهاجرين','للصلاة ولحفظ الأموال'],a:1,x:'كان جامعةً يتعلّم فيها المسلمون، وملتقًى تتآلف فيه القبائل التي طالما تنافرت، ومقرًّا لإدارة الشؤون وعقد المجالس.',y:'وكان دارًا يسكنها عددٌ كبير من فقراء المهاجرين، ممّن لم يكن لهم هناك دارٌ ولا مالٌ ولا أهل.',s:167},
 {h:'الأذان',x:'وفي أوائل الهجرة شُرع الأذان، يُرفع كلّ يومٍ خمس مرّات.',st:['٥','مرّاتٍ كلّ يوم'],y:'ويذكر الكتاب أنّ قصّة رؤيا عبد الله بن زيد بن عبد ربّه في ذلك معروفة، رواها الترمذيّ وأبو داود وأحمد وابن خزيمة.',s:167},
 {h:'تسعون رجلًا',x:'ثم آخى النبيّ ﷺ بين المهاجرين والأنصار في دار أنس بن مالك، وكانوا تسعين رجلًا: نصفهم من المهاجرين، ونصفهم من الأنصار.',st:['٩٠','رجلًا: نصفٌ ونصف'],y:'آخى بينهم على المواساة، وكانوا يتوارثون بعد الموت دون ذوي الأرحام، إلى وقعة بدر.',s:167,r:'ابن القيّم'},
 {k:'p',q:'كان الأخوان يتوارثان إلى وقعة بدر. فما الذي غيّر ذلك؟',o:['خلافٌ وقع بينهم','نزلت آيةٌ في ذوي الأرحام','طلبه المهاجرون'],a:1,x:'فلمّا نزلت الآية رُدّ التوارث، وبقي عقد الأخوّة.',v:A875,s:167,r:'ابن القيّم'},
 {h:'عقدٌ لا كلام',x:'ومعنى هذا الإخاء، كما ينقل الكتاب عن محمّد الغزالي، أن تذوب عصبيّات الجاهليّة، وتسقط فوارق النسب واللون والوطن، فلا يتقدّم أحدٌ إلّا بمروءته وتقواه.',y:'وجعله النبيّ ﷺ عقدًا نافذًا يرتبط بالدماء والأموال، لا تحيّةً تقولها الألسنة ولا يبقى لها أثر.',s:167},
 {k:'p',q:'آخى النبيّ ﷺ بين عبد الرحمن وسعد بن الربيع. فقال سعد: أنا أكثر الأنصار مالًا، فأقسم مالي بيننا نصفين. فبماذا أجابه عبد الرحمن؟',o:['أخذ نصف المال شاكرًا','بارك الله لك في أهلك ومالك، أين سوقكم؟','رفض ورجع إلى مكّة'],a:1,x:'دلّوه على سوق بني قينقاع، فما رجع إلّا ومعه فضلٌ من أقِطٍ وسمن. ثم تابع الذهاب إلى السوق.',y:'ثم جاء يومًا وعليه أثر صُفرة، فقال له النبيّ ﷺ: «مَهْيَم؟» قال: تزوّجت. قال: «كم سقتَ إليها؟» قال: نواةً من ذهب.',g:['aqit','nawat'],s:168,r:'البخاري'},
 {h:'تكفوننا المؤونة',x:'وقالت الأنصار للنبيّ ﷺ: اقسم بيننا وبين إخواننا النخيل. قال: «لا». فقالوا: «تكفوننا المؤونة، ونَشركُكم في الثمرة». قالوا: «سمعنا وأطعنا».',y:'ويقول الكتاب إنّ هذا يدلّ على كرم الأنصار وإيثارهم، وعلى أنّ المهاجرين قدّروا هذا الكرم، فلم يأخذوا منه إلّا ما يقيم حياتهم.',g:'thamar',s:168,r:'البخاري'},
 {h:'أمّةٌ واحدة',x:'وكما آخى بين المؤمنين، عقد بينهم ميثاقًا أزال به حزازات الجاهليّة والنزعات القبليّة. يبدأ: «هذا كتابٌ من محمّدٍ النبيّ ﷺ، بين المؤمنين والمسلمين من قريشٍ ويثرب، ومن تبعهم فلحق بهم وجاهد معهم»:',hd:'أنّهم أمّةٌ واحدةٌ من دون الناس',st:['١٦','بندًا، يلخّصها الكتاب'],g:'sahifa',s:168,r:'ابن هشام'},
 {h:'من بنود الميثاق',x:'كلّ قبيلةٍ على حالها الأوّل في دفع الدية وفداء أسيرها، بالمعروف والعدل بين المؤمنين. والمؤمنون لا يتركون مُفرَحًا بينهم إلّا أعطوه بالمعروف، في فداءٍ أو دية.',y:'والمؤمنون المتّقون على من بغى عليهم، أو أراد ظلمًا أو إثمًا أو عدوانًا أو فسادًا بين المؤمنين، وأيديهم عليه جميعًا ولو كان ولدَ أحدهم. وذمّة الله واحدة، يُجير عليهم أدناهم.',s:[168,169],r:'ابن هشام'},
 {k:'p',q:'وإذا اختلف أهل هذا الميثاق في شيء، فإلى من يرجعون؟',o:['إلى شيوخ القبائل','إلى الله عزّ وجلّ وإلى محمّد ﷺ','إلى أعراف الجاهليّة'],a:1,x:'«وأنّكم مهما اختلفتم فيه من شيء، فإنّ مردّه إلى الله عزّ وجلّ وإلى محمّدٍ ﷺ».',y:'ومن بنوده أيضًا: لا ينصر مؤمنٌ كافرًا على مؤمن، ولا يُجير مشركٌ مالًا لقريشٍ ولا نفسًا.',s:169,r:'ابن هشام'},
 {h:'أوّل ما قال',x:'قال عبد الله بن سلام: لمّا قدم النبيّ ﷺ المدينة جئتُ، فلمّا تبيّنتُ وجهه عرفت أنّ وجهه ليس بوجه كذّاب. فكان أوّل ما قال:',hd:'أفشوا السلام، وأطعموا الطعام، وصِلوا الأرحام، وصلّوا بالليل والناس نيام، تدخلوا الجنّة بسلام',s:170,r:'الترمذيّ وابن ماجه والدارميّ'},
 {k:'p',q:'سأله رجل: أيّ الإسلام خير؟ فماذا قال؟',o:['أن تُكثر الصيام','تُطعم الطعام، وتُقرئ السلام على من عرفت ومن لم تعرف','أن تعتزل الناس'],a:1,x:'هكذا كان ﷺ يربّي أصحابه على الودّ والإخاء.',y:'وكان يقول: «المسلم من سلم المسلمون من لسانه ويده»، و«لا يؤمن أحدكم حتى يحبّ لأخيه ما يحبّ لنفسه».',s:170,r:'البخاري'},
 {h:'كالبنيان',x:'وكان يقول:',hd:'المؤمن للمؤمن كالبنيان يشدّ بعضه بعضًا',y:'ويقول: «لا تباغضوا، ولا تحاسدوا، ولا تدابروا، وكونوا عباد الله إخوانًا». و«ليس المؤمن بالذي يشبع وجاره جائعٌ إلى جانبه».',s:[170,171]},
 {k:'p',q:'وكان يحثّهم على الصدقة. أكمل قوله: «اتّقوا النار ولو…»',o:['…بنصف مالك','…بشقّ تمرة، فإن لم تجد فبكلمةٍ طيّبة','…بصيام يوم'],a:1,x:'وكان يقول: «الصدقة تطفئ الخطايا كما يطفئ الماءُ النار»، ويجعل إماطة الأذى عن الطريق صدقة.',y:'ومع ذلك كان يحثّ بشدّة على التعفّف عن سؤال الناس، إلّا لمضطرّ، ويذكر فضل الصبر والقناعة.',g:'tamra',s:171,r:'البخاري'},
 {h:'جيلٌ فريد',x:'وكان ﷺ من الفضائل ومكارم الأخلاق بحيث تهوي إليه القلوب، فما يتكلّم بكلمةٍ إلّا بادر أصحابه إلى امتثالها. ويقول عبد الله بن مسعود عنهم:',hd:'كانوا أفضل هذه الأمّة: أبرّها قلوبًا، وأعمقها علمًا، وأقلّها تكلّفًا',y:'وبمثل هذا بنى ﷺ في المدينة مجتمعًا جديدًا.',s:[171,172],r:'رزين'},
 {h:'الجيران',x:'بعد أن رسخت قواعد المجتمع الجديد، أراد ﷺ أن ينظّم علاقته بغير المسلمين، وأقربهم إلى المدينة اليهود. ولم يكونوا قد أظهروا يومئذٍ أيّ مقاومة.',y:'فعقد معهم معاهدةً ترك لهم فيها الحرّيّة في الدين والمال، ولم يتّجه إلى الإبعاد أو المصادرة. وجاءت ضمن الميثاق الذي عُقد بين المسلمين.',s:173},
 {k:'p',q:'ماذا قال أوّل بنود المعاهدة عن الدين؟',o:['على اليهود أن يتركوا دينهم','لليهود دينهم، وللمسلمين دينهم','يُمنعون من إظهار دينهم'],a:1,x:'«إنّ يهود بني عوف أمّةٌ مع المؤمنين، لليهود دينهم وللمسلمين دينهم». وكذلك لغير بني عوف من اليهود.',y:'وعلى اليهود نفقتهم، وعلى المسلمين نفقتهم، وبينهم النصح والبرّ، والنصر للمظلوم.',s:173,r:'ابن هشام'},
 {h:'على من دَهَم يثرب',x:'ومن بنودها: أنّ بينهم النصر على من حارب أهل هذه الصحيفة، وعلى من دَهَم يثرب، وأنّه لا تُجار قريشٌ ولا من نصرها.',y:'وما وقع بينهم من خلافٍ يُخاف فساده، فمردّه إلى الله عزّ وجلّ، وإلى محمّدٍ رسول الله ﷺ.',s:[173,174],r:'ابن هشام'},
 {h:'عاصمةٌ للإسلام',x:'وبهذه المعاهدة صارت المدينة وضواحيها دولةً متوافقة، عاصمتها المدينة، ورئيسها، «إن صحّ هذا التعبير» كما يقول الكتاب، رسولُ الله ﷺ.',y:'وبذلك أصبحت المدينة عاصمةً حقيقيّةً للإسلام. ثم عاهد ﷺ قبائل أخرى بمثل هذه المعاهدة، لتتّسع دائرة الأمن والسلام.',s:174},
 {k:'o',h:'رتّب البناء',q:'اضغطها بترتيبها، كما جاءت في الكتاب:',o:['النزول في بني النجّار','بناء المسجد','المؤاخاة','الميثاق','المعاهدة مع اليهود']},
 {k:'e',h:'الحياة في المدينة'}];

const PARTS=[[1,'حال المدينة','وصل النبيّ ﷺ… فماذا وجد في المدينة؟'],
 [10,'المسجد','تلك هي المسائل التي واجهها ﷺ في المدينة. فبماذا بدأ؟'],
 [17,'المؤاخاة','قام المسجد مكانًا يجمعهم. ثم قام بعملٍ آخر:'],
 [22,'الميثاق','صاروا إخوة. ثم جاء العهد المكتوب:'],
 [25,'أخلاق المجتمع','ولم يكن البناء بالعهود وحدها:'],
 [30,'المعاهدة مع اليهود','استقرّ المجتمع الجديد، وبقي جيرانه:']];
const partAt=i=>{let r=-1;PARTS.forEach((p,k)=>{if(i>=p[0])r=k});return i>=SC.length-2?-1:r};
const plist=()=>`<ol class="mdparts">${PARTS.map((p,k)=>`<li><b>${ar(k+1)}</b>${p[1]}</li>`).join('')}</ol>`;
const bridge=i=>{const p=PARTS.find(p=>p[0]===i);return p?`<p class="mdbr">${p[2]}</p>`:''};
const css=`.md .mdgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}.md .mdgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}.md .mdgwh{margin:14px 0 0}
.md{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background-color:var(--k-f5efe3);color:var(--k-2a241c);overflow:hidden;overscroll-behavior:contain;--ac:#2f7d6b;--acr:47,125,107}
.md:focus{outline:none}
.md .mdtop{display:grid;grid-template-columns:42px 1fr auto;align-items:center;gap:10px;width:100%;max-width:560px;margin:0 auto;padding:max(16px,calc(env(safe-area-inset-top) + 8px)) 16px 0}
.md .mdx{width:42px;height:42px;display:grid;place-items:center;border-radius:50%;font-size:15px}
.mdt{text-align:center;font:700 19px/1.3 "Amiri",serif}
.mdpt{display:block;font:600 12px/1.4 "Noto Naskh Arabic",serif;color:var(--ac)}.mdpt:empty{display:none}
.mdbr{margin:0;text-align:center;font:500 15px/1.8 "Noto Naskh Arabic",serif;color:var(--k-6f6352)}.mdbr span{display:block;margin:0 auto 4px;font:700 13px "Noto Naskh Arabic",serif;color:var(--ac);letter-spacing:.02em}
.mdparts{list-style:none;margin:0 auto;padding:0;display:grid;gap:6px;width:min(100%,320px)}.mdparts li{display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 15px "Noto Naskh Arabic",serif}.mdparts b{flex:none;width:1.6em;text-align:center;font:700 16px "Amiri",serif;color:var(--ac)}
.mdbagb{display:flex;align-items:center;gap:6px;height:38px;padding:0 12px;border-radius:99px;border:1px solid rgba(var(--acr),.35);color:var(--ac);font:600 13px "Noto Naskh Arabic",serif}
.mdbagb svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.mdbagb.bump{animation:mdbump .5s}
@keyframes mdbump{40%{transform:scale(1.15)}}
.mdw{flex:1;min-height:0;display:flex;flex-direction:column;width:100%;max-width:560px;margin:0 auto;padding:6px 20px max(14px,env(safe-area-inset-bottom))}
.mdmeta{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:2px 0 0;min-height:24px}
.mdd{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-6f6352);background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);border-radius:8px;padding:1px 10px}
.mdd:empty{visibility:hidden}
.mdn{font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.mdbar{height:2px;background:var(--k-e2d8c4);border-radius:2px;margin:6px 0 0;overflow:hidden}.mdbar i{display:block;height:100%;background:var(--ac);transition:width .4s}
.mdc{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:none;padding:4px 2px}
.mdc::-webkit-scrollbar{display:none}
.mdin{margin:auto 0;display:flex;flex-direction:column;gap:11px;padding:8px 0}
.md .mdc{touch-action:pan-y}.mdin.drag{transition:none}.mdin.snap{transition:transform .2s}
.mdin.fw{animation:mdfw .45s cubic-bezier(.2,.8,.3,1) both}.mdin.bk{animation:mdbk .45s cubic-bezier(.2,.8,.3,1) both}
@keyframes mdfw{from{opacity:0;transform:translateX(-36px)}to{opacity:1;transform:none}}
@keyframes mdbk{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}
.mdh{margin:0;text-align:center;font:700 29px/1.3 "Amiri",serif;color:var(--ac)}
.mdp{margin:0;text-align:center;font:400 18.5px/1.95 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-wrap:pretty}
.mdp.sm{font-size:16px;color:var(--k-5a4f40)}
.mdnote{margin:0;text-align:center;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
.mdv{position:relative;margin:2px 0;padding:1.35em .2em .1em;text-align:center;font:400 clamp(21px,5.8vw,25px)/2.05 "Amiri",serif;color:var(--k-2a241c);text-wrap:pretty}
.mdv::before{content:"";position:absolute;top:.45em;left:50%;width:8px;height:8px;transform:translateX(-50%) rotate(45deg);border:1px solid var(--k-b79a73)}
.mdv::after{content:"";position:absolute;top:calc(.45em + 4px);left:calc(50% - 46px);width:92px;height:1px;background:linear-gradient(90deg,var(--k-c9b38f) 0 34px,transparent 34px 58px,var(--k-c9b38f) 58px)}
.mdv small{display:block;margin-top:2px;font:500 12px "Noto Naskh Arabic",serif;color:var(--k-9a8b70)}
.mdhd{margin:0 auto;max-width:28em;text-align:center;font:700 22px/1.8 "Amiri",serif;color:var(--k-2a241c);padding:6px 14px;border-inline:3px solid rgba(var(--acr),.35);border-radius:4px}
.mdst{align-self:center;display:flex;align-items:baseline;gap:8px;color:var(--ac)}.mdst b{font:700 40px/1 "Amiri",serif}.mdst span{font:600 14px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mdk{align-self:center;font:600 13px "Noto Naskh Arabic",serif;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:2px 14px}
.mdq{margin:0;text-align:center;font:700 clamp(21px,5.8vw,25px)/1.65 "Amiri",serif;color:var(--k-2a241c);text-wrap:balance}
.md .opts{margin:2px 0 0;padding:0;display:grid;gap:8px}
.md .op{margin:0}.md .op:disabled{cursor:default}
.md .rev{margin:0}
.mdsrc{align-self:center;display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:2px}
.mdsrc span{border:0!important}.mdsrc button,.mdsrc span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68);border-bottom:1px dotted var(--k-b9a687);padding:2px 2px 0}
.mdsrc small{font:500 12px/1.7 "Noto Naskh Arabic",serif;color:var(--k-8a7d68);text-align:center;max-width:30em}
.mdsrc small[hidden]{display:none}
.mdg{display:flex;align-items:center;gap:12px;align-self:center;padding:8px 14px 8px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px dashed rgba(var(--acr),.45);animation:mdgin .6s cubic-bezier(.2,.8,.3,1) both}
.mdg svg{width:34px;height:34px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mdg b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}.mdg small{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-8a7d68)}
@keyframes mdgin{from{opacity:0;transform:scale(.85)}}
.mdord{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.mdord button{min-height:46px;padding:6px 16px;border-radius:14px;background:rgba(var(--k-inkr),.018);border:1px solid rgba(var(--k-inkr),.08);font:500 16px "Noto Naskh Arabic",serif;color:var(--k-2a241c);transition:background .2s,opacity .2s}
.mdord button.ok{background:rgba(76,187,120,.16);border-color:#6fd19a;opacity:.65}
.mdord button.bad{animation:shake .4s;border-color:#e08a8a}
.mdord button b{display:inline-block;min-width:1.4em;color:var(--ac)}
.mdend{display:grid;gap:10px}.mdend .cta,.mdend .ghost{margin:0}
.mdstats{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.mdstats div{padding:10px;border-radius:12px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);text-align:center}
.mdstats b{display:block;font:700 26px/1.2 "Amiri",serif;color:var(--ac)}.mdstats span{font:500 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mdnav{display:none!important} .mdbk{display:block;align-self:flex-start;margin:8px 0 0;min-height:40px;padding:0 16px;border-radius:999px;background:rgba(var(--k-inkr),.042);border:1px solid rgba(var(--k-inkr),.07);color:var(--k-2a241c);font:600 14px "Noto Naskh Arabic",sans-serif} .md:has(.mdend) .mdbk{display:none}
.mdnav .cta,.mdnav .ghost{margin:0}
.mdnav .ghost{flex:0 0 34%}.mdnav .cta{flex:1}
.mdnav .cta.off{opacity:.35}
.mdnav [hidden],.mdnav[hidden]{display:none!important}
.mdhint{margin:6px 0 0;min-height:18px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:rgba(var(--k-inkr),.62)}
.mdhint.sh{animation:shake .4s}.mdhint:empty{display:none}
.mdsheet{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;background:rgba(var(--k-inkr),.28);animation:mdfade .25s both}
@keyframes mdfade{from{opacity:0}}
.mdsheet>div{max-height:82%;overflow-y:auto;width:100%;max-width:560px;margin:0 auto;background:var(--k-f5efe3);border-radius:22px 22px 0 0;padding:18px 20px max(18px,env(safe-area-inset-bottom));animation:mdup .35s cubic-bezier(.2,.8,.3,1) both}
@keyframes mdup{from{transform:translateY(40px)}}
.mdsheet h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif}
.mdsheet p{margin:0 0 12px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mditems{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.mditem{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.mditem svg{width:30px;height:30px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mditem b{display:block;font:700 14px "Noto Naskh Arabic",serif}.mditem small{display:block;font:500 12px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mditem.lk{opacity:.45}.mditem.lk svg{stroke:var(--k-b9a687)}
.mdsheet .ghost{margin-top:14px}
.mdban{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 20px;padding:16px 18px;border-radius:14px;background:var(--k-fbf7ee);border:1px solid var(--rule,var(--k-e2d8c4));color:var(--k-2a241c);text-align:start;transition:transform .2s}
.mdban:active{transform:scale(.98)}
.mdban svg{width:46px;height:46px;flex:none;fill:none;stroke:var(--ac);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.mdban span{flex:1}
.mdban b{display:block;font:700 20px/1.4 "Amiri",serif;color:var(--k-2a241c)}
.mdban small{display:block;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.mdban em{flex:none;font:500 11px "Noto Naskh Arabic",serif;font-style:normal;color:var(--ac);border:1px solid rgba(var(--acr),.4);border-radius:99px;padding:0 8px}
@media (max-height:640px){.mdh{font-size:25px}.mdp{font-size:17.5px;line-height:1.85}.mdin{gap:9px;padding:6px 0}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let ov=null,cur=0,ans={},ord={},dir='fw',wt=0;
const ld=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}};
const sv=o=>{try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}};
const pg=s=>{if(!Array.isArray(s))return 'ص'+ar(s);const run=s.every((x,k)=>!k||x===s[k-1]+1);return 'ص'+(run?ar(s[0])+'–'+ar(s[s.length-1]):s.map(ar).join(' و'))};
const gl=c=>c.g?[].concat(c.g):[];
const BAGI='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 22h36v32H14zM24 22v-6c0-4 16-4 16 0v6M14 34h36"/></svg>';
const dateAt=i=>SC[i].d||'';
const aya=v=>`<p class="mdv">${v[3]?'… ':''}${v[2]}${v[4]?' …':''} <span class="mn">﴿${ar(v[1])}﴾</span><small>سورة ${v[0]}</small></p>`;
const src=c=>'';
const gift=c=>(window.RW&&RW.m())?RW.gift('madina',gl(c)):gl(c).map(k=>`<div class="mdg"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>في حقيبتك الآن</small></span></div>`).join('');
const isLock=i=>{const c=SC[i];return (c.k==='p'&&ans[i]==null)||(c.k==='o'&&(ord[i]||[]).length<c.o.length)};
const got=()=>{const s=ld();return s.g||[]};
function give(c){const ks=gl(c);if(!ks.length)return;const s=ld();s.g=s.g||[];let n=0;ks.forEach(k=>{if(!s.g.includes(k)){s.g.push(k);n++}});if(n){sv(s);const b=ov.querySelector('.mdbagb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}}
function opts(c,i){const a=ans[i];return `<div class="opts">${c.o.map((o,j)=>`<button class="op${a==null?'':j===c.a?' ok':j===a?' bad':' dim'}" data-mdo="${j}"${a!=null?' disabled':''}>${o}</button>`).join('')}</div>`}
function shuf(i){const c=SC[i];if(!c._sh){const a=c.o.map((_,k)=>k);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}c._sh=a}return c._sh}
const HGL=[["الغَلَس", "الغَلَس", "ظلمة آخر الليل إذا اختلطت بضوء الصباح", "النهاية لابن الأثير ٣/ ٣٧٧"], ["حَبرًا", "حَبْر", "العالِم، وجمعه أحبار", "النهاية لابن الأثير ١/ ٣٢٨"], ["قومٌ بُهت", "بُهت", "جمع بَهوت: كثيرو الكذب والافتراء على غيرهم", "النهاية لابن الأثير ١/ ١٦٥"], ["بُعاث", "بُعاث", "يومٌ مشهور كانت فيه حرب بين الأوس والخزرج، وهو اسم حصن للأوس", "النهاية لابن الأثير ١/ ١٣٩"], ["اللَّبِن", "اللَّبِن", "ما يُبنى به الجدار، واحدته لَبِنة", "النهاية لابن الأثير ٤/ ٢٢٩"], ["غَرْقَد", "الغَرْقَد", "ضربٌ من شجر العِضاه وشجر الشوك، واحدته غَرْقَدة", "النهاية لابن الأثير ٣/ ٣٦٢"], ["الحَصْباء", "الحَصْباء", "الحصى الصغار", "النهاية لابن الأثير ١/ ٣٩٣"], ["جريد النخل", "الجريد", "السَّعَف، واحدته جَريدة", "النهاية لابن الأثير ١/ ٢٥٧"], ["أقِطٍ", "الأقِط", "لبنٌ مجفَّف يابس متحجّر يُطبخ به", "النهاية لابن الأثير ١/ ٥٧"], ["صُفرة", "أثر الصُّفرة", "لَطْخٌ من خَلوق أو طيبٍ له لون، من فعل العروس", "النهاية لابن الأثير ٥/ ١٩٦"], ["مَهْيَم", "مَهْيَم", "ما أمرُكم وما شأنُكم؟ وهي كلمة يمانية", "النهاية لابن الأثير ٤/ ٣٧٨"], ["نواةً من ذهب", "النواة من الذهب", "اسمٌ لخمسة دراهم", "النهاية لابن الأثير ٥/ ١٣١"], ["المؤونة", "المؤونة", "ما يُحمَل عن الغير؛ مانَه: حمل مؤونته وقام بكفايته", "مختار الصحاح للرازي، ص٣٠١"], ["يُجير", "يُجير", "يُؤمِّن غيرَه ويَخفِره فلا يُنقض جِواره وأمانه", "النهاية لابن الأثير ١/ ٣١٣"], ["دَهَم", "دَهَم", "فاجأ؛ والدَّهْم: الأمر العظيم يفجأ القوم", "النهاية لابن الأثير ٢/ ١٤٥"], ["تدابروا", "تدابروا", "أعطى كلٌّ أخاه دُبُرَه وقفاه فأعرض عنه وهجره", "النهاية لابن الأثير ٢/ ٩٧"], ["الخَرَز", "الخَرَز", "ما يُنظَم، واحدته خَرَزة", "مختار الصحاح للرازي، ص٨٩"], ["مُفرَحًا", "المُفرَح", "الذي أثقله الدَّين والغُرم", "النهاية لابن الأثير ٣/ ٤٢٤"]];
function glz(root){const done=new Set(),els=root.querySelectorAll('.mdp,.mdhd,.mdq');let any=0;
 els.forEach(el=>{const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),ns=[];while(tw.nextNode())ns.push(tw.currentNode);
  ns.forEach(t=>{let cur=t;for(;;){let best=-1,bi=-1;HGL.forEach((g,k)=>{if(done.has(k))return;const i=cur.nodeValue.indexOf(g[0]);if(i>=0&&(bi<0||i<bi)){bi=i;best=k}});if(best<0)break;
   done.add(best);any=1;const mid=cur.splitText(bi),rest=mid.splitText(HGL[best][0].length),sp=document.createElement('span');sp.className='mdgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.g=best;mid.replaceWith(sp);sp.appendChild(mid);cur=rest}})});
}
function glPop(k){const g=HGL[k];if(typeof gwPop==='function')gwPop(g[1],g[2],g[3]);const p=document.getElementById('gwp');if(p)p.style.zIndex='70'}
function body(c,i){
 const tail=`${c.y?`<p class="mdp">${c.y}</p>`:''}${c.z?`<p class="mdp sm">${c.z}</p>`:''}${c.n?`<p class="mdnote">${c.n}</p>`:''}`;
 const br=bridge(i);
 if(!c.k)return `${br}<h3 class="mdh">${c.h}</h3><p class="mdp">${c.x}</p>${c.hd?`<p class="mdhd">«${c.hd}»</p>`:''}${c.st?`<div class="mdst"><b>${c.st[0]}</b><span>${c.st[1]}</span></div>`:''}${c.v?aya(c.v):''}${tail}${c.pl?`<p class="mdp sm">تمرّ القصّة بستّة أقسام، بالترتيب:</p>${plist()}`:''}${gift(c)}${src(c)}`;

 if(c.k==='p'){const a=ans[i];return `${br}<span class="mdk">توقّع</span><p class="mdq">${c.q}</p>${opts(c,i)}${a==null?'':`<div class="rev ${a===c.a?'ok':'no'}"><b>${a===c.a?'صحيح':'ليس هذا… بل الأخضر'}</b></div><p class="mdp">${c.x}</p>${c.hd?`<p class="mdhd">«${c.hd}»</p>`:''}${c.v?aya(c.v):''}${tail}${gift(c)}${src(c)}`}`}
 if(c.k==='o'){const d=ord[i]||[],sh=shuf(i),fin=d.length===c.o.length;return `<h3 class="mdh">${c.h}</h3><p class="mdq">${c.q}</p><div class="mdord">${sh.map(k=>{const p=d.indexOf(k);return `<button data-mdord="${k}" class="${p>=0?'ok':''}"${p>=0?' disabled':''}>${p>=0?`<b>${ar(p+1)}</b> `:''}${c.o[k]}</button>`}).join('')}</div>${fin?`<div class="rev ok"><b>${(c._miss||0)===0?'رتّبتها كلّها من أوّل مرّة':'رتّبتها · أخطأتَ '+ar(c._miss)+' '+(c._miss===1?'مرّة':'مرّات')}</b></div>`:''}`}
 const g=got();
 return `<h3 class="mdh">${c.h}</h3><p class="mdp">من النزول في بني النجّار يوم الجمعة، إلى مسجدٍ ومؤاخاةٍ وميثاقٍ ومعاهدة… حتى صارت المدينة عاصمةً حقيقيّةً للإسلام.</p>
 <div class="mdstats"><div><b>١٠٠</b><span>ذراع طول المسجد</span></div><div><b>٩٠</b><span>رجلًا في المؤاخاة</span></div><div><b>١٦</b><span>بندًا في ملخّص الميثاق</span></div><div><b>${ar(g.length)}/${ar(GK.length)}</b><span>تذكارًا في حقيبتك</span></div></div>
 <p class="mdnote">كلّ ما في هذه القصّة من كتاب «الرحيق المختوم» لصفيّ الرحمن المباركفوري (دار الهلال، بيروت)، ص١٥٨–١٧٤، بصياغتنا.</p>
 <div class="mdend"><button class="ghost" data-mdbag>افتح حقيبة المدينة</button><button class="cta" data-mdagain>اقرأها من جديد ↺</button><button class="ghost" data-mdx>رجوع إلى الحقيبة</button></div>`}
function hint(t,sh){const h=ov.querySelector('.mdhint');h.textContent=t;h.classList.remove('sh');if(sh){void h.offsetWidth;h.classList.add('sh')}}
function bagCount(){ov.querySelector('.mdbagb span').textContent=ar(got().length)}
function draw(){const c=SC[cur],L=isLock(cur);const _rwd=!!ld().done;{const k=partAt(cur);ov.querySelector('.mdpt').textContent=k<0?'':ar(k+1)+' · '+PARTS[k][1]}
 ov.querySelector('.mdd').textContent=dateAt(cur);
 ov.querySelector('.mdn').textContent=ar(cur+1)+' / '+ar(SC.length);ov.querySelector('.mdbar i').style.width=((cur+1)/SC.length*100)+'%';
 const box=ov.querySelector('.mdc');box.innerHTML=`<div class="mdin ${dir}">${body(c,cur)}</div>`;glz(box);box.scrollTop=0;
 if(!c.k)give(c);bagCount();
 const nx=ov.querySelector('.mdnx'),pv=ov.querySelector('.mdpv');
 nx.hidden=c.k==='e';nx.classList.toggle('off',L);nx.setAttribute('aria-disabled',L?'true':'false');pv.hidden=cur===0||c.k==='e';ov.querySelector('.mdnav').hidden=nx.hidden&&pv.hidden;
 hint(c.k==='e'?'':L?(c.k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل'):'');
 const s=ld();s.i=cur;if(c.k==='e')s.done=1;sv(s);window.RW&&RW.seen('madina',c.k,_rwd)}
function go(d){if(d>0&&isLock(cur)){hint(SC[cur].k==='o'?'رتّبها لتكمل':'اختر جوابًا لتكمل',1);return}
 const n=cur+d;if(n<0||n>=SC.length)return;cur=n;dir=d>0?'fw':'bk';draw()}
function sheet(){const g=got();const el=document.createElement('div');el.className='mdsheet';
 el.innerHTML=`<div role="dialog" aria-label="حقيبة المدينة"><h3>حقيبة المدينة</h3><p>${g.length?`جمعتَ ${ar(g.length)} من ${ar(GK.length)} تذكارات من الطريق`:'ستجمع هنا تذكاراتٍ من المدينة'}</p>
 <div class="mditems">${GK.map(k=>/*SHOWALL*/true?`<div class="mditem"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>${G[k].n}</b><small>${G[k].w}</small></span></div>`:`<div class="mditem lk"><svg viewBox="0 0 100 100" aria-hidden="true">${G[k].ic}</svg><span><b>؟</b><small>لم تصل إليه بعد</small></span></div>`).join('')}</div>
 <button class="ghost" data-mdshx>متابعة القراءة</button></div>`;
 ov.appendChild(el)}
function close(){if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);const bi=BAGS.findIndex(b=>b.id===HOST);if(bi>=0)bag(bi)}
function key(e){const k=e.key,onBtn=e.target&&e.target.closest&&e.target.closest('button');
 const sh=ov&&ov.querySelector('.mdsheet');
 if((k==='Enter'||k===' ')&&e.target.classList&&e.target.classList.contains('mdgw')){e.preventDefault();glPop(+e.target.dataset.g);return}
 if(k==='Escape'){if(sh)sh.remove();else close();return}
 if(sh)return;
 if(k==='ArrowLeft'||k==='ArrowDown'||k==='PageDown'||(k===' '&&!onBtn)){e.preventDefault();go(1)}
 else if(k==='ArrowRight'||k==='ArrowUp'||k==='PageUp'){e.preventDefault();go(-1)}}
const canScroll=(box,d)=>d>0?box.scrollTop+box.clientHeight<box.scrollHeight-2:box.scrollTop>2;
const edge=()=>{const box=ov.querySelector('.mdc');return {1:canScroll(box,1),'-1':canScroll(box,-1)}};
function swipe(dx,dy,t,k){if(t&&t.closest&&t.closest('.mdsheet'))return;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx>0?1:-1)}
function open(){if(ov)return;const s=ld();cur=s.i&&!s.done&&s.i<SC.length?s.i:0;ans={};ord={};dir='fw';rlen=0;SC.forEach(c=>{delete c._sh;delete c._miss});
 setAc(null);
 ov=document.createElement('section');ov.className='md';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','الحياة في المدينة');ov.tabIndex=-1;
 ov.style.backgroundImage=getComputedStyle(document.body).backgroundImage;
 ov.innerHTML=`<div class="mdtop"><button class="x mdx" data-mdx aria-label="إغلاق">✕</button><span class="mdt">الحياة في المدينة<small class="mdpt"></small></span><button class="mdbagb" data-mdbag aria-label="حقيبة المدينة">${BAGI}<span></span></button></div>
 <div class="mdw"><div class="mdmeta"><span class="mdd"></span><span class="mdn"></span></div><div class="mdbar"><i></i></div><div class="mdc" aria-live="polite"></div>
 <div class="mdnav"><button class="ghost mdpv" data-mdpv>→ السابق</button><button class="cta mdnx" data-mdnx>التالي ←</button></div><p class="mdhint"></p><button class="mdbk" data-mdx>› رجوع إلى الحقيبة</button></div>`;
 document.body.appendChild(ov);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
 let p0=null;
 ov.addEventListener('touchstart',e=>{const t=e.touches[0];p0={x:t.clientX,y:t.clientY,k:edge()}},{passive:true});
 ov.addEventListener('touchmove',e=>{if(!p0||ov.querySelector('.mdsheet'))return;const t=e.touches[0],dx=t.clientX-p0.x,dy=t.clientY-p0.y,el=ov.querySelector('.mdin');if(!el)return;if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.2){const lim=dx>0&&isLock(cur)?.08:.3;el.classList.add('drag');el.style.transform=`translateX(${dx*lim}px)`}},{passive:true});
 ov.addEventListener('touchend',e=>{const el=ov.querySelector('.mdin');if(el&&el.style.transform){el.classList.remove('drag');el.classList.add('snap');el.style.transform='';setTimeout(()=>el.classList.remove('snap'),220)}if(!p0)return;const t=e.changedTouches[0];if(!ov.querySelector('.mdsheet'))swipe(t.clientX-p0.x,t.clientY-p0.y,e.target,p0.k);p0=null},{passive:true});
 let m0=null,mdrag=false;
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0={x:e.clientX,y:e.clientY,k:edge()}});
 ov.addEventListener('click',e=>{if(mdrag){mdrag=false;e.stopPropagation();e.preventDefault()}},true);
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&m0&&!ov.querySelector('.mdsheet')){const dx=e.clientX-m0.x,dy=e.clientY-m0.y;mdrag=Math.abs(dx)>12||Math.abs(dy)>12;setTimeout(()=>mdrag=false,0);const sl=getSelection?String(getSelection()):'';if(!sl.length||(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.2)){if(sl.length)getSelection().removeAllRanges();swipe(dx,dy,e.target,m0.k)}}m0=null});
 ov.addEventListener('wheel',e=>{if(ov.querySelector('.mdsheet'))return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){if(Math.abs(e.deltaX)<25)return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(e.deltaX<0?1:-1);return}const box=ov.querySelector('.mdc'),d=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<25||canScroll(box,d))return;const now=Date.now();if(now-wt<800){wt=now;return}wt=now;go(d)},{passive:true});
 ov.addEventListener('click',e=>{const t=e.target;
  const gw=t.closest('.mdgw');if(gw){glPop(+gw.dataset.g);return}
  const sh=ov.querySelector('.mdsheet');
  if(sh){if(t.closest('[data-mdshx]')||t===sh)sh.remove();return}
  if(t.closest('[data-mdx]'))return close();
  if(t.closest('[data-mdbag]'))return sheet();
  if(t.closest('[data-mdnx]'))return go(1);
  if(t.closest('[data-mdpv]'))return go(-1);
  if(t.closest('[data-mdagain]')){ans={};ord={};cur=0;dir='fw';SC.forEach(c=>{delete c._sh;delete c._miss});const s=ld();s.done=0;sv(s);draw();return}
  const sb=t.closest('[data-mdsrc]');if(sb){const sm=sb.nextElementSibling;sm.hidden=!sm.hidden;sb.setAttribute('aria-expanded',sm.hidden?'false':'true');return}
  const o=t.closest('[data-mdo]');if(o&&SC[cur].k==='p'&&ans[cur]==null){ans[cur]=+o.dataset.mdo;give(SC[cur]);dir='';draw();const b=ov.querySelector('.mdc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60);return}
  const r=t.closest('[data-mdord]');if(r&&SC[cur].k==='o'){const c=SC[cur],d=ord[cur]=ord[cur]||[],k=+r.dataset.mdord;if(d.includes(k))return;
   if(k===d.length){d.push(k);dir='';draw();if(d.length===c.o.length){const b=ov.querySelector('.mdc');setTimeout(()=>b.scrollTo({top:b.scrollHeight,behavior:'smooth'}),60)}}
   else{c._miss=(c._miss||0)+1;r.classList.remove('bad');void r.offsetWidth;r.classList.add('bad');hint('ليست هذه… فكّر: ماذا جاء بعد '+(d.length?'«'+c.o[d.length-1]+'»':'البداية')+'؟',1)}}});
 draw();ov.focus({preventScroll:true})}
const _bag=bag;
bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!==HOST)return r;const sub=document.querySelector('.scr .sub');if(!sub)return r;const s=ld(),g=(s.g||[]).length;
 const at=document.querySelector('.scr [data-hijra]')||sub;
 at.insertAdjacentHTML('afterend',`<button class="mdban" data-madina><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M16 84h68M24 84V46h52v38M40 84V64c0-6 20-6 20 0v20"/><path d="M30 46c0-14 40-14 40 0"/><path d="M50 32V18"/><path d="M80 84V30M76 30h8"/></svg><span><b>الحياة في المدينة</b><small>${s.done?'قرأتها كلّها · اقرأها من جديد':s.i?'أكمل من حيث توقّفت'+(g?' · في حقيبتك '+ar(g)+' تذكارات':''):'مسجدٌ ومؤاخاةٌ وميثاق: كيف بُني المجتمع الجديد'}</small></span></button>`);return r};
document.addEventListener('click',e=>{if(e.target.closest('[data-madina]'))open()});
window.MADINA={open,SC,G};
})();