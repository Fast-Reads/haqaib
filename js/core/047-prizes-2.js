
/* (أُزيلت نسخة قديمة مكرّرة من prizes؛ المعتمدة في 047-prizes-2.js) */
function pzOpts(b,k){const x=b.items[k],R=rng('pz2'+x.p),pool=b.items.filter(y=>y.p!==x.p&&y.g!==x.g),o=[];
 while(o.length<2&&pool.length){const j=R()*pool.length|0;const v=pool.splice(j,1)[0].p;if(!o.includes(v))o.push(v)}
 const all=[x.p,...o];for(let a=all.length-1;a>0;a--){const j=R()*(a+1)|0;[all[a],all[j]]=[all[j],all[a]]}return all}
function prize(i,k,force){const b=BAGS[i],x=b.items[k],n=b.items.length;
 S.pz=S.pz||{};S.pz[x.p]=S.pz[x.p]||1;save();
 S.pz[x.p]=2;save();
 const sq=PZF&&PZF.includes(k)?PZF:b.items.map((_,j)=>j),ps=sq.indexOf(k),pv=ps>0?sq[ps-1]:-1,nx=ps<sq.length-1?sq[ps+1]:-1;
 let ov=document.getElementById('ov');if(!ov){ov=document.createElement('div');ov.id='ov';document.body.appendChild(ov)}
 ov.innerHTML=`<section class="sl pzs" style="--base:var(--k-1c1609);--acc:#c8893a"><div class="bgx"></div><div class="in">
 <div class="kr"><span class="kind">الجائزة</span><span class="cnt">${ar(ps+1)} من ${ar(sq.length)}</span></div>
 <p class="pp">${hiN(x.p)}</p><div class="orn"></div>
 <div id="pzb"></div>
 <div class="nav"><button class="ghost" data-pzgo="${i}.${pv}" ${pv>=0?'':'disabled'}>› السابق</button><button class="cta" data-pzgo="${i}.${nx}" ${nx>=0?'':'disabled'}>التالي ‹</button></div>
 </div></section><button class="x ovx" data-pzclose="${i}" aria-label="إغلاق">✕</button>`;
 ov.hidden=false;ov.scrollTop=0;pzReveal(i,k,null)}
function pzReveal(i,k,ok){const x=BAGS[i].items[k],el=document.getElementById('pzb');
 el.innerHTML=`<span class="lab">العمل</span><p class="dd">${x.d}</p>${x.m?`<div class="tb" id="tb" data-k="${k}"></div>`:''}
 <div class="rev pop"><p>${x.t}</p><small>${x.s}</small></div>
 <button class="cta pzsv" data-pzsave="${i}.${k}">حفظ الصورة ومشاركتها</button><p class="lvh" id="pzh" hidden>اضغط مطوّلًا على الصورة لحفظها أو مشاركتها</p><div class="pzimg" id="pzimg"></div>`;
 if(x.m)tbDraw(i,k)}
/*HEAVY2*/const PZTAG={"١٠٠٠ حسنة كلّ يوم": ["t:يوم", "r:أجر"], "١٠٠ حسنة، ومحو ١٠٠ سيّئة، وأجر عتق ١٠ رقاب": ["t:يوم", "r:مغفرة", "r:أجر"], "تُحطّ خطاياك… ولو كانت مثل زَبَد البحر": ["t:يوم", "r:مغفرة"], "أجر عتق ٤ أنفُس من ولد إسماعيل": ["t:يوم", "r:أجر"], "٤ كلمات تَزِنُ ذِكرَ ساعات": ["t:يوم", "r:أجر"], "لا يأتي أحدٌ يوم القيامة بأفضل منك": ["t:يوم", "r:أجر"], "غفران خطاياك بعد كلّ صلاة": ["t:صلاة", "r:مغفرة"], "مغفرة ما تقدّم من ذنبك": ["t:صلاة", "r:مغفرة"], "أبواب الجنّة الثمانية تُفتح لك": ["t:صلاة", "r:جنة"], "محو الخطايا ٥ مرّات كلّ يوم": ["t:صلاة", "r:مغفرة"], "خطوةٌ تمحو خطيئة… وخطوةٌ ترفع درجة": ["t:صلاة", "r:مغفرة", "r:جنة"], "٢٧ درجة": ["t:صلاة", "r:جنة", "r:أجر"], "أجر قيام الليل كلّه": ["t:صلاة", "r:أجر"], "خيرٌ من الدنيا وما فيها": ["t:صلاة", "r:أجر"], "بيتٌ في الجنّة": ["t:صلاة", "r:جنة"], "تحريمك على النار": ["t:صلاة", "r:نار"], "دعوة النبي ﷺ لك بالرحمة": ["t:صلاة", "r:قرب"], "صدقةٌ عن كلّ مفصلٍ في جسدك": ["t:صلاة", "r:أجر"], "مغفرة ١٠ أيّام": ["t:جمعة", "r:مغفرة"], "أجر سنة صيامًا وقيامًا… عن كلّ خطوة": ["t:جمعة", "r:أجر"], "كأنّك قدّمت بَدَنةً لله": ["t:جمعة", "r:أجر"], "تكفير سنتين": ["t:موسم", "r:مغفرة"], "تكفير سنة": ["t:موسم", "r:مغفرة"], "كأنّك صُمتَ الدهر": ["t:موسم", "r:أجر"], "صيام الدهر كلّه": ["t:موسم", "r:أجر"], "أجر حجّة": ["t:موسم", "r:أجر"], "أحبُّ العمل إلى الله": ["t:موسم", "r:قرب"], "١٠ صلوات من الله عليك": ["t:أتيح", "r:قرب"], "١٠ درجات، ومحو ١٠ خطيئات": ["t:أتيح", "r:مغفرة", "r:جنة"], "الجنّة تدعو لك… والنار تستجير لك": ["t:أتيح", "r:جنة", "r:نار"], "١٠ حسنات لكلّ حرف": ["t:أتيح", "r:أجر"], "أجر ثُلث القرآن": ["t:أتيح", "r:أجر"], "١٠٠٠ صلاة": ["t:أتيح", "r:أجر"], "١٠٠ ألف صلاة": ["t:أتيح", "r:أجر"], "٧٠ سنة بعيدًا عن النار": ["t:أتيح", "r:نار"], "٧٠٠ ضعف": ["t:أتيح", "r:أجر"], "درهمٌ يسبق ١٠٠ ألف": ["t:أتيح", "r:أجر"], "٧٠ ألف ملَك يصلّون عليك": ["t:أتيح", "r:قرب"], "قيراطان… مثل جبلين عظيمين": ["t:أتيح", "r:أجر"], "مرافقة النبي ﷺ يوم القيامة": ["t:أتيح", "r:جنة", "r:قرب"], "١٠ حسنات… إلى ٧٠٠ ضعف": ["t:أتيح", "r:أجر"], "حسنةٌ كاملة… بلا عمل": ["t:أتيح", "r:أجر"], "خيرٌ من صيام شهرٍ وقيامه": ["t:أتيح", "r:أجر"], "١٠٠ حسنة": ["t:أتيح", "r:أجر"]},PZCH=[["r", "ماذا تريد؟", [["مغفرة", "مغفرة الذنوب"], ["جنة", "الجنّة ودرجاتها"], ["نار", "النجاة من النار"], ["أجر", "أجورٌ مضاعفة"], ["قرب", "رحمةٌ وقُرب"]]], ["t", "متى؟", [["يوم", "كلّ يوم"], ["صلاة", "مع الصلاة"], ["جمعة", "الجمعة"], ["موسم", "المواسم"], ["أتيح", "متى أتيح لك"], ["كل", "الكلّ"]]]];let PZF=null;
function pzSel(b){const f=S.pzf;if(!f)return null;return b.items.map((x,k)=>k).filter(k=>f==='t:كل'||(PZTAG[b.items[k].p]||[]).includes(f))}
function prizes(i){const b=BAGS[i],td=todayPrizes(b).slice(0,3),hn=hijriName(),f=S.pzf||'',sel=pzSel(b);PZF=sel;
 const og=f?f.split(':')[0]:(S.pzg||'');
 const row=(x,k,why)=>`<button class="prr" data-pz="${i}.${k}">${why?`<em>${why}</em>`:''}<b>${hiN(x.p)}</b><span>${x.d}</span></button>`;
 const G=PZCH.find(g=>g[0]===og);
 app.innerHTML=`<section class="scr open pop prp"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${b.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${b.name}</h2><p class="sub">أعمالٌ خفيفة… ثقيلةٌ في الميزان.</p>
 <div class="pzin"><p>أعمالٌ يسيرة، وعدَ الله عليها جوائزَ عظيمة.</p><blockquote>﴿وَفِي ذَٰلِكَ فَلۡيَتَنَافَسِ ٱلۡمُتَنَٰفِسُونَ﴾<small>المطفّفين: ٢٦</small></blockquote></div>
 ${td.length?`<h3 class="prh">جوائز اليوم${hn?`<small>${hn}</small>`:''}</h3><div class="prl">${td.map(o=>row(b.items[o.k],o.k,o.why)).join('')}</div>`:''}
 <div class="pzg"><button class="${og==='r'?'on':''}" data-pzg="r">حسب الجائزة</button><button class="${og==='t'?'on':''}" data-pzg="t">حسب الوقت</button></div>
 ${G?`<div class="pzcr">${G[2].map(c=>{const key=G[0]+':'+c[0];return `<button class="chip${f===key?' on':''}" data-pzf="${key}">${c[1]}</button>`}).join('')}</div>`:''}
 ${sel?`<div class="prl prres">${sel.map(k=>row(b.items[k],k)).join('')}</div>`:''}
 </section>`}
function pzGrp(g,i){const cur=S.pzf?S.pzf.split(':')[0]:(S.pzg||'');S.pzg=cur===g?null:g;S.pzf=null;save();const y=window.scrollY;prizes(i);window.scrollTo(0,y)}
function pzPick(key,i){S.pzf=S.pzf===key?null:key;save();const y=window.scrollY;prizes(i);const r=document.querySelector('.prres');if(r&&S.pzf)setTimeout(()=>r.scrollIntoView({behavior:'smooth',block:'start'}),40);else window.scrollTo(0,y)}