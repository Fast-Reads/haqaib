/* ==== js/feat/062-rewards.js ==== */
/*REWARDS*/(function(){
/* مكافآت التعلّم (تجربة بثلاثة أشكال، يُختار واحدٌ منها):
   ١ «سمائي»: كلّ عنوانٍ تتعلّمه نجمة، وكلّ حقيبةٍ كوكبة؛ إذا اكتملت الكوكبة صار «تحدّي الحقيبة» جاهزًا.
   ٢ «مكتبتي»: كلّ عنوانٍ تتعلّمه كتابٌ على رفّ حقيبته، ومع العدد ألقابٌ للمسافر؛ الرفّ الكامل يعطيك «خلاصة الحقيبة» وتحدّيها.
   ٣ «خزانتي»: تذكارات القصص وتذكار كلّ حقيبة في قوالب، والمكان الفارغ يبيّن أنّ تذكارًا قادم.
   ٠: كما كان (التذكارات القديمة). العدّ من إتمام العناوين نفسه (isDone)، والقصص الطويلة تُعدّ من إتمامها. */
if(typeof BAGS==='undefined'||typeof trip!=='function'||typeof home!=='function')return;
const MK='hqRwMode',RK='hqRw',DEF=window.RW_DEFAULT||0;
const m=()=>2;
/* «مكتبتي» مخفيّة حين HQ_LIB_OFF (في 061-road-off.js): لا رابط ولا كتب ولا رسائل عنها، والتقدّم المحفوظ يبقى كما هو */
const OFF=()=>!!window.HQ_LIB_OFF;
const R=()=>{try{return JSON.parse(localStorage.getItem(RK))||{}}catch(e){return {}}};
const RS=o=>{try{localStorage.setItem(RK,JSON.stringify(o))}catch(e){}};
const lj=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DEMO=()=>false;
const FULL=()=>false;
const hsh=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)};
/* القصص الطويلة: [المفتاح، الاسم، مفتاح الحفظ، الحقيبة، الكائن] */
const LONG=()=>[['yusuf','قصّة يوسف','hqStoryYusuf','b12',window.STORY],['makka','في مكّة','hqMakka','b1',window.MAKKA],['hijra','طريق الهجرة','hqHijra','b1',window.HIJRA],['madina','الحياة في المدينة','hqMadina','b1',window.MADINA],['badr','بدر الكبرى','hqBadr','b1',window.BADR],['uhud','أُحد','hqUhud','b1',window.UHUD],['ahzab','الأحزاب','hqAhzab','b1',window.AHZAB],['hudaybiya','الحديبية','hqHudaybiya','b1',window.HUDAYBIYA]].filter(x=>x[4]);
const SEER=()=>LONG().filter(x=>x[4].G);
const SKIP=b=>!b.titles||!b.titles.length||b.kind==='prizes'||b.kind==='puzzle'||b.id==='b15'||b.id==='b7'||b.id==='b5'/* طمأنينة والأدعية بلا كتب */||b.id==='b17'/* «بينَ الدفّتين» بلا مكتبة */;
/* ألوان المكافآت: ألوان جلود كتبٍ هادئة، لونٌ لكلّ حقيبة */
const PAL=['#8b4a3c','#3f5a4a','#33486b','#9a7330','#5b4a6e','#7a3b4b','#2f5f63','#6e4a35','#556b3f','#4a4f7a','#8a5a2b','#5f3f5a'];
/* حالة كلّ حقيبة */
function bags(){const dm=DEMO(),L=LONG(),out=[];
 BAGS.forEach((b,i)=>{if(SKIP(b))return;
  const it=b.titles.filter(t=>!t.list).map(t=>({k:b.id+'/'+t.id,n:t.name,d:dm?(FULL()||hsh(b.id+t.id)%100<62||out.length<1):isDone(b,t)}));
  L.filter(x=>x[3]===b.id).forEach(x=>it.push({k:'long/'+x[0],n:x[1],long:x[0],d:dm?(FULL()||hsh(x[0])%100<70):!!lj(x[2]).done}));
  if(dm&&out.length<2)it.forEach(x=>x.d=true);const d=it.filter(x=>x.d).length;out.push({b,i,id:b.id,name:b.name,color:PAL[out.length%PAL.length],it,d,n:it.length,full:d===it.length})});
 return window.BAGRANK?out.sort((x,y)=>BAGRANK(x.id)-BAGRANK(y.id)):out}
const learned=B=>B.reduce((a,x)=>a+x.d,0);
const total=B=>B.reduce((a,x)=>a+x.n,0);
/* ألقاب المسافر */
const RANKS=[[0,'مسافرٌ جديد'],[5,'حاملُ الزاد'],[12,'رفيقُ الطريق'],[25,'رحّالة'],[40,'راوي القصص'],[60,'دليلُ القافلة'],[85,'صاحبُ الحقائب']];
const rank=n=>{let k=0;RANKS.forEach((r,j)=>{if(n>=r[0])k=j});return k};
/* التحدّي: خمسة أسئلة من أسئلة الحقيبة نفسها */
const QS=b=>{const a=[];(b.titles||[]).forEach(t=>(t.cards||[]).forEach(c=>{if(c.t==='game'&&c.o&&c.a!=null)a.push(c)}));return a};
const chOf=id=>{const c=(R().ch||{})[id];return c||null};
const chPass=(id)=>{if(DEMO()&&hsh(id)%3===0)return true;const c=chOf(id);return !!(c&&c.p)};
function chStart(bi){const b=BAGS[bi];const q=QS(b);if(!q.length)return;const pick=shuffle(q).slice(0,5);
 run({id:'_ch.'+b.id,name:'تحدّي «'+b.name+'»',cards:pick},{bi})}
/* الأيقونات */
const BI={b1:'<path d="M50 84C22 64 14 46 22 33c8-12 23-11 28 1 5-12 20-13 28-1 8 13 0 31-28 51z"/>',
 b13:'<path d="M38 24h24M42 24l-7 12v32l7 12h16l7-12V36l-7-12M50 12v12"/><path d="M50 44c-6 7-6 13 0 17 6-4 6-10 0-17z"/>',
 b14:'<path d="M12 84l28-42 14 20 10-14 24 36zM62 48V18l18 7-18 7"/>',
 b3:'<path d="M30 14h40M30 86h40M35 14c0 24 30 22 30 36S35 64 35 86M65 14c0 24-30 22-30 36s30 14 30 36"/>',
 b4:'<path d="M50 30c-10-8-24-8-34-4v52c10-4 24-4 34 4 10-8 24-8 34-4V26c-10-4-24-4-34 4zM50 30v52"/>',
 b5:'<path d="M60 16a34 34 0 1 0 0 68 27 27 0 1 1 0-68z"/><path d="M72 30l2 6 6 1-5 4 2 6-5-3-5 3 2-6-5-4 6-1z"/>',
 b6:'<circle cx="50" cy="62" r="15"/><path d="M12 78h76M50 34V22M27 42l-8-8M73 42l8-8M22 62H10M90 62H78"/>',
 b7:'<path d="M50 12l32 11v23c0 21-14 35-32 42-18-7-32-21-32-42V23z"/><path d="M36 50l10 10 18-20"/>',
 b8:'<path d="M50 90V44M50 44c-6-14-20-18-33-13 12 2 21 8 25 18M50 44c6-14 20-18 33-13-12 2-21 8-25 18M50 44c-3-15-13-25-23-27M50 44c3-15 13-25 23-27"/>',
 b9:'<path d="M32 12h36v76L50 72 32 88z"/>',
 b12:'<path d="M12 64h76L76 84H24zM50 64V14M50 18l26 38H50M50 26L32 56h18"/>',
 b11:'<path d="M14 52h10l6-18 8 34 8-44 8 52 8-36 6 12h18"/>'};
const STAR='<path d="M50 10l11 27 29 2-22 19 7 28-25-15-25 15 7-28-22-19 29-2z"/>';
/* نجمةٌ ثمانية (خاتم) لرسم الأختام والألقاب بخطٍّ رفيع */
function kh(cx,cy,R){const r=R*.7654;let d='';for(let i=0;i<16;i++){const a=(i*22.5-90)*Math.PI/180,q=i%2?r:R;d+=(i?'L':'M')+(cx+q*Math.cos(a)).toFixed(1)+' '+(cy+q*Math.sin(a)).toFixed(1)}return d+'Z'}
const WD={b1:'معه',b13:'المُضغة',b14:'سعى',b3:'الساعة',b4:'١١٤',b5:'قريب',b6:'سنّة',b7:'طمأنينة',b8:'الجنّة',b9:'قِف',b12:'نقصّ',b11:'رتّل'};
BI.b16='<path d="M14 78h72M22 78l16-34 12 16 10-22 18 40"/><circle cx="70" cy="26" r="8"/>';WD.b16='رحلات';BI.b17='<path d="M50 30c-10-8-24-9-36-7v50c12-2 26-1 36 7 10-8 24-9 36-7V23c-12-2-26-1-36 7z"/><path d="M50 30v50"/>';WD.b17='الدفّتين';
/* ختم الحقيبة: إطارٌ مقوّس، وفيه خاتمٌ ذهبيّ رفيع وكلمةٌ من اسم الحقيبة */
function seal(w,c,on,label,sz,next){return plaque(label||w,c,on,sz,next,false)}
const icn=(g,c,w)=>`<svg viewBox="0 0 100 100" aria-hidden="true" style="stroke:${c}${w?';stroke-width:'+w:''}">${g}</svg>`;
const ARCH='M6 98V42C6 19 22 4 40 4s34 15 34 38v56z';
/* قالب التذكار (الخيار ٣) */
const pl=(n,o,t,f,m)=>n===1?o:n===2?t:ar(n)+' '+(n<=10?f:m);
function wrapT(t){const w=String(t).split(/\s+/).filter(Boolean).reduce((a,x)=>{if(x==='ﷺ'&&a.length)a[a.length-1]+=' '+x;else a.push(x);return a},[]),L=[];let cur='';w.forEach(x=>{if(cur&&(cur+' '+x).length>9){L.push(cur);cur=x}else cur=cur?cur+' '+x:x});if(cur)L.push(cur);if(L.length>3){L[2]=L.slice(2).join(' ');L.length=3}return L}
/* لوحة التذكار: قوسٌ بإطارٍ ذهبيّ رفيع، وفيه اسم التذكار بخطٍّ عربيّ، بلا رسومات */
function plaque(name,c,on,sz,next,secret){const id='pq'+(hsh(name+c)%1e6),L=wrapT(name),ml=Math.max(...L.map(x=>x.length),3),fs=Math.max(8,Math.min(13.5,52/(ml*.5))*(L.length>2?.84:1)),lh=fs*1.28,y0=(on?57:52)-(L.length-1)*lh/2+fs*.34;
 const txt=(fill,op)=>L.map((l,k)=>`<text x="40" y="${(y0+k*lh).toFixed(1)}" text-anchor="middle" class="swd" style="font-size:${fs.toFixed(1)}px;fill:${fill};fill-opacity:${op}">${esc(l)}</text>`).join('');
 const orn=(col,op,fill)=>`<path d="${kh(40,23,5.5)}" fill="${fill?col:'none'}" stroke="${col}" stroke-opacity="${op}" fill-opacity="${op}" stroke-width=".8"/><path d="M24 23h9M47 23h9" stroke="${col}" stroke-opacity="${op*.7}" stroke-width=".6"/>`;
 return `<span class="rwa${on?' on':''}${next?' nx':''}" style="--c:${c}${sz?';--s:'+sz+'px':''}"><svg viewBox="0 0 80 102" aria-hidden="true">${on?`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#1f1a14" stop-opacity=".96"/></linearGradient><pattern id="${id}p" width="13" height="13" patternUnits="userSpaceOnUse" x="33.5" y="16.5"><path d="${kh(6.5,6.5,3.6)}" fill="none" stroke="#e7cc8a" stroke-opacity=".16" stroke-width=".45"/><path d="M0 0l2 2M13 0l-2 2M0 13l2-2M13 13l-2-2" stroke="#e7cc8a" stroke-opacity=".12" stroke-width=".45"/></pattern><radialGradient id="${id}g" cx=".5" cy=".05" r=".75"><stop offset="0" stop-color="#fff4d6" stop-opacity=".22"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient></defs><path d="${ARCH}" fill="url(#${id})"/><path d="${ARCH}" fill="url(#${id}p)"/><path d="${ARCH}" fill="url(#${id}g)" stroke="#c9a457" stroke-width="1.4"/><path d="M13 94V45c0-16 12-28 27-28s27 12 27 28v49z" fill="#1f1a14" fill-opacity=".28" stroke="#e3c27a" stroke-opacity=".45" stroke-width=".5"/>${orn('#e3c27a',1,true)}${txt('#f0d692',1)}<path d="M31 84h7M42 84h7" stroke="#e3c27a" stroke-opacity=".6" stroke-width=".6"/><path d="M40 81.5l2.5 2.5-2.5 2.5-2.5-2.5z" fill="#e3c27a" fill-opacity=".8"/>`
  :`<path d="${ARCH}" fill="rgba(var(--k-inkr),.02)" stroke="${next?c:'#c3b597'}" stroke-width="1.1" stroke-dasharray="3 4"/>${orn(next?c:'var(--k-2a241c)',.18,false)}${secret?'':txt('var(--k-2a241c)',.22)}<text x="40" y="${secret?60:90}" text-anchor="middle" class="sm">${next?'التالي':'قادم'}</text>`}</svg></span>`}
function arch(g,c,on,label,sz,next){return plaque(label||'',c,on,sz,next,true)}
/* ===== الأنماط ===== */
const css=`
.rwh{display:flex;align-items:center;gap:12px;width:100%;margin:2px 0 14px;padding:12px 14px;border-radius:18px;border:1px solid rgba(var(--k-inkr),.08);background:var(--k-fbf7ee);color:var(--k-2a241c);text-align:start;font:inherit}
.rwh .rwi{flex:none;width:52px;height:52px;border-radius:14px;display:grid;place-items:center}
.rwh .rwi svg{width:34px;height:34px}
.rwh span.t{flex:1;min-width:0}
.rwh b{display:block;font:700 18px/1.4 "Amiri",serif}
.rwh small{display:block;font:500 12.5px/1.7 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.rwh em{font-style:normal;color:var(--ac,var(--k-8b5e3c));font-weight:700}
.rwh .rwbar{display:block;height:4px;border-radius:9px;background:rgba(var(--k-inkr),.08);margin-top:6px;overflow:hidden}.rwh .rwbar i{display:block;height:100%;background:#d0a24a;border-radius:9px}
.rwh.sky .rwi{background:radial-gradient(circle at 50% 35%,#24305a,#0d1330)}
.rwh.lib .rwi{background:radial-gradient(circle at 50% 35%,#4a3826,#231a12)}
.rwh.cab .rwi{background:radial-gradient(circle at 50% 35%,#4a3826,#231a12)}
.rwpg{padding-bottom:140px}
.rwpg h2.bn{margin-bottom:2px}
.rwset{max-width:520px;margin:22px auto 8px}
.rwint{max-width:440px;margin:0 auto 16px;padding:14px 16px;border-radius:16px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4);font:500 14px/1.9 "Noto Naskh Arabic",serif;color:var(--k-4a3f30)}
.rwint p{margin:0 0 6px}.rwint ul{margin:0;padding:0 18px 0 0}.rwint li{margin:2px 0;color:var(--k-6b5e4a)}
.rwtop{text-align:center;margin:6px 0 16px}
.rwtop .n{display:block;font:700 54px/1.1 "Amiri",serif;color:var(--k-2a241c)}
.rwtop .l{display:block;font:500 14px/1.8 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.rwrk{display:flex;align-items:center;gap:10px;margin:0 auto 18px;max-width:420px;padding:10px 14px;border-radius:16px;background:var(--k-fbf7ee);border:1px solid var(--k-e2d8c4)}
.rwrk .rwbg{flex:none;position:relative;width:46px;height:46px;display:grid;place-items:center;filter:drop-shadow(0 2px 4px rgba(120,80,20,.25))}
.rwrk .rwbg svg{position:absolute;inset:0;width:100%;height:100%}
.rwrk .rwbg i{position:relative;font:700 17px "Amiri",serif;font-style:normal;color:#3a2a10}
.rwrk span{flex:1}.rwrk b{display:block;font:700 17px "Amiri",serif}.rwrk small{display:block;font:500 12.5px/1.6 "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.rwrk i{display:block;height:4px;border-radius:9px;background:rgba(var(--k-inkr),.08);margin-top:5px;overflow:hidden}.rwrk i u{display:block;height:100%;width:var(--p);background:#c8913a}
/* السماء */
.rwsky{margin:0 -20px;padding:18px 16px 30px;background:linear-gradient(180deg,#0b1030 0%,#18224d 45%,#2a2552 80%,#3a2a4a 100%);color:#e9e4ff;border-radius:22px;position:relative;overflow:hidden}
.rwsky:before{content:"";position:absolute;inset:0;background-image:radial-gradient(1px 1px at 12% 18%,#fff8,transparent),radial-gradient(1px 1px at 72% 9%,#fff6,transparent),radial-gradient(1px 1px at 40% 33%,#fff5,transparent),radial-gradient(1px 1px at 88% 41%,#fff6,transparent),radial-gradient(1px 1px at 22% 63%,#fff5,transparent),radial-gradient(1px 1px at 61% 74%,#fff6,transparent),radial-gradient(1px 1px at 8% 88%,#fff5,transparent),radial-gradient(1px 1px at 93% 92%,#fff5,transparent);background-size:100% 340px;pointer-events:none}
.rwcon{position:relative;margin:0 0 6px;padding:10px 4px 4px}
.rwcon h4{display:flex;justify-content:space-between;align-items:baseline;margin:0;font:700 19px "Amiri",serif;color:#f3eeff}
.rwcon h4 span{font:500 12.5px "Noto Naskh Arabic",serif;color:#b8b0df}
.rwcon.full h4{color:#f6d987}
.rwcon svg.sk{display:block;width:100%;height:auto;overflow:visible}
.rwcon .ln{fill:none;stroke:#f6d987;stroke-opacity:.55;stroke-width:1.1;stroke-dasharray:3 3}
.rwcon .ln0{fill:none;stroke:#b8b0df;stroke-opacity:.12;stroke-width:1}
.rwcon .st{fill:#5b5f8c}
.rwcon .st.on{fill:#fff4cf;filter:drop-shadow(0 0 4px #ffd970)}
.rwcon .st.lg{fill:#9ad0ff}
.rwcon .st.on.lg{fill:#e6f4ff;filter:drop-shadow(0 0 5px #9ad0ff)}
.rwcon .st.on{animation:rwtw 3.2s ease-in-out infinite}
.rwcon .st.on:nth-of-type(3n){animation-delay:1.1s}.rwcon .st.on:nth-of-type(3n+1){animation-delay:2s}
@keyframes rwtw{50%{opacity:.62}}
.rwcon .st.new{animation:rwnew 1.4s ease-out 2}
@keyframes rwnew{0%{transform-box:fill-box;transform-origin:center;transform:scale(2.6)}100%{transform:scale(1)}}
.rwcon .nm{font:600 10.5px "Noto Naskh Arabic",serif;fill:#cfc8f2;opacity:.0}
.rwcon.open .nm{opacity:.9}
.rwact{display:flex;gap:8px;flex-wrap:wrap;margin:2px 0 0}
.rwbtn{min-height:38px;padding:0 16px;border-radius:99px;border:1px solid rgba(246,217,135,.55);background:rgba(246,217,135,.12);color:#f6d987;font:600 13.5px "Noto Naskh Arabic",sans-serif}
.rwbtn.gh{border-color:rgba(184,176,223,.3);background:none;color:#cfc8f2}
.rwlock{font:500 12.5px/1.7 "Noto Naskh Arabic",serif;color:#a9a2d6}
.rwlock b{color:#f6d987}
.rwdone{font:600 13px "Noto Naskh Arabic",serif;color:#f6d987}
/* المكتبة */
.rwshelf{margin:0 0 22px}
.rwrv{margin:0 0 26px;padding:14px 12px 12px;border-radius:18px;background:linear-gradient(180deg,#2e241a,#1f1912);color:#efe3c8;box-shadow:0 6px 16px rgba(40,25,10,.18)}
.rwrv h4{display:flex;justify-content:space-between;align-items:baseline;margin:0 4px 8px;font:700 19px "Amiri",serif;color:#f0d692}
.rwrv h4 span{font:500 12.5px "Noto Naskh Arabic",serif;color:#bfae8c}
.rwrv .rwbooks{min-height:104px;border-bottom-color:#8a6238;flex-wrap:nowrap;overflow-x:auto}
.rwrv p{margin:10px 4px 8px;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:#d8c8a6}
.rwrv .rwact button{height:38px;padding:0 14px;border-radius:99px;font:600 13px "Noto Naskh Arabic",serif;border:1px solid #c9a457;background:none;color:#f0d692}
.rwrv .rwact button.rvp{background:#e3c27a;color:#1f1a14;border-color:#e3c27a}
.rwrvx{align-self:center;margin:auto;font:500 13px "Noto Naskh Arabic",serif;color:#8f7f60}
.rwrv.sel{outline:2px solid #e3c27a;outline-offset:2px}
.rwbk.mv{background:none;box-shadow:inset 0 0 0 1.2px rgba(var(--k-inkr),.25);border:0}
.rwbk.mv:before,.rwbk.mv:after{display:none}
.rwbk.pk{animation:rwpk 1.6s ease-in-out infinite}
@keyframes rwpk{50%{transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.rwbk.pk{animation:none}}
.rwshelf h4{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 6px;font:700 19px "Amiri",serif;color:var(--k-2a241c)}
.rwshelf h4 span{font:500 12.5px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.rwbooks{display:flex;align-items:flex-end;gap:3px;min-height:118px;padding:0 8px;border-bottom:9px solid #a8784a;border-radius:2px;box-shadow:0 7px 0 -2px #7c5634,0 12px 14px -8px rgba(60,40,20,.45);background:linear-gradient(180deg,transparent 0,transparent 70%,rgba(120,80,40,.06) 100%);overflow-x:auto;scrollbar-width:none}
.rwbk{flex:none;position:relative;width:var(--w,26px);height:var(--h,104px);border-radius:3px 3px 1px 1px;background:linear-gradient(90deg,rgba(0,0,0,.18),rgba(255,255,255,.12) 30%,rgba(0,0,0,.06) 70%,rgba(0,0,0,.22)),var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.12);display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer;padding:0}
.rwbk:before,.rwbk:after{content:"";position:absolute;left:3px;right:3px;height:2px;background:rgba(246,217,135,.75)}.rwbk:before{top:9px}.rwbk:after{bottom:9px}
.rwbk span{writing-mode:vertical-rl;transform:rotate(180deg);font:600 11.5px/1 "Noto Naskh Arabic",serif;color:#fffaf0;white-space:nowrap;max-height:80px;overflow:hidden;text-overflow:ellipsis}
.rwbk.e{background:none;box-shadow:none;border:1.5px dashed #c8b99c;cursor:default}
.rwbk.e:before,.rwbk.e:after{display:none}
.rwbk.e span{color:#b6a787;font-size:13px;transform:none;writing-mode:horizontal-tb}
.rwbk.e.nx{border-color:var(--c);border-style:dashed;background:rgba(var(--acr),.04)}
.rwbk.e.nx span{color:var(--c)}
.rwbk.new{animation:rwbk 1s ease-out}
@keyframes rwbk{0%{transform:translateY(-40px);opacity:0}70%{transform:translateY(3px);opacity:1}100%{transform:none}}
.rwscr{display:flex;align-items:center;gap:10px;margin:12px 0 0;padding:10px 12px;border-radius:14px;border:1px solid var(--k-e2d8c4);background:var(--k-fbf7ee)}
.rwscr.lk{opacity:.7}
.rwscr svg{flex:none;width:34px;height:34px;fill:none;stroke:var(--k-8b5e3c);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.rwscr span{flex:1;font:500 13px/1.7 "Noto Naskh Arabic",serif;color:var(--k-5a4f40)}.rwscr b{display:block;font:700 15px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}
.rwscr button{flex:none;min-height:36px;padding:0 14px;border-radius:99px;border:1px solid rgba(var(--k-acr),.4);background:var(--k-8b5e3c);color:var(--k-fffaf2);font:600 13px "Noto Naskh Arabic",sans-serif}
.rwscr button.gh{background:none;color:var(--k-8b5e3c)}
.rwsum{margin:10px 0 0;padding:12px 14px;border-radius:14px;background:#fffaf0;border:1px solid #e9dcc0;font:500 14px/1.9 "Noto Naskh Arabic",serif;color:#3a3226}
/* الخزانة */
.rwa{display:inline-flex;flex-direction:column;align-items:center;gap:3px;width:var(--s,64px);vertical-align:top}
.rwa svg{display:block;width:100%;height:auto;overflow:visible}
.rwa text{font:600 10px "Noto Naskh Arabic",serif;fill:#a8997c}
.rwa text.sm{font-size:9.5px}
.rwcab .rwa{--s:74px}
.rwa text.swd{font-family:"Amiri",serif;font-weight:700;fill:#f0d692}
.rwsw{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:85;display:flex;flex-direction:column;gap:6px;max-width:440px;margin:0 auto;padding:8px 10px;border-radius:16px;background:rgba(31,26,20,.92);color:var(--k-f5efe3);font:600 12.5px "Noto Naskh Arabic",sans-serif;box-shadow:0 8px 22px rgba(0,0,0,.28);direction:rtl}
.rwsw div{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.rwsw span{min-width:52px;color:#d9c9a8}
.rwsw button{height:32px;padding:0 11px;border-radius:99px;background:none;color:var(--k-f5efe3);font:inherit;border:1px solid rgba(var(--k-paperr),.22)}
.rwsw button.on{background:#e3c27a;color:#1f1a14;border-color:#e3c27a}
.rwa.nx text{fill:var(--c)}
.rwa.nx>svg>path{animation:rwpl 2.2s ease-in-out infinite}
@keyframes rwpl{50%{stroke-opacity:.35}}
.rwa b{display:block;max-width:100%;font:600 11.5px/1.45 "Noto Naskh Arabic",serif;color:var(--k-2a241c);text-align:center}
.rwa:not(.on) b{color:#b3a487}
.rwa.on>svg{filter:drop-shadow(0 3px 5px rgba(60,40,20,.25))}
.rwa.new>svg{animation:rwin .9s cubic-bezier(.2,.8,.3,1.3)}
@keyframes rwin{0%{transform:scale(.3) translateY(30px);opacity:0}100%{transform:none;opacity:1}}
.rwcab{margin:0 0 22px;padding:14px 12px 12px;border-radius:20px;background:linear-gradient(180deg,#f3e7cf,#ead9b8);border:1px solid #dcc79f;box-shadow:inset 0 1px 0 #fff8}
.rwcab h4{display:flex;justify-content:space-between;align-items:baseline;margin:0 4px 10px;font:700 19px "Amiri",serif;color:var(--k-2a241c)}
.rwcab h4 span{font:500 12.5px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.rwcells{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:12px 8px;justify-items:center}
.rwgift{display:flex;flex-direction:column;align-items:center;gap:8px;align-self:center;margin:6px auto 0;padding:12px 14px 10px;border-radius:18px;background:linear-gradient(180deg,#f6ecd6,#efe0c0);border:1px solid #dfc99d;max-width:330px;width:100%}
.rwgift .gt{font:700 13px "Noto Naskh Arabic",serif;color:#7a5a2c}
.rwgift .gr{display:flex;justify-content:center;gap:5px;flex-wrap:wrap}
.rwgift .gr .rwa{--s:30px}.rwgift .gr .rwa text{display:none}
.rwsh{position:fixed;inset:0;z-index:80;display:flex;align-items:flex-end;justify-content:center;background:rgba(20,16,10,.42);animation:rwfd .2s}
.rwsh>div{width:100%;max-width:480px;max-height:86vh;overflow:auto;border-radius:24px 24px 0 0;background:var(--k-f5efe3);padding:18px 16px calc(18px + env(safe-area-inset-bottom));animation:rwup .3s cubic-bezier(.2,.8,.3,1)}
.rwsh h3{margin:0 0 4px;text-align:center;font:700 22px "Amiri",serif;color:var(--k-2a241c)}
.rwsh p.s{margin:0 0 14px;text-align:center;font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.rwsh .ghost{margin-top:14px}
@keyframes rwfd{from{opacity:0}}@keyframes rwup{from{transform:translateY(40px);opacity:.3}}
/* الاحتفال */
.rwcel{position:fixed;left:0;right:0;bottom:0;z-index:90;display:flex;justify-content:center;padding:0 12px calc(14px + env(safe-area-inset-bottom));pointer-events:none}
.rwcel>div{pointer-events:auto;width:100%;max-width:440px;border-radius:22px;padding:14px 14px 12px;display:flex;align-items:center;gap:12px;box-shadow:0 14px 40px rgba(20,14,6,.32);animation:rwup .45s cubic-bezier(.2,.8,.3,1.2)}
.rwcel.sky>div{background:linear-gradient(135deg,#0f1638,#2a2552);color:#f3eeff}
.rwcel.lib>div,.rwcel.cab>div{background:var(--k-fffaf2);border:1px solid #e2d3b4;color:var(--k-2a241c)}
.rwcel .ci{flex:none;width:54px;height:54px;display:grid;place-items:center}
.rwcel .ci svg{width:46px;height:46px}
.rwcel span.t{flex:1;min-width:0}
.rwcel b{display:block;font:700 17px/1.4 "Amiri",serif}
.rwcel small{display:block;font:500 12.5px/1.6 "Noto Naskh Arabic",serif;opacity:.8}
.rwcel button{flex:none;min-height:38px;padding:0 14px;border-radius:99px;font:600 13px "Noto Naskh Arabic",sans-serif;border:1px solid currentColor;background:none;color:inherit}
/* مبدّل التجربة */
html.rw1 .hjbagb,html.rw1 .mdbagb,html.rw1 .bdbagb,html.rw1 .uhbagb,html.rw2 .hjbagb,html.rw2 .mdbagb,html.rw2 .bdbagb,html.rw2 .uhbagb{display:none!important}
html.rw1 [data-hjbag].ghost,html.rw1 [data-mdbag].ghost,html.rw1 [data-bdbag].ghost,html.rw1 [data-uhbag].ghost,html.rw2 [data-hjbag].ghost,html.rw2 [data-mdbag].ghost,html.rw2 [data-bdbag].ghost,html.rw2 [data-uhbag].ghost{display:none!important}
html.rw1 .hjstats>div:last-child,html.rw1 .mdstats>div:last-child,html.rw1 .bdstats>div:last-child,html.rw1 .uhstats>div:last-child,html.rw2 .hjstats>div:last-child,html.rw2 .mdstats>div:last-child,html.rw2 .bdstats>div:last-child,html.rw2 .uhstats>div:last-child{display:none!important}
/* رفّ التحف */
.rwor{margin:0 0 26px;padding:14px 12px 12px;border-radius:18px;background:radial-gradient(120% 80% at 50% 0,#3a2a1c,#22180f 70%);color:#efe3c8;box-shadow:0 6px 16px rgba(40,25,10,.2),inset 0 0 0 1px rgba(201,164,87,.25)}
.rwor h4{display:flex;justify-content:space-between;align-items:baseline;margin:0 4px 10px;font:700 19px "Amiri",serif;color:#f0d692}
.rwor h4 span{font:500 12.5px "Noto Naskh Arabic",serif;color:#bfae8c}
.rwnis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px 8px;padding:4px 2px 0}
.rwni{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:104px;padding:10px 4px 0;border:0;border-radius:40px 40px 4px 4px;background:radial-gradient(70% 55% at 50% 38%,rgba(255,226,160,.22),transparent 70%),linear-gradient(180deg,#2a1e13,#1a120b);box-shadow:inset 0 0 0 1px rgba(201,164,87,.35),inset 0 -8px 0 #5a3d24,inset 0 -9px 0 rgba(255,220,150,.25);cursor:pointer;font:inherit;color:inherit}
.rwni svg{width:auto;height:78px;max-width:100%;margin-bottom:8px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.45))}
.rwni.on{box-shadow:inset 0 0 0 1.5px #e3c27a,inset 0 -8px 0 #5a3d24,0 0 14px rgba(240,214,146,.3)}
.rwni.nx{cursor:default;background:linear-gradient(180deg,#22180f,#170f09)}
.rwni .sil{filter:brightness(0) opacity(.42);margin-bottom:8px}
.rwni em{position:absolute;top:8px;left:0;right:0;font:600 10.5px/1.4 "Noto Naskh Arabic",serif;font-style:normal;color:#cdb98d;text-align:center}
.rwni em b{color:#f0d692}
.rworcap{margin:12px 4px 2px;font:500 13px/1.8 "Noto Naskh Arabic",serif;color:#d8c8a6;text-align:center}
.rworcap b{color:#f0d692;font-weight:700}
.rwbe{flex:none;align-self:flex-end;display:flex;align-items:flex-end;height:80px;margin-inline-start:auto;padding:0 4px;cursor:pointer}
.rwbe svg{height:78px;width:auto;filter:drop-shadow(0 2px 3px rgba(60,35,10,.35))}
.rwcel .ci svg[viewBox="0 0 64 84"]{width:auto;height:100%}
/* سياق سؤال المراجعة */
.gq .rvc{display:block;margin:0 auto 16px;max-width:30em;max-height:10.5em;overflow:auto;padding:10px 14px;border-radius:12px;background:rgba(127,127,127,.1);border:1px solid rgba(127,127,127,.25);font:500 14.5px/1.85 "Noto Naskh Arabic",serif;color:inherit;opacity:.88;text-align:right}
.gq .rvc b{display:block;margin-bottom:2px;font:700 12px "Noto Naskh Arabic",serif;opacity:.7}
@media (max-width:380px){.rwnis{grid-template-columns:repeat(3,1fr)}}
/* الخزانة الواحدة: الكتب والتحف معًا */
.rwcase{position:relative;margin:4px 0 26px;padding:0 9px 0;border-radius:6px 6px 3px 3px;background:linear-gradient(90deg,#3c2716,#54371f 12%,#4a301b 50%,#54371f 88%,#3c2716);box-shadow:0 10px 22px rgba(40,25,10,.28),inset 0 0 0 1px rgba(0,0,0,.25)}
.rwcrown{position:relative;height:30px;margin:0 -9px 0;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#6a4728,#4a301b);box-shadow:inset 0 -3px 0 #2e1d0f,inset 0 2px 0 rgba(255,220,160,.18)}
.rwcrown svg{position:absolute;left:50%;top:-14px;width:40px;height:40px;transform:translateX(-50%);filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}
.rwcin{padding:10px 6px 0;background:repeating-linear-gradient(90deg,rgba(255,235,200,.018) 0 2px,transparent 2px 11px),linear-gradient(180deg,#2c1e12,#1c130b);box-shadow:inset 0 12px 18px -8px rgba(0,0,0,.6),inset 0 0 0 1px rgba(0,0,0,.4);color:#efe3c8}
.rwplinth{height:16px;margin:0 -9px;border-radius:0 0 3px 3px;background:linear-gradient(180deg,#5a3b21,#2e1d0f);box-shadow:inset 0 2px 0 rgba(255,220,160,.15)}
.rwcap{margin:4px 6px 12px;text-align:center;font:500 12.5px/1.8 "Noto Naskh Arabic",serif;color:#cdb98d}
.rwcase .rwshelf,.rwcase .rwrv{margin:0 0 14px;padding:0;background:none;box-shadow:none;border-radius:0;color:inherit}
.rwcase .rwrv.sel{outline:1.5px solid #e3c27a;outline-offset:2px}
.rwcase h4{display:flex;justify-content:space-between;align-items:baseline;margin:0 8px 2px;font:700 18px "Amiri",serif;color:#f0d692}
.rwcase h4 span{font:500 12px "Noto Naskh Arabic",serif;color:#bfae8c}
.rwcase .rwbooks,.rwcase .rwrv .rwbooks{display:flex;flex-wrap:wrap;align-items:flex-start;align-content:flex-start;gap:0 3px;min-height:124px;margin:0 -6px;padding:0 12px;overflow:visible;border:0;border-radius:0;box-shadow:none;
 background:repeating-linear-gradient(180deg,transparent 0 116px,#9a6a3f 116px 117.5px,#6b4527 117.5px 122px,#3d2714 122px 124px),repeating-linear-gradient(180deg,rgba(255,206,130,.14) 0,rgba(255,206,130,.05) 50px,rgba(255,206,130,0) 90px 124px)}
.rwcase .rwbooks>*{margin-top:calc(116px - var(--h,80px));margin-bottom:8px}
.rwcase .rwbk{box-shadow:inset 0 0 0 1px rgba(0,0,0,.2),2px 0 3px rgba(0,0,0,.25)}
.rwcase .rwbk.e{border-color:rgba(205,185,141,.3);box-shadow:none}
.rwcase .rwbk.e span{color:rgba(205,185,141,.55)}
.rwcase .rwbk.e.nx{border-color:rgba(240,214,146,.6);background:rgba(240,214,146,.05)}
.rwcase .rwbk.e.nx span{color:#f0d692}
.rwcase .rwbk.mv{box-shadow:inset 0 0 0 1.2px rgba(240,214,146,.28)}
.rwcase .rwrvx{--h:44px;height:44px;line-height:44px;margin-inline:auto;color:#a8977a}
.rwob{flex:none;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:var(--h);padding:0 5px;border:0;background:none;cursor:pointer;font:inherit;color:inherit}
.rwob svg{height:80px;width:auto;filter:drop-shadow(0 3px 3px rgba(0,0,0,.5))}
.rwob.st svg{height:62px;margin-bottom:-1px}
.rwly{display:flex;flex-direction:column;align-items:center}
.rwly b{display:block;width:var(--w);height:7px;margin-top:-.5px;border-radius:1.5px;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(0,0,0,.2)),var(--c);box-shadow:inset 3px 0 0 rgba(246,217,135,.55),inset -3px 0 0 rgba(246,217,135,.55)}
.rwly b:nth-child(2){transform:translateX(2px)}
.rwob.nx{cursor:default}
.rwob .sil{filter:brightness(0) opacity(.5)}
.rwob em{position:absolute;bottom:calc(100% + 2px);left:-10px;right:-10px;font:600 10.5px/1.3 "Noto Naskh Arabic",serif;font-style:normal;color:#cdb98d;text-align:center;white-space:nowrap}
.rwob em b{color:#f0d692}
.rwcase .rwscr{margin:6px 4px 0;background:rgba(255,236,200,.04);border-color:rgba(205,185,141,.22)}
.rwcase .rwscr span{color:#d8c8a6}.rwcase .rwscr b{color:#f0d692}
.rwcase .rwscr svg{stroke:#e3c27a}
.rwcase .rwscr button{background:#e3c27a;color:#1f1a14;border-color:#e3c27a}
.rwcase .rwscr button.gh{background:none;color:#f0d692;border-color:rgba(227,194,122,.6)}
.rwcase .rwrv p{margin:6px 6px 8px}
.rwcase .rwrv .rwact{padding:0 4px}
.rwcase .rwrv+.rwshelf{padding-top:4px;border-top:1px solid rgba(205,185,141,.12)}

.rwcase .rwrv+.rwmix{padding-top:4px;border-top:1px solid rgba(205,185,141,.12)}
.rwmix{margin:0 0 6px}
.rwcase .rwmix .rwbooks{padding-inline-start:1px}
.rwcase .rwbk{border-radius:4px 4px 2px 2px;background:linear-gradient(90deg,rgba(0,0,0,.42) 0,rgba(0,0,0,.1) 11%,rgba(255,255,255,.17) 30%,rgba(255,255,255,.04) 52%,rgba(0,0,0,.08) 76%,rgba(0,0,0,.42) 100%),var(--c);box-shadow:inset 0 2px 0 rgba(255,240,210,.14),inset 0 -2px 0 rgba(0,0,0,.3),1px 0 0 rgba(0,0,0,.4),3px 1px 5px rgba(0,0,0,.35)}
.rwcase .rwbk:before,.rwcase .rwbk:after{left:2px;right:2px;height:5px;background:none;border-top:1px solid rgba(236,205,130,.8);border-bottom:1px solid rgba(236,205,130,.8)}
.rwcase .rwbk:before{top:8px}.rwcase .rwbk:after{bottom:8px}
.rwcase .rwbk span{color:#f3e2b4;font:600 11px/1 "Noto Naskh Arabic",serif;max-height:calc(var(--h) - 36px);padding:5px 1px;border:1px solid rgba(236,205,130,.42);border-radius:1px;background:rgba(0,0,0,.2)}
.rwcase .rwbk.v1:before,.rwcase .rwbk.v1:after{height:9px;border:0;background:repeating-linear-gradient(180deg,rgba(0,0,0,.35) 0 1px,rgba(255,240,200,.22) 1px 2px,transparent 2px 4px)}
.rwcase .rwbk.v1:before{top:6px}.rwcase .rwbk.v1:after{bottom:6px}
.rwcase .rwbk.v1 span{border:0;background:none;color:#ecd08a}
.rwcase .rwbk.v2{background:linear-gradient(180deg,rgba(0,0,0,.34) 0 17%,transparent 17% 85%,rgba(0,0,0,.34) 85%),linear-gradient(90deg,rgba(0,0,0,.42) 0,rgba(0,0,0,.1) 11%,rgba(255,255,255,.17) 30%,rgba(255,255,255,.04) 52%,rgba(0,0,0,.08) 76%,rgba(0,0,0,.42) 100%),var(--c)}
.rwcase .rwbk.v2:before,.rwcase .rwbk.v2:after{height:0;border-bottom:0}
.rwcase .rwbk.v2:before{top:17%}.rwcase .rwbk.v2:after{bottom:15%}
.rwcase .rwbk.v2 span{background:none;border:0;color:#f0d692}
.rwcase .rwbk.mv{background:none;box-shadow:inset 0 0 0 1.2px rgba(240,214,146,.28)}
.rwln{flex:none;position:relative;height:var(--h);margin-inline-start:-3px}
.rwln .rwbk{position:absolute;bottom:0;transform-origin:100% 100%;transform:rotate(12deg)}
.rwlnsh{position:absolute;left:0;right:0;bottom:0;height:5px;background:radial-gradient(60% 100% at 70% 100%,rgba(0,0,0,.45),transparent 70%)}
.rwst{flex:none;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:var(--h);padding:0 3px}
.rwst:after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:5px;background:radial-gradient(55% 100% at 50% 100%,rgba(0,0,0,.5),transparent 70%)}
.rwcase .rwbk.ly{width:var(--w);height:var(--t);margin-inline-start:var(--x);border-radius:2px 3px 3px 2px;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.03) 45%,rgba(0,0,0,.3)),var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.25),0 1px 2px rgba(0,0,0,.4)}
.rwcase .rwbk.ly:before,.rwcase .rwbk.ly:after{top:2px;bottom:2px;left:auto;right:auto;width:3px;height:auto;border:0;border-left:1px solid rgba(236,205,130,.75);border-right:1px solid rgba(236,205,130,.75)}
.rwcase .rwbk.ly:before{right:6px}.rwcase .rwbk.ly:after{left:6px}
.rwcase .rwbk.ly span{writing-mode:horizontal-tb;transform:none;font-size:9px;max-width:calc(var(--w) - 26px);max-height:none;padding:0;border:0;background:none;text-overflow:ellipsis}
.rwcase .rwbk.fc{width:64px;height:94px;padding:0;border-radius:2px 4px 4px 2px;margin-inline:3px 7px;background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,255,255,.1) 8%,rgba(255,255,255,.02) 40%,rgba(0,0,0,.18)),var(--c);box-shadow:inset 3px 0 0 rgba(0,0,0,.25),5px 0 0 -1px #e9dcc0,5px 0 0 0 rgba(0,0,0,.25),3px 3px 7px rgba(0,0,0,.5)}
.rwcase .rwbk.fc:before{top:4px;bottom:4px;left:8px;right:5px;height:auto;border:1px solid rgba(236,205,130,.7);outline:1px solid rgba(236,205,130,.3);outline-offset:2px}
.rwcase .rwbk.fc{overflow:visible}
.rwcase .rwbk.fc:after{display:block;top:auto;bottom:-2px;left:-4px;right:-9px;height:7px;border:0;border-radius:2px 2px 1px 1px;background:linear-gradient(180deg,#f3d995,#b9873a 55%,#7a5524);box-shadow:0 2px 2px rgba(0,0,0,.5)}
.rwcase .rwbk.fc>b:after{content:"";position:absolute;top:10px;bottom:4px;left:-6px;width:4px;border-radius:2px;background:linear-gradient(90deg,#7a5524,#c9984a);transform:skewY(-8deg)}
.rwcase .rwbk.fc b{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%;padding:12px 9px 12px 12px}
.rwcase .rwbk.fc b:before{content:"";position:absolute;top:16px;left:50%;width:6px;height:6px;margin-left:-1px;transform:rotate(45deg);background:#ecd08a}
.rwcase .rwbk.fc span{writing-mode:horizontal-tb;transform:none;white-space:normal;text-align:center;font:700 10px/1.45 "Noto Naskh Arabic",serif;max-height:44px;padding:0;border:0;background:none;color:#f3e2b4}
.rwleg{margin:-12px 0 24px;padding:12px 12px 4px;border:1px solid var(--k-e2d8c4);border-radius:14px;background:var(--k-fbf7ee)}
.rwleg h5{margin:0 0 6px;font:700 14px "Noto Naskh Arabic",serif;color:var(--k-5a4f40)}
.rwlg{display:flex;align-items:center;gap:9px;padding:7px 0;border-top:1px solid #eee5d3}
.rwlg i{flex:none;width:11px;height:30px;border-radius:2px 2px 1px 1px;background:linear-gradient(90deg,rgba(0,0,0,.3),rgba(255,255,255,.18) 35%,rgba(0,0,0,.28)),var(--c)}
.rwlg span{flex:1;min-width:0}
.rwlg b{display:block;font:700 14px "Noto Naskh Arabic",serif;color:var(--k-2a241c)}
.rwlg em{display:block;font:500 11.5px "Noto Naskh Arabic",serif;font-style:normal;color:#8a7d66}
.rwlg small{flex:none;font:600 12px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.rwlg button{flex:none;min-height:32px;padding:0 11px;border-radius:99px;border:1px solid var(--k-8b5e3c);background:var(--k-8b5e3c);color:var(--k-fffaf2);font:600 12px "Noto Naskh Arabic",sans-serif}
.rwlg button.gh{background:none;color:var(--k-8b5e3c)}

.rwob{position:relative}.rwob svg{position:relative;z-index:1}
.rwcl{position:absolute;left:-7px;right:-7px;bottom:-13px;height:17px;z-index:0;border-radius:1px;background:linear-gradient(180deg,rgba(255,255,255,.25) 0 3px,transparent 3px),repeating-linear-gradient(90deg,transparent 0 5px,rgba(120,40,30,.35) 5px 6px,transparent 6px 11px),linear-gradient(180deg,#efe3c7 0 5px,#e4d4b0 5px 100%);box-shadow:0 3px 3px rgba(0,0,0,.45)}
.rwcl:before{content:"";position:absolute;left:0;right:0;top:6px;height:2px;background:repeating-linear-gradient(90deg,#8b2f2a 0 3px,#2f4a6b 3px 6px)}
.rwcl:after{content:"";position:absolute;left:1px;right:1px;bottom:-4px;height:5px;background:repeating-linear-gradient(90deg,#d8c59c 0 1.5px,transparent 1.5px 3px)}
.rwcl.r{background:linear-gradient(180deg,rgba(255,255,255,.15) 0 3px,transparent 3px),linear-gradient(180deg,#7a1f24,#5a1419)}
.rwcl.r:before{background:repeating-linear-gradient(90deg,#e3c27a 0 2px,transparent 2px 5px)}
.rwcl.r:after{background:repeating-linear-gradient(90deg,#e3c27a 0 1.5px,transparent 1.5px 3.5px)}
.rwcert{flex:none;position:relative;width:58px;height:78px;margin:0 6px 0 3px;padding:4px;border:0;border-radius:2px;cursor:pointer;background:linear-gradient(135deg,#f3d995,#a37430 45%,#e9c97f 70%,#8a5f22);box-shadow:3px 3px 6px rgba(0,0,0,.55),inset 0 0 0 1px rgba(0,0,0,.25)}
.rwcert:before{content:"";position:absolute;top:12px;bottom:1px;left:-5px;width:3px;border-radius:2px;background:#5a3b21;transform:skewY(-10deg)}
.rwcert b{display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;padding:5px 4px;background:radial-gradient(circle at 50% 40%,#fffaf0,#efe2c2);box-shadow:inset 0 0 0 1px rgba(160,120,60,.5),inset 0 0 0 3px #fbf4e2,inset 0 0 0 3.6px rgba(160,120,60,.45)}
.rwcert i{font:700 8px/1 "Amiri",serif;font-style:normal;color:#7a5524;margin-top:2px}
.rwcert u{text-decoration:none;font:700 6.5px/1.2 "Noto Naskh Arabic",serif;color:var(--c);max-width:44px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rwcert s{display:block;width:30px;height:1px;background:rgba(90,70,40,.35)}
.rwcert s+s{width:24px}.rwcert s+s+s{width:28px}
.rwcert em{width:12px;height:12px;margin-top:auto;border-radius:50%;background:radial-gradient(circle at 40% 35%,#c9473d,#8b1f1a);box-shadow:0 1px 1px rgba(0,0,0,.35)}
.rwcup{flex:none;height:var(--h);padding:0 3px;border:0;background:none;cursor:pointer}
.rwcup svg{height:84px;width:auto;filter:drop-shadow(0 3px 3px rgba(0,0,0,.5))}
.rwcrt{position:relative;margin:4px 0 14px;padding:26px 22px 22px;text-align:center;border-radius:4px;background:radial-gradient(circle at 50% 35%,#fffbf2,#f1e4c4);box-shadow:inset 0 0 0 2px #b9873a,inset 0 0 0 7px #fffaf0,inset 0 0 0 8px rgba(185,135,58,.6),0 6px 18px rgba(60,40,15,.25)}
.rwcrt small{display:block;font:600 12px "Noto Naskh Arabic",serif;color:var(--k-8b5e3c)}
.rwcrt h3{margin:4px 0 10px;font:700 26px "Amiri",serif;color:#5a3b1a}
.rwcrt p{margin:0;font:500 14px/1.9 "Noto Naskh Arabic",serif;color:#4a3f30}
.rwcrt h4{margin:6px 0;font:700 22px "Amiri",serif;color:var(--c)}
.rwcrt .sl{display:block;width:54px;height:54px;background:none!important;box-shadow:none!important;border:0!important;margin:14px auto 0;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}
.rwshb{display:flex;gap:8px}.rwshb button{flex:1;min-height:44px;border-radius:99px;font:600 14px "Noto Naskh Arabic",sans-serif;border:1px solid var(--k-8b5e3c)}
.rwshb .pri{background:var(--k-8b5e3c);color:var(--k-fffaf2)}.rwshb .ghost{background:none;color:var(--k-8b5e3c)}

.rwrl,.rwrh{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 14px;padding:10px 14px;border-radius:14px;border:1px solid rgba(var(--k-acr),.28);background:linear-gradient(180deg,var(--k-fffaf2),var(--k-f6ecdb));text-align:start;cursor:pointer;color:var(--k-3a2e22)}
.rwrl .t,.rwrh .t{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}
.rwrl b,.rwrh b{font:700 15px "Amiri",serif;color:var(--k-5a3b1a)}.rwrl small,.rwrh small{font:500 12px/1.6 "Noto Naskh Arabic",sans-serif;color:var(--k-7a6a55)}
.rwrl>i,.rwrh>i{font-style:normal;color:var(--k-8b5e3c);font-size:18px}
.rwrls svg{width:50px;height:34px;display:block}
.rwrh{margin:4px 0 12px}.rwrh .sh{flex:none;width:96px;overflow:hidden;direction:ltr}.rwrh .sh svg{height:40px;width:auto;max-width:none;display:block;float:right}
.rwrl.end{max-width:320px;margin:-14px auto 34px}
.rdp .rdn.dn.rwbkn{background:var(--c)!important;border-color:var(--c)!important;box-shadow:inset 0 -3px 0 rgba(0,0,0,.18)}
.rdp .rdn.rwbkn svg{width:24px;height:24px}
.rdp .rdn.lk[style*="--c"],.rdp .rdn.cu[style*="--c"]{}
.rwln.solo{width:auto!important}.rwln.solo .rwbk{position:relative!important;transform:none!important;right:auto!important}.rwln.solo .rwlnsh{display:none}

.rwpair{display:flex;gap:10px;margin:2px 0 14px}
.rwpair>button{flex:1 1 0;min-width:0;margin:0!important;display:flex!important;flex-direction:column;align-items:flex-start!important;justify-content:flex-start;gap:8px;padding:12px 12px 14px!important;border-radius:16px!important;text-align:start}
.rwpair .rwi,.rwpair small,.rwpair .rwh b em{display:none!important}
.rwpair .rwh b,.rwpair .rdb b{font:700 21px/1.3 "Amiri",serif!important;color:var(--k-2a241c)}.rwpair>button{gap:12px!important;padding:16px 14px!important}
.rwpair .rwi{flex:none;width:40px!important;height:40px!important;border-radius:12px;display:grid;place-items:center}
.rwpair .rwi svg{width:26px!important;height:26px!important}
.rwpair .rdb .rwi{background:radial-gradient(circle at 50% 35%,#4a3826,#231a12)}.rwpair .rdb .rwi svg{width:30px!important;height:22px!important}
.rwpair .rwh b{font-size:21px!important;line-height:1.3}.rwpair .rwh b em{display:block;font-size:12px;font-family:"Noto Naskh Arabic",serif}
.rwpair .rwh small,.rwpair .rdb small{font-size:11.5px!important;line-height:1.6!important}
.rwpair .rdb>span:not(.rwi){display:block}.rwpair .rdb b{font-size:21px!important;line-height:1.3}
.rwpair .rwh span.t{width:100%;flex:1;display:flex;flex-direction:column}.rwpair .rwh .rwbar{margin-top:auto!important;width:100%}
.rwpair .rdb>span:not(.rwi){flex:1;width:100%}
.rwpair .rdb i{position:static!important;display:block;width:100%!important;height:4px;border-radius:9px;margin-top:auto;background:linear-gradient(270deg,#d0a24a var(--p),rgba(var(--k-inkr),.08) var(--p))!important}
.rwpair .rwh span.t small{margin-bottom:6px}.rwpair .rdb small{display:block;margin-bottom:6px}

/* الاسم كاملًا، وطرف الورق فوق الكتاب */
.rwbk span{font-size:var(--fs,11px)!important;max-height:none!important;text-overflow:clip!important;line-height:1.45!important;padding:4px 0!important}
.rwbk span.l2{white-space:normal!important;line-height:1.3!important;max-height:calc(var(--h) - 30px)!important;text-align:center}
.rwbk.ly span{max-width:none!important}
.rwbk.fc span{max-height:64px!important;line-height:1.38!important}
.rwbk{overflow:visible!important}
.rwcase .rwbk:not(.e):not(.mv):not(.ly):not(.fc){box-shadow:inset 0 2px 0 rgba(255,240,210,.14),inset 0 -2px 0 rgba(0,0,0,.3),1px 0 0 rgba(0,0,0,.4),3px 1px 5px rgba(0,0,0,.35),0 -4px 0 -2px #efe4c8,0 -5px 0 -2px rgba(90,70,40,.6)}

.rwfl{--h:86px;flex:none;position:relative;display:flex;align-items:flex-end;justify-content:center;height:86px;padding:0 3px;pointer-events:none;z-index:2}
.rwfl svg{height:84px;width:auto;overflow:visible;filter:drop-shadow(0 3px 3px rgba(0,0,0,.45))}
.rwfl.hg svg{height:122.5px;margin-bottom:-38.5px}
@media (prefers-reduced-motion:reduce){.rwcon .st.on,.rwa.nx>svg>path{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const setCls=()=>{const h=document.documentElement;['rw1','rw2','rw3'].forEach(c=>h.classList.remove(c));if(m())h.classList.add('rw'+m())};setCls();
/* ===== الكوكبات (الخيار ١) ===== */
function layout(id,n){/* نقاطٌ ثابتة لكلّ حقيبة: مسارٌ متعرّج عبر عرض السماء */
 const W=340,H=n>14?150:n>8?118:96,pts=[];let r=hsh(id);const rnd=()=>{r=Math.imul(r^r>>>15,2246822507)>>>0;r^=r>>>13;return (r%1000)/1000};
 const cols=Math.ceil(n/(n>14?3:2));
 for(let k=0;k<n;k++){const c=k%cols,row=Math.floor(k/cols),rows=Math.ceil(n/cols);const cc=row%2?cols-1-c:c;
  pts.push([24+cc*(W-48)/Math.max(1,cols-1)+(rnd()-.5)*18,22+row*(H-44)/Math.max(1,rows-1)+(rnd()-.5)*22])}
 return {W,H,pts}}
function con(x,nw){const L=layout(x.id,x.n),P=L.pts;const pass=chPass(x.id),q=QS(x.b).length;
 const path=P.map((p,k)=>(k?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 const stars=x.it.map((t,k)=>{const p=P[k],big=t.long?3.6:2.7;return `<circle class="st${t.d?' on':''}${t.long?' lg':''}${nw&&nw.has(t.k)?' new':''}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${t.d?big:1.6}" data-rwn="${esc(t.n)}"><title>${esc(t.n)}</title></circle>`}).join('');
 const lines=x.full?`<path class="ln" d="${path}"/>`:`<path class="ln0" d="${path}"/>`;
 const left=x.n-x.d;
 let act='';
 if(!x.full&&!q)act=`<p class="rwlock">${x.d?`بقي ${cnt(left,'عنوانٌ واحد','عنوانان','عناوين','عنوانًا')} لتكتمل الكوكبة${q?' ويجهز تحدّيها':''}`:'أتمم أوّل عنوانٍ فيها لتُضيء أولى نجومها'}</p>`;
 else if(q&&!pass)act=`<div class="rwact"><button class="rwbtn" data-rwch="${x.i}">${FLW} تحدّي الحقيبة: ٥ أسئلة</button></div>`;
 else act=`<p class="rwdone">${FLW} اكتملت${q?' وأتممتَ تحدّيها':''}</p>`;
 return `<div class="rwcon${x.full?' full':''}"><h4>${esc(x.name)}<span>${ar(x.d)} / ${ar(x.n)}</span></h4><svg class="sk" viewBox="0 0 ${L.W} ${L.H}" aria-hidden="true">${lines}${stars}</svg>${act}</div>`}
function pgSky(nw){const B=bags(),n=learned(B),T=total(B);
 return `<div class="rwtop"><span class="n">${ar(n)}</span><span class="l">${n?`نجمةً أضأتَها في سمائك، من ${ar(T)}`:`نجمةً من ${ar(T)}… كلّ عنوانٍ تتعلّمه يُضيء واحدة`}</span></div>${rkBox(n)}
 <div class="rwsky">${B.slice().sort((a,b)=>(b.full-a.full)||(b.d/b.n-a.d/a.n)).map(x=>con(x,nw)).join('')}</div>`}
/* ===== المكتبة (الخيار ٢) ===== */
function shade(c,k){const n=parseInt(c.slice(1),16);let r=n>>16&255,g=n>>8&255,b=n&255;const f=[1,.82,.68,.9,.76][k%5];return `rgb(${r*f|0},${g*f|0},${b*f|0})`}
/* التحف بين الكتب: تتوزّع على الرفوف متعرّجةً يمينًا ويسارًا، وبعضها فوق كتبٍ مستلقية */
const lying=(c,j)=>`<i class="rwly">${[0,1,2].slice(0,2+j%2).map(z=>`<b style="--c:${shade(c,hsh('ly'+j+z))};--w:${44-z*5}px"></b>`).join('')}</i>`;
function oEl(j,nx,T,n,c){if(nx)return `<span class="rwob nx" style="--h:82px" aria-label="التحفة التالية"><em>بعد ${cnt(OTH(j,T)-n,'عنوانٍ واحد','عنوانين','عناوين','عنوانًا')}</em>${orn(j,'sil')}</span>`;
 const st=j%3===1,cl=!st&&j%4===2;return `<button class="rwob${st?' st':''}" style="--h:82px" data-rworn="${j}" aria-label="${esc(oName(j))}">${cl?`<i class="rwcl${j%8===2?' r':''}"></i>`:''}${orn(j)}${st?lying(c,j):''}</button>`}
function oPlace(S,k){const m={};const add=(j,nx)=>{const s=j%S,r=Math.floor(j/S);(m[s]=m[s]||[]).push({j,nx,end:(s+r)%2===1})};
 for(let j=0;j<k;j++)add(j,false);if(k<ONUM)add(k,true);return m}
function shelf(x,nw,os,T,n){const q=QS(x.b).length,pass=chPass(x.id),rv=new Set(RV());let nx=0;
 const books=x.it.map((t,k)=>{const h=hsh(t.k),w=t.long?34:22+h%9,hh=t.long?110:86+h%22;
  if(t.d&&rv.has(t.k))return `<button class="rwbk mv" style="--c:${x.color};--w:${w}px;--h:${hh-6}px" ${SEL?`data-rwpk="${esc(t.k)}"`:`data-rwt="${esc(t.n)}"`} aria-label="${esc(t.n)} على رفّ المراجعة"><span></span></button>`;
  if(t.d)return `<button class="rwbk${nw&&nw.has(t.k)?' new':''}${SEL?' pk':''}" style="--c:${shade(x.color,h)};--w:${w}px;--h:${hh}px" ${SEL?`data-rwpk="${esc(t.k)}"`:`data-rwt="${esc(t.n)}"`} aria-label="${esc(t.n)}"><span>${esc(t.n)}</span></button>`;
  const isN=!nx++;return `<span class="rwbk e${isN?' nx':''}" style="--c:${x.color};--w:${w}px;--h:${hh-6}px" aria-label="لم تتعلّمه بعد"><span>${isN?'↓':'؟'}</span></span>`});
 (os||[]).forEach((o,i)=>{const el=oEl(o.j,o.nx,T,n,x.color);if(i===0)o.end?books.push(el):books.unshift(el);else books.splice(Math.max(1,Math.floor(books.length/2)),0,el)});
 const left=x.n-x.d;
 const scr=/*SHOWALL*/true?`<div class="rwscr"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M26 18h48a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8V30"/><path d="M22 30a8 8 0 0 1 0-12M36 40h30M36 52h30M36 64h20"/></svg><span><b>خلاصة الحقيبة</b>${pass||!q?'وأتممتَ تحدّيها':'ومعها تحدٍّ من ٥ أسئلة'}</span><button class="gh" data-rwsum="${x.i}">اقرأها</button>${q&&!pass?`<button data-rwch="${x.i}">التحدّي</button>`:''}</div>`
  :`<div class="rwscr lk"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 46V34a20 20 0 0 1 40 0v12M24 46h52v40H24zM50 60v12"/></svg><span>بقي ${cnt(left,'كتابٌ واحد','كتابان','كتب','كتابًا')} ليكتمل الرفّ وتصلك خلاصة الحقيبة${q?' وتحدّيها':''}</span></div>`;
 return `<div class="rwshelf" style="--c:${x.color}"><h4>${esc(x.name)}<span>${ar(x.d)} / ${ar(x.n)}</span></h4><div class="rwbooks">${books.join('')}</div>${scr}</div>`}
function cnt(n,o,t,f,m){return n===1?o:n===2?t:`<b style="display:inline">${ar(n)}</b> ${n<=10?f:m}`}
function rkBox(n){const k=rank(n),nx=RANKS[k+1];const p=nx?Math.round((n-RANKS[k][0])/(nx[0]-RANKS[k][0])*100):100;
 return `<div class="rwrk"><span class="rwbg"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${kh(50,50,47)}" fill="url(#rwbgg)" stroke="#9c7330" stroke-width="1.5"/><path d="${kh(50,50,39)}" fill="none" stroke="#fff3cf" stroke-opacity=".6" stroke-width="1"/><defs><radialGradient id="rwbgg" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f3d995"/><stop offset="1" stop-color="#b9873a"/></radialGradient></defs></svg><i>${ar(k+1)}</i></span><span><b>${RANKS[k][1]}</b><small>${nx?`بقي ${ar(nx[0]-n)} لتصير «${nx[1]}»`:'بلغتَ آخر الألقاب'}</small><i><u style="--p:${p}%"></u></i></span></div>`}
let SEL=false;
const RV=()=>{const o=R();return Array.isArray(o.rv)?o.rv:[]};
const RVs=a=>{const o=R();o.rv=a;RS(o)};
const tOf=k=>{const [bid,tid]=k.split('/');const b=BAGS.find(z=>z.id===bid);return b&&(b.titles||[]).find(t=>t.id===tid)};
const RVT={order:1,match:1,sort:1,num:1,build:1,spot:1},rvOk=c=>c&&(c.t==='game'?c.o&&c.a!=null&&!(c.k==='ماذا حدث؟'&&(c.q||'').length<45):RVT[c.t]&&(c.t!=='order'||c.o));
/* أسئلة القصص الطويلة (الهجرة، المدينة، بدر، أُحد، يوسف) من وقفات «توقّع» فيها، بنصّها وجوابها كما هي */
/* سياق السؤال: ما قبله في القصّة، حتى يُفهم السؤال وحده */
const tx=v=>String(v==null?'':v).replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
const tail=(a,n)=>{const t=a.filter(Boolean).join(' ');if(t.length<=n)return t;const c=t.slice(t.length-n),i=c.indexOf(' ');return '… '+c.slice(i+1)};
const ctxBox=(t,l)=>t?`<span class="rvc"><b>${l||'قبلها في القصّة'}</b>${esc(t)}</span>`:'';
const vtx=v=>!Array.isArray(v)?'':typeof v[0]==='string'?'﴿'+tx(v[2])+'﴾':'﴿'+tx(v[1])+'﴾';
const vAt=(y,a)=>{const v=vtx(y.v),yy=tx(y.y);return /[:：]$/.test(yy)?[...a,yy,v]:[...a,v,yy]};
const scTx=y=>!y?'':y.q?[tx(y.q),tx(Array.isArray(y.o)&&y.a!=null?'— '+y.o[y.a]:''),tx(y.x),vtx(y.rv),...vAt(y,[]).filter(Boolean)].join(' '):[y.h?tx(y.h)+':':'',tx(y.x),y.hd?'«'+tx(y.hd)+'»':'',...vAt(y,[]),tx(y.z)].join(' ');
const LQ=id=>{const L=LONG().find(x=>x[0]===id);if(!L)return[];const sr=id!=='yusuf',S=L[4].SC||[];const out=[];
 S.forEach((x,i)=>{if(!(x&&x.q&&Array.isArray(x.o)&&x.a!=null&&x.x))return;let c=scTx(S[i-1]);if(c.length<140&&i>1)c=scTx(S[i-2])+' '+c;
  out.push({t:'game',k:L[1],bg:'gold',q:ctxBox(tail([c],460))+esc(tx(x.q)),o:x.o,a:x.a,r:x.x,s:sr&&x.s!=null?'«الرحيق المختوم» · ص'+ar(Array.isArray(x.s)?x.s[0]:x.s):''})});return out};
const cdTx=c=>{if(!c)return '';if(c.t==='game')return [tx(c.q),c.o&&c.a!=null?'— '+tx(c.o[c.a]):'',tx(c.r)].join(' ');
 if(Array.isArray(c.l))return c.l.map(z=>typeof z==='string'?tx(z):z&&z.q?tx(z.q):'').join(' ');if(Array.isArray(c.m))return c.m.map(z=>tx(Array.isArray(z)?z[1]:z)).join(' ');return ''};
const needCx=c=>c.t==='game'&&(c.k==='ماذا حدث؟'||/^(و|ف|ثمّ|ثم)/.test(tx(c.q))||tx(c.q).length<45);
/* مراجعة كلّ سؤال وحده: صياغةٌ تقوم بنفسها خارج القصّة */
const OV={"b1/hub#3":{"q":"رتّب أحداث قصّة الرجل الذي خرج يزور أخاه في الله:"},"b1/hub#5":{"c":""},"b1/hub#7":{"c":""},"b1/g8#2":{"c":""},"long/hijra#1":{"q":"لمّا أراد صُهيب الخروج من مكّة، قال له المشركون: جئتنا فقيرًا وكثر مالك عندنا، ولن تخرج بنفسك ومالك. ماذا اختار؟","c":""},"long/hijra#2":{"q":"لمّا خرج المسلمون من مكّة جماعاتٍ يتبع بعضها بعضًا، وتجهّز أبو بكر للهجرة، ماذا قال له النبيّ ﷺ؟","c":""},"long/hijra#3":{"q":"في دار الندوة اقترح أحد زعماء قريش أن يُنفى النبيّ ﷺ من مكّة، واقترح آخر أن يُسجن حتى يموت، فرفض الشيخ النجديّ الرأيين. على أيّ رأيٍ اتّفقوا؟","c":"اجتمع زعماء قريش في دار الندوة، وعلى الباب وقف رجلٌ في هيئة شيخٍ جليل، قال إنّه شيخٌ من أهل نجد، فأدخلوه معهم. يقول الكتاب: كان إبليس."},"long/hijra#5":{"q":"في ليلة الهجرة خرج النبيّ ﷺ إلى بيت أبي بكر، فخرجا من بابٍ خلفيّ قبل الفجر، وقريش ستبحث أوّلًا في طريق المدينة شمالًا. أيّ طريقٍ سلكا؟"},"long/hijra#7":{"q":"وصل المطاردون من قريش إلى باب الغار الذي اختبأ فيه النبيّ ﷺ وأبو بكر، فقال أبو بكر: «يا نبيّ الله، لو أنّ بعضهم طأطأ بصره رآنا». بماذا ردّ عليه النبيّ ﷺ؟"},"long/hijra#10":{"q":"في طريق الهجرة مرّ النبيّ ﷺ وصاحبه بخيمة أمّ معبد الخزاعية، وكانت سنة قحط، والغنم بعيدة في المرعى، وفي الخيمة شاةٌ هزيلة لا لبن فيها. ماذا حدث؟","c":""},"long/hijra#11":{"q":"كان المسلمون في المدينة يخرجون كلّ صباح إلى الحرّة ينتظرون قدوم النبيّ ﷺ حتى يردّهم حرّ الظهيرة. وفي أحد الأيّام، بعد أن رجعوا، من رآه أوّلًا مقبلًا؟"},"long/hijra#12":{"q":"لمّا نزل النبيّ ﷺ ومعه أبو بكر في قباء، عند بني عمرو بن عوف، كان من الأنصار من لم يرَ النبيّ ﷺ من قبل. كيف عرفوه من بين الرجلين؟","c":""},"long/hijra#13":{"q":"لمّا دخل النبيّ ﷺ المدينة، كان كلّما مرّ بدارٍ من دور الأنصار أمسك أهلها بزمام ناقته: انزل عندنا! بماذا كان يجيبهم؟"},"long/madina#3":{"q":"ما أوّل خطوةٍ خطاها النبيّ ﷺ بعد نزوله في بني النجّار بالمدينة؟"},"long/madina#4":{"q":"هل كان المسجد الذي بناه النبيّ ﷺ في المدينة مكانًا للصلاة وحدها؟"},"long/madina#5":{"q":"كان المتآخيان من المهاجرين والأنصار يتوارثان إلى وقعة بدر. فما الذي غيّر ذلك؟"},"long/madina#7":{"q":"إذا اختلف أهل الميثاق الذي عُقد في المدينة في شيء، فإلى من يرجعون؟"},"long/madina#8":{"q":"سأل رجلٌ النبيَّ ﷺ: أيّ الإسلام خير؟ فماذا قال؟"},"long/madina#9":{"q":"كان النبيّ ﷺ يحثّ أصحابه على الصدقة. أكمل قوله: «اتّقوا النار ولو…»"},"long/madina#10":{"q":"ماذا قال أوّل بنود معاهدة النبيّ ﷺ مع يهود المدينة عن الدين؟"},"long/badr#0":{"q":"لمّا هدّدت قريشٌ عبد الله بن أُبيّ، اجتمع هو ومن معه من عبدة الأوثان لقتال النبيّ ﷺ. فماذا فعل النبيّ ﷺ؟"},"long/badr#6":{"q":"لمّا استنفر ضمضم قريشًا لنجدة عيرها، خرج أشرافها كلّهم إلّا واحدًا. فماذا فعل أبو لهب؟"},"long/badr#8":{"q":"في المجلس الاستشاريّ قبل بدر تكلّم ثلاثةٌ من قادة المهاجرين، ثم قال النبيّ ﷺ: «أشيروا عليّ أيّها الناس». فمن كان يريد بذلك؟"},"long/badr#9":{"q":"خرج النبيّ ﷺ مع أبي بكرٍ يستكشف قرب بدر، فلقيا شيخًا من العرب، فسأله عن الجيشين، فأخبرهما بمكانيهما. ثم قال الشيخ: ممّن أنتما؟ فبماذا أجابه النبيّ ﷺ؟"},"long/badr#10":{"q":"سأل النبيّ ﷺ الغلامين من سُقاة قريش: كم القوم؟ قالا: كثير، لا ندري عددهم. فسألهما سؤالًا عرف منه العدد. ما هو؟"},"long/badr#19":{"c":"قال النبيّ ﷺ يوم بدر: إنّ رجالًا من بني هاشم وغيرهم أُخرجوا كرهًا، فمن لقي أحدًا من بني هاشم، أو أبا البختريّ، أو العبّاس، فلا يقتله."},"long/badr#20":{"c":""},"long/badr#21":{"c":""},"long/badr#22":{"q":"بعد بدر وقف النبيّ ﷺ في اليوم الثالث على شَفة البئر التي قُذف فيها قتلى المشركين، يناديهم بأسمائهم: «فإنّا قد وجدنا ما وعدنا ربّنا حقًّا، فهل وجدتم ما وعد ربّكم حقًّا؟». فقال عمر: ما تكلّم من أجسادٍ لا أرواح لها؟ فبماذا أجاب النبيّ ﷺ؟"},"long/badr#23":{"q":"بعد هزيمة بدر وصل إلى مكّة الحَيْسُمان الخزاعيّ، فجعل يعدّ القتلى من أشراف قريش. فقال صفوان بن أميّة: والله إن يعقل هذا! فاسألوه عنّي. فماذا قال الحيسمان؟","c":""},"long/badr#25":{"q":"لقي رؤوسُ المسلمين النبيَّ ﷺ في الروحاء عائدًا من بدر يهنّئونه. فقال سلمة بن سلامة: ما الذي تهنّئوننا به؟ فوالله إن لقينا إلّا عجائز صُلعًا كالبُدن! فتبسّم النبيّ ﷺ. فماذا قال؟"},"long/badr#26":{"q":"استشار النبيّ ﷺ أصحابه في أسرى بدر، فرأى أبو بكرٍ أخذ الفدية، ورأى عمر قتلهم. فبأيّ الرأيين أخذ؟","c":""},"long/badr#27":{"q":"كان فداء أسرى بدر من أربعة آلاف درهم إلى ألف. فمن لم يكن عنده فداء، فكيف يفدي نفسه؟","c":""},"long/uhud#2":{"q":"قال النبيّ ﷺ لعمير: «اصدقني، ما الذي جئتَ له؟» قال: ما جئتُ إلّا لذلك. فماذا قال النبيّ ﷺ؟","c":"سأل النبيّ ﷺ عميرًا: «ما جاء بك يا عمير؟» قال: جئتُ لهذا الأسير الذي في أيديكم، فأحسنوا فيه. قال: «فما بال السيف في عنقك؟» قال: قبّحها الله من سيوف، وهل أغنت عنّا شيئًا؟"},"long/uhud#3":{"q":"بلغ النبيَّ ﷺ أنّ الأوس والخزرج تواعدوا القتال بعد أن ذُكّروا بيوم بُعاث، فخرج إليهم فيمن معه من المهاجرين. فماذا قال؟"},"long/uhud#4":{"q":"حاصر النبيّ ﷺ قومًا من حلفاء عبد الله بن أُبيّ خمس عشرة ليلة حتى نزلوا على حكمه، فقام ابن أُبيّ يلحّ على النبيّ ﷺ فيهم. فبماذا احتجّ؟","c":""},"long/uhud#5":{"q":"أغار أصحاب أبي سفيان على ناحيةٍ من المدينة يقال لها العُريض، ثم فرّوا، فخرج النبيّ ﷺ في طلبهم. فماذا ألقوا ليخفّوا في الهرب؟"},"long/uhud#7":{"q":"رجع النفر الذين وجّههم النبيّ ﷺ تلك الليلة، فكبّروا عند بقيع الغرقد، فسمع ﷺ تكبيرهم فكبّر. فلمّا انتهوا إليه، ماذا قال لهم؟"},"long/uhud#8":{"q":"لمّا علم النبيّ ﷺ بخروج عير قريش مع صفوان بن أميّة على طريق العراق، بعث زيد بن حارثة في مئة راكبٍ إلى قَرَدة، ماءٍ بنجد. فماذا كانت النتيجة؟"},"long/uhud#9":{"q":"كان العبّاس بن عبد المطّلب في مكّة يرقب تجهّز جيش قريش قبل أُحد. فماذا فعل؟"},"long/uhud#10":{"q":"نزل النبيّ ﷺ على رأي الأكثرين بالخروج من المدينة، فدخل بيته ولبس لأمته. فندم القوم وقالوا: استكرهناه، فإن شئتَ فاقعد. فماذا قال؟"},"long/uhud#11":{"q":"حين استعرض النبيّ ﷺ الجيش قبل أُحد، أجاز رافع بن خديج لأنّه كان ماهرًا في الرمي. فقال سمرة بن جندب: أنا أقوى من رافع، أنا أصرعه! فماذا فعل ﷺ؟"},"long/uhud#12":{"q":"في الشَّوط، في الطريق إلى أُحد قريبًا من العدوّ، تمرّد عبد الله بن أُبيّ. فماذا فعل؟","c":"بات النبيّ ﷺ بالشيخين، وانتخب خمسين رجلًا يحرسون المعسكر، ثم سار قبل الفجر حتى نزل بالشَّوط، فصلّى الفجر."},"long/uhud#21":{"q":"كان سعد بن أبي وقّاص يرمي بين يدي النبيّ ﷺ يوم أُحد، فقال له ﷺ كلمةً لم يجمعها لأحدٍ غيره. ما هي؟"},"long/uhud#22":{"q":"قال النبيّ ﷺ يوم أُحد: «من للقوم؟». فقال طلحة: أنا. فقاتل قتال أحد عشر رجلًا، حتى ضُربت يده فقُطعت أصابعه، فقال: حَسّ. فماذا قال ﷺ؟","c":""},"long/uhud#24":{"q":"كان أبو طلحة الأنصاريّ يرمي بين يدي النبيّ ﷺ يوم أُحد، وكان ﷺ يُشرف ينظر إلى القوم. فماذا كان يقول أبو طلحة؟","c":""},"long/uhud#25":{"q":"أُصيبت يوم أُحد عين قتادة بن النعمان حتى وقعت على وجنته. فماذا كان من أمرها؟"},"long/uhud#28":{"q":"أراد النبيّ ﷺ يوم أُحد أن يعلو صخرةً من الجبل، فلم يستطع، فقد ظاهر بين درعين، وأصابه جرحٌ شديد. فماذا فعل طلحة؟","c":""},"long/uhud#32":{"q":"قال أبو سفيان: أنشدك الله يا عمر، أقتلنا محمّدًا؟ قال عمر: اللهمّ لا، وإنّه ليستمع كلامك الآن. فبماذا ردّ أبو سفيان؟","c":"بعد أُحد أشرف أبو سفيان على الجبل يكلّم المسلمين، فقال: يومٌ بيوم بدر، والحرب سِجال. فقال عمر: لا سواء، قتلانا في الجنّة وقتلاكم في النار."},"long/uhud#33":{"q":"بعد أُحد بعث النبيّ ﷺ عليًّا في آثار المشركين وقال: «انظر ماذا يصنعون». فما العلامة التي تدلّ على أنّهم يريدون مكّة؟","c":""},"long/uhud#36":{"q":"في طريق عودة النبيّ ﷺ من أُحد إلى المدينة، مرّ بامرأةٍ من بني دينار أُصيب زوجها وأخوها وأبوها. فلمّا نُعوا إليها، ماذا سألت؟"},"b13/h1#0":{"q":"بحسب الحديث، إلى ماذا ينظر الله من عباده؟"},"b13/h1#3":{"q":"همَّ رجلٌ بسيّئةٍ ثم لم يعملها. ماذا يُكتب له؟","c":""},"b13/h2#0":{"q":"بأيّ عملٍ صالحٍ دعا الرجلُ الأوّل من أصحاب الغار؟"},"b13/h2#1":{"q":"قدر الرجلُ الثاني من أصحاب الغار على معصيةٍ كان يريدها. ماذا فعل؟","c":"ثلاثة رجالٍ سدّت عليهم صخرةٌ الغار، فدعوا الله بصالح أعمالهم."},"b13/h2#2":{"q":"ترك أجيرٌ أجرته عند الرجل الثالث من أصحاب الغار، فنمّاها له حتى كثرت. فماذا أعطاه لمّا رجع الأجير؟","c":"ثلاثة رجالٍ سدّت عليهم صخرةٌ الغار، فدعوا الله بصالح أعمالهم."},"b13/h2#3":{"q":"ماذا قال كلّ واحدٍ من أصحاب الغار الثلاثة في دعائه؟","c":"ثلاثة رجالٍ سدّت عليهم صخرةٌ الغار، فدعوا الله بصالح أعمالهم."},"b13/h2#4":{"q":"صِل كلّ رجلٍ من أصحاب الغار بالعمل الصالح الذي دعا به:"},"b13/h4#0":{"q":"سأل قاتلُ التسعة والتسعين نفسًا راهبًا: هل له من توبة؟ فقال: لا. فماذا فعل بالراهب؟"},"b13/h4#1":{"q":"بعد أن أكمل الرجلُ قتل مئة نفس، سأل رجلًا عالمًا: هل له من توبة؟ بماذا أجابه العالم؟","c":"رجلٌ قتل تسعةً وتسعين نفسًا، ثم سأل راهبًا: هل له من توبة؟ فقال: لا، فقتله فأكمل به المئة."},"b13/h4#2":{"q":"أتى الموتُ قاتلَ المئة في منتصف طريقه إلى أرضٍ فيها أناسٌ يعبدون الله، فاختصمت فيه ملائكة الرحمة وملائكة العذاب. كيف حُسم الأمر؟","c":""},"b13/h5#1":{"q":"ما أصغر أذًى يصيب المسلم ذكر النبي ﷺ أنّه يكفّر الخطايا؟","c":""},"b13/h7#1":{"q":"ضرب النبي ﷺ مثلًا للتوكّل برزق الطير. هل كانت الطير في الحديث تبقى في أعشاشها تنتظر رزقها؟"},"b14/n3#1":{"q":"حين كان النبي ﷺ وصاحبه أبو بكر في الغار أثناء الهجرة… مَن كان يبيت قريبًا منهما ويأتيهما بأخبار قريش؟"},"b14/n4#0":{"q":"بعد أن ذكر الله في القرآن عددًا من الأنبياء… بماذا أمر نبيَّه ﷺ تجاههم؟"},"b3/s1#1":{"q":"سأل رجلٌ النبيَّ ﷺ: متى الساعة؟ فردّ عليه بسؤال. ما هو؟"},"b3/s2#3":{"q":"من أشراط الساعة أن «يكثر الهَرْج». فما الهَرْج؟","c":""},"b3/s3#0":{"q":"بماذا يُعرف الدجّال؟"},"b3/s3#2":{"q":"من أيّام الدجّال يومٌ كسنة، فسأل الصحابة: «أتكفينا فيه صلاة يوم؟» بماذا أجاب النبي ﷺ؟"},"b3/s3#3":{"q":"أيّ بلدين لا يدخلهما الدجّال؟","c":""},"b3/s3#4":{"q":"مَن يقتل الدجّال… وأين؟","c":""},"b3/s4#2":{"c":""},"b3/s5#0":{"q":"إن قامت الساعة وفي يد أحدكم نخلةٌ صغيرة… بماذا أُمر؟"},"b3/s5#2":{"q":"سأل رجلٌ النبيَّ ﷺ عن الساعة، وقال: ما أعددتُ لها إلا أنّي أحبّ الله ورسوله. فقال له ﷺ:"},"b4/s27#1":{"q":"في سورة النمل… كم مرّةً وردت البسملة؟"},"b4/s67#2":{"c":""},"b4/s108#1":{"q":"بعد أن أعطى الله نبيّه ﷺ الكوثر… بماذا أمره في السورة مباشرة؟"},"b6/u1#2":{"c":""},"b6/u1#3":{"c":""},"b6/u3#1":{"q":"أكمل الحديث: «لولا أن أشقّ على أمّتي لأمرتهم بالسواك…»","c":""},"b6/u3#2":{"c":""},"b6/u3#3":{"c":""},"b6/u5#1":{"c":""},"b6/u6#0":{"q":"أكمل الحديث: «يا غلام، سمِّ الله، وكُلْ بيمينك…»"},"b6/u6#2":{"c":""},"b6/u6#3":{"c":""},"b6/u8#2":{"c":""},"b6/u8#3":{"c":""},"b6/u8#6":{"c":""},"b9/t2#0":{"q":"في آيتَي ﴿فَإِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرًا﴾: جاء «العسر» معرّفًا، و«يسرًا» نكرة… فماذا يعني ذلك؟"},"b9/t5#0":{"q":"في قوله تعالى: ﴿وَلَسَوۡفَ يُعۡطِيكَ رَبُّكَ فَتَرۡضَىٰٓ﴾، لماذا لم تذكر الآية ما الذي سيُعطاه النبي ﷺ؟"},"b12/q1#0":{"c":""},"b12/q1#1":{"q":"أُمرت الملائكة بالسجود لآدم فسجدوا إلا إبليس. ما كانت حجّة إبليس؟","c":""},"b12/q1#2":{"q":"أكل آدم وزوجه من الشجرة. ماذا فعلا بعد أن أكلا منها؟","c":""},"b12/q1b#0":{"q":"هدّد أحدُ ابنَي آدم أخاه بالقتل. بماذا ردّ عليه أخوه؟","c":""},"b12/q1b#1":{"q":"قتل ابنُ آدم أخاه ثم لم يعرف ماذا يفعل بجثّته. مَن علّمه كيف يواريها؟","c":""},"b12/q1b#2":{"q":"ماذا قال ابنُ آدم القاتل حين رأى الغراب يبحث في الأرض؟","c":""},"b12/q2#1":{"q":"ماذا كان قوم نوحٍ يفعلون كلّما دعاهم نوح؟","c":""},"b12/q2#2":{"q":"بماذا وعد نوحٌ قومه إن استغفروا ربّهم؟","c":""},"b12/q2#3":{"q":"ماذا قال الملأ من قوم نوحٍ عن أتباعه؟","c":""},"b12/q2#4":{"q":"أُمر نوحٌ ببناء السفينة. ماذا كان قومه يفعلون كلّما مرّوا به؟","c":""},"b12/q2#5":{"q":"بعد أن كذّب قومُ نوحٍ نبيَّهم وسخروا منه، بماذا دعا نوحٌ ربَّه؟","c":""},"b12/q2#6":{"q":"ماذا أُمر نوحٌ أن يحمل في السفينة؟","c":""},"b12/q2#7":{"q":"كم آمن مع نوحٍ بعد سنين طويلة من الدعوة؟","c":""},"b12/q2#8":{"c":""},"b12/q2#9":{"q":"أين استقرّت سفينة نوحٍ بعد الطوفان؟","c":""},"b12/q3#0":{"q":"تحدّى هودٌ قومه أن يكيدوه جميعًا. على ماذا اعتمد؟","c":""},"b12/q3#1":{"q":"رأى قوم عادٍ سحابًا مقبلًا على أوديتهم. ماذا قالوا؟","c":""},"b12/q3#2":{"q":"كم دامت الريح على قوم عاد؟","c":""},"b12/q3#4":{"q":"ماذا فعل قوم ثمود بالناقة؟","c":""},"b12/q3#5":{"c":""},"b12/q4#0":{"q":"بأيّ نداءٍ كرّر إبراهيم خطابه لأبيه وهو يدعوه؟","c":""},"b12/q4#1":{"q":"هدّد أبو إبراهيم ابنه بالرجم. بماذا ردّ إبراهيم؟","c":""},"b12/q4#2":{"q":"كسّر إبراهيم الأصنام كلّها إلا كبيرها. لماذا ترك الصنم الكبير؟","c":""},"b12/q4#3":{"q":"قال إبراهيم لقومه عن أصنامهم المكسّرة: ﴿فَسۡـَٔلُوهُمۡ إِن كَانُواْ يَنطِقُونَ﴾. ماذا حدث لقومه؟","c":""},"b12/q4#4":{"q":"ماذا قال إبراهيم حين أُلقي في النار؟","c":""},"b12/q4#5":{"c":""},"b12/q4#6":{"q":"وعد إبراهيمُ أباه أن يستغفر له. ماذا فعل حين تبيّن له حال أبيه؟","c":""},"b12/q4#7":{"q":"رتّب أمر الله للنار الذي نجّى إبراهيم:"},"b12/q4b#0":{"q":"رأى إبراهيم كوكبًا فقال: ﴿هَٰذَا رَبِّي﴾. فلمّا غاب الكوكب ماذا قال؟","c":""},"b12/q4b#1":{"q":"سأل إبراهيمُ ربَّه: ﴿أَرِنِي كَيۡفَ تُحۡيِ ٱلۡمَوۡتَىٰۖ﴾. قيل له: ﴿أَوَلَمۡ تُؤۡمِنۖ﴾. بماذا أجاب؟","c":""},"b12/q4b#2":{"q":"جاء إبراهيمَ ضيوفٌ لا يعرفهم. ماذا قدّم لهم؟","c":""},"b12/q4b#3":{"q":"لم تصل أيدي ضيوف إبراهيم إلى الطعام فخاف منهم، ثم بشّروا امرأته. بماذا بشّروها؟","c":""},"b12/q4b#4":{"q":"بشّر الضيوفُ امرأةَ إبراهيم بإسحاق ومن ورائه يعقوب. ماذا قالت؟","c":""},"b12/q4b#5":{"c":""},"b12/q5#0":{"c":""},"b12/q5#2":{"q":"كبر إسماعيل، فقال له أبوه إبراهيم: ﴿إِنِّيٓ أَرَىٰ فِي ٱلۡمَنَامِ أَنِّيٓ أَذۡبَحُكَ فَٱنظُرۡ مَاذَا تَرَىٰۚ﴾. بماذا أجاب إسماعيل؟","c":""},"b12/q5#3":{"q":"ماذا كان إبراهيم وإسماعيل يقولان وهما يرفعان قواعد البيت؟","c":""},"b12/q5#4":{"c":""},"b12/q5#5":{"q":"بعد أن بنى إبراهيم البيت، بماذا أُمر؟","c":""},"b12/q5#6":{"c":""},"b12/q6#0":{"q":"جاءت الرسلُ لوطًا ضيوفًا. كيف كان حاله؟","c":""},"b12/q6#1":{"q":"بماذا أُمر لوطٌ حين خرج بأهله؟"},"b12/q6#2":{"q":"متى كان موعد عذاب قوم لوط؟"},"b12/q6#4":{"q":"بماذا ردّ قومُ شعيبٍ عليه؟","c":""},"b12/q7#1":{"q":"ما الذي أثار إخوةَ يوسف عليه؟","c":""},"b12/q7#2":{"q":"ماذا فعل إخوةُ يوسف به؟"},"b12/q7#3":{"q":"بماذا اعتذر إخوة يوسف لأبيهم بعد أن ألقوه في البئر؟"},"b12/q7#4":{"q":"بماذا رجع إخوة يوسف إلى أبيهم؟"},"b12/q7#6":{"q":"راودت امرأةُ العزيز يوسفَ وغلّقت الأبواب. ماذا قال؟"},"b12/q7#7":{"q":"ما الذي أظهر براءة يوسف أمام العزيز؟"},"b12/q7#8":{"q":"لمّا رأت النسوةُ يوسفَ، ماذا قلن؟"},"b12/q7#9":{"q":"خُيّر يوسف بين المعصية والسجن. ماذا اختار؟"},"b12/q7#10":{"q":"في السجن سأل صاحبا يوسف عن رؤياهما. بماذا بدأ يوسف قبل أن يفسّر؟"},"b12/q8#0":{"q":"طلب يوسف من صاحبه الناجي من السجن أن يذكره عند الملك. ماذا حدث؟","c":""},"b12/q8b#0":{"q":"جاء إخوة يوسف إليه بعد سنين. هل عرفوه؟","c":""},"b12/q8b#3":{"q":"كيف أبقى يوسفُ أخاه عنده؟"},"b12/q8b#5":{"q":"قال إخوة يوسف له: ﴿أَءِنَّكَ لَأَنتَ يُوسُفُۖ﴾؟ بماذا أجاب؟"},"b12/q8b#8":{"q":"بعد أن أُوتي يوسف المُلك واجتمع بأهله، بماذا دعا؟"},"b12/q8b#9":{"q":"في قصّة يوسف ثلاثة قمصان. صِل كلّ قميصٍ بما دلّ عليه:"},"b12/q9#0":{"q":"بماذا أُمر أيّوب ليُشفى؟","c":""},"b12/q9#2":{"q":"ماذا قال يونس في بطن الحوت؟","c":""},"b12/q9#3":{"q":"لولا أنّ يونس كان من المسبّحين، ماذا كان سيحدث له؟"},"b12/q9#5":{"q":"ماذا حدث لقوم يونس؟"},"b12/q10#0":{"q":"مَن التقط موسى من النهر؟","c":""},"b12/q10#1":{"q":"كيف رجع موسى إلى أمّه بعد أن التقطه آل فرعون؟"},"b12/q10#3":{"q":"بعد أن وكز موسى الرجلَ فمات، ماذا قال؟"},"b12/q10#4":{"q":"جاء رجلٌ يسعى من أقصى المدينة إلى موسى. بماذا أخبره؟"},"b12/q10#5":{"q":"وصل موسى إلى مدين غريبًا، فسقى لامرأتين ثم جلس في الظلّ. ماذا قال؟"},"b12/q10#6":{"q":"بماذا وصفت إحدى المرأتين موسى لأبيها؟"},"b12/q11#0":{"q":"سُئل موسى: ﴿وَمَا تِلۡكَ بِيَمِينِكَ يَٰمُوسَىٰ﴾. بماذا أجاب؟","c":""},"b12/q11#1":{"q":"ما الآية الثانية التي أُعطيها موسى مع العصا؟"},"b12/q11#2":{"q":"أُمر موسى أن يذهب إلى فرعون. بماذا دعا أوّلًا؟"},"b12/q11#4":{"q":"كيف أُمر موسى وهارون أن يكلّما فرعون؟"},"b12/q11#8":{"q":"البحر أمامهم وفرعون خلفهم، فقال أصحاب موسى: ﴿إِنَّا لَمُدۡرَكُونَ﴾. بماذا ردّ موسى؟"},"b12/q11b#0":{"q":"سأل فرعون: ﴿وَمَا رَبُّ ٱلۡعَٰلَمِينَ﴾؟ فلمّا أجابه موسى، بماذا اتّهمه فرعون؟","c":""},"b12/q11b#2":{"q":"أُرسلت على قوم فرعون آياتٌ مفصّلات. أيّها ليس منها؟"},"b12/q11b#3":{"q":"كلّما كُشف العذاب عن قوم فرعون، ماذا كانوا يفعلون؟"},"b12/q11b#4":{"q":"ماذا سألت امرأةُ فرعون ربَّها؟"},"b12/q11c#0":{"c":""},"b12/q11c#1":{"q":"في غياب موسى عن قومه، ماذا صنع قومه؟"},"b12/q11c#2":{"q":"مَن الذي أضلّ قوم موسى فاتّخذوا العجل؟"},"b12/q11e#0":{"q":"نجا قوم موسى من البحر، فمرّوا على قومٍ يعكفون على أصنام. ماذا طلبوا من موسى؟","c":""},"b12/q11e#2":{"q":"ماذا أُنزل على قوم موسى طعامًا؟"},"b12/q11e#3":{"q":"ماذا قال قوم موسى له بعد أن أُنزل عليهم المنّ والسلوى؟"},"b12/q11e#4":{"q":"قال قوم موسى: «لن نصبر على طعامٍ واحد». بماذا ردّ عليهم موسى؟"},"b12/q11e#5":{"q":"ماذا رُفع فوق قوم موسى حين أُخذ ميثاقهم؟"},"b12/q11d#0":{"q":"أُمر قوم موسى أن يذبحوا بقرة. ماذا قالوا أوّل الأمر؟","c":""},"b12/q11d#1":{"q":"بعد أسئلة قوم موسى الكثيرة عن سنّ البقرة ولونها، كيف ذبحوها؟"},"b12/q11d#2":{"q":"أُمر قوم موسى بدخول الأرض المقدّسة. بماذا ردّوا عليه؟"},"b12/q11d#3":{"q":"حُرّمت الأرض المقدّسة على قوم موسى فتاهوا في الأرض. كم سنة؟"},"b12/q12#0":{"q":"ما العلامة التي عرف بها موسى مكان لقائه بالخضر؟","c":""},"b12/q12#2":{"q":"أتى موسى والخضر قريةً فاستطعما أهلها. ماذا فعل أهلها؟"},"b12/q12#3":{"q":"صِل كلّ فعلٍ من أفعال الخضر بسببه:"},"b12/q12#4":{"q":"بعد أن بيّن الخضر لموسى أسباب أفعاله، بماذا ختم بيانه؟"},"b12/q13#0":{"c":""},"b12/q13#8":{"q":"رأى سليمانُ عرشَ ملكة سبأ مستقرًّا عنده قبل أن يرتدّ إليه طرفه. ماذا قال؟"},"b12/q13b#0":{"c":""},"b12/q13b#1":{"q":"تفقّد سليمانُ الطير فلم يجد الهدهد. ماذا قال؟"},"b12/q13b#3":{"q":"بماذا بدأ كتاب سليمان إلى ملكة سبأ؟"},"b12/q13b#4":{"q":"شاورت ملكة سبأ قومها، ثم ماذا أرسلت إلى سليمان؟"},"b12/q13b#5":{"q":"دخلت ملكة سبأ صرح سليمان فحسبته ماءً. ممَّ كان؟"},"b12/q13b#6":{"q":"ماذا كانت الجنّ تعمل لسليمان؟"},"b12/q14#0":{"q":"كان زكريّا يجد عند مريم رزقًا، فماذا سألها؟","c":""},"b12/q14#1":{"q":"بُشّر زكريّا بيحيى. ما الآية التي جُعلت لزكريّا؟"},"b12/q14#3":{"q":"لمّا جاء مريمَ المخاضُ عند جذع النخلة، بماذا أُمرت؟","c":""},"b12/q14b#0":{"q":"ماذا كان عيسى عليه السلام يصنع من الطين بإذن الله؟","c":""},"b12/q14b#6":{"q":"يُسأل عيسى عليه السلام يوم القيامة: ﴿ءَأَنتَ قُلۡتَ لِلنَّاسِ ٱتَّخِذُونِي وَأُمِّيَ إِلَٰهَيۡنِ مِن دُونِ ٱللَّهِۖ﴾؟ بماذا يجيب؟","c":""},"b12/q15#0":{"q":"بلغ ذو القرنين مغرب الشمس فوجد قومًا. ماذا قرّر فيهم؟","c":""},"b12/q15#1":{"q":"بين السدّين وجد ذو القرنين قومًا شكَوا إليه. ممَّن شكَوا؟","c":""},"b12/q15#2":{"q":"عرض القوم على ذي القرنين خَرجًا ليبني لهم سدًّا. بماذا ردّ؟","c":""},"b12/q15#3":{"q":"ممَّ بنى ذو القرنين الردم؟","c":""},"b12/q15#4":{"q":"لمّا أتمّ ذو القرنين بناء الردم، ماذا قال؟","c":""},"b12/q16#0":{"q":"لمّا أوى الفتية إلى الكهف، بماذا دعَوا؟","c":""},"b12/q16#1":{"q":"أين كان كلب أصحاب الكهف؟","c":""},"b12/q16#2":{"q":"لمّا بُعث أصحاب الكهف، كم ظنّوا أنّهم لبثوا؟","c":""},"b12/q16#3":{"q":"بماذا أوصى أصحابُ الكهف مَن بعثوه بالوَرِق إلى المدينة؟","c":""},"b12/q16#4":{"q":"كم سنةً لبث أصحاب الكهف في كهفهم؟"},"b12/q16#5":{"q":"كم كان عدد أصحاب الكهف؟","c":""},"long/yusuf#0":{"q":"حكى يوسف رؤياه لأبيه يعقوب. بماذا نصحه يعقوب؟"},"long/yusuf#1":{"q":"ماذا فعل إخوة يوسف به في النهاية؟"},"long/yusuf#4":{"q":"بماذا فسّر يوسف رؤيا الملك؟","c":"رأى الملك رؤيا حيّرت الجميع: ﴿إِنِّيٓ أَرَىٰ سَبۡعَ بَقَرَٰتࣲ سِمَانࣲ يَأۡكُلُهُنَّ سَبۡعٌ عِجَافࣱ﴾"},"long/yusuf#5":{"q":"أرسل الملك يطلب يوسف وهو في السجن. ماذا فعل يوسف؟"},"long/yusuf#6":{"q":"صار بيد يوسف أن ينتقم من إخوته. ماذا فعل بهم؟"},"long/yusuf#7":{"q":"بماذا ردّ يعقوب حين جاءه أبناؤه بقميص يوسف وعليه دمٌ كذب؟","c":""},"b11/j3#1":{"q":"صِل كلّ حكمٍ من أحكام النون الساكنة والتنوين بحروفه:"}};
const ovA=(k,L)=>L.flatMap((d,n)=>{const o=OV[k+'#'+n];if(!o)return[d];if(o.d)return[];const q=String(d.q==null?'':d.q),m=q.match(/^<span class="rvc">[\s\S]*?<\/span>/),r=Object.assign({},d);
 r.q=(o.c==null?(m?m[0]:''):ctxBox(o.c,'قبلها'))+(o.q!=null?esc(o.q):(m?q.slice(m[0].length):q));return[r]});
const RQ0=keys=>{const a=[];keys.forEach(k=>{if(k.indexOf('long/')===0){a.push(...LQ(k.slice(5)));return}const t=tOf(k);if(!t)return;const cs=(t.cards||[]).concat(t.more||[]);
 cs.forEach((c,i)=>{if(!rvOk(c)&&!(c&&c.t==='game'&&c.o&&c.a!=null))return;const d=Object.assign({},c,{from:esc(t.name)});
  if(c.q!=null&&!c.v&&needCx(c)){let j=i-1,cx='';while(j>=0&&!(cx=cdTx(cs[j])))j--;d.q=ctxBox(tail([cx],420),'قبلها')+c.q}a.push(d)})});return a};
const RQ=keys=>keys.flatMap(k=>ovA(k,RQ0([k])));
function rvShelf(B){const all=new Map();B.forEach(x=>x.it.forEach(t=>{if(t.d)all.set(t.k,{t,x})}));
 const ks=RV().filter(k=>all.has(k)),q=RQ(ks).length,nq=q;
 const books=ks.map(k=>{const {t,x}=all.get(k),h=hsh(k);return `<button class="rwbk" style="--c:${shade(x.color,h)};--w:${t.long?32:22+h%9}px;--h:${t.long?104:86+h%18}px" ${SEL?`data-rwpk="${esc(k)}"`:`data-rwt="${esc(t.n)}"`} aria-label="${esc(t.n)}"><span>${esc(t.n)}</span></button>`}).join('');
 const hint=SEL?'اضغط على أيّ كتابٍ أتممتَه لتنقله إلى هنا، واضغط عليه هنا لتعيده إلى رفّه.':ks.length?(q?`فيها ${pl(q,'سؤالٌ واحد','سؤالان','أسئلة','سؤالًا')} من ألعاب عناوينها، والامتحان يمرّ عليها كلّها.`:'هذه الكتب ليس فيها أسئلة بعد، فاختر معها عناوين أخرى.'):'خذ ما أتممتَه من الكتب وضعه هنا، ثمّ امتحن نفسك فيه أو راجعه.';
 const act=SEL?`<button class="rvp" data-rwsel>تمّ</button>`:`<button class="${ks.length?'gh':'rvp'}" data-rwsel>${ks.length?'غيّر الكتب':'اختر كتبًا'}</button>${ks.length&&q?`<button class="rvp" data-rwrvgo>امتحن نفسك (${pl(nq,'سؤالٌ واحد','سؤالان','أسئلة','سؤالًا')})</button>`:''}${ks.length?`<button class="gh" data-rwrvclr>أعدها إلى رفوفها</button>`:''}`;
 return `<div class="rwrv${SEL?' sel':''}"><h4>رفّ المراجعة<span>${ks.length?pl(ks.length,'كتابٌ واحد','كتابان','كتب','كتابًا'):'فارغ'}</span></h4><div class="rwbooks rv">${books||'<span class="rwrvx">لا كتب هنا بعد</span>'}</div><p>${hint}</p><div class="rwact">${act}</div></div>`}
function rvGo(){const ks=RV(),q=RQ(ks);if(!q.length)return;const pick=shuffle(ks.slice()).flatMap(k=>RQ([k]));const b0=BAGS.findIndex(b=>b.id===ks[0].split('/')[0]);
 run({id:'_rv',name:'امتحان رفّ المراجعة',cards:pick},{bi:Math.max(0,b0)});const x=document.querySelector('#app .top .x[data-bag]');if(x){x.removeAttribute('data-bag');x.setAttribute('data-rwpg','')}}
/* ===== رفّ التحف: تحفةٌ جديدة كلّ ٥ كتب ===== */
const OP=[{m:['#f6dc96','#c99a45','#7d5a24'],g:['#9fd8cf','#3f9a92','#1f5e5a'],fl:'rose',bd:'#d48a2c',wd:'#4a2f1f',pr:'#f1ebdf'},
 {m:['#f4c7a2','#b8714a','#6b3a22'],g:['#9db4e4','#3c5aa0','#1f2f5e'],fl:'jas',bd:'#47a89e',wd:'#2b2321',pr:'#eadcbf'}];
const ON=[['مزهريّةٌ ووردة','مزهريّةٌ وياسمين'],['فانوسٌ ذهبيّ','فانوسٌ نحاسيّ'],['إبريقٌ فيروزيّ','إبريقٌ لازورديّ'],['مبخرةٌ ذهبيّة','مبخرةٌ نحاسيّة'],
 ['ساعةٌ رمليّة','ساعةٌ رمليّةٌ نحاسيّة'],['محبرةٌ وقلم','محبرةٌ لازورديّة'],['دلّةٌ ذهبيّة','دلّةٌ نحاسيّة'],['مسبحةُ كهرمان','مسبحةُ فيروز'],
 ['أسطرلاب','أسطرلابٌ نحاسيّ'],['شمعدان','شمعدانٌ نحاسيّ'],['صحنٌ فيروزيّ','صحنٌ لازورديّ'],['صندوقُ صدف','صندوقُ عاج']];
const ONUM=24,OTH=(j,T)=>j<ONUM-1?(j+1)*10:Math.max(T,(ONUM-1)*10+2);
const oName=j=>j%2?ON2[(j-1)/2]:ON[j/2][(j/2)%2];
let OID=0;
/* ١٢ تحفة جديدة، لكلّ واحدةٍ شكلٌ لا يتكرّر */
const ON2=['مصحفٌ على كرسيّ','قارورةُ عطر','قُلّةُ فخّار','كرةٌ أرضيّة','مشكاةٌ زجاجيّة','غصنُ زيتونٍ في جرّة','مخطوطاتٌ في حامل','ساعةُ مكتبٍ نحاسيّة','قنديلُ زيت','نخلةٌ في أصيص','طبقُ تمرٍ نحاسيّ','أغصانُ قطنٍ في زجاج'];
function orn2(n,id,cls){const L=(k,c,v)=>`<linearGradient id="${id}${k}" x1="0" x2="${v?0:1}" y1="0" y2="${v?1:0}">${c.map((x,i)=>`<stop offset="${(i/(c.length-1)).toFixed(2)}" stop-color="${x}"/>`).join('')}</linearGradient>`;
 const R=(k,c,cx,cy)=>`<radialGradient id="${id}${k}" cx="${cx||.38}" cy="${cy||.34}" r=".75">${c.map((x,i)=>`<stop offset="${(i/(c.length-1)).toFixed(2)}" stop-color="${x}"/>`).join('')}</radialGradient>`;
 const u=k=>`url(#${id}${k})`,sh=rx=>`<ellipse cx="32" cy="82.6" rx="${rx}" ry="1.5" fill="#000" opacity=".22"/>`;
 const GOLD=['#7a5520','#f3d791','#c9963f','#6e4a1a'],BR=['#5e3518','#e0a477','#a8603a','#4f2a12'];
 let d=L('a',GOLD)+L('b',BR),b='';
 if(n===0){d+=L('w',['#4a2a14','#8a5a33','#5c361a'])+L('p',['#e9dcc0','#fffaf0'],1)+L('c',['#1d4a3e','#2f6b5a','#173a31']);
  b=sh(18)+`<path d="M14 81L44 47M50 81L20 47" stroke="${u('w')}" stroke-width="4.2" stroke-linecap="round"/>
  <path d="M14 81L44 47M50 81L20 47" stroke="#2e1a0b" stroke-width=".5" stroke-dasharray="1 5" opacity=".5"/>
  <circle cx="32" cy="64.4" r="2.2" fill="${u('a')}" stroke="#5a3d12" stroke-width=".4"/>
  <path d="M9 46.6L32 52.6 55 46.6 53 43 32 48.4 11 43z" fill="${u('c')}" stroke="#0f2a22" stroke-width=".4"/>
  <path d="M11 43C18 38.6 26 39.6 32 44.4 38 39.6 46 38.6 53 43L32 48.4z" fill="${u('p')}" stroke="#c9b893" stroke-width=".4"/>
  <path d="M15 41.6c5-2 10-1.6 14.6 1.6M15.4 43.6c4.6-1.6 9.4-1.2 13.6 1.6M34.4 43.2c4.6-3.2 9.6-3.6 14.6-1.6M35 45.2c4.2-2.8 8.8-3.2 13.6-1.6" stroke="#b8a98a" stroke-width=".45" fill="none"/>
  <path d="M32 44.4V48.4" stroke="#a8946c" stroke-width=".5"/><path d="M31 48.2l1 6 1-6" fill="#8e1f2b"/>
  <path d="M9 46.6L32 52.6 55 46.6" stroke="${u('a')}" stroke-width=".9" fill="none"/>`}
 else if(n===1){d+=L('g',['#5b1730','#c4587a','#f3b6c6','#8a2a48'])+L('n',['#f7e7ee','#ffffff'],1);
  b=sh(11)+`<path d="M32 4.6c3.4 4 5 7.4 5 10.4a5 5 0 0 1-10 0c0-3 1.6-6.4 5-10.4z" fill="${u('a')}" stroke="#6e4a1a" stroke-width=".4"/>
  <path d="M30 19.6h4l.6 4h-5.2z" fill="${u('a')}"/><rect x="27.4" y="23.4" width="9.2" height="3" rx="1" fill="${u('a')}"/>
  <path d="M29.4 26.4h5.2v4.4l10.8 8.2v32.4l-5 7.4H23.6l-5-7.4V39l10.8-8.2z" fill="${u('g')}" stroke="#4a1024" stroke-width=".5"/>
  <path d="M18.6 39h26.8M18.6 71.4h26.8M29.4 30.8L32 39l2.6-8.2M23.6 78.8L32 71.4l8.4 7.4" stroke="#f9d3dd" stroke-width=".5" fill="none" opacity=".8"/>
  <path d="M23.4 42.4v25.4" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/>
  <path d="${kh(32,55,6)}" fill="none" stroke="${u('a')}" stroke-width="1"/><circle cx="32" cy="55" r="1.6" fill="${u('a')}"/>
  <rect x="22" y="78.4" width="20" height="3.6" rx="1" fill="${u('a')}"/>`}
 else if(n===2){d+=L('t',['#6e2f16','#c8754a','#e9a27a','#8c3d1e'])+L('k',['#8c3d1e','#5a240f'],1);
  b=sh(14)+`<path d="M26 12.6h12l-1.4 3c0 2 .6 4.6 1.4 7.6 9 4 14 11 14 22 0 14-8 26-18 31.6h-4C20 71 12 59 12 45.2c0-11 5-18 14-22 .8-3 1.4-5.6 1.4-7.6z" fill="${u('t')}" stroke="#5a240f" stroke-width=".5"/>
  <ellipse cx="32" cy="12.6" rx="7.6" ry="2" fill="#5a240f"/><ellipse cx="32" cy="12.2" rx="6.4" ry="1.3" fill="#2e1206"/>
  <path d="M25.8 23.2c-6 1-9.4-3-8.6-7.4M38.2 23.2c6 1 9.4-3 8.6-7.4" stroke="${u('k')}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M15.4 36.4c11 3.4 22.2 3.4 33.2 0M13.2 50c12.4 3.6 25.2 3.6 37.6 0" stroke="#f1c3a3" stroke-width=".7" fill="none" opacity=".75"/>
  <path d="M15 38.6l3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 2-2.8" stroke="#5a240f" stroke-width=".6" fill="none" opacity=".7"/>
  <path d="M20 30c-3 5-4 12-3 19" stroke="#fff" stroke-width="1.6" opacity=".22" stroke-linecap="round" fill="none"/>
  <path d="M28 76.8h8l1.6 5.2H26.4z" fill="#7a3418"/>`}
 else if(n===3){d+=R('o',['#7fb8d6','#2f6f99','#173c5a'])+L('s',GOLD);
  b=sh(14)+`<path d="M26 82h12l-2-6h-8z" fill="${u('s')}"/><path d="M32 76V67" stroke="${u('s')}" stroke-width="2.6"/>
  <ellipse cx="32" cy="66.4" rx="7" ry="1.8" fill="${u('s')}"/>
  <circle cx="32" cy="38" r="19" fill="${u('o')}"/>
  <path d="M22 26c3-2 7-1.6 9 1 1.4 2-1 3.4.4 5.4 1.6 2.4 5.4 1.4 6 4.4.6 3.4-3 4.6-5.4 6.6-2 1.6-1.4 4.6-3.6 5.4-2.6 1-4.4-2-4.4-5 0-2.4-2.6-3.4-3.6-5.6-1.2-2.8 1-5.2.4-8.6-.2-1.4.2-2.8 1.2-3.6zM40 22.6c2.4-.6 5 1 6.4 3.4 1.6 2.6 1 5.6-1 6.2-1.6.4-2.4-1.6-4-1.6-1.8 0-2.6-1.8-2.6-3.6 0-1.6-.6-3.8 1.2-4.4zM44 44.6c1.6-.4 3 1 2.6 3-.6 3-3 6-5 6.4-1.4.2-1.6-1.6-.8-3 1-1.8 1.4-6 3.2-6.4z" fill="#e6dcc0" opacity=".85"/>
  <path d="M13 38h38M32 19c-6 5-6 33 0 38M32 19c6 5 6 33 0 38" stroke="#cfe6f2" stroke-width=".4" fill="none" opacity=".55"/>
  <path d="M19.6 24.4a20 20 0 0 0 0 27.2" stroke="#fff" stroke-width="1.6" opacity=".25" fill="none"/>
  <path d="M32 15.6a22.4 22.4 0 0 1 0 44.8" stroke="${u('s')}" stroke-width="2.2" fill="none"/><path d="M32 15.6a22.4 22.4 0 0 0-15.8 38.2" stroke="${u('s')}" stroke-width="1" fill="none" opacity=".6"/>
  <circle cx="32" cy="15.6" r="1.6" fill="${u('s')}"/>`}
 else if(n===4){d+=L('g',['#cfd9cf','#f7f6ea','#e4eadf'])+R('h',['#fff2c2','#ffd76a','rgba(255,215,106,0)'],.5,.6);
  b=sh(13)+`<circle cx="32" cy="50" r="18" fill="${u('h')}" opacity=".35"/>
  <path d="M19 10h26l-6 22c8 3 12 9 12 17 0 9-6 15-14 17v4h-10v-4c-8-2-14-8-14-17 0-8 4-14 12-17z" fill="${u('g')}" fill-opacity=".92" stroke="#9fae9f" stroke-width=".5"/>
  <path d="M20 13.6h24M21.4 18.6h21.2" stroke="#1f5a8a" stroke-width="1.6"/><path d="M22.6 16.2h18.8" stroke="${u('a')}" stroke-width=".9"/>
  <path d="M15 47c11 3.6 23 3.6 34 0" stroke="#1f5a8a" stroke-width="3" fill="none"/><path d="M15.4 44.6c10.8 3.4 22.4 3.4 33.2 0M15.4 49.6c10.8 3.4 22.4 3.4 33.2 0" stroke="${u('a')}" stroke-width=".7" fill="none"/>
  <circle cx="22" cy="47.4" r="1.6" fill="#a3262f"/><circle cx="32" cy="48.8" r="1.6" fill="#a3262f"/><circle cx="42" cy="47.4" r="1.6" fill="#a3262f"/>
  
  <path d="M32 46c-2-2.6-1.4-5.6 0-8 1.4 2.4 2 5.4 0 8z" fill="#fff6d0"/>
  <path d="M20.4 52c1.4 4 4 7 7.6 8.6" stroke="#fff" stroke-width="1.2" opacity=".5" fill="none"/>
  <path d="M27 70h10l2 8H25z" fill="${u('a')}"/><rect x="21" y="77.6" width="22" height="4.4" rx="1" fill="${u('a')}"/>`}
 else if(n===5){d+=L('v',['#b9b2a2','#f8f5ee','#ddd6c6','#a49c8a'])+L('l',['#6f8466','#a9b9a0'],1);
  let lv='';[[31,40,-28],[33,34,30],[30,28,-36],[34,22,34],[31,16,-30],[35,12,24],[28,20,-50],[37,30,46],[27,34,-58],[38,38,58]].forEach(([x,y,r],k)=>{lv+=`<ellipse cx="${x}" cy="${y}" rx="1.5" ry="5.4" fill="${k%2?'#8fa186':'#6f8466'}" transform="rotate(${r} ${x} ${y}) translate(0 -4)"/>`});
  b=sh(9)+`<path d="M32 54C31 40 33 24 33.6 9" stroke="#6a5a42" stroke-width=".9" fill="none"/>`+lv+`<circle cx="36.6" cy="27" r="1.4" fill="#3d4a2a"/><circle cx="29" cy="32.6" r="1.3" fill="#3d4a2a"/><circle cx="34" cy="17" r="1.2" fill="#4c5a33"/>
  <path d="M28.6 46h6.8v4.4c0 2 4.6 4 5.6 9 1.4 7-.4 15.6-3 22.6H26c-2.6-7-4.4-15.6-3-22.6 1-5 5.6-7 5.6-9z" fill="${u('v')}" stroke="#8f8774" stroke-width=".5"/>
  <ellipse cx="32" cy="46" rx="4.6" ry="1.2" fill="#8f8774"/><path d="M25.4 61c4.4 1.4 8.8 1.4 13.2 0" stroke="#4a6b8a" stroke-width=".8" fill="none"/><path d="M26 64c4 1.2 8 1.2 12 0" stroke="#4a6b8a" stroke-width=".5" fill="none"/>
  <path d="M26.6 58c-1 6-.6 13 .8 20" stroke="#fff" stroke-width="1.2" opacity=".6" fill="none"/>`}
 else if(n===6){d+=L('h',['#3d1e12','#7a3f26','#4e2616'])+L('p',['#d9c79e','#f6ecd2','#cdb98d'])+L('q',['#c8b385','#efe2c2'],1);
  const sc=(x,y,r)=>`<g transform="rotate(${r} ${x} 60)"><rect x="${x-3.4}" y="${y}" width="6.8" height="${60-y}" fill="${u('p')}" stroke="#a8946a" stroke-width=".4"/><ellipse cx="${x}" cy="${y}" rx="3.4" ry="1.3" fill="${u('q')}" stroke="#a8946a" stroke-width=".4"/><circle cx="${x}" cy="${y}" r=".8" fill="#8a7650"/><rect x="${x-3.6}" y="${y+5}" width="7.2" height="1.6" fill="#8e1f2b"/></g>`;
  b=sh(12)+sc(25,18,-12)+sc(38,14,10)+sc(31.4,10,0)+
  `<path d="M20 44h24l-1.4 36H21.4z" fill="${u('h')}" stroke="#2a130a" stroke-width=".5"/><ellipse cx="32" cy="44" rx="12" ry="2.4" fill="#2a130a"/>
  <path d="M20.6 50h22.8M21 74h22" stroke="${u('a')}" stroke-width="1.2"/><path d="${kh(32,62,5)}" fill="none" stroke="${u('a')}" stroke-width=".8"/><path d="${kh(32,62,2)}" fill="${u('a')}"/>
  <path d="M41.4 52l1 18" stroke="#000" stroke-width="2" opacity=".2"/><rect x="20.4" y="80" width="23.2" height="2.4" rx=".8" fill="#2a130a"/>`}
 else if(n===7){d+=R('f',['#fffaf0','#f1e7d2','#d9c9a6'],.45,.4);
  let tk='';for(let k=0;k<12;k++){const a=k*30*Math.PI/180,r1=k%3?10.4:9.4;tk+=`M${(32+r1*Math.sin(a)).toFixed(2)} ${(44-r1*Math.cos(a)).toFixed(2)}L${(32+11.6*Math.sin(a)).toFixed(2)} ${(44-11.6*Math.cos(a)).toFixed(2)}`}
  b=sh(17)+`<path d="M14 80V40c0-12 8-20 18-20s18 8 18 20v40z" fill="${u('b')}" stroke="#3f200c" stroke-width=".6"/>
  <path d="M17 77V41c0-10 6.6-17 15-17s15 7 15 17v36z" fill="none" stroke="#f0c29a" stroke-width=".6" opacity=".6"/>
  <circle cx="32" cy="15.6" r="3" fill="${u('a')}"/><path d="M29 18.6h6l1 2H28z" fill="${u('a')}"/>
  <circle cx="32" cy="44" r="14" fill="${u('a')}" stroke="#5a3d12" stroke-width=".5"/><circle cx="32" cy="44" r="12.4" fill="${u('f')}"/>
  <path d="${tk}" stroke="#3a2a1a" stroke-width=".8"/><path d="M32 44l-4.6-5.4M32 44l.8-9.4" stroke="#2a1d12" stroke-width="1" stroke-linecap="round"/><circle cx="32" cy="44" r="1.1" fill="#2a1d12"/>
  <path d="M24 66h16" stroke="${u('a')}" stroke-width="1"/><circle cx="32" cy="70.4" r="2.4" fill="${u('a')}"/>
  <rect x="11" y="78.4" width="42" height="3.6" rx="1.2" fill="${u('a')}"/>`}
 else if(n===8){d+=L('o',BR)+R('h',['#fff1b8','rgba(255,214,110,0)'],.5,.5);
  b=sh(19)+`<circle cx="9.6" cy="56" r="9" fill="${u('h')}"/>
  <path d="M8 54c-1.6-3.4-.2-6.6 1.8-9 .6 2.6 2.8 4.2 2 7.2-.4 1.6-2 2.4-3.8 1.8z" fill="#ffd66e"/><path d="M9.4 53c-.6-1.6 0-3.2.8-4.2.4 1.4 1.4 2.4.8 3.8-.2.6-1 .8-1.6.4z" fill="#fff8d6"/>
  <path d="M11 57.6c4 0 8-1.4 12-1.4 4-4.4 9-6 14-6 6 0 11 2.4 13 6 3 0 5.4-1.6 7-3.4l1.6 1.6c-1.6 3-4.4 5.4-8.6 6-1.4 4-6 7-13 7-8 0-13-2.6-15-6.4-4 0-7.6-.6-11-2.4z" fill="${u('o')}" stroke="#4f2a12" stroke-width=".5"/>
  <path d="M51 57.2c4.4-1.4 7.6.6 7.6 4s-3 5.6-7 5" stroke="${u('o')}" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M31 50.4c0-2.6 2.4-4.4 6-4.4s6 1.8 6 4.4z" fill="${u('a')}"/><circle cx="37" cy="44.6" r="1.4" fill="${u('a')}"/>
  <path d="M27.4 60.6c6 2 14 2 20-.6" stroke="#f0c29a" stroke-width=".7" fill="none" opacity=".7"/>
  <path d="M31 67.6h12l2.4 5H28.6z" fill="${u('o')}"/><rect x="26" y="72.4" width="22" height="3" rx="1" fill="${u('a')}"/>`}
 else if(n===9){d+=L('c',['#123b52','#2b7a96','#5fb2c4','#174a63'])+L('t',['#5a3a1c','#8a5f34'],1);
  const fr=(a,len,c)=>{const r=a*Math.PI/180,x2=32+len*Math.cos(r),y2=32+len*Math.sin(r),mx=32+len*.55*Math.cos(r)+(Math.cos(r)>0?2:-2),my=32+len*.55*Math.sin(r)-6;let lf='';for(let k=1;k<9;k++){const t=k/9,px=(1-t)*(1-t)*32+2*(1-t)*t*mx+t*t*x2,py=(1-t)*(1-t)*32+2*(1-t)*t*my+t*t*y2;lf+=`M${px.toFixed(1)} ${py.toFixed(1)}l${(Math.cos(r)*3+1.2).toFixed(1)} ${(4.6-k*.3).toFixed(1)}M${px.toFixed(1)} ${py.toFixed(1)}l${(Math.cos(r)*3-1.2).toFixed(1)} ${(4.6-k*.3).toFixed(1)}`}
   return `<path d="M32 32Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="1" fill="none"/><path d="${lf}" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/>`};
  b=sh(13)+`<path d="M30.6 33c.6 8 .2 15-.6 22h4c-.8-7-1.2-14-.6-22z" fill="${u('t')}"/><path d="M30.4 38h3.4M30.4 43h3.4M30.4 48h3.4" stroke="#3d2610" stroke-width=".6"/>`+
  fr(-150,18,'#3f6b3a')+fr(-30,18,'#3f6b3a')+fr(-115,16,'#557d45')+fr(-65,16,'#557d45')+fr(170,16,'#4a7440')+fr(10,16,'#4a7440')+
  `<circle cx="30" cy="36" r="1.2" fill="#8a4a1a"/><circle cx="33" cy="37" r="1.2" fill="#a35a22"/><circle cx="31.6" cy="38.6" r="1.1" fill="#7a3f15"/>
  <path d="M19 54h26l-3 26H22z" fill="${u('c')}" stroke="#0c2a3a" stroke-width=".5"/><rect x="17.4" y="52.4" width="29.2" height="4" rx="1.2" fill="${u('c')}" stroke="#0c2a3a" stroke-width=".5"/>
  <path d="M21 64c7 1.6 15 1.6 22 0" stroke="#e9dcc0" stroke-width=".8" fill="none"/><path d="${kh(32,71,3.6)}" fill="none" stroke="#e9dcc0" stroke-width=".7"/>
  <rect x="21" y="79.6" width="22" height="2.4" rx=".8" fill="#0c2a3a"/>`}
 else if(n===10){d+=L('o',GOLD)+R('t',['#a0532a','#5a2410','#2e1006'],.35,.3);
  let dt='';[[23,52],[29,51],[35,51],[41,52],[26,47.6],[32,47],[38,47.6],[29,43.6],[35,43.6],[32,40]].forEach(([x,y],k)=>{dt+=`<ellipse cx="${x}" cy="${y}" rx="3.4" ry="2.2" fill="${u('t')}" transform="rotate(${(k*37)%40-20} ${x} ${y})"/><path d="M${x-1.6} ${y-.8}q1.6-.8 3.2 0" stroke="#d98a55" stroke-width=".4" fill="none" opacity=".7"/>`});
  b=sh(14)+dt+`<path d="M13 54h38c-1 7-8 12-19 12S14 61 13 54z" fill="${u('o')}" stroke="#5a3d12" stroke-width=".5"/>
  <path d="M13 54h38" stroke="#fff4cf" stroke-width=".8"/><path d="M17 58.4c9 2.6 21 2.6 30 0" stroke="#7a5520" stroke-width=".6" fill="none"/>
  <path d="M15.4 56l2.4 2.8M20 57.6l1.6 3M26 58.6l.8 3.2M38 58.6l-.8 3.2M44 57.6l-1.6 3M48.6 56l-2.4 2.8" stroke="#7a5520" stroke-width=".5"/>
  <path d="M29 65.4h6l1 9h-8z" fill="${u('o')}"/><ellipse cx="32" cy="70" rx="4.4" ry="1.4" fill="${u('o')}"/>
  <path d="M22 81.4c0-4 4.6-7 10-7s10 3 10 7z" fill="${u('o')}" stroke="#5a3d12" stroke-width=".5"/>`}
 else {d+=L('g',['#cfe0df','#f4faf9','#dbe8e6'])+L('w',['#e6ecea','#ffffff'],1);
  const ct=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#fbfaf6" stroke="#dcd6c8" stroke-width=".4"/><circle cx="${x-1.6}" cy="${y+1.4}" r="2.2" fill="#f4f1ea"/><circle cx="${x+1.7}" cy="${y+1.3}" r="2.2" fill="#f7f4ee"/><path d="M${x-3} ${y+3}l1.6-1.4M${x+3} ${y+3}l-1.6-1.4M${x} ${y+3.6}v-1.4" stroke="#5a3a1c" stroke-width=".7"/>`;
  b=sh(11)+`<path d="M30 56C29 42 24 28 20 16M32 56C32 40 33 26 34 10M34 56c2-12 7-24 12-32M31 56c-3-9-8-16-14-22" stroke="#5a3a1c" stroke-width="1" fill="none"/>
  <path d="M26 33l-2.6-1.4M33 30l2.6-1M39 34l2.4.4" stroke="#5a3a1c" stroke-width=".7"/>`+ct(20,15)+ct(34,9)+ct(46,23)+ct(17,33)+ct(29,22)+
  `<rect x="22" y="44" width="20" height="38" rx="2" fill="${u('g')}" fill-opacity=".6" stroke="#9fb4b2" stroke-width=".6"/>
  <rect x="22.6" y="60" width="18.8" height="21.4" rx="1.6" fill="#cfe0dd" opacity=".5"/><path d="M22 60h20" stroke="#b8cccb" stroke-width=".5"/>
  <path d="M24.6 46v34" stroke="#fff" stroke-width="1.6" opacity=".7"/><path d="M39.4 46v34" stroke="#9fb4b2" stroke-width=".6" opacity=".7"/>
  <ellipse cx="32" cy="44" rx="10" ry="1.4" fill="none" stroke="#9fb4b2" stroke-width=".6"/>`}
 return `<svg class="${cls||''}" viewBox="0 0 64 84" aria-hidden="true"><defs>${d}</defs>${b}</svg>`}

function orn(j,cls){if(j%2)return orn2((j-1)/2,'rwo'+(OID++),cls);const P=OP[(j/2)%2],s=j/2,id='rwo'+(OID++),M=`url(#${id}m)`,Z=`url(#${id}g)`,d=P.m[2];
 const cyl=(n,c)=>`<linearGradient id="${id}${n}" x1="0" x2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset=".34" stop-color="${c[0]}"/><stop offset=".7" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`;
 let defs=cyl('m',P.m)+cyl('g',P.g),b='';
 const sh=(rx)=>`<ellipse cx="32" cy="82.6" rx="${rx}" ry="1.5" fill="#000" opacity=".22"/>`;
 const fl=(x,y,r)=>{let o='';for(let k=0;k<5;k++)o+=`<ellipse cx="${x}" cy="${y-r*.55}" rx="${r*.36}" ry="${r*.55}" fill="#fbf8f1" stroke="#ddd3bf" stroke-width=".3" transform="rotate(${k*72} ${x} ${y})"/>`;return o+`<circle cx="${x}" cy="${y}" r="${r*.2}" fill="#e8c35a"/>`};
 if(s===0){b=sh(12)+`<path d="M32 37c0-9 1-16 2.5-24M31 37c-1-6-4-10-8.5-13.5M33 37c2-6 5-10 8-12.5" stroke="#4f6b3c" stroke-width="1.1" fill="none"/>
  <path d="M33.4 27c4-4 9-4.4 11.2-2.2-3 3-7.4 4-11.2 2.2zM31 31.5c-4-2.2-8.2-1.4-10.2 1 3 2 7.2 1.8 10.2-1z" fill="#6f8f55"/>`+
  (P.fl==='rose'?`<circle cx="34.5" cy="11" r="7" fill="#9b2c38"/><path d="M28 11.5c0-4.2 3-7.2 6.5-7.2s6.5 3 6.5 7.2c-2-2-4.2-3-6.5-3s-4.5 1-6.5 3z" fill="#c04c58"/><path d="M31.4 11.4c1-2 2-3 3.1-3s2.1 1 3.1 3c-1 1.1-2 1.8-3.1 1.8s-2.1-.7-3.1-1.8z" fill="#741c28"/><path d="M28.3 12.6c1 3 3.2 5 6.2 5s5.2-2 6.2-5" stroke="#741c28" stroke-width=".7" fill="none"/><path d="M22.6 23.6c-2.2-1.8-2.4-5-.4-6.4 2 1.2 2.4 4.4.4 6.4z" fill="#b8404c"/><path d="M41.6 24.6c1.4-2.4 4.2-3.4 6-2.2-.8 2.2-3.6 3.2-6 2.2z" fill="#b8404c"/>`
   :fl(34.5,11,7)+fl(22.6,21.5,5)+fl(42,22.5,5))+
  `<path d="M25 80.5h14c1-3 6-7 9-13 3-7 1-14-4-19-2-2-3-4-3-6v-4.5H23v4.5c0 2-1 4-3 6-5 5-7 12-4 19 3 6 8 10 9 13z" fill="${Z}" stroke="${P.g[2]}" stroke-width=".5"/>
  <rect x="22.5" y="35" width="19" height="3.2" rx="1.2" fill="${M}"/><path d="M20.6 51.6c7.4 2.2 15.4 2.2 22.8 0M17.4 68.6c9.6 2.4 19.6 2.4 29.2 0" stroke="${M}" stroke-width="1.3" fill="none"/>
  <path d="${kh(32,60.5,4.6)}" fill="none" stroke="${M}" stroke-width=".9"/><rect x="23.6" y="79" width="16.8" height="3" rx="1" fill="${M}"/>`}
 else if(s===1){defs+=`<radialGradient id="${id}l" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#fff6cf"/><stop offset=".45" stop-color="#f6cf72"/><stop offset="1" stop-color="#a8691f"/></radialGradient>`;
  b=sh(12)+`<circle cx="32" cy="6" r="3" fill="none" stroke="${M}" stroke-width="1.4"/><path d="M32 9.5l-10.5 11.5h21z" fill="${M}" stroke="${d}" stroke-width=".4"/>
  <rect x="19" y="21" width="26" height="3.2" rx="1" fill="${M}"/><path d="M21 24.2h22l-2 37.8H23z" fill="url(#${id}l)"/>
  <path d="M32 52c-2.4-3-1.6-6.4 0-9.4 1.6 3 2.4 6.4 0 9.4z" fill="#fffbe6"/>
  <path d="M26.8 24.2l.9 37.8M37.2 24.2l-.9 37.8M21.8 41.6h20.4" stroke="${M}" stroke-width="1.1"/>
  <path d="M22.4 30.4c1.2-3 2.2-4.4 2.2-4.4s1 1.4 2.2 4.4M37.4 30.4c1.2-3 2.2-4.4 2.2-4.4s1 1.4 2.2 4.4" stroke="${M}" stroke-width=".8" fill="none"/>
  <path d="M21 24.2h22l-2 37.8H23z" fill="none" stroke="${M}" stroke-width="1.7"/><path d="M22.4 62h19.2l-3 5.6H25.4z" fill="${M}"/>
  <rect x="20" y="67.4" width="24" height="3.2" rx="1" fill="${M}"/><path d="M23.4 70.6l-1.2 10.2h3.6l1.2-10.2zM40.6 70.6l1.2 10.2h-3.6l-1.2-10.2z" fill="${M}"/>`}
 else if(s===2){b=sh(10)+`<path d="M38 36.5c9-2.4 14.6 6 10.6 16.2-1.2 3-3.2 6-6.2 8.2" stroke="${M}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M21.4 62.6C15 58.4 12 48 9 36l3-1c3 10.4 6.2 18.4 11.4 22.4z" fill="${Z}" stroke="${P.g[2]}" stroke-width=".5"/><path d="M8.6 37.4L6.2 33.6l5.2-1.4z" fill="${M}"/>
  <path d="M26 82h12l-1-4c6-2 11-8 11-15 0-8-6-13-10-16V33H27v14c-4 3-10 8-10 16 0 7 5 13 11 15z" fill="${Z}" stroke="${P.g[2]}" stroke-width=".5"/>
  <path d="M26.4 33c0-5 2.6-8 5.6-8s5.6 3 5.6 8z" fill="${M}"/><circle cx="32" cy="23" r="2" fill="${M}"/><rect x="25.4" y="32.4" width="13.2" height="2.6" rx="1" fill="${M}"/>
  <path d="M25 47.4h14M19.4 70.4h25.2" stroke="${M}" stroke-width="1.3"/><path d="${kh(32,60.4,5.6)}" fill="none" stroke="${M}" stroke-width=".9"/><path d="${kh(32,60.4,2.4)}" fill="${M}"/>
  <rect x="25" y="79.4" width="14" height="2.8" rx="1" fill="${M}"/>`}
 else if(s===3){b=sh(13)+`<path d="M31 38c-4.4-5 4.2-8.4 0-13.4s3.8-8.6 1-13.6M35 37c-3-3.6 3-6 .4-9.6" stroke="#b9ad9a" stroke-width="1.1" fill="none" opacity=".75" stroke-linecap="round"/>
  <path d="M24 45c2-4 5-6.4 8-6.4s6 2.4 8 6.4z" fill="#5a3d26"/><circle cx="31" cy="43.4" r="1.4" fill="#f2a641"/><circle cx="34.4" cy="44" r="1" fill="#f2a641"/>
  <rect x="16.6" y="44.6" width="30.8" height="4.2" rx="1.6" fill="${M}"/><path d="M18.4 48.8h27.2l-4 18.6H22.4z" fill="${Z}" stroke="${M}" stroke-width="1.2"/>
  <path d="M22 53.4h20M23.4 62.6h17.2" stroke="${M}" stroke-width=".9"/><path d="M25 58l2.4-3.4 2.4 3.4-2.4 3.4zM29.6 58l2.4-3.4 2.4 3.4-2.4 3.4zM34.2 58l2.4-3.4 2.4 3.4-2.4 3.4z" fill="${M}"/>
  <path d="M27 67.4h10l-1.6 8.4h-6.8z" fill="${M}"/><path d="M20 82h24l-3.4-6.2H23.4z" fill="${M}" stroke="${d}" stroke-width=".4"/>`}
 else if(s===4){b=sh(15)+`<path d="M22 13h20c0 12-8 18-8 30s8 18 8 31H22c0-13 8-19 8-31s-8-18-8-30z" fill="#eef4f2" fill-opacity=".5" stroke="#b9c6c4" stroke-width=".8"/>
  <path d="M25 24.4h14c-1.2 5.6-5 9.6-7 12.6-2-3-5.8-7-7-12.6z" fill="#d9b26a"/><path d="M32 37v28" stroke="#d9b26a" stroke-width=".9"/><path d="M23.2 73.8c1-6 5-10 8.8-11.4 3.8 1.4 7.8 5.4 8.8 11.4z" fill="#d9b26a"/>
  <path d="M24.6 16c1 6 4 10 5.2 13" stroke="#fff" stroke-width="1" opacity=".7" fill="none"/>
  <path d="M19 13v61M45 13v61" stroke="${M}" stroke-width="2.2"/><rect x="15.4" y="7.6" width="33.2" height="5.4" rx="1.6" fill="${M}" stroke="${d}" stroke-width=".4"/><rect x="15.4" y="74" width="33.2" height="5.4" rx="1.6" fill="${M}" stroke="${d}" stroke-width=".4"/>
  <circle cx="19" cy="81" r="1.6" fill="${M}"/><circle cx="45" cy="81" r="1.6" fill="${M}"/><circle cx="32" cy="5.6" r="1.8" fill="${M}"/>`}
 else if(s===5){b=sh(16)+`<path d="M36.4 52L53 9.4" stroke="#a87b4a" stroke-width="3" stroke-linecap="round"/><path d="M52.4 11l2.6-6.6" stroke="#3a2a1a" stroke-width="2" stroke-linecap="round"/><path d="M38.6 46.4l2-5" stroke="#c9a06c" stroke-width="1" opacity=".8"/>
  <path d="M16 80.4h32c2-4 3-9 1-14-3-6-9-8.4-17-8.4s-14 2.4-17 8.4c-2 5-1 10 1 14z" fill="${Z}" stroke="${P.g[2]}" stroke-width=".5"/>
  <rect x="25" y="52" width="14" height="7" rx="1.4" fill="${M}"/><rect x="22.6" y="50" width="18.8" height="3.2" rx="1" fill="${M}"/>
  <path d="M15.4 70.4h33.2" stroke="${M}" stroke-width="1.3"/><path d="M20 75.6c2-1.6 4-1.6 6 0s4 1.6 6 0 4-1.6 6 0 4 1.6 6 0" stroke="${M}" stroke-width=".8" fill="none"/>
  <path d="M30.4 64l1.6-2.4 1.6 2.4-1.6 2.4z" fill="${M}"/>`}
 else if(s===6){b=sh(14)+`<path d="M38 40.4c7 1 10.4 8 8.4 16-1.2 5-3.2 9-6.2 12" stroke="${M}" stroke-width="2.3" fill="none" stroke-linecap="round"/>
  <path d="M26 53C18 49 13 41 9 29l3-.6c-.4 1 .6 2 2 3C17 39 21 45 27.4 48z" fill="${M}" stroke="${d}" stroke-width=".4"/>
  <path d="M26 56c0-8 1-14 2-18h8c1 4 2 10 2 18z" fill="${M}" stroke="${d}" stroke-width=".4"/><path d="M27 38.4c0-4 2-7 5-8 3 1 5 4 5 8z" fill="${M}" stroke="${d}" stroke-width=".4"/>
  <path d="M32 30.6c-1-4 0-8 0-12.4 1 4.4 1 8.4 0 12.4z" fill="${M}"/><circle cx="32" cy="17" r="1.9" fill="${M}"/>
  <rect x="24.6" y="55.6" width="14.8" height="3.2" rx="1" fill="${M}"/><path d="M21 76.4c-1-8 2-14 6-17.6h10c4 3.6 7 9.6 6 17.6z" fill="${M}" stroke="${d}" stroke-width=".4"/>
  <path d="M22.6 69.4h18.8M23.4 65h17.2" stroke="${d}" stroke-width=".6" opacity=".55"/><path d="M17 82.4h30l-4-6H21z" fill="${M}" stroke="${d}" stroke-width=".4"/>`}
 else if(s===7){let bd='';const N=26;for(let k=0;k<N;k++){const t=k/N*Math.PI*2,x=32+12.4*Math.sin(t),y=15+44*(1-Math.cos(t))/2;bd+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.05" fill="${P.bd}" stroke="${d}" stroke-width=".3"/><circle cx="${(x-.6).toFixed(1)}" cy="${(y-.7).toFixed(1)}" r=".6" fill="#fff" opacity=".55"/>`}
  b=sh(12)+`<path d="M50 80V8.6H32v4" stroke="${M}" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="50" cy="7.4" r="2.2" fill="${M}"/>
  <path d="M42 82h16l-2.4-4H44.4z" fill="${M}"/>`+bd+`<circle cx="32" cy="62.4" r="2.8" fill="${P.bd}" stroke="${d}" stroke-width=".3"/><path d="M32 65l-3.4 13h6.8z" fill="${P.bd}" opacity=".9"/><path d="M30 68.4l-1 9M32 68l0 10M34 68.4l1 9" stroke="${d}" stroke-width=".35" opacity=".6"/>
  <ellipse cx="22" cy="81" rx="10" ry="1.6" fill="${M}" opacity=".9"/>`}
 else if(s===8){let tk='';for(let k=0;k<48;k++){const a=k*7.5*Math.PI/180,r1=21.4,r2=k%4?23:24;tk+=`M${(32+r1*Math.cos(a)).toFixed(1)} ${(42+r1*Math.sin(a)).toFixed(1)}L${(32+r2*Math.cos(a)).toFixed(1)} ${(42+r2*Math.sin(a)).toFixed(1)}`}
  b=sh(12)+`<path d="M20 82.4h24l-4-5H24z" fill="${M}"/><path d="M29.4 77.4h5.2l1-11h-7.2z" fill="${M}"/>
  <circle cx="32" cy="8.6" r="3" fill="none" stroke="${M}" stroke-width="1.4"/><path d="M25.4 19.4c0-4 3-7.4 6.6-7.4s6.6 3.4 6.6 7.4z" fill="${M}" stroke="${d}" stroke-width=".4"/>
  <circle cx="32" cy="42" r="24.4" fill="${M}" stroke="${d}" stroke-width=".6"/><circle cx="32" cy="42" r="20.6" fill="${d}" opacity=".28"/><path d="${tk}" stroke="${d}" stroke-width=".5"/>
  <circle cx="32" cy="42" r="14" fill="none" stroke="${P.m[0]}" stroke-width=".5" opacity=".8"/><circle cx="32" cy="42" r="8" fill="none" stroke="${P.m[0]}" stroke-width=".5" opacity=".8"/><path d="M11.4 42h41.2M32 21.4v41.2" stroke="${P.m[0]}" stroke-width=".45" opacity=".7"/>
  <circle cx="32" cy="38" r="12" fill="none" stroke="${M}" stroke-width="1.6"/><path d="M32 22.4l2 7-2 2-2-2zM47 44l-6.4-1.6 1-2.6 6.2 1.6zM18.6 48.6l6-3 1.6 2.2-5.4 3.6z" fill="${M}"/>
  <path d="M14.6 53.6L49.4 30.4" stroke="${P.m[0]}" stroke-width="2.2" stroke-linecap="round"/><circle cx="32" cy="42" r="2.2" fill="${P.m[0]}" stroke="${d}" stroke-width=".4"/>`}
 else if(s===9){defs+=`<linearGradient id="${id}f" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#f3a93a"/></linearGradient><radialGradient id="${id}h"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient>`;
  b=sh(14)+`<circle cx="32" cy="8" r="11" fill="url(#${id}h)"/><path d="M32 1.6c3 4 4 7.2 2.6 9.6-1 1.6-4.2 1.6-5.2 0C28 8.8 29 5.6 32 1.6z" fill="url(#${id}f)"/><path d="M32 11.4v2.6" stroke="#3a2a1a" stroke-width=".8"/>
  <rect x="28.4" y="13.8" width="7.2" height="25" rx="1" fill="#f6efe0" stroke="#d8cbb0" stroke-width=".5"/><path d="M35.6 17.6v6.4c0 1-1.3 1-1.3 0v-4.6z" fill="#efe4cf"/>
  <rect x="27.6" y="37.8" width="8.8" height="6" rx="1" fill="${M}"/><ellipse cx="32" cy="44.6" rx="11" ry="2.6" fill="${M}" stroke="${d}" stroke-width=".4"/>
  <path d="M29.2 46.6l1 13.4-2 3 2 3-1 9.4h5.6l-1-9.4 2-3-2-3 1-13.4z" fill="${M}" stroke="${d}" stroke-width=".4"/>
  <path d="M17.4 82.4h29.2c0-3.4-4.4-6.6-9.6-7.4H27c-5.2.8-9.6 4-9.6 7.4z" fill="${M}" stroke="${d}" stroke-width=".4"/>`}
 else if(s===10){let pt='';for(let k=0;k<8;k++)pt+=`<ellipse cx="32" cy="25.6" rx="2.6" ry="4.4" fill="#fbf6ea" opacity=".9" transform="rotate(${k*45} 32 40)"/>`;
  b=sh(15)+`<path d="M21 60l-5 22.4M43 60l5 22.4M32 60v22" stroke="#6b4a2f" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="32" cy="38" r="25" fill="${Z}" stroke="${P.g[2]}" stroke-width=".5"/><circle cx="32" cy="38" r="25" fill="none" stroke="${M}" stroke-width="2.6"/><circle cx="32" cy="38" r="19.4" fill="none" stroke="${M}" stroke-width=".9"/>`
  .replace(/38/g,'40')+pt+`<path d="${kh(32,40,11)}" fill="#fbf6ea" stroke="${M}" stroke-width=".9"/><path d="${kh(32,40,6)}" fill="${M}"/><path d="${kh(32,40,2.6)}" fill="${Z}"/>
  <rect x="14" y="63.4" width="36" height="3.2" rx="1" fill="#7a5634"/>`}
 else {defs+=`<pattern id="${id}p" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M3.5 .4L6.6 3.5 3.5 6.6 .4 3.5z" fill="none" stroke="${P.pr}" stroke-width=".7"/><circle cx="3.5" cy="3.5" r=".8" fill="${P.pr}"/></pattern>`;
  b=sh(19)+`<path d="M12 52v-6c0-8 9-13.4 20-13.4S52 38 52 46v6z" fill="${P.wd}"/><path d="M12 52v-6c0-8 9-13.4 20-13.4S52 38 52 46v6z" fill="url(#${id}p)" opacity=".85"/>
  <rect x="12" y="52" width="40" height="28" rx="1.6" fill="${P.wd}"/><rect x="15.4" y="55.4" width="33.2" height="21.2" rx="1" fill="url(#${id}p)" opacity=".9"/><rect x="15.4" y="55.4" width="33.2" height="21.2" rx="1" fill="none" stroke="${M}" stroke-width=".9"/>
  <path d="M12 52h40M12 46.6c0-8 9-13.4 20-13.4" stroke="${M}" stroke-width="1.5" fill="none"/><path d="M52 46.6c0-8-9-13.4-20-13.4" stroke="${M}" stroke-width="1.5" fill="none"/>
  <rect x="28.6" y="48.6" width="6.8" height="9" rx="1.2" fill="${M}" stroke="${d}" stroke-width=".4"/><circle cx="32" cy="54.4" r="1.1" fill="${d}"/>
  <path d="M12 56.4V52h4.4M52 56.4V52h-4.4M12 75.6V80h4.4M52 75.6V80h-4.4" stroke="${M}" stroke-width="1.6" fill="none"/>
  <rect x="13" y="80" width="5" height="2.4" rx=".6" fill="${M}"/><rect x="46" y="80" width="5" height="2.4" rx=".6" fill="${M}"/>`}
 return `<svg class="${cls||''}" viewBox="0 0 64 84" aria-hidden="true"><defs>${defs}</defs>${b}</svg>`}
const kb=N=>ar(N)+' '+(N<=10?'عناوين':'عنوانًا');
const ornN=(n,T)=>{let k=0;while(k<ONUM&&n>=OTH(k,T))k++;return k};
function ornCab(n,T){const k=ornN(n,T);let h='';for(let j=0;j<k;j++)h+=`<button class="rwni" data-rworn="${j}" aria-label="${esc(oName(j))}">${orn(j)}</button>`;
 if(k<ONUM)h+=`<span class="rwni nx" aria-label="التحفة التالية">${orn(k,'sil')}<em>بعد ${cnt(OTH(k,T)-n,'عنوانٍ واحد','عنوانين','عناوين','عنوانًا')}</em></span>`;
 const left=ONUM-k-1;
 return `<div class="rwor"><h4>رفّ التحف<span>${ar(k)} من ${ar(ONUM)}</span></h4><div class="rwnis">${h}</div><p class="rworcap">${k?'اضغط على أيّ تحفةٍ لتعرف اسمها.':'أتمم خمسة كتب لتصلك أولى تحفك.'}${left>0?` وتنتظرك ${cnt(left,'تحفةٌ أخرى','تحفتان أخريان','تحفٍ أخرى','تحفةً أخرى')} بعدها، واحدةٌ كلّ خمسة كتب.`:''}</p></div>`}


/* المكتبة الشخصيّة: الكتب بترتيب إتمامها، لونُ كلّ كتابٍ لونُ حقيبته */
function ordBooksT(B){const all=new Map();B.forEach(x=>x.it.forEach(t=>{if(t.d)all.set(t.k,{t,x})}));let o;
 if(DEMO())o=[...all.keys()].sort((a,b)=>hsh(a+'o')-hsh(b+'o'));
 else{const r=R(),had=Array.isArray(r.ord);o=(had?r.ord:[]).filter(k=>all.has(k));let add=[...all.keys()].filter(k=>!o.includes(k));
  if(!had)add.sort((a,b)=>hsh(a+'o')-hsh(b+'o'));if(add.length||!had||o.length!==r.ord.length){o=o.concat(add);r.ord=o;RS(r)}}
 if(!DEMO()){const P=PUT();o=o.filter(k=>P.has(k))}
 return o.map(k=>all.get(k))}

/* كلّ خمسة عناوين كتابٌ واحد */
const VN=5,VORD=['الأوّل','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر','السابع عشر','الثامن عشر','التاسع عشر','العشرون','الحادي والعشرون','الثاني والعشرون','الثالث والعشرون','الرابع والعشرون','الخامس والعشرون'];
function VOLS(B){B=B||bags();const all=new Map();B.forEach(x=>x.it.forEach(t=>{if(t.d)all.set(t.k,{t,x})}));
 const r=R(),had=Array.isArray(r.vo);let o=(had?r.vo:(Array.isArray(r.ord)?r.ord:[])).filter(k=>all.has(k));const add=[...all.keys()].filter(k=>!o.includes(k));o=o.concat(add);
 if(!had||add.length||o.length!==r.vo.length){r.vo=o;RS(r)}
 const allDone=o.length&&o.length===total(B),vols=[];
 for(let i=0;i*VN<o.length;i++){const ks=o.slice(i*VN,i*VN+VN);if(ks.length<VN&&!allDone)break;const its=ks.map(k=>all.get(k)),c={};its.forEach(z=>c[z.x.id]=(c[z.x.id]||0)+1);
  const x=its.slice().sort((a,b)=>c[b.x.id]-c[a.x.id])[0].x;vols.push({t:{k:'v/'+i,n:'الكتاب '+(VORD[i]||ar(i+1)),vol:i,keys:ks,its},x})}
 return {vols,loose:o.slice(vols.length*VN).map(k=>all.get(k))}}
const vKeys=k=>String(k).startsWith('v/')?((VOLS().vols[+String(k).slice(2)]||{t:{keys:[]}}).t.keys):[k];
const vGet=(k,B)=>VOLS(B).vols.find(z=>z.t.k===k);
const isPutV=k=>{const P=PUT(),ks=vKeys(k);return ks.length&&ks.every(z=>P.has(z))};
const nVols=B=>VOLS(B).vols.length,TV=B=>Math.ceil(total(B||bags())/VN);
const vLeft=B=>{const V=VOLS(B);return VN-V.loose.length};
function ordBooks(B){const P=PUT();return VOLS(B).vols.filter(z=>z.t.keys.every(k=>P.has(k)))}
const bkAt=(t,lab)=>`${SEL?`data-rwpk="${esc(t.k)}"`:t.keys?`data-rwv data-rwt="${esc(t.n+': '+t.its.map(z=>'«'+z.t.n+'»').join('، '))}"`:`data-rwt="${esc(t.n)}"`} aria-label="${esc(lab||t.n)}"`;
/* اسم الكتاب كاملًا على الكعب: نصغّر الخطّ، ثمّ نختصر، ثمّ نكسر لسطرين */
const CW=.52;
function shortN(n){let x=n.replace(/[﴿﴾]/g,'').trim();if(x.includes(':'))x=x.split(':').slice(1).join(':').trim();return x}
function fit(n,av,mx,mn,w2){n=String(n);const f=t=>Math.min(mx,av/(t.length*CW));
 let fs=f(n);if(fs>=mn)return {t:n,fs,l:1};
 if(w2){const f2=Math.min(mx,av*2/(n.length*CW),w2);if(f2>=mn)return {t:n,fs:f2,l:2}}
 const s2=shortN(n);fs=f(s2);if(fs>=mn)return {t:s2,fs,l:1};
 if(w2){const f2=Math.min(mx,av*2/(s2.length*CW),w2);if(f2>=mn-.5)return {t:s2,fs:Math.max(f2,mn-.5),l:2}}
 const s3=s2.split(' ').slice(0,2).join(' ');return {t:s3,fs:Math.max(mn,f(s3)),l:1}}
const spn=(o)=>`<span class="${o.l===2?'l2':''}" style="--fs:${o.fs.toFixed(1)}px">${esc(o.t)}</span>`;
function bkUp(t,x,cl,nw){const h=hsh(t.k),nl=String(t.n).length;let w=t.long?34:24+h%9,hh=t.long?108:86+h%20;const nd=nl*CW*8.5+46;if(nd>hh)hh=Math.min(112,Math.round(nd));if(nl*CW*8+46>hh)w=Math.max(w,30);
 return [w,hh,`<button class="rwbk v${h%3}${cl||''}${nw&&nw.has(t.k)?' new':''}${SEL?' pk':''}" style="--c:${x.color};--w:${w}px;--h:${hh}px" ${bkAt(t)}>${spn(fit(t.n,hh-46,11,7.5,w>=27?(w-8)/2.75:0))}</button>`]}

/* الشهادات والكؤوس: شهادةٌ تُعلَّق حين تكتمل حقيبة، وكأسٌ عند ١٠ و٢٥ و٥٠ و١٠٠ كتاب */
const MS=[5,10,15,20];
const cupW=n=>n<=10?'كتب':n===100?'كتاب':'كتابًا';
function certEl(x){return `<button class="rwcert" style="--c:${x.color};--h:78px" data-rwcert="${x.i}" aria-label="شهادة إتمام ${esc(x.name)}"><b><i>شهادة</i><u>${esc(x.name)}</u><s></s><s></s><s></s><em></em></b></button>`}
function cupEl(n,all){return `<button class="rwcup" style="--h:84px" data-rwcup="${n}" aria-label="كأس ${ar(n)} ${cupW(n)}"><svg viewBox="0 0 56 84" aria-hidden="true"><defs><linearGradient id="rwcg${n}" x1="0" x2="1"><stop offset="0" stop-color="#8a5f22"/><stop offset=".35" stop-color="#f6dc96"/><stop offset=".6" stop-color="#d1a24c"/><stop offset="1" stop-color="#7a5320"/></linearGradient><linearGradient id="rwcw${n}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a3a1f"/><stop offset="1" stop-color="#2e1d0f"/></linearGradient></defs>
<path d="M13 10C3 10 3 27 15 30M43 10C53 10 53 27 41 30" fill="none" stroke="url(#rwcg${n})" stroke-width="3"/>
<path d="M12 6h32v8c0 13-7 21-16 21S12 27 12 14z" fill="url(#rwcg${n})"/><path d="M12 6h32" stroke="#fff2c8" stroke-opacity=".7" stroke-width="1.4"/>
<path d="M17 11c1 9 4 15 9 18" fill="none" stroke="#fff6dc" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>
<path d="M25 35h6l1 9h-8zM20 44h16l2 5H18z" fill="url(#rwcg${n})"/>${all?`<path d="${kh(28,18,4.5)}" fill="#fff6dc" fill-opacity=".85"/>`:''}
<rect x="11" y="49" width="34" height="22" rx="1.5" fill="url(#rwcw${n})"/><rect x="11" y="49" width="34" height="2" fill="#7a5530"/>
<rect x="16" y="55" width="24" height="11" rx="1" fill="url(#rwcg${n})"/><text x="28" y="63.6" text-anchor="middle" font-size="8.5" font-weight="700" fill="#4a3110" font-family="Noto Naskh Arabic,serif">${ar(n)}</text>
<rect x="9" y="71" width="38" height="4" rx="1" fill="#24170b"/></svg></button>`}
function sheetCert(bi){const x=bags().find(z=>z.i===bi);if(!x)return;const el=document.createElement('div');el.className='rwsh';
 el.innerHTML=`<div role="dialog" aria-label="شهادة ${esc(x.name)}"><div class="rwcrt" style="--c:${x.color}">
 <small>حقائب المسافر</small><h3>شهادةُ إتمام</h3><p>تشهد هذه الشهادة أنّ صاحب هذه المكتبة أتمّ حقيبة</p><h4>«${esc(x.name)}»</h4><p>بكتبها كلّها، ${cnt(x.n,'كتابٌ واحد','كتابان','كتب','كتابًا')}، فوُضعت شهادتها على رفّه.</p><svg class="sl" viewBox="0 0 60 60" aria-hidden="true"><path d="${kh(30,30,26)}" fill="#a3322b"/><path d="${kh(30,30,19)}" fill="none" stroke="#f3d1a0" stroke-opacity=".7"/><path d="${kh(30,30,9)}" fill="#f3d1a0" fill-opacity=".85"/></svg></div>
 <div class="rwshb"><button class="pri" data-rwsum="${x.i}">اقرأ خلاصتها</button><button class="ghost" data-rwshx>إغلاق</button></div></div>`;
 document.body.appendChild(el)}
/* ===== ورد بين الكتب ===== */
let FID=0;
const FLN=['ورد جوري في مزهريّة زجاج','توليب في إبريق خزف','خزامى في مزهريّة زرقاء','ياسمين في أصيص فخّار','فاونيا في طاسة نحاس','نبتة متدلّية'];
function flw(j){const id='rwf'+(FID++),k=j%FLN.length;
 const lf=(x,y,a,l,c='#3f6b35',c2='#5d8f4a')=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0Q${l*.5} ${-l*.36} ${l} 0Q${l*.5} ${l*.36} 0 0Z" fill="${c2}"/><path d="M0 0Q${l*.5} ${l*.36} ${l} 0" fill="${c}"/><path d="M0 0L${l*.92} 0" stroke="${c}" stroke-width=".5" opacity=".7"/></g>`;
 const stem=(x1,y1,x2,y2,c='#4c7a3d')=>`<path d="M${x1} ${y1}Q${(x1+x2)/2+(x2>x1?-3:3)} ${(y1+y2)/2} ${x2} ${y2}" stroke="${c}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
 const rose=(x,y,r,a,b,c)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#${id}${c})"/><path d="M${-r*.82} ${r*.1}Q0 ${r*1.05} ${r*.82} ${r*.1}" stroke="${b}" stroke-width=".9" fill="none" opacity=".8"/><path d="M${-r*.62} ${-r*.2}Q${-r*.5} ${r*.65} ${r*.55} ${r*.35}" stroke="${b}" stroke-width=".8" fill="none" opacity=".7"/><path d="M${-r*.4} ${-r*.05}Q${-r*.15} ${-r*.6} ${r*.38} ${-r*.3}Q${r*.45} ${r*.2} ${-r*.05} ${r*.22}Q${-r*.3} ${r*.1} ${-r*.12} ${-r*.12}Q${r*.05} ${-r*.25} ${r*.15} ${-r*.02}" stroke="${b}" stroke-width=".8" fill="none"/><ellipse cx="${-r*.3}" cy="${-r*.45}" rx="${r*.35}" ry="${r*.16}" fill="${a}" opacity=".45" transform="rotate(-20)"/></g>`;
 const rg=(n,c1,c2,c3)=>`<radialGradient id="${id}${n}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient>`;
 const lg=(n,c,dir='x')=>`<linearGradient id="${id}${n}" ${dir==='x'?'x1="0" x2="1"':'x1="0" y1="0" x2="0" y2="1"'}>${c.map((s,i)=>`<stop offset="${(i/(c.length-1)).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>`;
 const sh=`<ellipse cx="35" cy="94.6" rx="17" ry="1.8" fill="#000" opacity=".28"/>`;
 let d='',b='',vb='0 0 70 96';
 if(k===0){d=rg('r','#e2566a','#a51d33','#6d0f1f')+rg('p','#f6b0bd','#e07489','#a8455a')+lg('v',['rgba(210,235,240,.18)','rgba(255,255,255,.42)','rgba(210,235,240,.12)','rgba(160,200,210,.3)']);
  const R=[[35,30,8.2,'r'],[24,36,7,'p'],[46,35,7.4,'r'],[30,20,6.6,'p'],[42,22,6.8,'r'],[36,41,6,'p']];
  b+=R.map(([x,y])=>stem(x,y+4,35+(x-35)*.25,88,'#46723a')).join('')+lf(22,47,-150,11)+lf(48,46,-30,11)+lf(18,28,-170,9)+lf(52,27,-15,9)+lf(28,44,160,8,'#365e2e','#4f8040');
  b+=[[17,22],[53,19],[20,13],[49,44],[26,12],[45,12]].map(([x,y])=>`<g fill="#fbf7ee">${[0,1,2].map(t=>`<circle cx="${x+t*1.8-1.8}" cy="${y+(t%2)*1.6}" r="1"/>`).join('')}</g>`).join('');
  b+=R.map(([x,y,r,c])=>rose(x,y,r,c==='r'?'#ff9aa8':'#fff0f2',c==='r'?'#5c0a18':'#9b3a50',c)).join('');
  b+=`<path d="M24 58Q20 70 21 82Q22 94 35 94Q48 94 49 82Q50 70 46 58Z" fill="url(#${id}v)" stroke="rgba(255,255,255,.55)" stroke-width=".9"/><path d="M22.6 70Q35 72.5 47.4 70L48.6 82Q48 93 35 93Q22 93 21.4 82Z" fill="rgba(150,195,205,.28)"/><path d="M26 61Q24 72 25 84" stroke="rgba(255,255,255,.6)" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="35" cy="58" rx="11" ry="2" fill="none" stroke="rgba(255,255,255,.6)" stroke-width=".9"/>`}
 if(k===1){d=lg('j',['#cfc6b4','#fbf6ea','#fffdf7','#e6ddca','#bcb19b'])+lg('t1',['#f7a8b8','#e2607b','#b8324f'],'y')+lg('t2',['#ffe48a','#f6bf3a','#d48b16'],'y')+lg('t3',['#fbd0d8','#f49ab0','#cf6584'],'y');
  const tul=(x,y,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-5 0Q-6.5 -10 -3 -12.5L-1 -8L0 -13L1.5 -8L3.5 -12.5Q6.5 -10 5 0Q0 3.5 -5 0Z" fill="url(#${id}${c})"/><path d="M0 -12.5L0 1" stroke="rgba(0,0,0,.15)" stroke-width=".6"/><path d="M-3.2 -2Q-3.8 -7 -2.4 -10" stroke="rgba(255,255,255,.45)" stroke-width=".8" fill="none"/></g>`;
  const T=[[35,22,0,'t1'],[25,30,-14,'t2'],[45,29,14,'t3'],[30,15,-6,'t3'],[41,16,8,'t2'],[19,40,-24,'t1'],[51,39,22,'t1']];
  b+=T.map(([x,y])=>stem(x,y,35+(x-35)*.2,62,'#5a8a45')).join('');
  b+=`<path d="M30 62Q20 44 14 36Q24 44 33 60Z" fill="#6c9a50"/><path d="M40 62Q50 42 57 33Q47 44 37 60Z" fill="#5d8c45"/><path d="M35 62Q32 46 34 34Q38 47 37 62Z" fill="#78a55a"/>`;
  b+=T.map(([x,y,a,c])=>tul(x,y,a,c)).join('');
  b+=`<path d="M47 66Q60 66 58 76Q56 84 47 86" stroke="url(#${id}j)" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M23 60L47 60Q47 64 49 68Q52 80 47 90Q44 94 35 94Q26 94 23 90Q18 80 21 68Q23 64 23 60Z" fill="url(#${id}j)"/><path d="M23 60L47 60L48 62L18 62Q20 60 23 60Z" fill="#efe7d6"/><path d="M19 61.5Q17 60.5 16.5 59.4L23 60" fill="#e8dfcc"/><path d="M20.6 74Q35 77 49.4 74" stroke="#3d6a9e" stroke-width="2.2" fill="none"/><path d="M20.9 78Q35 81 49.1 78" stroke="#3d6a9e" stroke-width=".8" fill="none"/>${[25,30,35,40,45].map(x=>`<circle cx="${x}" cy="${76+(x===35?.8:x===30||x===40?.6:.2)}" r=".9" fill="#f4efe2"/>`).join('')}`}
 if(k===2){d=lg('v',['#1f3a64','#3f6aa8','#6d97cf','#2e5085','#16294a'])+lg('l',['#c7a6e6','#8c62c4','#5d3c94'],'y');
  const st=[[35,8,0],[30,12,-5],[40,11,5],[26,18,-10],[44,16,9],[33,14,-2],[38,9,3],[22,24,-15],[48,22,14],[29,20,-8],[42,20,7]];
  b+=st.map(([x,y])=>stem(x,y+11,35+(x-35)*.15,56,'#6f8f55')).join('');
  b+=st.map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${[0,1,2,3,4,5,6].map(t=>`<ellipse cx="${t%2?.9:-.9}" cy="${t*1.7}" rx="${1.5-t*.05}" ry="1.1" fill="url(#${id}l)"/>`).join('')}</g>`).join('');
  b+=`<path d="M30 56L40 56Q40 60 42 63Q50 72 48 84Q46 94 35 94Q24 94 22 84Q20 72 28 63Q30 60 30 56Z" fill="url(#${id}v)"/><ellipse cx="35" cy="56" rx="5.6" ry="1.4" fill="#0f1f38"/><path d="M28 66Q24 74 25 84" stroke="rgba(255,255,255,.35)" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M23.4 80Q35 83 46.6 80" stroke="#d9b45c" stroke-width="1.1" fill="none"/><path d="M27 65Q35 67 43 65" stroke="#d9b45c" stroke-width=".7" fill="none"/>`}
 if(k===3){d=lg('p',['#8a4a2a','#c87849','#dc9567','#b2643b','#7a3f22'])+rg('g','#7fae5e','#4d7f3c','#2f5527');
  b+=`<ellipse cx="35" cy="48" rx="24" ry="20" fill="url(#${id}g)"/><ellipse cx="24" cy="40" rx="11" ry="10" fill="#5a8f45"/><ellipse cx="46" cy="38" rx="12" ry="11" fill="#4e8340"/><ellipse cx="35" cy="32" rx="12" ry="10" fill="#629a4b"/>`;
  b+=[[21,58,-130],[49,58,-50],[14,46,-160],[56,44,-20],[30,26,-110],[42,25,-70]].map(([x,y,a])=>lf(x,y,a,8,'#335c2a','#57904a')).join('');
  b+=[[25,34],[33,28],[42,31],[48,41],[20,46],[30,42],[39,40],[46,51],[26,53],[36,51],[18,38],[52,32],[37,22],[28,22],[44,46]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*23})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-2.1" rx="1.15" ry="2.2" fill="#fffdf8" stroke="#e7dfcf" stroke-width=".25" transform="rotate(${a})"/>`).join('')}<circle r=".9" fill="#f2cf5a"/></g>`).join('');
  b+=`<path d="M17 64L53 64L49 92Q48.5 94 46 94L24 94Q21.5 94 21 92Z" fill="url(#${id}p)"/><rect x="15" y="62" width="40" height="7" rx="1.5" fill="url(#${id}p)"/><path d="M15 69L55 69" stroke="rgba(0,0,0,.2)" stroke-width=".8"/><path d="M20.5 74Q35 76 49.5 74" stroke="rgba(255,235,210,.35)" stroke-width=".8" fill="none"/>`}
 if(k===4){d=rg('a','#fde3ea','#f4a7bd','#d9718e')+rg('b','#fff4f0','#f9cfd4','#e7a1ad')+lg('c',['#7a4f1c','#c9963c','#f3d27e','#b68630','#6e4718']);
  const pe=(x,y,r,c)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#${id}${c})"/>${[0,1,2,3,4,5,6,7].map(t=>`<ellipse cx="0" cy="${-r*.62}" rx="${r*.34}" ry="${r*.42}" fill="url(#${id}${c})" stroke="rgba(160,60,90,.25)" stroke-width=".4" transform="rotate(${t*45+10})"/>`).join('')}${[0,1,2,3,4].map(t=>`<ellipse cx="0" cy="${-r*.3}" rx="${r*.25}" ry="${r*.3}" fill="url(#${id}b)" stroke="rgba(160,60,90,.2)" stroke-width=".35" transform="rotate(${t*72})"/>`).join('')}<circle r="${r*.2}" fill="#fff6f2"/></g>`;
  b+=lf(18,58,-165,12,'#3c6a33','#5b9149')+lf(52,58,-15,12,'#3c6a33','#5b9149')+lf(24,50,-140,9)+lf(46,50,-40,9);
  b+=`<path d="M16 50Q13 40 15 33" stroke="#4c7a3d" stroke-width="1.1" fill="none"/><path d="M54 49Q57 40 55 32" stroke="#4c7a3d" stroke-width="1.1" fill="none"/><g transform="translate(15 34) rotate(-12)"><path d="M0 0Q-3.4 -3 0 -8Q3.4 -3 0 0Z" fill="#6f9a4e"/><path d="M-1.6 -5.2Q0 -9.4 1.6 -5.2Q0 -4 -1.6 -5.2Z" fill="#f2a3b8"/></g><g transform="translate(55 33) rotate(12)"><path d="M0 0Q-3.4 -3 0 -8Q3.4 -3 0 0Z" fill="#6f9a4e"/><path d="M-1.6 -5.2Q0 -9.4 1.6 -5.2Q0 -4 -1.6 -5.2Z" fill="#f2a3b8"/></g>`+pe(22,48,10,'a')+pe(48,47,9.6,'b')+pe(30,34,9,'b')+pe(41,33,10.5,'a');
  b+=`<path d="M12 62L58 62Q58 80 46 90L24 90Q12 80 12 62Z" fill="url(#${id}c)"/><ellipse cx="35" cy="62" rx="23" ry="3" fill="#e9c36a"/><path d="M27 90L43 90L45 94L25 94Z" fill="url(#${id}c)"/><path d="M15 70Q35 74 55 70" stroke="#7a4f1c" stroke-width=".8" fill="none" opacity=".7"/><path d="M18 66Q16 74 22 84" stroke="rgba(255,245,210,.6)" stroke-width="1.5" fill="none" stroke-linecap="round"/>`}
 if(k===5){vb='0 0 70 140';d=lg('p',['#e9e1cf','#fffaf0','#f5ecda','#cfc3a8'])+'';
  const vine=(x0,pts,s)=>{let p=`M${x0} 78`;pts.forEach(([x,y])=>p+=` T${x} ${y}`);return `<path d="${p}" stroke="#4f7d3b" stroke-width="1.1" fill="none"/>`+pts.map(([x,y],i)=>`<path transform="translate(${x} ${y}) rotate(${(i%2?40:-40)+s})" d="M0 0Q3.5 -4 0 -8.5Q-3.5 -4 0 0Z" fill="${i%3?'#6aa04f':'#8bbf5f'}" stroke="#3d6a2e" stroke-width=".3"/>`).join('')};
  b+=vine(22,[[18,86],[16,96],[17,106],[15,116],[16,126],[14,134]],0)+vine(48,[[52,88],[54,99],[53,110],[55,120]],180)+vine(30,[[27,90],[26,100],[28,108]],10);
  b+=[[22,66,-140],[46,64,-40],[30,58,-110],[40,58,-70],[35,55,-90],[18,72,-170],[52,72,-10]].map(([x,y,a])=>`<path transform="translate(${x} ${y}) rotate(${a+90})" d="M0 0Q5 -6 0 -12Q-5 -6 0 0Z" fill="#6aa04f" stroke="#3d6a2e" stroke-width=".35"/>`).join('');
  b+=`<path d="M19 74L51 74L48 92Q47.5 94 45 94L25 94Q22.5 94 22 92Z" fill="url(#${id}p)"/><rect x="18" y="72" width="34" height="5" rx="1.2" fill="#f7f0e2"/><path d="M21 83L49 83" stroke="#c9a457" stroke-width="1" opacity=".8"/>`;}
 return `<svg viewBox="${vb}" aria-hidden="true"><defs>${d}</defs>${sh}${b}</svg>`}

function flEl(j){return `<span class="rwfl${j%6===5?' hg':''}" aria-hidden="true">${flw(j)}</span>`}
function mixShelf(B,nw,T,n,k){const L=ordBooks(B),rv0=new Set(RV()),rv={has:k=>vKeys(k).some(z=>rv0.has(z))},out=[],KB=new Map(),TVn=TV(B);B.forEach(x=>x.it.forEach(t=>KB.set(t.k,x)));let i=0,c5=0,oj=0,prev='',pH=0,lastC=PAL[0],nb=0;let fj=0,fN=6;const cc={},Q=[];
 const mk=z=>{(z.t.keys||[z.t.k]).forEach(q=>{const y=KB.get(q);if(!y)return;cc[y.id]=(cc[y.id]||0)+1;if(cc[y.id]===y.n&&y.full)Q.push(certEl(y))});nb++;if(MS.includes(nb)||nb===TVn)Q.push(cupEl(nb,nb===TVn))};
 const orn=()=>{while(c5>=2&&oj<k){c5-=2;out.push(oEl(oj,false,T,n,lastC));oj++;prev='o'}if(Q.length){out.push(...Q.splice(0));prev='o'}if(nb>=fN&&prev!=='o'&&prev!=='w'){out.push(flEl(fj++));prev='w';fN=nb+12+(fj*7)%5}};
 while(i<L.length){const {t,x}=L[i],h=hsh(t.k+'f')%100;lastC=x.color;
  if(rv.has(t.k)){const w=t.long?34:24+hsh(t.k)%9;mk(L[i]);out.push(`<button class="rwbk mv" style="--w:${w}px;--h:${(t.long?108:86+hsh(t.k)%20)-6}px" ${bkAt(t,t.n+' على رفّ المراجعة')}></button>`);i++;c5++;prev='u';orn();continue}
  if(h<9&&prev!=='f'){mk(L[i]);out.push(`<button class="rwbk fc${nw&&nw.has(t.k)?' new':''}${SEL?' pk':''}" style="--c:${x.color};--h:94px" ${bkAt(t)}><b>${(()=>{const n=String(t.n),fs=(()=>{const W=n.split(' ');for(let f=10.5;f>6.5;f-=.25){let L=1,c=0;for(const w of W){const k=(w.length+1)*CW*1.15*f;if(c+k>44&&c>0){L++;c=k}else c+=k}if(L*1.38*f<=60)return f}return 6.5})();return `<span style="--fs:${fs.toFixed(1)}px">${esc(n)}</span>`})()}</b></button>`);i++;c5++;prev='f';orn();continue}
  if(h<21&&prev==='u'&&pH>=84){mk(L[i]);const S=.2079,C=.9781,w=24+hsh(t.k)%9,hh=Math.min(t.long?104:86+hsh(t.k)%20,Math.floor((pH-3)/C)),el=bkUp(t,x,' ln',nw)[2].replace(/--w:\d+px;--h:\d+px/,`--w:${w}px;--h:${hh}px`);
   out.push(`<span class="rwln" style="--h:${Math.ceil(hh*C+w*S)}px;width:${Math.ceil(w*C+hh*S)}px"><i class="rwlnsh"></i>${el.replace('style="',`style="right:${(hh*S).toFixed(1)}px;`)}</span>`);
   i++;c5++;prev='l';orn();continue}
  if(h<36&&prev!=='s'){const m=2+hsh(t.k+'m')%3,g=[];while(g.length<m&&i<L.length&&!rv.has(L[i].t.k)){g.push(L[i]);mk(L[i]);i++}
   let H=0;const els=g.map((z,j)=>{const hz=hsh(z.t.k),th=14+hz%5,ln=Math.min(150,Math.max(74+hz%18-j*3,Math.round(String(z.t.n).length*CW*8.5+30)));H+=th;return `<button class="rwbk ly${nw&&nw.has(z.t.k)?' new':''}${SEL?' pk':''}" style="--c:${z.x.color};--w:${ln}px;--t:${th}px;--x:${(hz%9)-4}px" ${bkAt(z.t)}>${spn(fit(z.t.n,ln-26,Math.min(9.5,th-5),7,0))}</button>`;});
   lastC=g[g.length-1].x.color;out.push(`<span class="rwst" style="--h:${H}px">${els.reverse().join('')}</span>`);c5+=g.length;prev='s';orn();continue}
  mk(L[i]);{const u=bkUp(t,x,'',nw);out.push(u[2]);pH=u[1]}i++;c5++;prev='u';orn()}
 if(k<ONUM)out.push(oEl(k,true,T,n,lastC));
 return `<div class="rwmix"><div class="rwbooks">${out.join('')}</div></div>`}
function legend(S){return `<div class="rwleg"><h5>كلّ لونٍ حقيبة</h5>${S.map(x=>{const q=QS(x.b).length,pass=chPass(x.id);
 const act=/*SHOWALL*/true?`<button class="gh" data-rwsum="${x.i}">الخلاصة</button>${q&&!pass?`<button data-rwch="${x.i}">التحدّي</button>`:''}`:'';
 const st=x.full?(pass||!q?'اكتملت، وأتممتَ تحدّيها':'اكتملت، وينتظرك تحدّيها'):`بقي ${cnt(x.n-x.d,'عنوانٌ واحد','عنوانان','عناوين','عنوانًا')} لتصلك خلاصتها`;
 return `<div class="rwlg${x.full?' f':''}"><i style="--c:${x.color}"></i><span><b>${esc(x.name)}</b><em>${st}</em></span><small>${ar(x.d)} / ${ar(x.n)}</small>${act}</div>`}).join('')}</div>`}
function libSet(){if(typeof prog!=='function')return '';const P=prog(),rc=typeof reviewCount==='function'?reviewCount():0;
 return `<div class="rwset"><div class="tpset"><h4>المراجعة</h4><p>تعيد عليك ما أخطأت فيه بعد أيّام، قبل أن تنساه.</p>${rc?`<button class="rvp tprv" data-review>راجِع الآن <em>${ar(rc)}</em></button>`:`<p class="rv0 tprv">لا شيء ينتظرك اليوم</p>`}<label><input type="checkbox" data-rvtg ${S.showRv!==false?'checked':''}><span>أظهِرها في الصفحة الرئيسيّة أيضًا</span></label></div>
 ${P.hz?`<div class="tpset"><h4>الحفظ</h4><p>${P.hz.ay?`حفظتَ ${ar(P.hz.ay)} من ${ar(P.hz.n)} آيةً من سورة ${P.hz.name}.`:`احفظ سورة ${P.hz.name} خطوةً خطوة، وتعود إليك المقاطع في وقتها.`}</p><button class="rvp tprv" data-hf="open.${P.hz.i}.${P.hz.ti||0}">${P.hz.ay?'تابِع الحفظ':'ابدأ الحفظ'}</button><label><input type="checkbox" data-hftg ${S.showHf?'checked':''}><span>أظهِره في الصفحة الرئيسيّة أيضًا</span></label></div>`:''}
 <div class="tprs"><button class="abl" data-rsq>ابدأ رحلتك من جديد</button><div class="tprc" hidden><p>سيُمحى كلّ ما سجّله التطبيق على هذا الجهاز: العناوين التي أتممتها، والطريق، والحفظ، والمراجعة، والألغاز… ولا يمكن التراجع عن ذلك.</p><button class="cta" data-rsgo>نعم، ابدأ من جديد</button><button class="ghost" data-rsno>لا، أبقِ مكتبتي</button></div></div></div>`}
function pgLib(nw){const B=bags(),n=learned(B),T=total(B),k=ornN(n,T),S=B.slice().sort((a,b)=>(b.d/b.n-a.d/a.n)),P=oPlace(S.length,k);
 const cap=k?`${pl(k,'تحفةٌ واحدة','تحفتان','تحف','تحفةً')} بين كتبك، وتصلك واحدةٌ كلّ كتابين`:'أتمم كتابين لتصلك أولى التحف، تضعها بين كتبك';
 return `<div class="rwint"><p>هنا تجتمع كلّ قصّةٍ وعنوانٍ تتعلّمه في الحقائب. كلّ خمسة عناوين تُتمّها تصير كتابًا على رفّك، فتكبر مكتبتك على قدر ما تعلّمت، ولا تشبه مكتبةَ أحدٍ غيرك.</p><ul><li>كلّ كتابين تصلك تحفة تزيّن بها الرفوف.</li><li>كلّ حقيبةٍ تُتمّها تُعلَّق شهادتها بين كتبك.</li><li>ضع ما أتممتَه على رفّ المراجعة لتمتحن نفسك فيه.</li></ul></div><div class="rwtop"><span class="n">${ar(n)}</span><span class="l">${n?`قصّةً وعنوانًا تعلّمتَها، من ${ar(T)}`:`من ${ar(T)}… كلّ خمسة عناوين تتعلّمها كتابٌ على رفّك`}</span></div>
 ${pagesEl(B)}${trayEl(B)}<div class="rwcase"><div class="rwcrown"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="${kh(20,20,15)}" fill="url(#rwcrg)" stroke="#7a5524" stroke-width=".8"/><path d="${kh(20,20,9.5)}" fill="none" stroke="#fff3cf" stroke-opacity=".55" stroke-width=".7"/><defs><radialGradient id="rwcrg" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f3d995"/><stop offset="1" stop-color="#b9873a"/></radialGradient></defs></svg></div>
 <div class="rwcin"><p class="rwcap">${cap}</p>${rvShelf(B)}${mixShelf(B,nw,T,n,k)}</div><div class="rwplinth"></div></div>${legend(S)}${libSet()}`}
/* ===== الخزانة (الخيار ٣) ===== */
const SC2={hijra:'#c4486f',madina:'#2f7d6b',badr:'#3b5b92',uhud:'#8a5a2b'};
const sgot=(key,O)=>DEMO()?Object.keys(O.G).filter(x=>hsh(x)%100<60):(lj(key).g||[]);
function storyCells(k,sz,nw){const x=SEER().find(z=>z[0]===k);if(!x)return '';const O=x[4],g=sgot(x[2],O);let nx=0;
 return Object.keys(O.G).map(id=>{const on=g.includes(id),n2=!on&&!nx++;const h=arch(O.G[id].ic,SC2[k],on,O.G[id].n,sz,n2);return nw===id?h.replace('class="rwa','class="rwa new'):h}).join('')}
function pgCab(){const B=bags(),S2=SEER();let got=0,all=0;
 const st=S2.map(([k,nm,key,,O])=>{const g=sgot(key,O),ks=Object.keys(O.G),n=ks.filter(x=>g.includes(x)).length;got+=n;all+=ks.length;
  return `<div class="rwcab"><h4>${nm}<span>${ar(n)} من ${ar(ks.length)}</span></h4><div class="rwcells">${storyCells(k)}</div></div>`}).join('');
 let bn=0;const bc=B.map(x=>{if(x.full)bn++;return seal(WD[x.id]||x.name.split(' ')[0],x.color,x.full,x.name,0,false)}).join('');got+=bn;all+=B.length;
 return `<div class="rwtop"><span class="n">${ar(got)}</span><span class="l">${got>2&&got<11?'تذكارات':'تذكارًا'} في خزانتك، من ${ar(all)}<br>وتعلّمتَ ${ar(learned(B))} قصّةً وعنوانًا من ${ar(B.reduce((a,x)=>a+x.n,0))}</span></div>${rkBox(learned(B))}
 <div class="rwcab"><h4>تذكارات الحقائب<span>${ar(bn)} من ${ar(B.length)}</span></h4><p class="rwlock" style="color:var(--k-7a6e5c);margin:-4px 4px 10px">أتمم عناوين الحقيبة كلّها، فيوضع تذكارها هنا.</p><div class="rwcells">${bc}</div></div>${st}`}
/* ===== الصفحة ===== */
const TT={1:'سمائي',2:'مكتبتي',3:'خزانتي'};
let BY=0;
function page(nw,keep){const M=m();if(!M)return;BY=window.scrollY;const Y=window.scrollY;if(typeof stop==='function')stop();if(typeof setAc==='function')setAc(null);
 const body=M===1?pgSky(nw):M===2?pgLib(nw):pgCab();
 app.innerHTML=`<section class="scr open pop rwpg" aria-label="${TT[M]}"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button></div><h2 class="bn">${TT[M]}</h2>${body}</section>`;window.scrollTo(0,keep?Y:0);sw();requestAnimationFrame(fixLean)}
/* الكتاب المائل يحتاج جارًا يسنده: إن انتقل إلى أوّل سطرٍ جديد وقف مستقيمًا */
function fixLean(){document.querySelectorAll('.rwcase .rwln').forEach(el=>{const p=el.previousElementSibling,b=el.getBoundingClientRect().bottom;el.classList.toggle('solo',!p||Math.abs(p.getBoundingClientRect().bottom-b)>4||p.getBoundingClientRect().top>el.getBoundingClientRect().bottom)})}
addEventListener('resize',()=>{if(document.querySelector('.rwcase'))fixLean()});
function sheetSum(bi){const b=BAGS[bi],x=bags().find(z=>z.i===bi);const el=document.createElement('div');el.className='rwsh';
 el.innerHTML=`<div role="dialog" aria-label="خلاصة ${esc(b.name)}"><h3>خلاصة «${esc(b.name)}»</h3><p class="s">ما خرجتَ به من هذه الحقيبة</p>${typeof LEARN!=='undefined'&&LEARN[b.id]?`<div class="rwsum">تعلّمتَ ${LEARN[b.id]}</div>`:''}<div class="rwsum">${x.it.map((t,k)=>`${ar(k+1)}. ${esc(t.n)}`).join('<br>')}</div><button class="ghost" data-rwshx>إغلاق</button></div>`;
 document.body.appendChild(el)}
function sheetStory(k){const x=SEER().find(z=>z[0]===k);if(!x)return;const O=x[4],g=sgot(x[2],O),ks=Object.keys(O.G);const el=document.createElement('div');el.className='rwsh';
 el.innerHTML=`<div role="dialog" aria-label="تذكارات ${x[1]}"><h3>تذكارات «${x[1]}»</h3><p class="s">${ar(ks.filter(z=>g.includes(z)).length)} من ${ar(ks.length)} · المكان الفارغ تذكارٌ قادم في القصّة</p><div class="rwcells">${storyCells(k,72)}</div>
 <div class="rwsum" style="font-size:13px">${ks.filter(z=>/*SHOWALL*/true).map(z=>`<b>${O.G[z].n}</b>: ${O.G[z].w}`).join('<br>')||'ستجد أوّلها في الطريق.'}</div><button class="ghost" data-rwshx>متابعة القصّة</button></div>`;
 document.body.appendChild(el)}
/* شريط الصفحة الرئيسيّة */
function nextGoal(B){const c=B.filter(x=>!x.full&&x.d).sort((a,b)=>(a.n-a.d)-(b.n-b.d))[0]||B.filter(x=>!x.full).sort((a,b)=>a.n-b.n)[0];return c}
function strip(){const M=m();if(!M)return '';const B=bags(),n=learned(B),T=total(B),k=rank(n),g=nextGoal(B);
 const left=g?g.n-g.d:0;
 const goal=g?(M===1?`بقي ${ar(left)} لتكتمل كوكبة «${esc(g.name)}»`:M===2?`بقي ${ar(left)} لتكتمل حقيبة «${esc(g.name)}»`:`بقي ${ar(left)} لتنال تذكار «${esc(g.name)}»`):'أتممتَ الحقائب كلّها';
 const ic=M===1?`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M18 70L38 40l22 14 22-30" fill="none" stroke="#f6d987" stroke-opacity=".6" stroke-width="2" stroke-dasharray="4 4"/><circle cx="18" cy="70" r="6" fill="#fff4cf"/><circle cx="38" cy="40" r="5" fill="#fff4cf"/><circle cx="60" cy="54" r="5" fill="#fff4cf"/><circle cx="82" cy="24" r="4" fill="#5b5f8c"/></svg>`
  :M===2?`<svg viewBox="0 0 100 100" aria-hidden="true" style="fill:none;stroke:#e3c27a;stroke-width:2.2;stroke-linejoin:round"><path d="M22 80V30h12v50M36 80V22h11v58M50 80V34h13v46"/><path d="M66 80V28h11v52" stroke-dasharray="3 3" stroke-opacity=".6"/><path d="M14 82h72" stroke-width="2.6"/><path d="M25 38h6M39 30h5M53 42h7" stroke-width="1.4"/></svg>`
  :`<svg viewBox="0 0 100 100" aria-hidden="true" style="fill:none;stroke:#e3c27a;stroke-width:2.2"><path d="${kh(50,50,36)}"/><circle cx="50" cy="50" r="20" stroke-width="1.4" stroke-opacity=".6"/><path d="${kh(50,50,11)}" fill="#e3c27a" stroke="none"/></svg>`;
 return `<button class="rwh ${['','sky','lib','cab'][M]}" data-rwpg><span class="rwi">${ic}</span><span class="t"><b>${M===1?(n?`${ar(n)} نجمة في سمائك`:`سماؤك تنتظر أوّل نجمة`):M===2?(nVols(B)?`${pl(nVols(B),'كتابٌ واحد','كتابان','كتب','كتابًا')} على رفّك`:`رفّك ينتظر أوّل كتاب`):`خزانتي`} <em>· ${RANKS[k][1]}</em></b><small>${goal}</small><span class="rwbar"><i style="width:${T?Math.round(n/T*100):0}%"></i></span></span></button>`}
/* الاحتفال حين يتمّ عنوانٌ أو قصّة */
function celebrate(newK){const M=m();if(OFF()||!M||!newK.length)return;let title2='',sub2='';if(M===2&&!DEMO())PUT(newK);const B=bags();const x=B.find(z=>z.it.some(t=>t.k===newK[0]));if(!x)return;const t=x.it.find(z=>z.k===newK[0]);
 const n=learned(B),before=n-newK.length,rk=rank(n)>rank(before);
 const T0=total(B),oj=M===2&&!x.full&&ornN(n,T0)>ornN(before,T0)?ornN(n,T0)-1:-1;
 const title=x.full?(M===1?`اكتملت كوكبة «${x.name}»!`:M===2?`اكتمل رفّ «${x.name}»!`:`نلتَ تذكار «${x.name}»!`):oj>=0?'تحفةٌ جديدة في مكتبتك':rk?`صرتَ «${RANKS[rank(n)][1]}»`:(M===1?'نجمةٌ جديدة في سمائك':M===2?'كتابٌ جديد على رفّك':'خطوةٌ نحو تذكار الحقيبة');
 const sub=x.full?(QS(x.b).length?'وتحدّيها جاهز: ٥ أسئلة من الحقيبة':'أتممتَ عناوينها كلّها'):oj>=0?`${oName(oj)} · وصلتك بعد ${kb(OTH(oj,T0))}`:`«${t.n}» · ${ar(x.d)} من ${ar(x.n)} في «${x.name}»`;
 const ic=oj>=0?orn(oj):M===1?`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8C53 38 62 47 92 50 62 53 53 62 50 92 47 62 38 53 8 50 38 47 47 38 50 8Z" fill="#fff4cf" style="filter:drop-shadow(0 0 5px #ffd970)"/><circle cx="50" cy="50" r="30" fill="none" stroke="#f6d987" stroke-opacity=".35" stroke-width=".8"/></svg>`:M===2?`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="37" y="14" width="26" height="72" rx="2" fill="${x.color}" stroke="#c9a457" stroke-width="1.2"/><path d="M41 24h18M41 76h18" stroke="#e3c27a" stroke-width="1.2"/><path d="${kh(50,50,8)}" fill="none" stroke="#e3c27a" stroke-width="1"/></svg>`:seal(x.name,x.color,x.full,x.name,54,false);
 if(M===2&&!DEMO()){const ks=pending(B).map(z=>z.t.k);if(ks.length){putOv(ks,title==='كتابٌ جديد على رفّك'?'':title,title==='كتابٌ جديد على رفّك'?'':sub);return}
  if(!x.full&&oj<0&&!rk){const L=vLeft(B);title2=`صفحةٌ جديدة في كتابك`;sub2=`«${t.n}» · بقي ${pl(L,'عنوانٌ واحد','عنوانان','عناوين','عنوانًا')} ليكتمل كتابك القادم`}}
 const el=document.createElement('div');el.className='rwcel '+['','sky','lib','cab'][M];
 el.innerHTML=`<div role="status"><span class="ci">${ic}</span><span class="t"><b>${esc(title2||title)}</b><small>${esc(sub2||sub)}</small></span><button data-rwpg data-rwnew="${esc(newK.join('|'))}">${TT[M]}</button></div>`;
 document.querySelectorAll('.rwcel').forEach(e=>e.remove());document.body.appendChild(el);setTimeout(()=>{el.style.transition='opacity .4s';el.style.opacity='0';setTimeout(()=>el.remove(),450)},6500)}
const doneKeys=()=>{const s=new Set();bags().forEach(x=>x.it.forEach(t=>{if(t.d)s.add(t.k)}));return s};

/* ===== الطريق والمكتبة: كلّ محطّةٍ تُتمّها كتابٌ على رفّك ===== */
const BKI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h9.5a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H7a1.5 1.5 0 0 1-1.5-1.5v-14A1.5 1.5 0 0 1 7 3.5z" fill="#fffaf2"/><path d="M5.5 18.2A1.6 1.6 0 0 1 7 16.8h10.5" fill="none" stroke="var(--c)" stroke-width="1.1"/><path d="M9 7.5h5.5M9 9.6h4" stroke="var(--c)" stroke-width="1.1" stroke-linecap="round"/></svg>';
function rdKey(s){const b=BAGS[s.bi],t=b&&b.titles[s.ti];return b&&t?b.id+'/'+t.id:''}
function roadLink(){if(typeof roadList!=='function')return '';const L=roadList(),at=roadAt(),dn=at>=L.length;
 return `<button class="rwrl" data-road><span class="rwrls"><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M4 34C16 34 14 20 28 20S40 6 56 6" fill="none" stroke="#c9a457" stroke-width="2.2" stroke-dasharray="1 5" stroke-linecap="round"/><circle cx="4" cy="34" r="3.4" fill="#8b5e3c"/><circle cx="28" cy="20" r="3.4" fill="#8b5e3c"/><circle cx="56" cy="6" r="3.4" fill="none" stroke="#8b5e3c" stroke-width="1.6"/></svg></span><span class="t"><b>طريق المسافر</b><small>${dn?'أتممتَ الطريق كلّه':`المحطّة ${ar(at+1)} من ${ar(L.length)}، وكتابها يُوضع هنا حين تُتمّها`}</small></span><i>←</i></button>`}
function roadHead(){const B=bags(),n=learned(B),T=total(B),k=ornN(n,T),O=ordBooks(B),last=O.slice(-14);
 const left=k<ONUM?OTH(k,T)-n:0;
 const sp=last.map((z,j)=>{const h=22+hsh(z.t.k)%10,w=6+hsh(z.t.k+'w')%3;return `<rect x="${0}" y="${34-h}" width="${w}" height="${h}" rx="1" fill="${z.x.color}"/><rect x="0" y="${34-h+4}" width="${w}" height="1.2" fill="#e3c27a" opacity=".8"/>`});
 let x=4;const g=sp.map((r,j)=>{const z=last[j],w=6+hsh(z.t.k+'w')%3,o=`<g transform="translate(${x} 0)">${r}</g>`;x+=w+1.2;return o}).join('');
 return `<button class="rwrh" data-rwpg><span class="sh"><svg viewBox="0 0 ${Math.max(x+4,60)} 38" aria-hidden="true">${g}<rect x="0" y="34" width="${Math.max(x+4,60)}" height="4" rx="1" fill="#6b4626"/></svg></span><span class="t"><b>${O.length?`مكتبتك: ${pl(O.length,'كتابٌ واحد','كتابان','كتب','كتابًا')}`:'مكتبتك تنتظر أوّل كتاب'}</b><small>كلّ خمسة عناوين تُتمّها تصير كتابًا على رفّك</small></span><i>←</i></button>`}
/* في المعاينة بعد تقدّمٍ كبير: الطريق متقدّمٌ أيضًا */
if(typeof roadAt==='function'){const _ra=roadAt;roadAt=function(){return DEMO()?(FULL()?roadList().length:Math.min(40,roadList().length)):_ra()}}
if(typeof road==='function'){const _road=road;road=function(){const r=_road.apply(this,arguments);if(m()!==2||OFF())return r;
 const B=bags(),col={},dn=new Set();B.forEach(x=>{col[x.id]=x.color;x.it.forEach(t=>{if(t.d)dn.add(t.k)})});
 const L=roadList(),at=roadAt();
 document.querySelectorAll('.rdp .rdr').forEach((row,k)=>{const s=L[k];if(!s)return;const b=s.k==='t'?BAGS[s.bi]:null,btn=row.querySelector('.rdn');
  if(b&&col[b.id]){btn.style.setProperty('--c',col[b.id]);if(rdOk(k)&&dn.has(rdKey(s))){btn.classList.add('rwbkn');btn.innerHTML=BKI;btn.setAttribute('aria-label','محطّة '+ar(k+1)+'، كتابها على رفّك')}}
  });
 const ex=document.querySelector('.rdp .rdex');if(ex)ex.insertAdjacentHTML('afterend',roadHead());
 const en=document.querySelector('.rdp .rdexe');if(en)en.insertAdjacentHTML('afterend','<button class="rwrl end" data-rwpg><span class="t"><b>ومكتبتك</b><small>حيث تجتمع كتب الطريق كلّها، وشهادات حقائبه</small></span><i>←</i></button>');
 requestAnimationFrame(()=>{if(typeof roadLines==='function')roadLines()});return r}}
/* ===== الربط بالتطبيق ===== */
const _home=home;home=function(){const r=_home.apply(this,arguments);if(OFF())return r;const s=strip();if(s){const at=document.querySelector('.home .dly');if(at)at.insertAdjacentHTML('beforebegin',s);pairRoad()}sw();return r};
/* الطريق حدّ المكتبة في الصفحة الرئيسيّة */
function pairRoad(){if(m()!==2)return;document.querySelectorAll('.home [data-trip]').forEach(e=>e.remove());const h=document.querySelector('.home .rwh'),d=document.querySelector('.home .rdb');if(!h||!d||h.parentNode.classList.contains('rwpair'))return;const w=document.createElement('div');w.className='rwpair';h.before(w);w.append(h,d);const hb=h.querySelector('b');if(hb)hb.textContent='مكتبتي';const db=d.querySelector('b');if(db)db.textContent='طريق المسافر';
 if(!d.querySelector('.rwi'))d.insertAdjacentHTML('afterbegin','<span class="rwi"><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M6 34C18 34 16 20 30 20S42 6 54 6" fill="none" stroke="#c9a457" stroke-width="2.4" stroke-dasharray="1 5" stroke-linecap="round"/><circle cx="6" cy="34" r="3.6" fill="#e3c27a"/><circle cx="30" cy="20" r="3.6" fill="#e3c27a"/><circle cx="54" cy="6" r="3.6" fill="none" stroke="#e3c27a" stroke-width="1.8"/></svg></span>')}
if(typeof bag==='function'){const _bag=bag;bag=function(){const r=_bag.apply(this,arguments);const M=m();if(M===1||M===2)document.querySelectorAll('.hjban small,.mdban small,.bdban small,.uhban small').forEach(e=>{e.textContent=e.textContent.replace(/\s*·\s*في حقيبتك.*$/,'')});return r}}
if(!OFF()&&document.querySelector('.home .dly')&&!document.querySelector('.rwh'))home();
if(typeof learn==='function'&&typeof HOW!=='undefined'){const _learn=learn;learn=function(){if(m()!==2||OFF())return _learn.apply(this,arguments);const keep=HOW.map(h=>h.slice());
 HOW.forEach(h=>{if(h[0]==='المراجعة')h[1]='ما أخطأت فيه يعود إليك بعد أيّام، قبل أن تنساه. تجدها في آخر «مكتبتي»، ولك أن تُظهرها في الصفحة الرئيسيّة.';if(h[0]==='رحلتي'){h[0]='مكتبتي';h[1]='كلّ عنوانٍ تُتمّه كتابٌ على رفّك، وفيها رفّ المراجعة، وشهادة كلّ حقيبةٍ تُتمّها.'}});
 try{return _learn.apply(this,arguments)}finally{HOW.splice(0,HOW.length,...keep)}}}
const _trip=trip;trip=function(){const r=_trip.apply(this,arguments);if(OFF())document.querySelectorAll('.trp .tpex').forEach(e=>e.remove());/* «الامتحان الختامي… في آخر الطريق» والطريق مخفيّ */sw();return r};
if(typeof end==='function'){const _end=end;end=function(){if(OFF())return _end.apply(this,arguments);const t=G&&G.t,rvx=t&&t.id==='_rv',ch=t&&t.id&&String(t.id).indexOf('_ch.')===0,b0=m()?doneKeys():null;const r=_end.apply(this,arguments);
 if(ch){const id=t.id.slice(4),n=t.cards.filter(c=>c.t==='game').length,ok=G.sc>=Math.min(n,4);const o=R();o.ch=o.ch||{};const p=o.ch[id]||{};o.ch[id]={b:Math.max(p.b||0,G.sc),n,p:!!(p.p||ok)};RS(o);
  setTimeout(()=>{const e=document.querySelector('#endin .endc');if(e)e.insertAdjacentHTML('afterbegin',`<p class="rwdone" style="color:var(--ac,var(--k-8b5e3c));text-align:center;margin:0 0 8px">${ok?FLW+' نجحتَ في التحدّي':'تحتاج '+ar(Math.min(n,4))+' إجابات صحيحة… جرّبه مرّةً أخرى'}</p><button class="ghost" data-rwpg style="margin:0 0 10px">${TT[m()]||'رحلتي'}</button>`)},0)}
 else if(rvx){const n=t.cards.filter(c=>c.t==='game'||c.t==='order').length;setTimeout(()=>{const e=document.querySelector('#endin .endc');if(e)e.insertAdjacentHTML('afterbegin',`<p class="rwdone" style="color:var(--ac,var(--k-8b5e3c));text-align:center;margin:0 0 8px">${n?`أصبتَ في ${ar(G.sc)} من ${ar(n)} أسئلة اختيارٍ وترتيب`:'أتممتَ امتحان رفّ المراجعة'}</p><button class="ghost" data-rwpg style="margin:0 0 10px">مكتبتي</button>`)},0)}
 else if(b0){const a=doneKeys(),nw=[...a].filter(k=>!b0.has(k));if(nw.length)setTimeout(()=>celebrate(nw),500);
  else if(t&&t.cards&&!G.rev&&!G.daily&&String(t.id)[0]!=='_'&&typeof RB!=='undefined'&&RB&&RB!=='b17'&&!a.has(RB+'/'+t.id)&&bookWhy(t,G.ans)){const w=bookWhy(t,G.ans);const msg=w.open?(w.open===1?'بقي سؤالٌ لم تُجب عنه بعد. ارجع إليه وأجب عنه ليصلك كتاب هذا العنوان':w.open===2?'بقي سؤالان لم تُجب عنهما بعد. ارجع إليهما ليصلك كتاب هذا العنوان':`بقيت ${ar(w.open)} أسئلة لم تُجب عنها بعد. ارجع إليها ليصلك كتاب هذا العنوان`):`أصبتَ في ${ar(w.ok)} من ${ar(w.n)}. أصِب في ${ar(w.need)} على الأقلّ ليصلك كتاب هذا العنوان`;setTimeout(()=>{const e=document.querySelector('#endin .endc');if(e&&!e.querySelector('.rwneed'))e.insertAdjacentHTML('afterbegin',`<p class="rwdone rwneed" style="color:var(--ac,var(--k-8b5e3c));text-align:center;margin:0 0 8px">${msg}</p>`)},0)}}
 return r}}
/* القصص الطويلة: تُستدعى من نهاية رسم كلّ بطاقة */
function seen(k,kind,was){if(OFF()||!m()||kind!=='e'||was)return;setTimeout(()=>celebrate(['long/'+k]),700)}
/* تذكار القصّة داخل البطاقة: الخيار ٣ قالبٌ مع صفّ أماكن القصّة؛ ١ و٢ لا شيء */
function gift(k,ids){const M=m();if(M!==3||!ids.length)return '';const x=SEER().find(z=>z[0]===k);if(!x)return '';const O=x[4],g=sgot(x[2],O),ks=Object.keys(O.G);
 const had=new Set(g);ids.forEach(i=>had.add(i));const n=ks.filter(z=>had.has(z)).length;
 return ids.map(id=>`<div class="rwgift">${arch(O.G[id].ic,SC2[k],true,O.G[id].n,76).replace('class="rwa','class="rwa new')}<span class="gt">${O.G[id].n} · وُضع في خزانتك (${ar(n)} من ${ar(ks.length)})</span><span class="gr">${ks.map(z=>arch(O.G[z].ic,SC2[k],had.has(z),'',30,false)).join('')}</span></div>`).join('')}
/* زرّ الحقيبة داخل القصّة في الخيار ٣ يفتح الخزانة */
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(m()===3){const b=t.closest('[data-hjbag],[data-mdbag],[data-bdbag],[data-uhbag]');if(b){e.stopImmediatePropagation();e.preventDefault();const k=b.hasAttribute('data-hjbag')?'hijra':b.hasAttribute('data-mdbag')?'madina':b.hasAttribute('data-bdbag')?'badr':'uhud';sheetStory(k);return}}
 if(t.closest('[data-rwshx]')||t.classList&&t.classList.contains('rwsh')){const s=t.closest('.rwsh');if(s)s.remove();return}
 const pg=t.closest('[data-rwpg]');if(pg){const nw=pg.dataset.rwnew?new Set(pg.dataset.rwnew.split('|')):null;document.querySelectorAll('.rwcel').forEach(x=>x.remove());
  const ov=document.querySelector('.hj,.md,.bd,.uh,.sty');if(ov){const x=ov.querySelector('[data-hjx],[data-mdx],[data-bdx],[data-uhx],[data-stx]');if(x)x.click()}
  page(nw);return}
 const ch=t.closest('[data-rwch]');if(ch){chStart(+ch.dataset.rwch);return}
 if(t.closest('[data-rwsel]')){SEL=!SEL;page(null,true);return}
 const pk=t.closest('[data-rwpk]');if(pk){const k=pk.dataset.rwpk,ks=vKeys(k);let a=RV();if(ks.some(z=>a.includes(z)))a=a.filter(z=>!ks.includes(z));else a=a.concat(ks.filter(z=>!a.includes(z)));RVs(a);page(null,true);return}
 if(t.closest('[data-rwrvclr]')){RVs([]);SEL=false;page(null,true);return}
 if(t.closest('[data-rwrvgo]')){SEL=false;rvGo();return}
 const on=t.closest('[data-rworn]');if(on){const j=+on.dataset.rworn,T=total(bags()),c=document.querySelector('.rworcap');document.querySelectorAll('.rwni.on').forEach(z=>z.classList.remove('on'));const ni=document.querySelector('.rwni[data-rworn="'+j+'"]');if(ni)ni.classList.add('on');
  if(typeof toast==='function')toast(oName(j)+' · وصلتك بعد '+kb(OTH(j,T)));return}
 const ce=t.closest('[data-rwcert]');if(ce){sheetCert(+ce.dataset.rwcert);return}
 const cu=t.closest('[data-rwcup]');if(cu){const v=+cu.dataset.rwcup;if(typeof toast==='function')toast('كأسُ '+ar(v)+' '+cupW(v)+' · وصلتك حين بلغت مكتبتك '+ar(v)+' '+cupW(v));return}
 const sm=t.closest('[data-rwsum]');if(sm){sheetSum(+sm.dataset.rwsum);return}
 const bk=t.closest('[data-rwt]');if(bk){if(typeof toast==='function')toast(bk.hasAttribute('data-rwv')?bk.dataset.rwt:'«'+bk.dataset.rwt+'»');return}
 const sn=t.closest('[data-rwn]');if(sn){if(typeof toast==='function')toast('«'+sn.dataset.rwn+'»')}
},true);
/* مبدّل التجربة (في المعاينة فقط) */
function sw(){const e0=document.querySelector('.rwsw');if(e0)e0.remove();return;let el=document.querySelector('.rwsw');const onHome=document.querySelector('.home,.rwpg,.trp');
 if(!onHome){if(el)el.remove();return}
 if(!el){el=document.createElement('div');el.className='rwsw';document.body.appendChild(el)}document.body.style.paddingBottom='120px';
 const M=m(),D=DEMO(),F=FULL();
 el.innerHTML=`<div><span>الشكل</span>${[[2,'مكتبة'],[0,'القديم']].map(([v,l])=>`<button class="${M===v?'on':''}" data-rwm="${v}">${l}</button>`).join('')}</div><div><span>التقدّم</span><button class="${D?'':'on'}" data-rwdemo="0">من البداية</button><button class="${D&&!F?'on':''}" data-rwdemo="1">بعد تقدّم كبير</button><button class="${F?'on':''}" data-rwdemo="2">كلّها</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rwm],[data-rwdemo]');if(!b)return;e.stopPropagation();
 if(b.dataset.rwm!=null){localStorage.setItem(MK,b.dataset.rwm);setCls()}else localStorage.setItem('hqRwDemo',b.dataset.rwdemo);
 if(document.querySelector('.rwpg')&&m())page();else home();
 if(typeof toast==='function'&&b.dataset.rwm!=null)toast(['الشكل القديم','الخيار ١: سمائي','الخيار ٢: مكتبتي','الخيار ٣: خزانتي'][m()])});
/* بطاقة «رحلتي» بدل كتلة التذكارات القديمة */
function tripBlock(){const M=m();if(!M)return null;if(OFF())return '';const B=bags(),n=learned(B);
 return `<div class="tpset"><h4>${TT[M]}</h4><p>${M===1?`أضأتَ ${ar(n)} نجمة من ${ar(total(B))}.`:M===2?`على رفّك ${pl(nVols(B),'كتابٌ واحد','كتابان','كتب','كتابًا')}، من ${ar(n)} عنوانًا أتممتَها.`:'تذكارات القصص والحقائب، في أماكنها.'}</p><button class="rvp tprv" data-rwpg>افتح ${TT[M]}</button></div>`}
/* ===== الكتاب الجديد يضعه القارئ بيده على رفّه ===== */
const PUTK='hqRwPut';
function PUT(ex){let a=null;try{a=JSON.parse(localStorage.getItem(PUTK))}catch(e){}
 if(!Array.isArray(a)){a=[...doneKeys()].filter(k=>!(ex&&ex.includes(k)));try{localStorage.setItem(PUTK,JSON.stringify(a))}catch(e){}}return new Set(a)}
function putAdd(k){const s=PUT();vKeys(k).forEach(z=>s.add(z));try{localStorage.setItem(PUTK,JSON.stringify([...s]))}catch(e){}const r=R();r.ord=(Array.isArray(r.ord)?r.ord:[]).filter(z=>z!==k).concat(k);RS(r)}
function pending(B){const p=PUT();return VOLS(B).vols.filter(z=>!z.t.keys.every(k=>p.has(k)))}
const DOWNI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
const pHit=(e,z)=>{const r=z.getBoundingClientRect();return e.clientX>r.left-24&&e.clientX<r.right+24&&e.clientY>r.top-40&&e.clientY<r.bottom+24};
function pDrag(el,zone,done){let sx=0,sy=0,id=null;
 el.addEventListener('pointerdown',e=>{if(id!==null||el.dataset.gone)return;id=e.pointerId;el.dataset.mv='';sx=e.clientX;sy=e.clientY;try{el.setPointerCapture(id)}catch(_){}el.classList.add('drag');el.style.transition='none'});
 el.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>8)el.dataset.mv=1;el.style.transform=`translate(${dx}px,${dy}px) rotate(${Math.max(-9,Math.min(9,dx/10))}deg)`;const z=zone();if(z)z.classList.toggle('over',pHit(e,z))});
 const up=e=>{if(e.pointerId!==id)return;id=null;el.classList.remove('drag');const z=zone();const ok=z&&pHit(e,z);if(z)z.classList.remove('over');
  if(ok){el.dataset.gone=1;done(e)}else{el.style.transition='transform .4s cubic-bezier(.2,.8,.3,1.25)';el.style.transform='';setTimeout(()=>{el.style.transition=''},420)}};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
const pCover=(t,x,cl)=>`<button class="rwpb${cl||''}" style="--c:${x.color}" data-rwpk2="${esc(t.k)}" aria-label="«${esc(t.n)}»: اسحبه وضعه على الرفّ"><span>${esc(shortN(String(t.n)))}</span></button>`;
/* بعد الإتمام: الكتاب في الأعلى، والرفّ في الأسفل */
let PQ=[];
function putOv(keys,title,sub){PQ=keys.slice();putNext(title,sub)}
function putNext(title,sub){const k=PQ.shift();if(!k)return;const B=bags(),V=vGet(k,B);if(!V)return putNext(title,sub);const {t,x}=V;
 if(isPutV(k))return putNext(title,sub);
 const L=ordBooks(B).slice(-6);
 const sp=L.map(z=>bkUp(z.t,z.x,'',null)[2]).join('');
 document.querySelectorAll('.rwput,.rwcel').forEach(e=>e.remove());
 const ov=document.createElement('div');ov.className='rwput';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','كتابٌ جديد');
 ov.innerHTML=`<div class="rwpc"><p class="rwpk">خمسة عناوين أتممتَها صارت كتابًا</p><h3>${esc(t.n)} لمكتبتك</h3><p class="rwvl">${t.its.map(z=>esc(shortN(String(z.t.n)))).join(" · ")}</p>
 <div class="rwpst">${pCover(t,x,' big')}<span class="rwph">${DOWNI}</span></div>
 <p class="rwps">اسحب الكتاب بيدك، وضعه على رفّك</p>
 <div class="rwcase rwpcase"><div class="rwcin"><div class="rwmix"><div class="rwbooks">${sp}<span class="rwpslot" data-rwslot aria-label="مكان الكتاب"></span></div></div></div><div class="rwplinth"></div></div>
 <div class="rwpact"><button class="gh" data-rwplater>لاحقًا</button></div></div>`;
 document.body.appendChild(ov);
 const bk=ov.querySelector('.rwpb'),cs=ov.querySelector('.rwpcase');
 const fin=()=>{if(bk.dataset.done)return;bk.dataset.done=1;bk.dataset.gone=1;const sl=ov.querySelector('.rwpslot');const r1=bk.getBoundingClientRect(),r2=sl.getBoundingClientRect();
  const st=bk.style;st.transition='none';st.position='fixed';st.left=r1.left+'px';st.top=r1.top+'px';st.width=r1.width+'px';st.height=r1.height+'px';st.margin='0';st.transform='none';st.animation='none';
  void bk.offsetWidth;st.transition='left .5s cubic-bezier(.3,.7,.2,1),top .5s cubic-bezier(.3,.7,.2,1),width .5s,height .5s,border-radius .5s';st.left=r2.left+'px';st.top=r2.top+'px';st.width=r2.width+'px';st.height=r2.height+'px';st.borderRadius='3px';bk.classList.add('sm');
  ov.querySelector('.rwph').style.opacity=0;const ps=ov.querySelector('.rwpst');ps.style.height=ps.offsetHeight+'px';
  setTimeout(()=>{putAdd(k);const f=bkUp(t,x,' put',null)[2];sl.outerHTML=f;bk.remove();
   const left=PQ.length;
   ps.style.transition='height .35s';ps.style.height='0';ps.style.overflow='hidden';ov.querySelector('h3').textContent='على رفّك الآن';
   ov.querySelector('.rwps').textContent=title&&title!=='كتابٌ جديد على رفّك'?title+' · '+sub:(sub||`صار على رفّك ${pl(ordBooks(bags()).length,'كتابٌ واحد','كتابان','كتب','كتابًا')}`);
   ov.querySelector('.rwpact').innerHTML=`<button class="rvp" data-rwpg data-rwnew="${esc(k)}">مكتبتي</button><button class="gh" data-rwpnext>${left?'الكتاب التالي':'متابعة'}</button>`},520)};
 pDrag(bk,()=>cs,fin);
 ov.querySelector('[data-rwslot]').addEventListener('click',fin);
 bk.addEventListener('click',()=>{if(bk.dataset.gone||bk.dataset.mv)return;const s=ov.querySelector('.rwps');s.classList.remove('sh');void s.offsetWidth;s.classList.add('sh')});
}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('.rwput [data-rwplater]')){document.querySelectorAll('.rwput').forEach(x=>x.remove());PQ=[];if(typeof toast==='function')toast('ينتظرك الكتاب في «مكتبتي» لتضعه على رفّك');return}
 if(t.closest('.rwput [data-rwpnext]')){document.querySelectorAll('.rwput').forEach(x=>x.remove());if(PQ.length)putNext();return}
 if(t.closest('.rwput [data-rwpg]')){PQ=[];setTimeout(()=>document.querySelectorAll('.rwput').forEach(x=>x.remove()),0)}
},true);
/* في «مكتبتي»: الكتب التي لم توضع بعد تنتظر فوق الرفوف */
function pagesEl(B){const V=VOLS(B);if(V.vols.length>=TV(B))return '';const c=V.loose.length;
 return `<div class="rwpgs"><b>كتابك القادم</b><span class="d">${[0,1,2,3,4].map(i=>`<i class="${i<c?'on':''}"></i>`).join('')}</span><small>${c?`${pl(c,'صفحةٌ واحدة','صفحتان','صفحات','صفحةً')} من ${ar(VN)}: ${V.loose.map(z=>'«'+esc(shortN(String(z.t.n)))+'»').join('، ')}`:'كلّ عنوانٍ تُتمّه صفحةٌ فيه، وبخمس صفحات يكتمل'}</small></div>`}
function trayEl(B){if(DEMO())return '';const P=pending(B);if(!P.length)return '';
 return `<div class="rwtray"><h4>${P.length===1?'كتابٌ اكتمل وينتظر مكانه':'كتبٌ اكتملت وتنتظر مكانها'}<span>${ar(P.length)}</span></h4><div class="rwtb">${P.map(z=>pCover(z.t,z.x,'')).join('')}</div><p>${DOWNI}اسحب الكتاب بيدك، وضعه على الرفوف</p></div>`}
function trayWire(){const tr=document.querySelector('#app .rwtray');if(!tr)return;const cs=document.querySelector('#app .rwcase');
 const go=bk=>{bk.dataset.gone=1;const k=bk.dataset.rwpk2;bk.style.transition='opacity .25s,transform .25s';bk.style.opacity=0;setTimeout(()=>{putAdd(k);page(new Set([k]),true)},230)};
 tr.querySelectorAll('.rwpb').forEach(bk=>{pDrag(bk,()=>cs,()=>go(bk));bk.addEventListener('click',()=>{if(!bk.dataset.gone&&!bk.dataset.mv)go(bk)})});
 if(!tr.dataset.sc&&!document.querySelector('.rwput')){tr.dataset.sc=1;const y=tr.getBoundingClientRect().top+window.scrollY-80;if(window.scrollY<y-40)window.scrollTo({top:y,behavior:'smooth'})}}
new MutationObserver(()=>{const tr=document.querySelector('#app .rwtray');if(tr&&!tr.dataset.w){tr.dataset.w=1;trayWire()}}).observe(document.getElementById('app'),{childList:true});

document.head.insertAdjacentHTML('beforeend','<style id="rwputcss">'+"/* وضع الكتاب على الرفّ */\n.rwput{position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(20,14,6,.55);animation:rwfd .25s}\n.rwpc{width:100%;max-width:400px;max-height:96vh;overflow:hidden;border-radius:26px;padding:18px 16px 16px;text-align:center;background:var(--k-f5efe3);color:var(--k-2a241c);box-shadow:0 18px 50px rgba(20,14,6,.4);animation:rwup .4s cubic-bezier(.2,.8,.3,1.1)}\n.rwpk{margin:0;font:500 13.5px \"Noto Naskh Arabic\",serif;color:var(--k-7a6e5c)}\n.rwpc h3{margin:2px 0 6px;font:700 25px/1.5 \"Amiri\",serif;color:var(--k-2a241c)}\n.rwpst{position:relative;height:196px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:10px;padding-top:6px}\n.rwpb{position:relative;flex:none;width:68px;height:94px;padding:8px 8px 8px 14px;border:0;border-radius:3px 8px 8px 3px;background:linear-gradient(90deg,rgba(0,0,0,.38) 0 8%,rgba(255,255,255,.16) 11%,rgba(255,255,255,0) 40%,rgba(0,0,0,.12)),var(--c);box-shadow:0 8px 16px rgba(20,14,6,.28),inset 0 0 0 1px rgba(0,0,0,.2);color:#fff3d6;display:flex;align-items:center;justify-content:center;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none;z-index:2}\n.rwpb::after{content:'';position:absolute;inset:6px 5px 6px 11px;border:1px solid rgba(227,194,122,.6);border-radius:2px;pointer-events:none}\n.rwpb span{font:700 10.5px/1.5 \"Amiri\",serif;text-wrap:balance;overflow:hidden;max-height:100%;pointer-events:none}\n.rwpb.big{width:112px;height:150px;padding:12px 12px 12px 22px;animation:rwbob 2.6s ease-in-out infinite}\n.rwpb.big::after{inset:9px 8px 9px 17px}\n.rwpb.big span{font-size:16px}\n.rwpb.drag{animation:none;cursor:grabbing;box-shadow:0 18px 30px rgba(20,14,6,.35);z-index:5}\n.rwpb.sm span{opacity:0;transition:opacity .2s}\n@keyframes rwbob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}\n.rwph{display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:50%;background:rgba(var(--k-paperr),.9);border:1px solid rgba(var(--k-acr),.4);color:rgb(var(--k-acr));transition:opacity .3s;animation:hqb 1.4s ease-in-out infinite}\n.rwph svg,.rwtray p svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}\n.rwps{margin:0 0 10px;font:600 14.5px/1.8 \"Noto Naskh Arabic\",serif;color:var(--k-6b5e4a)}\n.rwps.sh{animation:rwsh .5s}\n@keyframes rwsh{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}\n.rwpcase{margin:0 0 14px;text-align:start}\n.rwpcase .rwmix{border-top:0;margin:0}\n.rwpcase .rwbooks{justify-content:center;align-items:flex-end;min-height:112px;overflow:visible;flex-wrap:nowrap}\n.rwpcase .rwbk{pointer-events:none}\n.rwpcase .rwbk.put{animation:rwset .45s cubic-bezier(.2,.8,.3,1.3)}\n@keyframes rwset{0%{transform:translateY(-8px)}100%{transform:none}}\n.rwpslot{flex:none;width:30px;height:98px;margin:0 2px;border:2px dashed rgba(240,214,146,.8);border-radius:4px;animation:rwgl 1.5s ease-in-out infinite;cursor:pointer}\n.rwpcase.over .rwpslot,.rwcase.over{box-shadow:0 0 0 3px rgba(240,214,146,.55),0 10px 22px rgba(40,25,10,.28)}\n.rwpcase.over .rwpslot{background:rgba(240,214,146,.28)}\n@keyframes rwgl{0%,100%{border-color:rgba(240,214,146,.45)}50%{border-color:rgba(240,214,146,.95)}}\n@keyframes rwdn{50%{transform:translateY(3px)}}\n.rwpact{display:flex;gap:10px;justify-content:center;align-items:center}\n.rwpact button{margin:0!important}\n.rwpact button{min-height:42px;padding:0 20px;border-radius:99px;font:600 14px \"Noto Naskh Arabic\",serif;border:1px solid var(--k-8b5e3c);background:none;color:var(--k-8b5e3c)}\n.rwpact button.rvp{background:var(--k-8b5e3c);color:var(--k-fffaf2)}\n.rwtray{margin:0 0 14px;padding:12px 12px 10px;border-radius:18px;background:var(--k-fbf7ee);border:1px dashed var(--k-c9b38f)}\n.rwtray h4{display:flex;justify-content:space-between;align-items:baseline;margin:0 2px 10px;font:700 18px \"Amiri\",serif;color:var(--k-2a241c)}\n.rwtray h4 span{font:600 13px \"Noto Naskh Arabic\",serif;color:var(--k-8b5e3c)}\n.rwtb{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}\n.rwtray p{display:flex;align-items:center;justify-content:center;gap:6px;margin:10px 0 0;font:500 13px \"Noto Naskh Arabic\",serif;color:var(--k-7a6e5c)}\n.rwtray p svg{animation:rwdn 1.4s ease-in-out infinite;color:var(--k-8b5e3c)}\n"+'</style>');
window.RW={m,gift,seen,page,tripBlock,bags,celebrate,RQ,orn,oName};
})();
;
/* ==== js/feat/064-install.js ==== */
(()=>{
const ua=navigator.userAgent,iOS=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),
 android=/Android/.test(ua),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,
 iosSafari=iOS&&/Safari/.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS|FBAN|FBAV|Instagram|Line\/|WhatsApp|GSA\//.test(ua);
let ev=null;const K='haqaib-inst';
const get=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')}catch(e){return{}}},put=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
const SH='<svg viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
function close(){const b=document.getElementById('inst');if(b)b.remove()}
function show(force){if(standalone)return;const st=get();if(!force&&st.no&&Date.now()-st.no<7*864e5)return;close();
 let body,btns;
 if(ev){body='ثبّته على هاتفك… يفتح كتطبيق، ويعمل بلا إنترنت.';btns='<button class="go" data-i="go">تثبيت</button><button data-i="no">لاحقًا</button>'}
 else if(iosSafari){body='اضغط زرّ المشاركة '+SH+' في أسفل Safari، ثم اختر «إضافة إلى الشاشة الرئيسية».';btns='<button class="go" data-i="no">فهمت</button>'}
 else if(iOS){body='لتثبيته على هاتفك: افتح هذا الرابط في <b>Safari</b>، ثم «مشاركة» ← «إضافة إلى الشاشة الرئيسية».';btns='<button class="go" data-i="cp">نسخ الرابط</button><button data-i="no">لاحقًا</button>'}
 else if(android){body='من قائمة المتصفّح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';btns='<button class="go" data-i="no">فهمت</button>'}
 else{if(!force)return;body='افتح هذا الرابط من هاتفك لتثبيته عليه.';btns='<button class="go" data-i="cp">نسخ الرابط</button><button data-i="no">حسنًا</button>'}
 const d=document.createElement('div');d.id='inst';d.innerHTML='<div class="ib"><h4>حقائب المسافر على هاتفك</h4><p>'+body+'</p><div class="ibr">'+btns+'</div></div>';document.body.appendChild(d)}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;if(!get().no||Date.now()-get().no>7*864e5)setTimeout(()=>show(),1200)});
addEventListener('appinstalled',()=>{close();put({done:Date.now()})});
document.addEventListener('click',async e=>{const b=e.target.closest('#inst [data-i],.instl');if(!b)return;e.stopPropagation();
 if(b.classList.contains('instl'))return show(true);
 const a=b.dataset.i;if(a==='go'&&ev){ev.prompt();try{await ev.userChoice}catch(x){}ev=null;close();return}
 if(a==='cp'){try{await navigator.clipboard.writeText(location.href.split('#')[0]);b.textContent='نُسخ ✓';return}catch(x){}}
 put({no:Date.now()});close()},true);
// أوّل فتح: إن لم يصل حدث التثبيت (iPhone، أو متصفّحات أخرى) نعرض الإرشاد
if(!standalone&&!get().no&&!get().done)setTimeout(()=>{if(!document.getElementById('inst')&&(iOS||android))show()},2500);
// رابطٌ دائم في أسفل الصفحة الرئيسيّة
if(!standalone)new MutationObserver(()=>{const a=document.querySelector('.abls');if(a&&!(a.nextElementSibling&&a.nextElementSibling.classList.contains('instl'))){const x=document.createElement('button');x.className='instl';x.textContent='ثبّت التطبيق على هاتفك';a.after(x)}}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
})();
;
/* ==== js/feat/065-stats.js ==== */
(()=>{const ev=(p,t)=>{try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:p,title:t,event:true})}catch(e){}};
 // فتحٌ من الأيقونة بعد التثبيت
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)addEventListener('load',()=>setTimeout(()=>ev('app-open','فتح من التطبيق المثبّت'),1500));
 addEventListener('appinstalled',()=>ev('installed','تثبيت التطبيق'));
 // أيّ الحقائب تُفتح أكثر (بلا أيّ بيانات شخصيّة)
 addEventListener('load',()=>{if(typeof window.bag==='function'){const o=window.bag;window.bag=function(i){try{const b=BAGS[i];if(b)ev('bag-'+b.id,'حقيبة: '+b.name)}catch(e){}return o.apply(this,arguments)}}});
})();
;
/* ==== js/feat/067-seerah-bag.js ==== */
/*SEERAH-BAG*/(function(){if(typeof BAGS==='undefined'||typeof bag!=='function'||BAGS.some(b=>b.id==='bs'))return;
const i1=BAGS.findIndex(b=>b.id==='b1');BAGS.splice(i1+1,0,{id:'bs',name:'على خُطاه ﷺ',color:'#8a5a2b',titles:[]});
try{if(typeof BSUB!=='undefined')BSUB.bs='السيرة محطّةً محطّة'}catch(e){}
const _bag=bag;bag=function(i){const r=_bag.apply(this,arguments);const b=BAGS[i];if(!b||b.id!=='bs')return r;
 const sub=document.querySelector('.scr .sub');if(sub)sub.textContent='سيرة النبي ﷺ، محطّةً بعد محطّة';document.querySelectorAll('.scr .empty').forEach(e=>e.remove());
 const bs=[...document.querySelectorAll('.mkban,.hjban,.mdban,.bdban,.uhban,.azban,.hbban')];if(!bs.length)return r;
 const w=document.createElement('div');w.className='sbroad';bs[0].before(w);
 bs.forEach((x,k)=>{const st=document.createElement('div');st.className='sbst';st.innerHTML='<span class="sbn">'+ar(k+1)+'</span>';x.querySelectorAll('em').forEach(e=>e.remove());st.appendChild(x);w.appendChild(st)});
 w.insertAdjacentHTML('afterend','<p class="sbsrc">من «الرحيق المختوم» للمباركفوري</p>');return r};
if(document.querySelector('.home'))home();})();
;
/* ==== js/feat/069-swipe-cue.js ==== */
/*SWIPE-CUE*/(function(){
const K='hqSwipeN',P=['hj','md','bd','uh','mk','ah','az','hb','sty'];
const n=()=>+(localStorage.getItem(K)||0);
function done(ov){const c=ov.querySelector('.swcue');if(c){c.classList.add('out');setTimeout(()=>c.remove(),300)}}
function bump(ov){localStorage.setItem(K,n()+1);done(ov)}
function setup(ov){if(ov._sw)return;ov._sw=1;
 if(n()>=3)return;
 const c=document.createElement('div');c.className='swcue';c.setAttribute('aria-hidden','true');
 c.innerHTML='<b>‹</b><span>اسحب يمينًا للتالي، ويسارًا للرجوع</span><i>👆</i><b>›</b>';
 ov.appendChild(c);
 const p=ov.className.split(' ')[0];
 setTimeout(()=>{const el=ov.querySelector('.'+p+'in');if(el&&el.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{transform:'none'},{transform:'translateX(28px)'},{transform:'none'}],{duration:900,easing:'ease-in-out',iterations:2})},700);
 let x0=null;
 ov.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
 ov.addEventListener('touchend',e=>{if(x0==null)return;if(Math.abs(e.changedTouches[0].clientX-x0)>50)bump(ov);x0=null},{passive:true});
 ov.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')x0=e.clientX});
 ov.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&x0!=null){if(Math.abs(e.clientX-x0)>50)bump(ov);x0=null}});
 document.addEventListener('keydown',e=>{if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&ov.isConnected)bump(ov)});
 setTimeout(()=>{if(ov.isConnected)done(ov)},12000)}
new MutationObserver(ms=>{for(const m of ms)for(const a of m.addedNodes)if(a.nodeType===1&&a.tagName==='SECTION'&&P.includes(a.className.split(' ')[0]))setTimeout(()=>setup(a),60)}).observe(document.body,{childList:true});
})();
;
/* ==== js/feat/070-theme-ui.js ==== */
/*THEME-UI*/(function(){
/* صفحة «ألوان التطبيق»: زرّ صغير في الرئيسية يفتحها. لوحات جاهزة، وخلفيات، أو ألوانك أنت. */
if(typeof home!=='function'||!window.HQT)return;
const T=HQT;
const css=`.home{position:relative}
.hqcb{position:absolute;top:max(14px,env(safe-area-inset-top));inset-inline-end:14px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--k-e2d8c4);color:var(--ac);background:var(--k-fbf7ee);z-index:2}
.hqcb svg{width:22px;height:22px}
.hqc{gap:0}.hqc .bn{margin:6px 0 2px}
.hqs{color:var(--k-7a6e5c);font-size:15px;margin:0 0 16px}
.hqlv{position:relative;overflow:hidden;border-radius:24px;border:1px solid var(--k-e2d8c4);background:var(--k-f5efe3);padding:18px 16px 16px;margin-bottom:6px;box-shadow:0 10px 26px rgba(var(--k-inkr),.10)}
.hqlv>*{position:relative}
.hqlv .t{font:700 26px/1.2 "Amiri",serif;color:var(--k-2a241c);text-align:center;margin:2px 0 2px}
.hqlv .st{font-size:13px;color:var(--k-7a6e5c);text-align:center;margin:0 0 12px}
.hqlv .rw{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}
.hqlv .cd{background:var(--k-fffaf2);border:1px solid var(--k-e2d8c4);border-radius:14px;padding:10px 12px;font:700 15px "Amiri",serif;color:var(--k-2a241c)}
.hqlv .cd i{display:block;height:4px;border-radius:4px;background:var(--k-e2d8c4);margin-top:8px;overflow:hidden}
.hqlv .cd i:after{content:'';display:block;height:100%;width:40%;background:var(--ac)}
.hqlv .zd{display:flex;justify-content:space-between;align-items:center;background:var(--k-2a241c);color:var(--k-f5efe3);border-radius:14px;padding:12px 14px;font:700 17px "Amiri",serif}
.hqlv .zd b{width:28px;height:28px;border-radius:50%;background:var(--k-f5efe3)}
.hqlv .bt{display:inline-block;background:var(--ac);color:var(--k-fffaf2);border-radius:999px;padding:5px 18px;font-size:14px;margin:12px auto 0}
.hqlv .ce{text-align:center}
.hqh{display:flex;align-items:baseline;justify-content:space-between;font:700 20px/1.3 "Amiri",serif;margin:24px 0 10px;color:var(--k-2a241c)}
.hqh small{font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hqg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.hqo{position:relative;display:flex;flex-direction:column;align-items:stretch;gap:6px;padding:6px 6px 8px;border-radius:16px;border:1.5px solid var(--k-e2d8c4);background:var(--k-fbf7ee);font-size:14px;color:var(--k-2a241c);text-align:center}
.hqo.on{border-color:var(--ac);box-shadow:0 0 0 3px rgba(var(--acr),.22)}
.hqo.on:after{content:'✓';position:absolute;top:-8px;inset-inline-start:-6px;width:22px;height:22px;border-radius:50%;background:var(--ac);color:var(--k-fffaf2);font:700 13px/22px sans-serif;text-align:center}
.hqm{display:flex;flex-direction:column;gap:4px;aspect-ratio:3/4;border-radius:11px;padding:7px 6px;background:var(--mp);border:1px solid rgba(var(--k-inkr),.12);overflow:hidden}
.hqm i{display:block;border-radius:3px}
.hqm .a{height:6px;width:70%;margin:2px auto 0;background:var(--mi)}
.hqm .b{height:3px;width:45%;margin:0 auto 3px;background:var(--mu)}
.hqm .c{display:grid;grid-template-columns:1fr 1fr;gap:3px}
.hqm .c i{height:14px;border-radius:4px;background:var(--mc);border:1px solid var(--mr)}
.hqm .d{height:12px;border-radius:4px;background:var(--mi)}
.hqm .e{height:5px;width:40%;border-radius:9px;background:var(--ma);margin:auto auto 0}
.hqbt{position:relative;aspect-ratio:1;border-radius:11px;background:var(--k-f5efe3);border:1px solid var(--k-e2d8c4);overflow:hidden}
.hqbt .hqbgl{position:absolute;inset:0}
.hqbt b{position:absolute;inset:auto 18% 22%;height:8px;border-radius:4px;background:var(--k-2a241c);opacity:.75}
.hqbt b:before{content:'';position:absolute;bottom:14px;inset-inline:15%;height:5px;border-radius:3px;background:var(--k-7a6e5c);opacity:.7}
.hqown{margin-top:24px;border-top:1px solid var(--k-e2d8c4)}
.hqown summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:14px 2px;font:700 18px "Amiri",serif;color:var(--k-2a241c)}
.hqown summary::-webkit-details-marker{display:none}
.hqown summary:after{content:'‹';color:var(--ac);font-size:22px;transition:transform .2s}
.hqown[open] summary:after{transform:rotate(-90deg)}
.hqr{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 4px;border-bottom:1px solid var(--k-e2d8c4);font-size:16px;color:var(--k-2a241c)}
.hqr input{width:56px;height:40px;border:1px solid var(--k-e2d8c4);border-radius:12px;background:none;padding:2px;cursor:pointer}
.hqn{color:var(--k-7a6e5c);font-size:14px;margin:10px 0 0}
/* ===== تصميم «زاهي» ===== */
html[data-hqfl]{--fs:#74cfdd;--fo:#f0643a;--fy:#f6c454;--fn:#36424e;--fsl:#e4f5f9}
html[data-hqfl] .home{padding-top:0!important}
html[data-hqfl] .home:before{content:'';position:absolute;top:0;inset-inline:-18px;height:256px;background:var(--fs);border-radius:0 0 34px 34px;z-index:0}
html[data-hqfl] .home>*{position:relative;z-index:1}
html[data-hqfl] .home{overflow-x:hidden}
html[data-hqfl] .home .hd::before,html[data-hqfl] .home .hd::after{content:'';position:absolute;pointer-events:none;z-index:-1}
html[data-hqfl] .home .hd::before{width:150px;height:130px;top:-30px;inset-inline-start:-46px;background:rgba(255,255,255,.2);border-radius:58% 42% 63% 37%/48% 61% 39% 52%;animation:zblob 13s ease-in-out infinite alternate}
html[data-hqfl] .home .hd::after{width:64px;height:64px;top:74px;inset-inline-end:-6px;border:3px dashed rgba(255,255,255,.55);border-radius:50%;animation:zspin 22s linear infinite}
html[data-hqfl] .home .hd{position:relative}
html[data-hqfl] .home .hd h1{animation:zpopin .7s cubic-bezier(.2,.8,.3,1.3) both}
html[data-hqfl] .home .hd .tag,html[data-hqfl] .home .hd p{animation:zup .6s .15s both}
html[data-hqfl] .home .bags>.bagc{animation:zup .55s cubic-bezier(.2,.8,.3,1.2) both;transition:transform .18s cubic-bezier(.3,1.6,.5,1)}
html[data-hqfl] .home .bags>.bagc:nth-child(2){animation-delay:.06s}
html[data-hqfl] .home .bags>.bagc:nth-child(3){animation-delay:.12s}
html[data-hqfl] .home .bags>.bagc:nth-child(4){animation-delay:.18s}
html[data-hqfl] .home .bags>.bagc:nth-child(5){animation-delay:.24s}
html[data-hqfl] .home .bags>.bagc:nth-child(6){animation-delay:.3s}
html[data-hqfl] .home .bags>.bagc:nth-child(n+7){animation-delay:.36s}
html[data-hqfl] .home .bagc .ic{--r:-4deg;animation:zfloat 3.6s ease-in-out infinite alternate}
html[data-hqfl] .home .bags>.bagc:nth-child(even) .ic{--r:3deg;animation-duration:4.2s;animation-delay:-1.3s}
html[data-hqfl] .home .bags>.bagc:nth-child(3n) .ic{animation-duration:3.1s;animation-delay:-.7s}
html[data-hqfl] .home .bags>.bagc:active{transform:scale(.94) rotate(-1deg)!important}
@keyframes zfloat{from{transform:translateY(0) rotate(var(--r))}to{transform:translateY(-4px) rotate(calc(var(--r) * -1))}}
@keyframes zspin{to{transform:rotate(360deg)}}
@keyframes zpopin{from{opacity:0;transform:scale(.8) rotate(-3deg)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){html[data-hqfl] .home .hd::before,html[data-hqfl] .home .hd::after,html[data-hqfl] .home .hd h1,html[data-hqfl] .home .hd .tag,html[data-hqfl] .home .hd p,html[data-hqfl] .home .bags>.bagc,html[data-hqfl] .home .bagc .ic{animation:none!important}}
html[data-hqfl] .home .hd{padding-top:max(26px,env(safe-area-inset-top))}
html[data-hqfl] .home .hd h1{color:#fff!important;text-shadow:0 2px 0 rgba(47,59,71,.18)}
html[data-hqfl] .home .orn2{display:none!important}
html[data-hqfl] .home .tag{color:var(--fn)!important;font-weight:600!important}
html[data-hqfl] .home .hlk{color:var(--fn)!important;border-bottom-color:rgba(54,66,78,.35)!important;font-weight:700!important}
html[data-hqfl] .hqcb{background:#fff!important;border:0!important;color:var(--fo)!important;box-shadow:0 3px 0 rgba(54,66,78,.12)}
html[data-hqfl] .rdb,html[data-hqfl] .rwh{background:#fff!important;border:0!important;border-radius:18px!important;box-shadow:0 4px 0 rgba(54,66,78,.08)!important}
html[data-hqfl] .rwh.lib .rwi{background:var(--fo)!important;color:#fff!important}
html[data-hqfl] .rdb .rwi{background:var(--fs)!important;color:#fff!important}
html[data-hqfl] .rwbar{background:#e8f3f6!important}
html[data-hqfl] .rwbar i{background:var(--fy)!important}
html[data-hqfl] .dly{background:var(--fn)!important;color:#fff!important;border-radius:18px!important;box-shadow:0 4px 0 rgba(54,66,78,.18)!important}
html[data-hqfl] .dly .dp{background:var(--fo)!important;color:#fff!important}
html[data-hqfl] .bagc{background:#fff!important;border:0!important;border-radius:20px!important;box-shadow:0 4px 0 rgba(54,66,78,.07)!important;gap:8px!important}
html[data-hqfl] .bagc .ic{display:grid!important;place-items:center;width:52px;height:52px;border-radius:16px;background:var(--q,var(--fo))!important;color:#fff!important}
html[data-hqfl] .bagc .ic svg{width:30px;height:30px;color:#fff!important;stroke:#fff}
/* لمسة رسّام في «زاهي»: خطٌّ مرسومٌ باليد حول كلّ حقيبة، وخربشاتٌ صغيرة بلونها */
html[data-hqfl] .bagc{position:relative!important;overflow:visible!important}
html[data-hqfl] .bagc::before{display:block!important;content:''!important;position:absolute!important;inset:4px -3px -3px 4px!important;width:auto!important;height:auto!important;margin:0!important;background:none!important;-webkit-mask:none!important;mask:none!important;border:1.6px solid var(--fn);border-radius:24px 17px 26px 15px;opacity:.3;transform:rotate(-1.3deg);pointer-events:none}
html[data-hqfl] .bags>.bagc:nth-child(even)::before{transform:rotate(1.1deg);border-radius:16px 26px 15px 25px;inset:-3px 4px 4px -3px!important}
html[data-hqfl] .bags>.bagc:nth-child(3n)::before{transform:rotate(-.6deg);border-radius:20px 24px 16px 22px}
html[data-hqfl] .bagc::after{content:'';position:absolute;inset:0;pointer-events:none;background:var(--q,var(--fo));opacity:.75;
 -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E") top 8px left 9px/22px 22px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M15.5 15.6c.9-.9-.3-2.3-1.5-1.8-1.9.8-1.4 3.6.6 4 2.7.6 4.6-2.3 3.6-4.7-1.3-3.2-5.6-3.6-7.9-1.4-2.9 2.8-1.9 7.8 1.8 9.1 4.2 1.5 8.7-1.4 9.3-5.7'/%3E%3C/svg%3E") bottom 9px right 9px/22px 22px no-repeat;
 mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E") top 8px left 9px/22px 22px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M15.5 15.6c.9-.9-.3-2.3-1.5-1.8-1.9.8-1.4 3.6.6 4 2.7.6 4.6-2.3 3.6-4.7-1.3-3.2-5.6-3.6-7.9-1.4-2.9 2.8-1.9 7.8 1.8 9.1 4.2 1.5 8.7-1.4 9.3-5.7'/%3E%3C/svg%3E") bottom 9px right 9px/22px 22px no-repeat}
html[data-hqfl] .bags>.bagc:nth-child(even)::after{
 -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='5' cy='6' r='2'/%3E%3Ccircle cx='14' cy='3.5' r='1.4'/%3E%3Ccircle cx='22' cy='8' r='2.4'/%3E%3Ccircle cx='9' cy='15' r='1.2'/%3E%3C/svg%3E") top 9px right 10px/24px 24px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E") bottom 10px left 12px/40px 8px no-repeat;
 mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='5' cy='6' r='2'/%3E%3Ccircle cx='14' cy='3.5' r='1.4'/%3E%3Ccircle cx='22' cy='8' r='2.4'/%3E%3Ccircle cx='9' cy='15' r='1.2'/%3E%3C/svg%3E") top 9px right 10px/24px 24px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E") bottom 10px left 12px/40px 8px no-repeat}
html[data-hqfl] .bags>.bagc:nth-child(4n+3)::after{
 -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E") top 12px left 12px/38px 8px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E") bottom 8px right 9px/22px 22px no-repeat;
 mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E") top 12px left 12px/38px 8px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E") bottom 8px right 9px/22px 22px no-repeat}
/* لمسة الرسّام داخل البطاقات في «زاهي»: خربشاتٌ خفيفة في الزوايا، بعيدًا عن النصّ */
html[data-hqfl]{--dsp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E");--dspi:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M15.5 15.6c.9-.9-.3-2.3-1.5-1.8-1.9.8-1.4 3.6.6 4 2.7.6 4.6-2.3 3.6-4.7-1.3-3.2-5.6-3.6-7.9-1.4-2.9 2.8-1.9 7.8 1.8 9.1 4.2 1.5 8.7-1.4 9.3-5.7'/%3E%3C/svg%3E");--ddt:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='5' cy='6' r='2'/%3E%3Ccircle cx='14' cy='3.5' r='1.4'/%3E%3Ccircle cx='22' cy='8' r='2.4'/%3E%3Ccircle cx='9' cy='15' r='1.2'/%3E%3C/svg%3E");--dsq:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E")}
html[data-hqfl] .sl .bgx::after,html[data-hqfl] body>section[role=dialog]::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:0;background:var(--dq,#74cfdd);opacity:.55;
 -webkit-mask:var(--dsp) top 92px left 16px/26px 26px no-repeat,var(--dspi) bottom 92px right 18px/28px 28px no-repeat,var(--dsq) bottom 70px left 22px/52px 10px no-repeat,var(--ddt) top 98px right 20px/28px 28px no-repeat;
 mask:var(--dsp) top 92px left 16px/26px 26px no-repeat,var(--dspi) bottom 92px right 18px/28px 28px no-repeat,var(--dsq) bottom 70px left 22px/52px 10px no-repeat,var(--ddt) top 98px right 20px/28px 28px no-repeat}
html[data-hqfl] .sl:nth-child(3n+2) .bgx::after{--dq:#f0643a;-webkit-mask:var(--ddt) top 96px left 18px/28px 28px no-repeat,var(--dsq) top 104px right 22px/48px 10px no-repeat,var(--dsp) bottom 84px left 20px/26px 26px no-repeat,var(--dspi) bottom 90px right 22px/26px 26px no-repeat;mask:var(--ddt) top 96px left 18px/28px 28px no-repeat,var(--dsq) top 104px right 22px/48px 10px no-repeat,var(--dsp) bottom 84px left 20px/26px 26px no-repeat,var(--dspi) bottom 90px right 22px/26px 26px no-repeat}
html[data-hqfl] .sl:nth-child(3n) .bgx::after{--dq:#f6c454}
html[data-hqfl] .sl .bgx::after{display:block!important}
/* «زاهي»: كلّ بطاقة بلونٍ هادئ مختلف، وفي خلفيّتها بقعةٌ ملوّنة تتحرّك ببطء */
html[data-hqfl] .sl{--zb:#bfe8f1;--zk:#2fb3c9;background:var(--zb)!important}
html[data-hqfl] .sl:nth-child(5n+2){--zb:#ffd2bf;--zk:#f0643a}
html[data-hqfl] .sl:nth-child(5n+3){--zb:#ffe49a;--zk:#f0a92a}
html[data-hqfl] .sl:nth-child(5n+4){--zb:#d2dcea;--zk:#4f6378}
html[data-hqfl] .sl:nth-child(5n){--zb:#c3ecd5;--zk:#3fae74}
html[data-hqfl] .sl .bgx::before{display:block!important;content:'';position:absolute;pointer-events:none;z-index:0;width:340px;height:300px;top:-110px;inset-inline-end:-120px;background:var(--zk);opacity:.3;border-radius:58% 42% 63% 37%/47% 58% 42% 53%;animation:zblob 14s ease-in-out infinite alternate}
html[data-hqfl] .sl:nth-child(even) .bgx::before{top:auto;bottom:-130px;inset-inline-end:auto;inset-inline-start:-130px;width:320px;height:320px;border-radius:41% 59% 38% 62%/60% 37% 63% 40%;animation-duration:17s}
html[data-hqfl] .sl:nth-child(3n) .bgx::before{width:240px;height:220px;opacity:.34;animation-duration:11s}
@keyframes zblob{0%{transform:translate(0,0) rotate(0deg) scale(1)}50%{transform:translate(-18px,14px) rotate(14deg) scale(1.06)}100%{transform:translate(10px,-8px) rotate(-10deg) scale(.96)}}
html[data-hqfl] .sl.zin .in>*{animation:zup .6s cubic-bezier(.2,.8,.2,1) both}
html[data-hqfl] .sl.zin .in>*:nth-child(2){animation-delay:.08s}
html[data-hqfl] .sl.zin .in>*:nth-child(3){animation-delay:.16s}
html[data-hqfl] .sl.zin .in>*:nth-child(4){animation-delay:.24s}
html[data-hqfl] .sl.zin .in>*:nth-child(n+5){animation-delay:.32s}
@keyframes zup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}

/* «زاهي» في بقيّة التطبيق: صفحات الحقائب وقوائمها وقصص السيرة */
html[data-hqfl] .scr.open,html[data-hqfl] body>section[role=dialog]{background-image:radial-gradient(240px 210px at 104% -4%,rgba(240,100,58,.16),transparent 70%),radial-gradient(300px 260px at -6% 104%,rgba(116,207,221,.30),transparent 70%),radial-gradient(160px 150px at 0% 38%,rgba(246,196,84,.18),transparent 70%)!important;background-attachment:fixed}
html[data-hqfl] .scr.open.pop .ti,html[data-hqfl] .scr.open.pop .mkban{animation:zup .5s cubic-bezier(.2,.8,.2,1) both}
html[data-hqfl] .scr.open.pop .ti:nth-of-type(2),html[data-hqfl] .scr.open.pop .sbst:nth-child(2) .mkban{animation-delay:.05s}
html[data-hqfl] .scr.open.pop .ti:nth-of-type(3),html[data-hqfl] .scr.open.pop .sbst:nth-child(3) .mkban{animation-delay:.1s}
html[data-hqfl] .scr.open.pop .ti:nth-of-type(4),html[data-hqfl] .scr.open.pop .sbst:nth-child(4) .mkban{animation-delay:.15s}
html[data-hqfl] .scr.open.pop .ti:nth-of-type(n+5),html[data-hqfl] .scr.open.pop .sbst:nth-child(n+5) .mkban{animation-delay:.2s}
/* قوائم «زاهي» بروح الرئيسيّة: بطاقاتٌ بيضاء مستديرة، وعلامةٌ ملوّنة مائلة يتغيّر لونها */
html[data-hqfl] .scr.open{--z1:#74cfdd;--z2:#f0643a;--z3:#f6c454;--z4:#36424e;--z5:#5fbf8f}
html[data-hqfl] .scr.open .ti:not(.pk),html[data-hqfl] .mkban,html[data-hqfl] .hfsu,html[data-hqfl] .nbd{background:#fff!important;border:0!important;border-radius:20px!important;box-shadow:0 4px 0 rgba(54,66,78,.07)!important}
html[data-hqfl] .scr.open .ti:not(.pk){margin:0 0 10px!important;padding:14px!important}
html[data-hqfl] .scr.open .ti:not(.pk){--zq:var(--z1)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n+2),html[data-hqfl] .sbst:nth-child(5n+2),html[data-hqfl] .nbd:nth-child(2){--zq:var(--z2)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n+3),html[data-hqfl] .sbst:nth-child(5n+3){--zq:var(--z3)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n+4),html[data-hqfl] .sbst:nth-child(5n+4){--zq:var(--z4)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n),html[data-hqfl] .sbst:nth-child(5n){--zq:var(--z5)}
html[data-hqfl] .scr.open .ti:not(.pk) .n,html[data-hqfl] .sbn,html[data-hqfl] .nbd .ni{background:var(--zq,var(--z1))!important;border:0!important;border-radius:15px!important;color:#fff!important;transform:rotate(-5deg)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(even) .n,html[data-hqfl] .sbst:nth-child(even) .sbn{transform:rotate(4deg)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n+3) .n,html[data-hqfl] .sbst:nth-child(5n+3) .sbn{color:#36424e!important}
html[data-hqfl] .nbd .ni svg{stroke:#fff!important;color:#fff!important}
html[data-hqfl] .nbd{--c:var(--zq,#74cfdd)!important}
html[data-hqfl] .nbd::before{background:color-mix(in srgb,var(--zq,#74cfdd) 16%,transparent)!important}
html[data-hqfl] .nbd::after{border-color:color-mix(in srgb,var(--zq,#74cfdd) 45%,transparent)!important}
html[data-hqfl] .nbd small{color:#e8572e!important}
html[data-hqfl] .scr.open.nbs{position:relative;background:var(--fsl)!important}
html[data-hqfl] .scr.open.nbs::before{content:'';position:absolute;top:0;inset-inline:0;height:250px;background:var(--fs);border-radius:0 0 34px 34px;z-index:0;pointer-events:none}
html[data-hqfl] .scr.open.nbs>*{position:relative;z-index:1}
html[data-hqfl] .nbs .bn,html[data-hqfl] .nbs .sub{color:#fff!important}
html[data-hqfl] .nbs .bn{font-size:38px!important}
html[data-hqfl] .nbs .nbc{gap:16px!important;margin-top:28px!important}
html[data-hqfl] .nbs .nbd{--zq:var(--fs);background:#fff!important;border-radius:20px!important;box-shadow:0 4px 0 rgba(54,66,78,.07)!important;overflow:visible!important;animation:zup .6s cubic-bezier(.2,.8,.3,1.2) both}
html[data-hqfl] .nbs .nbd:nth-child(2){--zq:var(--fo);animation-delay:.07s}
html[data-hqfl] .nbs .nbd:nth-child(3){--zq:var(--fn);animation-delay:.14s}
html[data-hqfl] .nbs .nbd:nth-child(4){--zq:var(--fy);animation-delay:.21s}
html[data-hqfl] .nbs .nbd::before{content:''!important;position:absolute!important;inset:4px -3px -3px 4px!important;width:auto!important;height:auto!important;background:none!important;border:1.6px solid var(--fn)!important;border-radius:24px 17px 26px 15px!important;opacity:.3;transform:rotate(-1.3deg);pointer-events:none}
html[data-hqfl] .nbs .nbd:nth-child(even)::before{transform:rotate(1.1deg);border-radius:16px 26px 15px 25px!important;inset:-3px 4px 4px -3px!important}
html[data-hqfl] .nbs .nbd::after{border:2px dashed var(--zq)!important;opacity:.45;bottom:-14px!important;width:44px!important;height:44px!important}
html[data-hqfl] .nbs .nbd .ni{background:var(--zq)!important;border-radius:14px 18px 15px 19px!important;transform:rotate(-4deg)}
html[data-hqfl] .nbs .nbd:nth-child(even) .ni{transform:rotate(3deg)}
html[data-hqfl] .nbs .nbd .ni svg{stroke:#fff!important}
html[data-hqfl] .nbs .nbd:nth-child(4) .ni svg{stroke:var(--fn)!important}
html[data-hqfl] .nbs .nbd b{color:var(--fn)!important}
html[data-hqfl] .nbs .nbd small{color:var(--fo)!important}
html[data-hqfl] .nbs .nbd i{color:var(--zq)!important}
html[data-hqfl] .nbs .nbd:active{transform:scale(.98)}
html[data-hqfl] .scr.open .ti.lk .n{background:#e4eef1!important;color:#36424e!important}
html[data-hqfl] .scr.open .ti.lvt.lk{opacity:.6}
html[data-hqfl] .scr.open .ti.lk .n svg{fill:none!important;stroke:#36424e!important;stroke-width:1.8;width:22px;height:22px}
html[data-hqfl] .scr.open .ti.lvt.cu{box-shadow:0 0 0 3px color-mix(in srgb,var(--zq) 35%,transparent),0 4px 0 rgba(54,66,78,.07)!important}
html[data-hqfl] .hfsu{padding:18px 14px 8px!important}
html[data-hqfl] .hfsu .hfsn{color:#36424e!important}
html[data-hqfl] .hfsu .ti.hfti{background:#f2fafc!important;box-shadow:none!important;border-radius:16px!important}
html[data-hqfl] .hfsu .ti.hfti.hfon{background:#fdeee7!important}
html[data-hqfl] .hfsu:nth-of-type(even){--z1:#f0643a;--z2:#74cfdd}
html[data-hqfl] .scr.open .ti:not(.pk):active,html[data-hqfl] .mkban:active,html[data-hqfl] .nbd:active{transform:scale(.98)}
html[data-hqfl] body>section[role=dialog]{transition:background-color .5s ease}
html[data-hqfl] body>section[role=dialog][data-zc="1"]{background-color:#ffd2bf!important}
html[data-hqfl] body>section[role=dialog][data-zc="2"]{background-color:#ffe49a!important}
html[data-hqfl] body>section[role=dialog][data-zc="3"]{background-color:#c3ecd5!important}
html[data-hqfl] body>section[role=dialog][data-zc="4"]{background-color:#d2dcea!important}
html[data-hqfl] .zpop{animation:zup .55s cubic-bezier(.2,.8,.2,1) both}
@media (prefers-reduced-motion:reduce){html[data-hqfl] .sl .bgx::before,html[data-hqfl] .sl.zin .in>*,html[data-hqfl] .scr.open.pop .ti,html[data-hqfl] .scr.open.pop .mkban,html[data-hqfl] .zpop{animation:none!important}}html[data-hqfl] body>section[role=dialog]{isolation:isolate}
html[data-hqfl] body>section[role=dialog]::after{position:fixed;z-index:-1}
html[data-hqfl] .bagc .ic{transform:rotate(-4deg);border-radius:14px 18px 15px 19px!important}
html[data-hqfl] .bags>.bagc:nth-child(even) .ic{transform:rotate(3deg)}
html[data-hqfl],html[data-hqfl] body{overflow-x:clip}
html[data-hqfl] .bags>.bagc:nth-child(4n+2){--q:var(--fs)}
html[data-hqfl] .bags>.bagc:nth-child(4n+3){--q:var(--fy)}
html[data-hqfl] .bags>.bagc:nth-child(4n+4){--q:var(--fn)}
html[data-hqfl] .bagc .bn{color:var(--fn)!important;font-size:19px!important}
html[data-hqfl] .pri,html[data-hqfl] button.pri{background:var(--fo)!important;color:#fff!important;border:0!important;border-radius:999px!important;font-weight:700!important;box-shadow:0 3px 0 rgba(160,50,20,.25)}
html[data-hqfl] .bar .x,html[data-hqfl] .x{background:#fff!important;border:0!important;box-shadow:0 2px 0 rgba(54,66,78,.1)}
html[data-hqfl] .plnx{background:#fff!important;border:0!important;color:var(--fo)!important;box-shadow:0 3px 0 rgba(54,66,78,.1)!important}
html[data-hqfl] .plq{background:#fff!important;border:0!important;box-shadow:0 3px 0 rgba(54,66,78,.07)}
html[data-hqfl] .plk{background:var(--fy)!important;color:var(--fn)!important}
/* ===== تصميم «رسوم»: خطوطٌ سوداء مرسومة، وظلالٌ ملوّنة مزاحة (وردي وسماوي وأصفر)، وأشكالٌ هندسيّة صغيرة ===== */
html[data-hqmf]{--mk:#1d1d1f;--mp:#f4878f;--ms:#5fc4dc;--my:#f7c548}
html[data-hqmf],html[data-hqmf] body{overflow-x:clip}
html[data-hqmf] .home{position:relative}
html[data-hqmf] .home:before{content:'';position:absolute;top:0;bottom:0;inset-inline:-18px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='390' height='560' viewBox='0 0 390 560' fill='none' stroke='%231d1d1f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%0A%3Cpath d='M30 52l18-30 18 30z' fill='%235fc4dc' stroke='none' transform='translate%285 4%29'/%3E%3Cpath d='M30 52l18-30 18 30z'/%3E%0A%3Cpath d='M338 70h10v-12h8v12h10v8h-10v12h-8v-12h-10z' fill='%23f7c548'/%3E%0A%3Ccircle cx='352' cy='176' r='15' fill='%23f4878f' stroke='none'/%3E%3Ccircle cx='346' cy='170' r='15'/%3E%0A%3Cpath d='M14 150l8-8 8 8 8-8 8 8'/%3E%0A%3Cpath d='M8 300h14v-12h14v-12h14' /%3E%3Cpath d='M12 304h14v-12h14v-12h14' stroke='%23f4878f' stroke-width='5' opacity='.9'/%3E%0A%3Cg fill='%231d1d1f' stroke='none'%3E%3Ccircle cx='352' cy='300' r='2'/%3E%3Ccircle cx='364' cy='300' r='2'/%3E%3Ccircle cx='376' cy='300' r='2'/%3E%3Ccircle cx='352' cy='312' r='2'/%3E%3Ccircle cx='364' cy='312' r='2'/%3E%3Ccircle cx='376' cy='312' r='2'/%3E%3C/g%3E%0A%3Cpath d='M16 430c6-6 12-6 18 0s12 6 18 0' stroke='%235fc4dc' stroke-width='3'/%3E%3Cpath d='M16 442c6-6 12-6 18 0s12 6 18 0'/%3E%0A%3Cpath d='M340 420l14 14m0-14l-14 14' stroke-width='3'/%3E%0A%3Cpath d='M24 520a14 14 0 0 1 28 0' /%3E%3Cpath d='M30 520a8 8 0 0 1 16 0' stroke='%23f7c548' stroke-width='4'/%3E%0A%3Crect x='340' y='500' width='22' height='22' fill='%235fc4dc' stroke='none' transform='translate%285 5%29'/%3E%3Crect x='340' y='500' width='22' height='22'/%3E%0A%3C/svg%3E") top center/390px 560px repeat-y;z-index:0;pointer-events:none}
html[data-hqmf] .home>*{position:relative;z-index:1}
html[data-hqmf] .home .orn2{display:none!important}
html[data-hqmf] .home .hd h1{display:inline-block;color:var(--mk)!important;background:linear-gradient(transparent 58%,var(--my) 58%,var(--my) 86%,transparent 86%);padding:0 8px}
html[data-hqmf] .home .tag{color:var(--mk)!important}
html[data-hqmf] .home .hlk{color:var(--mk)!important;border-bottom:2px solid var(--mp)!important;font-weight:700!important}
html[data-hqmf] .hqcb{background:#fff!important;border:2px solid var(--mk)!important;color:var(--mk)!important;box-shadow:3px 3px 0 var(--my)}
html[data-hqmf] .rwh,html[data-hqmf] .rdb{background:#fff!important;border:2px solid var(--mk)!important;border-radius:14px!important;box-shadow:5px 5px 0 var(--ms)!important}
html[data-hqmf] .rdb{box-shadow:5px 5px 0 var(--mp)!important}
html[data-hqmf] .rwbar{background:#fff!important;border:1.5px solid var(--mk);height:7px!important}
html[data-hqmf] .rwbar i{background:var(--my)!important;border-radius:0!important}
html[data-hqmf] .dly{background:var(--mk)!important;color:#fff!important;border:2px solid var(--mk)!important;border-radius:14px!important;box-shadow:6px 6px 0 var(--mp)!important}
html[data-hqmf] .dly .dp{background:var(--my)!important;color:var(--mk)!important;border:2px solid #fff}
html[data-hqmf] .bags{gap:18px!important}
html[data-hqmf] .bagc{position:relative!important;background:#fff!important;border:2px solid var(--mk)!important;border-radius:16px!important;box-shadow:6px 6px 0 var(--q,var(--mp))!important}
html[data-hqmf] .bags>.bagc:nth-child(3n+2){--q:var(--ms)}
html[data-hqmf] .bags>.bagc:nth-child(3n){--q:var(--my)}
html[data-hqmf] .bagc::before{display:none!important}
html[data-hqmf] .bagc .ic{display:grid!important;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--q,var(--mp))!important;border:2px solid var(--mk);color:var(--mk)!important;transform:translate(-3px,-3px)}
html[data-hqmf] .bagc .ic svg{width:28px;height:28px;color:var(--mk)!important}
html[data-hqmf] .bagc .bn{color:var(--mk)!important}
html[data-hqmf] .bagc::after{content:'';position:absolute;top:10px;left:10px;width:20px;height:20px;background:var(--mk);opacity:.85;pointer-events:none;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linejoin='round'%3E%3Cpath d='M4 25L15 5l11 20z'/%3E%3Cpath d='M10 25l5-9 5 9'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linejoin='round'%3E%3Cpath d='M4 25L15 5l11 20z'/%3E%3Cpath d='M10 25l5-9 5 9'/%3E%3C/svg%3E") center/contain no-repeat}
html[data-hqmf] .bags>.bagc:nth-child(3n+2)::after{width:30px;height:9px;top:14px;-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 12' fill='none' stroke='black' stroke-width='2.2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M2 10l6-8 6 8 6-8 6 8 6-8 6 8'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 12' fill='none' stroke='black' stroke-width='2.2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M2 10l6-8 6 8 6-8 6 8 6-8 6 8'/%3E%3C/svg%3E")}
html[data-hqmf] .bags>.bagc:nth-child(3n)::after{width:18px;height:18px;-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M12 3v18M3 12h18'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M12 3v18M3 12h18'/%3E%3C/svg%3E")}
html[data-hqmf] .bags>.bagc:nth-child(4n)::after{width:24px;height:16px;-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'%3E%3Cg%3E%3Ccircle cx='4' cy='4' r='2'/%3E%3Ccircle cx='15' cy='4' r='2'/%3E%3Ccircle cx='26' cy='4' r='2'/%3E%3Ccircle cx='4' cy='15' r='2'/%3E%3Ccircle cx='15' cy='15' r='2'/%3E%3Ccircle cx='26' cy='15' r='2'/%3E%3C/g%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'%3E%3Cg%3E%3Ccircle cx='4' cy='4' r='2'/%3E%3Ccircle cx='15' cy='4' r='2'/%3E%3Ccircle cx='26' cy='4' r='2'/%3E%3Ccircle cx='4' cy='15' r='2'/%3E%3Ccircle cx='15' cy='15' r='2'/%3E%3Ccircle cx='26' cy='15' r='2'/%3E%3C/g%3E%3C/svg%3E")}
html[data-hqmf] .pri,html[data-hqmf] button.pri{background:var(--mk)!important;color:#fff!important;border:0!important;border-radius:12px!important;box-shadow:4px 4px 0 var(--my)!important}
html[data-hqmf] .bar .x,html[data-hqmf] .x{background:#fff!important;border:2px solid var(--mk)!important}
html[data-hqmf] .plnx{background:#fff!important;border:2px solid var(--mk)!important;color:var(--mk)!important;box-shadow:3px 3px 0 var(--my)!important}
html[data-hqmf] .plq{background:#fff!important;border:2px solid var(--mk)!important;box-shadow:5px 5px 0 var(--ms)}
html[data-hqmf] .plq.ad{box-shadow:5px 5px 0 var(--mp)}
html[data-hqmf] .plk{background:var(--my)!important;color:var(--mk)!important}
.hqm.mf{background:#fff;position:relative}
.hqm.mf .a{background:#f7c548;height:9px;width:62%}
.hqm.mf .c i{background:#fff;border:1.5px solid #1d1d1f;height:20px;border-radius:5px;box-shadow:3px 3px 0 var(--q)}
.hqm.mf .c i:nth-child(1){--q:#f4878f}.hqm.mf .c i:nth-child(2){--q:#5fc4dc}
.hqm.mf .d{background:#1d1d1f;height:14px;flex:none;box-shadow:3px 3px 0 #f4878f}
.hqm.mf .e{background:#1d1d1f;height:7px}
.hqm.mf .g1{position:absolute;top:3px;left:4px;width:0;height:0;border:5px solid transparent;border-bottom:8px solid #5fc4dc;border-top:0}
.hqm.mf .g2{position:absolute;bottom:22%;right:4px;width:8px;height:8px;border-radius:50%;background:#f4878f}
/* ===== تصميم «شرائط»: خلفيةٌ فحميّة، وشرائطُ بيضاء عريضة مائلة، ولونٌ مرجانيّ كالكرسيّ الأحمر، ولمسةٌ ذهبيّة وخضراء ===== */
html[data-hqst]{--sb:#2e2f31;--sc:#ef5a43;--sg:#c9a24a;--sv:#5f8f3e;--sw:#f4f1ea}
html[data-hqst],html[data-hqst] body{overflow-x:clip}
html[data-hqst] .home{position:relative}
html[data-hqst] .home:before{content:'';position:absolute;top:0;inset-inline:-18px;height:250px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='390' height='250' viewBox='0 0 390 250' fill='none' stroke-linecap='round'%3E%3Cpath d='M-24 74L118-24' stroke='%23f4f1ea' stroke-width='16'/%3E%3Cpath d='M-12 126L196-14' stroke='%23f4f1ea' stroke-width='3'/%3E%3Cpath d='M246-12L404 98' stroke='%23ef5a43' stroke-width='4'/%3E%3Cpath d='M322-14L404 46' stroke='%23f4f1ea' stroke-width='24'/%3E%3Cpath d='M374 70L350 262' stroke='%23f4f1ea' stroke-width='2.5'/%3E%3Cpath d='M-14 196L44 258' stroke='%23f4f1ea' stroke-width='10'/%3E%3Cpath d='M18 156L52 132' stroke='%23c9a24a' stroke-width='6'/%3E%3Cpath d='M300 258L404 186' stroke='%23f4f1ea' stroke-width='3'/%3E%3Cpath d='M150 24L180 8' stroke='%23f4f1ea' stroke-width='5'/%3E%3Cpath d='M206 -6L232 30' stroke='%23f4f1ea' stroke-width='1.8'/%3E%3Cpath d='M392 232L364 262' stroke='%23f4f1ea' stroke-width='7'/%3E%3C/svg%3E") top center/390px 250px no-repeat;z-index:0;pointer-events:none}
html[data-hqst] .home>*{position:relative;z-index:1}
html[data-hqst] .home .orn2{display:none!important}
html[data-hqst] .home .hd h1{color:var(--sw)!important}

html[data-hqst] .home .hlk{background:none!important;padding:2px 2px 4px!important}
html[data-hqst] .home .tag{color:#d9d4ca!important}
html[data-hqst] .home .hlk{color:#e6e1d7!important;border-bottom:1.5px solid var(--sc)!important}
html[data-hqst] .hqcb{background:var(--sc)!important;border:0!important;color:#fff!important}
html[data-hqst] .rwh,html[data-hqst] .rdb{background:#3a3b3e!important;border:0!important;border:1.5px solid #55575b!important;border-radius:6px!important}
html[data-hqst] .rdb{border-color:var(--sg)!important}
html[data-hqst] .rwbar{background:#55575b!important}
html[data-hqst] .rwbar i{background:var(--sc)!important}
html[data-hqst] .dly{background:var(--sc)!important;color:#fff!important;border:0!important;border-radius:6px!important}
html[data-hqst] .dly .dp{background:var(--sb)!important;color:#fff!important}
html[data-hqst] .bagc{position:relative!important;overflow:hidden!important;background:#3a3b3e!important;border:0!important;border-radius:6px!important;box-shadow:none!important}



html[data-hqst] .bagc::before,html[data-hqst] .bagc::after{display:block!important;content:''!important;position:absolute!important;margin:0!important;-webkit-mask:none!important;mask:none!important;pointer-events:none;z-index:0;border-radius:3px;background:var(--sw)!important;width:var(--w,8px)!important;height:var(--h,120px)!important;top:var(--t,-30px)!important;bottom:auto!important;inset-inline:var(--s,auto) var(--e,14px)!important;transform:rotate(var(--r,28deg));opacity:var(--o,.85);box-shadow:none!important;border:0!important}html[data-hqst] .bagc::after{--w:var(--w2,0px);--h:var(--h2,60px);--t:var(--t2,auto);--s:var(--s2,auto);--e:var(--e2,auto);--r:var(--r2,0deg);--o:var(--o2,.85)}html[data-hqst] .bagc::after{top:var(--t2,auto)!important;bottom:var(--b2,auto)!important}html[data-hqst] .bags>.bagc:nth-child(6n+1){--w:14px;--h:96px;--t:-34px;--e:10px;--r:34deg;--w2:3px;--h2:70px;--t2:auto;--b2:-18px;--s2:22px;--r2:-52deg}html[data-hqst] .bags>.bagc:nth-child(6n+2){--w:3px;--h:150px;--t:-20px;--e:auto;--s:20px;--r:-18deg;--o:.7;--w2:20px;--h2:44px;--b2:-14px;--e2:-6px;--r2:62deg;--o2:.9}html[data-hqst] .bags>.bagc:nth-child(6n+3){--w:6px;--h:60px;--t:-12px;--e:34px;--r:72deg;--w2:2px;--h2:110px;--b2:-30px;--s2:8px;--r2:24deg;--o2:.6}html[data-hqst] .bags>.bagc:nth-child(6n+4){--w:24px;--h:72px;--t:-38px;--e:auto;--s:-8px;--r:-38deg}html[data-hqst] .bags>.bagc:nth-child(6n+5){--w:2px;--h:96px;--t:-24px;--e:16px;--r:12deg;--o:.65;--w2:9px;--h2:84px;--b2:-40px;--s2:-4px;--r2:-66deg}html[data-hqst] .bags>.bagc:nth-child(6n){--w:11px;--h:54px;--t:auto;--e:auto;--s:12px;--r:58deg;--w2:4px;--h2:58px;--t2:-20px;--e2:22px;--r2:-30deg;--o2:.75}html[data-hqst] .bags>.bagc:nth-child(6n)::before{top:auto!important;bottom:-22px!important}html[data-hqst] .bags>.bagc:nth-child(4n+2)::after{background:var(--sc)!important}html[data-hqst] .bags>.bagc:nth-child(5n+4)::before{background:var(--sg)!important}html[data-hqst] .bagc>*{position:relative;z-index:1}
html[data-hqst] .bagc .ic{display:grid!important;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--q,var(--sc))!important;color:#fff!important}
html[data-hqst] .bags>.bagc:nth-child(5n+3){--q:var(--sg)}
html[data-hqst] .bags>.bagc:nth-child(7n+5){--q:var(--sv)}
html[data-hqst] .bagc .ic svg{width:28px;height:28px;color:#fff!important}
html[data-hqst] .bagc .bn{color:var(--sw)!important}

html[data-hqst] .pri,html[data-hqst] button.pri{background:var(--sc)!important;color:#fff!important;border:0!important;border-radius:6px!important}
html[data-hqst] .plnx{background:#3a3b3e!important;border:2px solid var(--sc)!important;color:#fff!important}
html[data-hqst] .plq{background:#3a3b3e!important;border:1.5px solid var(--sc)!important}
html[data-hqst] .plk{background:var(--sc)!important;color:#fff!important}
.hqm.st{background:#2e2f31;position:relative;overflow:hidden}
.hqm.st .l1,.hqm.st .l2{position:absolute;width:5px;height:70%;background:#f4f1ea;top:-8%;left:30%;transform:rotate(30deg)}
.hqm.st .l2{left:70%;transform:rotate(-26deg)}
.hqm.st>i:not(.l1):not(.l2),.hqm.st>span{position:relative}
.hqm.st .a{background:#f4f1ea;height:7px;width:55%}
.hqm.st .c i{background:#3a3b3e;border:1px solid #6a6c70;height:20px;border-radius:3px}
.hqm.st .d{background:#ef5a43;height:14px;flex:none}
.hqm.st .e{background:#ef5a43;height:7px}
.hqg2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:6px}
.hqo2{position:relative;display:flex;flex-direction:column;gap:8px;padding:10px 10px 14px;border-radius:20px;border:1.5px solid var(--k-e2d8c4);background:var(--k-fbf7ee);color:var(--k-2a241c);text-align:center}
.hqo2 .hqm{aspect-ratio:3/4.4;padding:10px 9px;gap:6px}
.hqo2 .nm{font:700 19px "Amiri",serif}
.hqo2 small{font-size:13px;line-height:1.6;color:var(--k-7a6e5c)}
.hqo2.on{border-color:var(--ac);box-shadow:0 0 0 3px rgba(var(--acr),.22)}
.hqo2.on:after{content:'✓';position:absolute;top:-9px;inset-inline-start:-7px;width:24px;height:24px;border-radius:50%;background:var(--ac);color:#fff;font:700 13px/24px sans-serif;text-align:center}
.hqm.fl{background:#e4f5f9}
.hqm.fl .fhb{display:flex;align-items:center;justify-content:center;margin:-10px -9px 2px;height:30%;flex:none;background:#74cfdd;border-radius:0 0 12px 12px}
.hqm.fl .fhb .a{background:#fff;width:60%;height:7px;margin:0}
.hqm.fl .c i{background:#fff;border:0;height:22px;border-radius:6px;position:relative}
.hqm.fl .c i:after{content:'';position:absolute;top:5px;left:50%;width:10px;height:10px;margin-left:-5px;border-radius:3px;background:var(--q)}
.hqm.fl .o{--q:#f0643a}.hqm.fl .s{--q:#5ec6d8}.hqm.fl .y{--q:#f6c454}
.hqm.fl .d{background:#36424e;height:14px;flex:none}
.hqm.fl .e{background:#f0643a;height:7px}
.hqrst{margin:22px auto 0;color:var(--ac);font-size:15px;border-bottom:1px solid rgba(var(--acr),.3);padding:4px 2px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.6-1-2.7 0-1 .8-1.6 1.9-1.6h2.1a3.7 3.7 0 0 0 3.7-3.8C20.5 6.8 16.7 3.5 12 3.5z"/><circle cx="7.6" cy="11.5" r="1.1"/><circle cx="10" cy="7.6" r="1.1"/><circle cx="14.6" cy="7.6" r="1.1"/></svg>';
const H0=home;
home=function(){const r=H0.apply(this,arguments);const h=document.querySelector('#app .home');
 if(h&&!h.querySelector('.hqcb'))h.insertAdjacentHTML('afterbegin',`<button class="hqcb" data-colors aria-label="ألوان التطبيق">${ICON}</button>`);return r};
window.home=home;
/* بطاقة اللوحة: صورة مصغّرة للرئيسيّة بألوانها */
function mini(x){const o=T.vars(x).out;
 return `<span class="hqm" aria-hidden="true" style="--mp:${o['f5efe3']};--mi:${o['2a241c']};--ma:${o['8b5e3c']};--mc:${o['fffaf2']};--mr:${o['e2d8c4']};--mu:${o['7a6e5c']}"><i class="a"></i><i class="b"></i><span class="c"><i></i><i></i></span><i class="d"></i><span class="c"><i></i><i></i></span><i class="e"></i></span>`}
function own(){const c=T.get();return c.id==='own'?c:T.base(c)}
const ownCard=c=>`<button class="hqo on" data-thm="own" role="radio" aria-checked="true">${mini(c)}<span>ألواني</span></button>`;
function page(keep){try{stop()}catch(e){}try{setAc(null)}catch(e){}
 const c=T.get(),y=scrollY;
 const desc={asl:'ألوان الورق والحبر كما بدأ التطبيق.',zahi:'سماويّ وبرتقاليّ وأصفر، بتصميمٍ أبسط وبطاقاتٍ بيضاء.',rusum:'خطوطٌ سوداء مرسومة، وأشكالٌ ملوّنة بالوردي والسماوي والأصفر.',sharait:'خلفيةٌ فحميّة، وشرائطُ بيضاء مائلة، ولونٌ مرجانيّ.'};
 document.getElementById('app').innerHTML=`<section class="scr open pop hqc"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button></div>
 <h2 class="bn">ألوان التطبيق</h2><p class="hqs">اختر شكل التطبيق. يُحفظ اختيارك على هذا الجهاز.</p>
 <div class="hqg2" role="radiogroup" aria-label="شكل التطبيق">${T.LIST.map(x=>`<button class="hqo2${c.id===x.id?' on':''}" data-thm="${x.id}" role="radio" aria-checked="${c.id===x.id}">${x.flat?flatMini():x.mf?mfMini():x.st?stMini():mini(x)}<span class="nm">${x.n}</span><small>${desc[x.id]||''}</small></button>`).join('')}</div></section>`;
 scrollTo(0,keep?y:0)}
function stMini(){return `<span class="hqm st" aria-hidden="true"><i class="l1"></i><i class="l2"></i><i class="a"></i><span class="c"><i></i><i></i></span><i class="d"></i><span class="c"><i></i><i></i></span><span class="c"><i></i><i></i></span><i class="e"></i></span>`}
function mfMini(){return `<span class="hqm mf" aria-hidden="true"><i class="g1"></i><i class="g2"></i><i class="a"></i><span class="c"><i></i><i></i></span><i class="d"></i><span class="c"><i></i><i></i></span><span class="c"><i></i><i></i></span><i class="e"></i></span>`}
function flatMini(){return `<span class="hqm fl" aria-hidden="true"><span class="fhb"><i class="a"></i></span><span class="c"><i class="o"></i><i class="s"></i></span><i class="d"></i><span class="c"><i class="y"></i><i class="o"></i></span><span class="c"><i class="s"></i><i class="y"></i></span><i class="e"></i></span>`}
window.COLORS={page};
document.addEventListener('click',e=>{
 if(e.target.closest('[data-colors]')){page();return}
 if(e.target.closest('[data-hqreset]')){T.set({id:'asl'});T.setBg('none');page(1);return}
 const g=e.target.closest('[data-hqbgsel]');if(g){T.setBg(g.dataset.hqbgsel);page(1);return}
 const b=e.target.closest('[data-thm]');if(!b)return;
 const id=b.dataset.thm;if(id==='own')return;
 T.set({id});page(1)});
document.addEventListener('input',e=>{const k=e.target.closest&&e.target.closest('[data-hqk]');if(!k)return;
 const v={};document.querySelectorAll('[data-hqk]').forEach(x=>v[x.dataset.hqk]=x.value);
 const o={id:'own',p:v.p,i:v.i,a:v.a};T.set(o);
 /* تحديثٌ في مكانه، كي لا تُغلق نافذة اختيار اللون */
 const g=document.querySelector('.hqc .hqg');if(!g)return;
 g.querySelectorAll('.hqo').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-checked','false')});
 let m=g.querySelector('[data-thm="own"]');
 if(!m){g.insertAdjacentHTML('beforeend',ownCard(o));}else{m.outerHTML=ownCard(o)}
 const f=T.fixed(),n=document.querySelectorAll('.hqc .hqn');if(n[0])n[0].hidden=!(f&1);if(n[1])n[1].hidden=!(f&2);
 const h=document.querySelector('.hqc .hqh small');if(h)h.textContent='ألواني';
 const sec=document.querySelector('.hqc');if(sec&&!sec.querySelector('.hqrst'))sec.insertAdjacentHTML('beforeend','<button class="hqrst" data-hqreset>رجوع إلى المظهر الأصلي</button>')});
if(document.querySelector('#app .home'))home();
})();

;
/* ==== js/feat/071-hqnav.js ==== */
/*HQNAV*/(function(){
/* ١) تنبيهٌ لطيف بأنّ في الشاشة تتمّة للأسفل.  ٢) دليلٌ قصير لكلّ حقيبة عند أوّل فتحٍ لها، ويُعاد بزرّ «؟». */
if(typeof bag!=='function'||typeof BAGS==='undefined')return;
const css=`@supports not selector(::-webkit-scrollbar){html{scrollbar-color:rgba(var(--k-acr),.75) rgba(var(--k-acr),.12)}}
::-webkit-scrollbar{width:12px;height:7px}
::-webkit-scrollbar-track{background:rgba(var(--k-acr),.10);border-radius:12px}
::-webkit-scrollbar-thumb{background:rgba(var(--k-acr),.72);border-radius:12px;border:2px solid transparent;background-clip:padding-box;min-height:48px}
::-webkit-scrollbar-thumb:active{background:rgba(var(--k-acr),.9);background-clip:padding-box}
.hqmore{position:fixed;left:50%;bottom:max(18px,env(safe-area-inset-bottom));z-index:30;margin-left:-17px;pointer-events:none;opacity:0;transform:translateY(10px);transition:opacity .3s,transform .3s}
.hqmore.on{opacity:1;transform:none}
.hqmore button{pointer-events:auto;width:34px;height:34px;padding:0;border-radius:50%;display:grid;place-items:center;background:rgba(var(--k-paperr),.9);border:1px solid rgba(var(--k-acr),.4);color:rgb(var(--k-acr));box-shadow:0 2px 10px rgba(var(--k-inkr),.14)}
.hqmore.on button{animation:hqb 1.4s ease-in-out infinite}
.hqmore svg{width:18px;height:18px}
@keyframes hqb{0%,100%{transform:translateY(0);box-shadow:0 0 0 0 rgba(var(--k-acr),.35)}50%{transform:translateY(4px);box-shadow:0 0 0 8px rgba(var(--k-acr),0)}}
.hqq{width:40px;height:40px;border-radius:50%;border:1px solid var(--k-e2d8c4);background:var(--k-fbf7ee);color:var(--ac);font:700 19px/1 "Noto Naskh Arabic",serif;display:grid;place-items:center;margin-inline-start:auto}
.bar .hqq+.hic{margin-inline-start:8px}
.hqgd{position:fixed;inset:0;z-index:60;display:flex;align-items:flex-end;justify-content:center;background:rgba(var(--k-inkr),.38);opacity:0;transition:opacity .25s}
.hqgd.on{opacity:1}
.hqgd>div{width:min(520px,100%);max-height:88dvh;overflow:auto;background:var(--k-f5efe3);color:var(--k-2a241c);border-radius:26px 26px 0 0;padding:22px 20px max(20px,env(safe-area-inset-bottom));box-shadow:0 -10px 30px rgba(var(--k-inkr),.18);transform:translateY(30px);transition:transform .3s}
.hqgd.on>div{transform:none}
.hqgd .hd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px}
.hqgd h3{margin:0;font:700 22px/1.4 "Amiri",serif}
.hqgd .cl{width:36px;height:36px;border-radius:50%;color:var(--k-7a6e5c);font-size:18px}
.hqgd p.s{margin:0 0 14px;color:var(--k-7a6e5c);font-size:14px}
.hqgd ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.hqgd li{display:flex;gap:12px;align-items:flex-start;background:var(--k-fffaf2);border:1px solid var(--k-e2d8c4);border-radius:16px;padding:12px 14px;font-size:15.5px;line-height:1.75}
.hqgd li i{flex:0 0 34px;height:34px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:17px;background:rgba(var(--acr),.12);color:var(--ac)}
.hqgd .ok{display:block;width:100%;margin-top:16px;padding:13px;border-radius:16px;background:var(--ac);color:var(--k-fffaf2);font:700 17px "Noto Naskh Arabic",serif}
.hqgd .nt{text-align:center;margin:10px 0 0;font-size:13px;color:var(--k-7a6e5c)}
@media (prefers-reduced-motion:reduce){.hqmore.on button{animation:none}.hqgd,.hqgd>div,.hqmore{transition:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const $app=()=>document.getElementById('app');
const dlg=()=>[...document.querySelectorAll('[role=dialog]')].some(d=>d.offsetParent!==null||getComputedStyle(d).position==='fixed');

/* ===== ١) «في الأسفل المزيد» ===== */
const more=document.createElement('div');more.className='hqmore';more.setAttribute('aria-hidden','true');
more.innerHTML='<button type="button" tabindex="-1" aria-label="في الأسفل المزيد"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg></button>';
document.body.appendChild(more);
let used=false,tm=0;
const left=()=>{const se=document.scrollingElement;return se.scrollHeight-(scrollY+innerHeight)};
function check(){const show=!used&&!dlg()&&!document.querySelector('.hqgd')&&left()>90&&scrollY<40;more.classList.toggle('on',show)}
more.querySelector('button').addEventListener('click',()=>{used=true;check();scrollBy({top:Math.round(innerHeight*.6),behavior:'smooth'})});
addEventListener('scroll',()=>{if(scrollY>40||left()<40){used=true}check()},{passive:true});
addEventListener('resize',check);
const later=()=>{clearTimeout(tm);more.classList.remove('on');tm=setTimeout(check,900)};
new MutationObserver(()=>{used=false;later()}).observe($app(),{childList:true});
new MutationObserver(later).observe(document.body,{childList:true});
later();

/* ===== ٢) دليل كلّ حقيبة ===== */
const GK='hqGuide';
const seen=()=>{try{return JSON.parse(localStorage.getItem(GK)||'{}')}catch(e){return{}}};
const mark=id=>{try{const o=seen();o[id]=1;localStorage.setItem(GK,JSON.stringify(o))}catch(e){}};
const UP='↑',LR='⇄',X='✕',TAP='👆',DOWN='↓',LOCK='🔒';
const back=['›','للرجوع إلى الرئيسيّة اضغط › في الأعلى.'];
function steps(b){const id=b.id,k=b.kind||'';
 if(id==='bs')return{s:'السيرة محطّةً بعد محطّة، بالترتيب.',l:[[TAP,'اختر محطّة لتبدأ قصّتها، من مكّة إلى الحديبية.'],['١','كلّ قصّة أجزاءٌ مرقّمة، وفي أعلاها رقم الجزء الذي أنت فيه.'],[LR,'داخل القصّة: اسحب يمينًا للبطاقة التالية، ويسارًا للرجوع.'],[X,'للخروج من القصّة اضغط ✕ أو «رجوع إلى الحقيبة»، ويُحفظ مكانك.'],[DOWN,'انزل في هذه الصفحة لترى كلّ المحطّات.'],['›','زرّ الرجوع في الأعلى يعيدك إلى «مع النبي ﷺ».']]};
 if(k==='prizes')return{s:'أعمالٌ يسيرة… وجوائزها عظيمة.',l:[[TAP,'اضغط أيّ عمل لترى دليله وجائزته.'],['⇅','رتّب القائمة «حسب الجائزة» أو «حسب الوقت».'],[DOWN,'انزل للأسفل لترى بقيّة الأعمال.'],back]};
 if(k==='mix')return{s:'أسئلةٌ من السور التي تختارها.',l:[[TAP,'اختر السور التي تريدها، أو ألغِ اختيار ما لا تريده.'],[DOWN,'انزل للأسفل، ثم اضغط «ابدأ بالسور المختارة».'],[UP,'في الأسئلة: اسحب للأعلى للبطاقة التالية، وللأسفل للرجوع.'],[X,'للخروج من الأسئلة اضغط ✕ في الأعلى.']]};
 if(k==='random')return{s:'وقفةٌ قصيرة مع آيةٍ أو حديث.',l:[[TAP,'اقرأ، وخمّن الجواب بالضغط على اختيارك.'],[UP,'اسحب للأعلى لتكمل الوقفة.'],[X,'للخروج اضغط ✕ في الأعلى.']]};
 if(k==='puzzle')return{s:'ألعابٌ من زادك… لتبقى معك.',l:[[TAP,'اختر لعبة. تحت اسم كلّ لعبة طريقتُها.'],[TAP,'«الأسئلة من»: اختر حقيبةً واحدة لتلعب بما فيها، أو كلّ الحقائب.'],back]};
 if(id==='b15')return{s:'سورٌ تقرؤها وتحفظها.',l:[[TAP,'اختر «قراءة» أو «حفظ» من الأعلى، ثم اضغط السورة.'],[UP,'في القراءة اسحب للأعلى صفحةً بعد صفحة، واضغط الكلمة المنقّط تحتها لمعناها.'],[TAP,'في الحفظ مقطعٌ صغير كلّ يوم، وتعود إليك المراجعة في وقتها.'],[X,'داخل القراءة اضغط ✕ للخروج.'],back]};
 const L=[];
 L.push([TAP,'اختر عنوانًا لتبدأ.']);
 L.push([UP,'داخل العنوان: اسحب للأعلى للبطاقة التالية، وللأسفل للرجوع.']);
 if(id!=='b7')L.push([TAP,'في بعض البطاقات سؤال أو ترتيب: اضغط اختيارك لترى الجواب.']);/* طمأنينة بلا أسئلة */
 L.push([X,'للخروج اضغط ✕ في الأعلى، ويُحفظ ما أتممته.']);
 if(id==='b7')L.splice(1,0,['📿','في آخر الصفحة مسبحة: اضغط لتسبّح، واختر العدد من الزرّ تحت الرقم.']);if(id==='b7')L.splice(1,0,['🗺','في الأذكار خريطة: اضغط أيّ ذكر فيها لتنتقل إليه مباشرة.']);if(id==='b7')L.splice(2,0,[TAP,'اضغط في أيّ مكان على بطاقة الذكر لتعدّ، وبعد آخر مرّة تنتقل وحدها إلى الذكر التالي. أيقونة الكتاب فيها المصدر.']);if(id==='b7')L.splice(3,0,['⚙','أيقونة الحقيبة في الأعلى فيها الإعدادات: طريقة عرض الأذكار، والصحيح أو الصحيح + المختلف فيه، وترتيب أذكار الصباح والمساء كما تحبّ، وتصميم البطاقات (ملوّن أو هادئ).']);
 if(id==='b11')L.splice(3,0,['🎙','في بعض البطاقات زرّ «جرّب بصوتك» لتتدرّب بصوتك.']);
 return{s:'كيف تتنقّل فيها؟',l:L}}
function guide(i,first){const b=BAGS[i];if(!b)return;close(true);
 const g=steps(b);const el=document.createElement('div');el.className='hqgd';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','دليل الحقيبة');
 el.innerHTML=`<div><div class="hd"><h3>${b.name}</h3><button class="cl" data-hqgx aria-label="إغلاق">✕</button></div><p class="s">${g.s}</p>
 <ol>${g.l.map(([ic,t])=>`<li><i aria-hidden="true">${ic}</i><span>${t}</span></li>`).join('')}</ol>
 <button class="ok" data-hqgx>فهمت</button>${first?'<p class="nt">تجد هذا الدليل متى شئت بزرّ «؟» في أعلى الحقيبة.</p>':''}</div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));mark(b.id);
}
function close(now){document.querySelectorAll('.hqgd').forEach(e=>{if(now)e.remove();else{e.classList.remove('on');setTimeout(()=>e.remove(),250)}})}
let cur=-1;
function addQ(i){const bar=document.querySelector('#app .bar');if(!bar||bar.querySelector('.hqq'))return;
 const x=bar.querySelector('.x');const q=document.createElement('button');q.className='hqq';q.dataset.hqg=i;q.setAttribute('aria-label','كيف تتنقّل في هذه الحقيبة؟');q.textContent='؟';
 if(x)x.after(q);else bar.prepend(q)}
const B0=bag;
bag=function(i){close(true);const r=B0.apply(this,arguments);cur=i;
 setTimeout(()=>{addQ(i);const b=BAGS[i];if(b&&!seen()[b.id])guide(i,true)},350);return r};
window.bag=bag;
document.addEventListener('click',e=>{
 const q=e.target.closest('[data-hqg]');if(q){guide(+q.dataset.hqg,false);return}
 if(e.target.closest('[data-hqgx]')||e.target.classList.contains('hqgd')){close();check()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.hqgd'))close()});
/* «؟» يبقى في الحقيبة بعد الرجوع إليها من عنوان */
new MutationObserver(()=>{if(cur>=0&&document.querySelector('#app .bar [data-home],#app .bar [data-nabi]')&&!document.querySelector('#app .home,#app .nbs'))setTimeout(()=>{if(!document.querySelector('#app .home,#app .nbs'))addQ(cur)},0);if(document.querySelector('#app .home,#app .nbs'))cur=-1}).observe($app(),{childList:true});
})();

;
/* ==== js/feat/072-seerah-gloss.js ==== */
/*SEERAH-GLOSS*/(function(){
/* قصص «على خُطاه»: سهمان ظاهران للتنقّل بين البطاقات، ومعاني الكلمات الصعبة تحت خطٍّ منقّط.
   المعاني بصياغةٍ مبسّطة للقرّاء الصغار، بالمعنى الذي جاءت به الكلمة في القصّة. */
const SG={"hj":[["عياش بن أبي ربيعة","عَيّاشُ بنُ أبي رَبيعة","صحابيّ هاجر مع عمر، فخدعه أخواه لأمّه أبو جهل والحارث وأعاداه إلى مكّة أسيرًا.","person"],["عبد الله بن أريقط","عبدُ الله بنُ أُرَيْقِط","دليلٌ خبير بالطرق لم يكن مسلمًا، استأجره النبيّ ﷺ وأبو بكر ليقودهما إلى المدينة.","person"],["الوليد بن الوليد","الوَليدُ بنُ الوَليد","صحابيّ من قريش، أخو خالد بن الوليد، دخل مكّة سرًّا فحرّر عيّاشًا وهشامًا.","person"],["بني عمرو بن عوف","بنو عَمْرِو بنِ عَوْف","عشيرةٌ من الأوس تسكن قباء، نزل النبيّ ﷺ عندهم أوّل وصوله.","group"],["بني سالم بن عوف","بنو سالِمِ بنِ عَوْف","عشيرةٌ من الخزرج، صلّى النبيّ ﷺ فيهم أوّل جمعةٍ بعد هجرته.","group"],["عامر بن فهيرة","عامِرُ بنُ فُهَيْرة","مولى أبي بكر، كان يرعى الغنم قرب الغار ويسقيهما لبنها، ثم رافقهما في الطريق.","person"],["عثمان بن طلحة","عُثمانُ بنُ طَلْحة","رجلٌ من قريش يحمل مفتاح الكعبة، لم يكن قد أسلم بعد، رافق أمّ سلمة حتى قباء.","person"],["هشام بن العاص","هِشامُ بنُ العاص","صحابيّ تواعد مع عمر وعيّاش على الهجرة، فحبسه قومه في مكّة.","person"],["أسعد بن زرارة","أسعدُ بنُ زُرارة","صحابيّ من بني النجّار، من أوائل من أسلم من أهل يثرب.","person"],["بنو عبد مناف","بنو عَبْدِ مَناف","عشيرة النبيّ ﷺ من قريش، ومنها بنو هاشم أهله الأقربون.","group"],["بيعة العقبة","بَيْعةُ العَقَبة","عهدٌ أعطاه رجالٌ من أهل يثرب للنبيّ ﷺ عند العقبة قرب مِنى أن ينصروه.","event"],["أمية بن خلف","أُمَيّةُ بنُ خَلَف","زعيمٌ من قريش شديد العداوة للإسلام، كان يعذّب بلالًا حين أسلم.","person"],["دار الندوة","دارُ النَّدْوة","دارٌ في مكّة يجتمع فيها زعماء قريش للتشاور في أمورهم الكبيرة.","place"],["بني النجار","بنو النَّجّار","عشيرةٌ من الخزرج، منها أمّ عبد المطّلب جدّ النبيّ ﷺ، فلذلك هم أخواله.","group"],["أبو بريدة","أبو بُرَيْدة","سيّدُ قومه، خرج يطلب جائزة قريش، فأسلم مع سبعين من قومه وجعل عمامته راية.","person"],["بالأزلام","الأَزْلام","سهامٌ كُتب عليها «افعل» و«لا تفعل» يستشيرونها في الجاهليّة"],["أبو سلمة","أبو سَلَمة","صحابيّ من السابقين إلى الإسلام، زوج أمّ سلمة، ومن أوّل من هاجر إلى المدينة.","person"],["بني مدلج","بنو مُدْلِج","قبيلةٌ عربيّة تسكن قرب رابغ على طريق الساحل، ومنها سراقة بن مالك.","group"],["أبو أيوب","أبو أيّوبَ الأنصاريّ","صحابيّ من بني النجّار، نزل النبيّ ﷺ في بيته حين وصل المدينة.","person"],["راحلتين","الرّاحِلة","الناقة القويّة التي تصلح للركوب والسفر الطويل"],["يرصدونه","رَصَدَ","يراقبونه وينتظرون خروجه"],["فاستقسم","اسْتَقْسَمَ","سحب سهمًا من الأزلام ليعرف أيفعل الأمر أم يتركه"],["متقلّدين","تَقَلَّدَ","معلّقين سيوفهم على أكتافهم"],["غار ثور","غارُ ثَوْر","كهفٌ صغير في قمّة جبل ثور جنوب مكّة، اختبأ فيه النبيّ ﷺ وأبو بكر ثلاث ليال.","place"],["أم معبد","أُمُّ مَعْبَد","امرأةٌ من قبيلة خُزاعة، مرّ النبيّ ﷺ بخيمتها فبارك الله في شاتها الهزيلة.","person"],["أم سلمة","أُمُّ سَلَمة","صحابيّة صبرت على فراق زوجها وابنها حتى هاجرت، وصارت بعدُ من أمّهات المؤمنين.","person"],["أبو جهل","أبو جَهْل","من أشدّ زعماء قريش عداوةً للنبيّ ﷺ وأذًى للمسلمين.","person"],["الأنصار","الأَنْصار","المسلمون من أهل يثرب، من الأوس والخزرج، سُمّوا أنصارًا لأنّهم نصروا النبيّ ﷺ.","group"],["نطاقها","النِّطاق","حزامٌ من قماش تشدّه المرأة على وسطها"],["مأمورة","مَأْمورة","تسير بأمر الله، وهو الذي يختار لها أين تقف"],["فيثبوا","وَثَبَ","يقفزوا عليه ويهجموا فجأة"],["الدليل","الدَّليل","رجلٌ يعرف الطرق جيّدًا ويرشد المسافرين فيها"],["السراب","السَّراب","ما يُرى في الحرّ من بعيد كأنّه ماءٌ يلمع"],["أوثقاه","أَوْثَقَ","ربطاه بالحبال ربطًا محكمًا"],["بردائه","الرِّداء","ثوبٌ يُلبس على الكتفين فوق الثياب"],["الزبير","الزُّبَيْرُ بنُ العَوّام","صحابيّ، ابن عمّة النبيّ ﷺ، لقيه عائدًا بتجارةٍ من الشام فكساه ثيابًا بيضاء.","person"],["الخزرج","الخَزْرَج","القبيلة الكبيرة الثانية في يثرب مع الأوس، ومنها كثيرٌ من الأنصار الذين نصروا النبيّ ﷺ.","group"],["الجحفة","الجُحْفة","قريةٌ بين مكّة والمدينة قرب الساحل، دعا النبيّ ﷺ أن تنتقل حمّى المدينة إليها.","place"],["البُرد","البُرْد","ثوبٌ مخطّط يلتفّ به الإنسان ويتغطّى به عند النوم"],["إزاره","الإِزار","ثوبٌ يُلَفّ على النصف الأسفل من الجسم"],["الزاد","الزّاد","الطعام الذي يحمله المسافر معه في الطريق"],["فحفيت","حَفِيَتِ القَدَم","تعبت قدماه وتشقّقت من كثرة المشي على الحجارة"],["فلُدغت","لُدِغَ","لسعته حيّة أو عقرب"],["لطمها","لَطَمَ","ضربها على وجهها بكفّه"],["الطلب","الطَّلَب","البحث عن الهاربَين ومطاردتهما"],["الدية","الدِّيَة","مال يُدفع عن القتيل؛ وهنا: جائزةٌ كبيرة لمن يأتي بهما"],["ضرعها","الضَّرْع","الموضع الذي يخرج منه اللبن في الشاة والبقرة"],["وتسوّر","تَسَوَّرَ","تسلّق السور أو الجدار ليدخل"],["صاعها","الصّاع","مكيالٌ قديم تُكال به الحبوب والتمر"],["أسماء","أسماءُ بنتُ أبي بكر","ابنة أبي بكر وأخت عائشة، حملت الزاد إلى الغار فسُمّيت «ذات النطاقين».","person"],["سراقة","سُراقةُ بنُ مالِك","فارسٌ طارد النبيّ ﷺ طمعًا في جائزة قريش، فغاصت فرسه في الأرض، فصار يحرسه.","person"],["الأوس","الأَوْس","إحدى قبيلتَي يثرب الكبيرتين، أسلم كثيرٌ من أهلها فنصروا النبيّ ﷺ وصاروا من الأنصار.","group"],["الحرة","الحَرّة","أرضٌ صخورها سوداء على أطراف المدينة، كان المسلمون ينتظرون النبيّ ﷺ عندها.","place"],["رقعةٍ","الرُّقْعة","قطعة صغيرة من جلد أو ورق يُكتب عليها"],["زمام","الزِّمام","الحبل الذي تُقاد به الناقة"],["رِسْلك","على رِسْلِك","تمهّل ولا تستعجل"],["فتفل","تَفَلَ","نفث من فمه ريقًا قليلًا"],["مولى","المَوْلى","عبدٌ أعتقه سيّده فصار حرًّا قريبًا منه وتابعًا له"],["طأطأ","طَأْطَأَ","خفض نظره ونظر إلى الأسفل"],["فدرّت","دَرَّتْ","سال لبنها بكثرة"],["جَدُّكم","الجَدّ","الحظّ والسعد، أي: جاء صاحبكم الذي تنتظرون الخير بقدومه"],["رحله","الرَّحْل","متاع المسافر وأغراضه التي يحملها معه"],["قباء","قُباء","قريةٌ على أطراف المدينة من جهة الجنوب، نزل فيها النبيّ ﷺ أوّلًا وبنى مسجدها.","place"],["يثرب","يَثْرِب","الاسم القديم للمدينة المنوّرة، قبل أن تُسمّى «مدينة الرسول» ﷺ.","place"],["صهيب","صُهَيْبٌ الرُّوميّ","صحابيّ ترك لقريشٍ ماله كلّه ليهاجر إلى الله ورسوله.","person"],["قريش","قُرَيْش","قبيلة النبيّ ﷺ التي تسكن مكّة، عادى أكثرُ زعمائها الإسلامَ وحاولوا منع الهجرة.","group"],["رابغ","رابِغ","بلدةٌ على ساحل البحر الأحمر بين مكّة والمدينة.","place"],["حِجر","الحِجْر","حضن الإنسان، أي فوق فخذيه وهو جالس"],["قحط","القَحْط","جفافٌ وقلّة مطر فيقلّ الطعام والعشب"],["أُطُمٍ","الأُطُم","حصنٌ أو بناءٌ عالٍ من الحجارة"],["نجد","نَجْد","منطقةٌ واسعة في وسط جزيرة العرب، إلى الشرق من مكّة.","place"]],"md":[["عبد الله بن مسعود","عبدُ الله بنُ مَسْعود","صحابيّ من أوائل من أسلموا في مكّة، ومن أعلم الصحابة بالقرآن.","person"],["عبد الله بن أبي","عبدُ الله بنُ أُبَيّ","زعيمٌ من الخزرج كاد يُتوَّج ملكًا على المدينة، ثم صار رأس المنافقين.","person"],["عبد الله بن زيد","عبدُ الله بنُ زَيْد","صحابيّ من الأنصار رأى كلمات الأذان في منامه، فأمر النبيّ ﷺ أن يُؤذَّن بها.","person"],["سعد بن الربيع","سَعْدُ بنُ الرَّبيع","صحابيّ من الأنصار، من أغناهم، آخى النبيّ ﷺ بينه وبين عبد الرحمن بن عوف.","person"],["محمد الغزالي","محمّد الغَزالي","عالمٌ وداعيةٌ مصريّ في عصرنا، له كتابٌ مشهور في السيرة اسمه «فقه السيرة».","person"],["حيي بن أخطب","حُيَيُّ بنُ أَخْطَب","زعيمٌ من يهود بني النضير، عرف أنّ محمّدًا ﷺ نبيّ، فاختار عداوته.","person"],["أنس بن مالك","أَنَسُ بنُ مالِك","صحابيّ من الأنصار، خدم النبيّ ﷺ في المدينة عشر سنين منذ صغره.","person"],["عبد الرحمن","عبدُ الرَّحمنِ بنُ عَوْف","صحابيّ من المهاجرين، شكر أخاه الأنصاريّ على عرضه، وعمل بالتجارة في السوق.","person"],["بنو قينقاع","بنو قَيْنُقاع","قبيلةٌ من يهود المدينة، حلفاء الخزرج، كانت ديارهم وسوقهم داخل المدينة.","group"],["بنو النضير","بنو النَّضِير","قبيلةٌ من يهود المدينة، حلفاء الأوس، ومن زعمائها حُييّ بن أخطب.","group"],["بني النجار","بنو النَّجّار","عشيرةٌ من الخزرج، منها أمّ عبد المطّلب جدّ النبيّ ﷺ، فلذلك هم أخواله.","group"],["بيت المقدس","بَيْتُ المَقْدِس","المسجد الأقصى في فلسطين، كان المسلمون يصلّون نحوه قبل أن تتحوّل القبلة إلى الكعبة.","place"],["المهاجرون","المُهاجِرون","المسلمون الذين تركوا مكّة وديارهم وأموالهم وهاجروا إلى المدينة.","group"],["بنو قريظة","بنو قُرَيْظة","قبيلةٌ من يهود المدينة، حلفاء الأوس، كانت ديارها في ضواحي المدينة.","group"],["المواساة","المُواساة","أن يعين الأخ أخاه ويشاركه في ماله"],["حرب بعاث","حَرْبُ بُعاث","حربٌ كبيرة بين الأوس والخزرج قبل الهجرة بسنواتٍ قليلة، قُتل فيها كثيرٌ من زعمائهم.","event"],["أبي أيوب","أبو أيّوبَ الأنصاريّ","صحابيّ من بني النجّار، نزل النبيّ ﷺ في بيته حتى بُنيت حجراته.","person"],["الجاهلية","الجاهِليّة","الزمن الذي سبق الإسلام، حين كان العرب يعبدون الأصنام ويتعصّبون لقبائلهم.","thing"],["المؤونة","المَؤُونة","تعب العمل ونفقته، أي: تقومون عنّا بالعمل في النخل"],["ونَشركُكم","شَرِكَ","نجعلكم شركاء لنا"],["الحَصْباء","الحَصْباء","الحصى الصغيرة"],["الأرحام","الرَّحِم","الأقارب من جهة النسب"],["بمروءته","المُروءة","كمال الأخلاق والشهامة"],["تدابروا","تَدابَرَ","يُعرض بعضكم عن بعض ويقاطعه"],["الأنصار","الأَنْصار","المسلمون من أهل يثرب، من الأوس والخزرج، سُمّوا أنصارًا لأنّهم نصروا النبيّ ﷺ.","group"],["الجزيرة","جَزيرةُ العَرَب","الأرض الواسعة التي تسكنها قبائل العرب، وفيها مكّة والمدينة.","place"],["بهتوني","بَهَتَ","اتّهموني بالباطل وقالوا عنّي ما ليس فيّ"],["المضلَّل","المُضَلَّل","العمل الخاطئ البعيد عن الصواب"],["عصبيّات","العَصَبِيّة","أن ينصر الإنسان قبيلته ظالمةً كانت أو مظلومة"],["حزازات","الحَزازة","أحقادٌ وضغائن في النفوس"],["التعفّف","التَّعَفُّف","أن يمتنع الإنسان عن سؤال الناس وطلب المال منهم"],["الخزرج","الخَزْرَج","القبيلة الكبيرة الثانية في يثرب مع الأوس، ومنها كثيرٌ من الأنصار الذين نصروا النبيّ ﷺ.","group"],["اليهود","اليَهود","أهل دينٍ يتّبعون التوراة، كانت لهم قبائل تسكن في يثرب وحولها.","group"],["اللَّبِن","اللَّبِن","طوبٌ من طين يُجفَّف في الشمس ويُبنى به"],["الخَرَز","الخَرَز","حبّاتٌ صغيرة تُنظم في خيط للزينة، أرادوا أن يصنعوا منها تاجًا"],["ويكيد","كادَ يَكيد","يدبّر الشرّ والمكر في الخفاء"],["الغَلَس","الغَلَس","ظلمة آخر الليل قبل أن يطلع الضوء"],["صادرت","صادَرَ","أخذت أموالهم وأرضهم بالقوّة"],["الخِرَب","الخِرْبة","بيوتٌ مهدّمة متروكة"],["مُفرَحًا","المُفْرَح","المثقَل بالديون أو بدفع دية لا يقدر عليها"],["الأوس","الأَوْس","إحدى قبيلتَي يثرب الكبيرتين، أسلم كثيرٌ من أهلها فنصروا النبيّ ﷺ وصاروا من الأنصار.","group"],["جريد","الجَريد","أغصان النخل بعد نزع ورقها"],["نواةً","النَّواة","مقدارٌ صغير من الذهب كان يُعرف وزنه عندهم"],["يُبطن","أَبْطَنَ","يُخفي في داخله"],["حَبرًا","الحَبْر","عالمٌ من علماء اليهود"],["أغرت","أَغْرى","حرّضت ودفعت غيرها إلى العداوة"],["غَرْقَد","الغَرْقَد","نوعٌ من الشجر له شوك"],["صُفرة","الصُّفْرة","أثر طيبٍ أصفر كان يتطيّب به العريس"],["مَهْيَم","مَهْيَم","كلمة سؤال معناها: ما خبرك؟ ما شأنك؟"],["يُجير","أَجارَ","يعطي الأمان والحماية"],["مردّه","المَرَدّ","المرجع الذي يُحكم فيه بينهم"],["صفية","صَفِيّةُ بنتُ حُيَيّ","ابنة حييّ بن أخطب، أسلمت بعد ذلك بسنوات وصارت من أمّهات المؤمنين.","person"],["قباء","قُباء","قريةٌ على أطراف المدينة، نزل فيها النبيّ ﷺ أوّلًا قبل أن يدخل المدينة.","place"],["قريش","قُرَيْش","قبيلة النبيّ ﷺ في مكّة، عادى زعماؤها الإسلام وآذوا المسلمين حتى هاجروا.","group"],["يثرب","يَثْرِب","الاسم القديم للمدينة المنوّرة قبل الهجرة.","place"],["أقِطٍ","الأَقِط","لبنٌ مجفّف يابس يُؤكل"],["بشقّ","الشِّقّ","نصف الشيء، أي: ولو بنصف تمرة"],["بُهت","بُهْت","يكذبون ويتّهمون الناس بما ليس فيهم"],["آخى","آخى","جعل كلّ اثنين منهم أخوين"],["سقتَ","ساقَ المَهْر","أعطيتَ زوجتك مهرًا"],["دَهَم","دَهَمَ","هاجم فجأة"],["بدر","غَزْوةُ بَدْر","أوّل معركةٍ كبيرة بين المسلمين وقريش، انتصر فيها المسلمون في السنة الثانية للهجرة.","event"]],"bd":[["أبا سفيان بن الحارث","أبو سُفْيان بن الحارِث","ابن عمّ النبيّ ﷺ، كان يومئذٍ مع المشركين، وأسلم بعد ذلك.","person"],["طلحة بن عبيد الله","طَلْحة بن عُبَيْد الله","صحابيّ من المهاجرين، ومن العشرة المبشّرين بالجنّة.","person"],["عبد الرحمن بن عوف","عبد الرَّحْمن بن عَوْف","صحابيّ من المهاجرين، ومن العشرة المبشّرين بالجنّة.","person"],["عبد الله بن مسعود","عبد الله بن مَسْعود","صحابيّ من أوائل من أسلموا، ومن أعلم الصحابة بالقرآن.","person"],["الحباب بن المنذر","الحُباب بن المُنْذِر","صحابيّ من الخزرج، أشار على النبيّ ﷺ بالمكان الصحيح للنزول عند ماء بدر.","person"],["عبد الله بن أبي","عبد الله بن أُبَيّ","زعيمٌ من الخزرج في المدينة، كادوا يجعلونه ملكًا، وصار بعدُ رأس المنافقين.","person"],["عبيدة بن الحارث","عُبَيْدة بن الحارِث","من كبار المهاجرين وأقارب النبيّ ﷺ، جُرح في المبارزة يوم بدر فاستُشهد.","person"],["عبد الله بن جحش","عبد الله بن جَحْش","ابن عمّة النبيّ ﷺ، من المهاجرين، وهو قائد سريّة نخلة.","person"],["عمرو بن الحضرمي","عَمْرو بن الحَضْرَمِيّ","رجلٌ كان مع قافلة قريش في نخلة، فكان أوّلَ قتيلٍ قتله المسلمون.","person"],["الأخنس بن شريق","الأَخْنَس بن شَرِيق","رجلٌ من حلفاء بني زُهرة، أشار بالرجوع فرجع معه بنو زهرة كلّهم.","person"],["عتبة بن ربيعة","عُتْبة بن رَبِيعة","سيّدٌ من سادات قريش، دعا قومه إلى الرجوع، ثم قُتل في المبارزة.","person"],["صفوان بن أمية","صَفْوان بن أُمَيّة","ابن أميّة بن خلف، من سادات قريش، أسلم بعد فتح مكّة.","person"],["مصعب بن عمير","مُصْعَب بن عُمَيْر","صحابيّ من المهاجرين، أوّل من أرسله النبيّ ﷺ يعلّم أهل المدينة الإسلام.","person"],["حكيم بن حزام","حَكِيم بن حِزام","ابن أخي خديجة رضي الله عنها، كان مع المشركين يوم بدر ثم أسلم.","person"],["أمية بن خلف","أُمَيّة بن خَلَف","سيّدٌ من سادات قريش، كان يعذّب بلالًا بمكّة، وقُتل يوم بدر.","person"],["سعد بن معاذ","سَعْد بن مُعاذ","سيّد الأوس من الأنصار، وصاحب الكلمة المشهورة في الشورى قبل بدر.","person"],["عمير بن وهب","عُمَيْر بن وَهْب","رجلٌ من قريش أرسلوه ليعرف عدد المسلمين، وأسلم بعد بدر.","person"],["يتعاقبونها","تَعاقَبَ","يركبونها بالتناوب، هذا مرّةً وذاك مرّة"],["برك الغماد","بَرْك الغِماد","مكانٌ بعيدٌ جدًّا من جهة اليمن، أي: لو سرتَ بنا إلى أبعد مكانٍ لسرنا معك.","place"],["أبو سفيان","أبو سُفْيان","صخر بن حرب، كان قائد قافلة قريش التجاريّة، وكان يومئذٍ مشركًا ثم أسلم بعد فتح مكّة.","person"],["أبي صفوان","أبو صَفْوان","كُنية أميّة بن خلف، فابنه اسمه صفوان.","person"],["ابن إسحاق","ابن إسْحاق","محمّد بن إسحاق، من أقدم من كتبوا سيرة النبيّ ﷺ وأشهرهم.","person"],["أبو حذيفة","أبو حُذَيْفة","ابن عتبة بن ربيعة، أسلم قديمًا، وكان أبوه في جيش المشركين.","person"],["المبارزة","المُبارَزة","أن يخرج مقاتل من كلّ صفّ فيتقاتلا وحدهما قبل المعركة"],["الابتهال","الابتِهال","الدعاء بتضرّع وإلحاح"],["صناديدهم","الصَّنادِيد","السادة والكبار الأقوياء"],["خضراءكم","خَضْراء القوم","جماعتهم كلّها؛ «نبيد خضراءكم» أي نُهلككم جميعًا"],["الرُّكبان","الرُّكْبان","المسافرون على الإبل"],["اللطيمة","اللَّطِيمة","القافلة التي تحمل التجارة الثمينة كالعطر والثياب"],["لجالدنا","جالَدَ","قاتل بالسيف"],["المكيدة","المَكِيدة","الحيلة والخطّة في الحرب"],["خُيَلائها","الخُيَلاء","التكبّر والإعجاب بالنفس"],["أبو جهل","أبو جَهْل","عمرو بن هشام، قائد جيش مكّة يوم بدر، ومن أشدّ أعداء النبيّ ﷺ والإسلام.","person"],["المقداد","المِقْداد","المقداد بن عمرو، صحابيّ فارس من المهاجرين، كان له أحد الفرسين يوم بدر.","person"],["الروحاء","الرَّوْحاء","موضعٌ فيه بئر على طريق مكّة، بعيدٌ عن المدينة نحو ستّة وثلاثين ميلًا.","place"],["أبو لهب","أبو لَهَب","عمّ النبيّ ﷺ ومن أشدّ أعدائه، نزلت فيه سورة المسد.","person"],["الصُّباة","الصُّبَاة","جمع صابئ: من ترك دين قومه، ويقصدون بهم المسلمين"],["الساقة","السّاقة","مؤخّرة الجيش التي تسير خلفه وتحميه"],["العدوة","العُدْوة","جانب الوادي وطرفه؛ والقصوى: الجانب الأبعد"],["النفير","النَّفِير","الجيش الذي خرج للقتال"],["العريش","العَرِيش","مظلّة من جريد النخل والأغصان"],["فأقِدني","أقادَ","مكّنّي أن آخذ حقّي منك بمثل ما فعلت"],["الوطيس","الوَطِيس","«حَمِيَ الوطيس»: اشتدّ القتال"],["القليب","القَلِيب","البئر القديمة"],["الفدية","الفِدْية","مالٌ يُدفع لإطلاق الأسير"],["الخزرج","الخَزْرَج","إحدى قبيلتي الأنصار في المدينة، وهي أكبر من الأوس.","group"],["الزبير","الزُّبَيْر بن العَوّام","ابن عمّة النبيّ ﷺ صفيّة، ومن العشرة المبشّرين بالجنّة.","person"],["العقبة","بيعة العَقَبة","عهدٌ أعطاه الأنصار للنبيّ ﷺ بمكّة قبل الهجرة أن يحموه في المدينة.","event"],["العباس","العَبّاس","عمّ النبيّ ﷺ، خرج يومئذٍ مع قريش فأُسر، ثم أسلم بعد ذلك.","person"],["العير","العِير","قافلة الإبل التي تحمل التجارة"],["فترصُد","رَصَدَ","تراقب وتنتظر خفيةً"],["علائف","العَلائف","طعام الإبل والدوابّ"],["أفلاذ","أفلاذ الكبد","قطع الكبد، أي أعزّ رجالها وأشرافها"],["وابلًا","الوابِل","مطرًا شديدًا غزيرًا"],["القُلُب","القُلُب","الآبار، جمع قَليب"],["نواضح","النَّواضِح","الإبل التي يُستقى عليها الماء للزرع"],["حاسرًا","الحاسِر","المقاتل بلا درع ولا خوذة"],["جهينة","جُهَيْنة","قبيلةٌ عربيّة تسكن قرب طريق قوافل قريش إلى الشام، عاهدها النبيّ ﷺ.","group"],["الأوس","الأَوْس","إحدى قبيلتي الأنصار في المدينة، والأخرى الخزرج.","group"],["كنانة","كِنانة","قبيلةٌ كبيرة حول مكّة، منها بنو بكر الذين خافت قريش أن يأتوها من خلفها.","group"],["ذفران","ذَفِران","وادٍ قرب بدر، عقد فيه النبيّ ﷺ مجلس الشورى قبل المعركة.","place"],["عكاشة","عُكّاشة بن مِحْصَن","صحابيّ شجاع من المهاجرين، شهد بدرًا وقاتل فيها.","person"],["الحجر","الحِجْر","حِجر إسماعيل: مكانٌ محوَّطٌ بجانب الكعبة يجلس فيه الناس.","place"],["حيزوم","حَيْزُوم","اسم فرسٍ من خيل الملائكة، صاح به فارسٌ منهم يوم بدر.","thing"],["الشام","الشّام","بلادٌ شمال الجزيرة العربيّة، هي اليوم سوريا وفلسطين والأردن ولبنان، كانت قريش تتاجر فيها.","place"],["لواء","اللِّواء","راية الجيش، علَمٌ يحمله أحدهم ليجتمع حوله الجنود"],["سريّة","السَّرِيَّة","مجموعة صغيرة من الجيش يرسلها النبيّ ﷺ ولا يخرج معها بنفسه"],["فأطنّ","أطَنَّ","قطعها بضربة قويّة فطارت"],["أثخن","أثْخَنَ","أكثر فيه الجراح حتى أضعفه"],["شاهت","شاهَتْ","قَبُحت"],["سلبه","السَّلَب","ما يُؤخذ من القتيل: سلاحه وثيابه ودابّته"],["جِذلًا","الجِذْل","قطعة من الخشب أو أصل الشجرة"],["هاشم","بنو هاشِم","عشيرة النبيّ ﷺ من قريش، خرج بعضهم إلى بدر مُكرَهين.","group"],["زهرة","بنو زُهْرة","عشيرةٌ من قريش، منها آمنة أمّ النبيّ ﷺ، رجعت فلم تشهد بدرًا.","group"],["يثرب","يَثْرِب","اسم المدينة المنوّرة قبل أن يهاجر إليها النبيّ ﷺ.","place"],["عُقر","عُقْر الدار","وسط الدار وأصلها، أي في بيوتكم نفسها"],["خُمس","الخُمُس","جزءٌ من خمسة أجزاء من الغنيمة، يُجعل لله ورسوله"],["طلًّا","الطَّلّ","مطرًا خفيفًا"],["عبّأ","عَبَّأَ الجيش","رتّبه في صفوف وجهّزه للقتال"],["قِدح","القِدْح","سهمٌ بلا ريش ولا حديدة في رأسه"],["نكص","نَكَصَ","رجع إلى الوراء هاربًا"],["بدر","بَدْر","بلدةٌ فيها آبار على طريق القوافل بين مكّة والشام، جنوب غرب المدينة، وفيها كانت المعركة.","place"]],"uh":[["أبو عبيدة بن الجراح","أبو عُبَيْدة بن الجَرّاح","صحابيّ من المهاجرين ومن العشرة المبشّرين بالجنّة، سمّاه النبيّ ﷺ أمين هذه الأمّة.","person"],["طلحة بن عبيد الله","طَلْحة بن عُبَيْد الله","صحابيّ من العشرة المبشّرين بالجنّة، دافع عن النبيّ ﷺ يوم أحد حتى شُلّت يده.","person"],["الحباب بن المنذر","الحُباب بن المُنْذِر","صحابيّ من الخزرج، صاحب الرأي في النزول عند ماء بدر.","person"],["عبد الله بن جبير","عبد الله بن جُبَيْر","صحابيّ من الأنصار، أمير الرماة يوم أحد، ثبت في مكانه حتى استُشهد.","person"],["الزبير بن العوام","الزُّبَيْر بن العَوّام","ابن عمّة النبيّ ﷺ صفيّة، ومن العشرة المبشّرين بالجنّة.","person"],["عكرمة بن أبي جهل","عِكْرِمة بن أبي جَهْل","ابن أبي جهل، قاد ميسرة جيش قريش يوم أحد، وأسلم بعد فتح مكّة.","person"],["عتبة بن أبي وقاص","عُتْبة بن أبي وَقّاص","أخو سعد بن أبي وقّاص، لكنّه كان مع المشركين، فجرح النبيّ ﷺ يوم أحد.","person"],["سعد بن أبي وقاص","سَعْد بن أبي وَقّاص","صحابيّ من المهاجرين ومن العشرة المبشّرين بالجنّة، مشهورٌ بالرمي بالسهام.","person"],["عبد الله بن أبي","عبد الله بن أُبَيّ","رأس المنافقين في المدينة، أظهر الإسلام وأخفى العداوة.","person"],["خالد بن الوليد","خالِد بن الوَلِيد","قائد فرسان قريش يوم أحد، أسلم بعد ذلك وصار «سيف الله المسلول».","person"],["صفوان بن أمية","صَفْوان بن أُمَيّة","من سادات قريش، قُتل أبوه أميّة بن خلف يوم بدر، وأسلم بعد فتح مكّة.","person"],["محمد بن مسلمة","محمّد بن مَسْلَمة","صحابيّ من الأوس، تطوّع ليكفّ أذى كعب بن الأشرف عن المسلمين.","person"],["ابن أبي قحافة","ابن أبي قُحافة","يعني أبا بكر الصدّيق، فأبوه اسمه أبو قحافة.","person"],["مصعب بن عمير","مُصْعَب بن عُمَيْر","صحابيّ من المهاجرين، حمل لواء المسلمين يوم أحد حتى استُشهد.","person"],["هند بنت عتبة","هِنْد بنت عُتْبة","زوجة أبي سفيان، قُتل أبوها عتبة يوم بدر، وأسلمت بعد فتح مكّة.","person"],["حمراء الأسد","حَمْراء الأَسَد","موضعٌ قرب المدينة، خرج إليه المسلمون يطاردون جيش مكّة بعد أحد.","place"],["عمير بن وهب","عُمَيْر بن وَهْب","رجلٌ من قريش شديد العداوة للمسلمين، كان ابنه أسيرًا عندهم بعد بدر.","person"],["بقيع الغرقد","بَقِيع الغَرْقَد","مقبرة أهل المدينة، قريبًا من المسجد النبويّ.","place"],["سعد بن معاذ","سَعْد بن مُعاذ","سيّد الأوس من الأنصار، ومن أشدّ الصحابة حبًّا للنبيّ ﷺ ونصرةً له.","person"],["كعب بن مالك","كَعْب بن مالِك","صحابيّ وشاعر من الأنصار، وكان أوّل من عرف النبيّ ﷺ بعد إشاعة قتله.","person"],["جبل الرماة","جَبَل الرُّماة","جبلٌ صغير قرب أحد، وضع النبيّ ﷺ عليه الرماة ليحموا ظهر المسلمين.","place"],["أبي بن خلف","أُبَيّ بن خَلَف","أخو أميّة بن خلف، ومن أشدّ أعداء النبيّ ﷺ بمكّة.","person"],["أبو سفيان","أبو سُفْيان","صخر بن حرب، قائد جيش قريش يوم أحد، وأسلم بعد ذلك يوم فتح مكّة.","person"],["أبو دجانة","أبو دُجانة","سِماك بن خَرَشة، صحابيّ شجاع من الأنصار، أخذ سيف النبيّ ﷺ يوم أحد.","person"],["يرشقونهم","رَشَقَ","يرمونهم بالسهام"],["واسترجعت","اسْتَرْجَعَ","قال: إنّا لله وإنّا إليه راجعون"],["بنو سليم","بنو سُلَيْم","قبيلةٌ من البدو حول المدينة، أرادت غزوها بعد بدر.","group"],["الأحابيش","الأَحابِيش","جماعاتٌ من القبائل تحالفت مع قريش وقاتلت معها.","group"],["أبو عامر","أبو عامِر الفاسِق","رجلٌ من الأوس ترك قومه وانضمّ إلى قريش، فسمّاه النبيّ ﷺ الفاسق.","person"],["ابن قمئة","ابن قَمِئة","عبد الله بن قمئة، مشركٌ جرح النبيّ ﷺ وقتل مصعب بن عمير يوم أحد.","person"],["أم عمارة","أُمّ عُمارة","نُسيبة بنت كعب، صحابيّة من الأنصار، قاتلت تدافع عن النبيّ ﷺ يوم أحد.","person"],["فباغتهم","باغَتَ","هجم عليهم فجأة"],["الدوائر","الدَّوائر","المصائب وتقلّبات الزمان"],["ارهنوني","رَهَنَ","أعطوني شيئًا يبقى عندي حتى تردّوا الدَّين"],["أجالدهم","جالَدَ","أقاتلهم بالسيف"],["رباعيته","الرَّباعِيَة","سنٌّ في مقدّمة الفم، بين الثنيّة والناب"],["المهراس","المِهْراس","صخرةٌ مجوَّفة عند جبل أحد يجتمع فيها الماء.","place"],["جبل أحد","جَبَل أُحُد","جبلٌ كبير شمال المدينة، وقعت عنده الغزوة فسُمّيت باسمه.","place"],["الروحاء","الرَّوْحاء","موضعٌ فيه بئر على طريق مكّة، بعيدٌ عن المدينة نحو ستّة وثلاثين ميلًا.","place"],["السويق","السَّوِيق","طعامٌ من دقيق القمح أو الشعير المحمّص"],["راحلته","الرّاحِلة","الناقة التي يركبها المسافر"],["أغمارًا","الأغْمار","جاهلين لا خبرة لهم"],["الأزقّة","الأزِقّة","الطرق الضيّقة بين البيوت"],["الرماة","الرُّماة","المقاتلون الذين يرمون بالسهام"],["تبرحوا","بَرِحَ","تتركوا مكانكم"],["يتبختر","تَبَخْتَرَ","يمشي متمايلًا معجبًا بنفسه"],["حواريًّا","الحَوارِيّ","الناصر المخلص"],["بحربته","الحَرْبة","رمحٌ قصير يُرمى به"],["المغفر","المِغْفَر","غطاء من حلقات الحديد يلبسه المقاتل على رأسه"],["كنانته","الكِنانة","جعبة السهام، أي الكيس الذي تُحمل فيه"],["البيضة","البَيْضة","خوذة من حديد تحمي الرأس"],["شأفتهم","استأصل شأفته","قضى عليه كلّه حتى لا يبقى منه شيء"],["فيخذّله","خَذَّلَ","يُضعف عزيمته ويصرفه عن القتال"],["العباس","العَبّاس","عمّ النبيّ ﷺ، كان يعيش في مكّة، فأرسل إليه خبر جيش قريش سرًّا.","person"],["قينقاع","بنو قَيْنُقاع","قبيلةٌ من يهود المدينة، كانوا أوّل من نقض العهد مع النبيّ ﷺ.","group"],["الخزرج","الخَزْرَج","إحدى قبيلتي الأنصار في المدينة، وهي أكبر من الأوس.","group"],["لأمته","اللَّأْمة","الدرع وعدّة الحرب"],["درقته","الدَّرَقة","ترسٌ من جلد يحمي به المقاتل نفسه"],["بحائط","الحائط","البستان من النخل"],["وجنته","الوَجْنة","أعلى الخدّ"],["وتترّس","تَتَرَّسَ","جعل نفسه ترسًا يحمي غيره"],["القِرَب","القِرَب","أوعية من جلد يُحمل فيها الماء، جمع قِرْبة"],["المِجنّ","المِجَنّ","الترس الذي يحمي به المقاتل نفسه"],["اللحد","اللَّحْد","شقٌّ في جانب القبر يوضع فيه الميت"],["قتادة","قَتادة بن النُّعْمان","صحابيّ من الأنصار، أخذ قوس النبيّ ﷺ يوم أحد، وأُصيبت فيه عينه.","person"],["الأوس","الأَوْس","إحدى قبيلتي الأنصار في المدينة، والأخرى الخزرج.","group"],["العزى","العُزّى","صنمٌ كانت قريش تعبده وتعظّمه.","thing"],["صاغة","الصّاغة","صُنّاع الحُليّ من الذهب والفضّة"],["دارع","الدّارِع","المقاتل الذي يلبس درعًا"],["بوسق","الوَسْق","حِمل بعيرٍ من التمر"],["ذُباب","ذُباب السيف","طرف السيف الحادّ"],["ثلمًا","الثَّلْم","كسرًا في حدّ السيف"],["وشجّه","شَجَّ","جرحه في رأسه أو وجهه"],["سِجال","سِجال","مرّةً لنا ومرّةً علينا"],["بُردة","البُرْدة","كساءٌ أو ثوبٌ يُلتحف به"],["بعاث","يوم بُعاث","حربٌ كبيرة بين الأوس والخزرج قبل الإسلام، قُتل فيها كثيرٌ منهم.","event"],["وحشي","وَحْشِيّ","عبدٌ حبشيّ لجُبير بن مطعم، قتل حمزة يوم أحد، ثم أسلم بعد ذلك.","person"],["فمنّ","مَنَّ عليه","أطلقه بلا فداء"],["جلل","جَلَل","صغيرة هيّنة"],["هبل","هُبَل","أكبر أصنام قريش، وكان منصوبًا عند الكعبة.","thing"]],"az":[["عامر بن الطفيل","عامر بن الطُّفَيْل","زعيمٌ من بني عامر شديد العداوة للإسلام، هو الذي غدر بأصحاب بئر معونة.","person"],["عمرو بن عبد ود","عمرو بن عبد وُدّ","فارسٌ من قريش مشهورٌ بالقوّة، اقتحم الخندق ودعا إلى المبارزة فقتله عليّ.","person"],["حرام بن ملحان","حَرام بن مِلْحان","صحابيٌّ أنصاريّ، خال أنس بن مالك، حمل كتاب النبيّ ﷺ فطُعن غدرًا فقال: فزتُ.","person"],["محمد بن مسلمة","محمّد بن مَسْلَمة","صحابيٌّ أنصاريّ شجاع، كان النبيّ ﷺ يبعثه في المهمّات الصعبة.","person"],["سعد بن عبادة","سعد بن عُبادة","سيّد الخزرج من الأنصار، رفض مع سعد بن معاذ أن يُعطى المشركون شيئًا من ثمار المدينة.","person"],["عضل والقارة","عَضَلٌ والقارة","قبيلتان من العرب طلبتا معلّمين للدين، فكان خروج الصحابة معهم سببًا في الغدر بهم عند الرجيع.","group"],["دومة الجندل","دُومة الجَنْدَل","بلدةٌ بعيدة في شمال جزيرة العرب قرب الشام، كانت قبائلها تقطع الطريق.","place"],["سعد بن معاذ","سعد بن مُعاذ","سيّد الأوس من الأنصار، أصابه سهمٌ يوم الخندق، وحكم في بني قريظة ثم مات شهيدًا.","person"],["أبا القاسم","أبو القاسم","كُنية النبيّ ﷺ، نسبةً إلى ابنه القاسم.","person"],["بدر الموعد","بدر الموعد","خروج المسلمين إلى بدرٍ في الموعد الذي ضربه أبو سفيان بعد أُحد، فلم يأتِ للقتال.","event"],["مر الظهران","مَرّ الظَّهْران","وادٍ قريبٌ من مكّة على طريق المدينة، رجع منه أبو سفيان بجيشه خائفًا.","place"],["بئر معونة","بئر مَعُونة","ماءٌ في نجد، قُتل عنده سبعون من قرّاء الصحابة غدرًا سنة ٤هـ.","event"],["أبو سفيان","أبو سفيان بن حرب","من كبار زعماء قريش وقائد جيشها في الأحزاب، ثم أسلم يوم فتح مكّة.","person"],["فاندحروا","انْدَحَرَ","انهزموا وتراجعوا مغلوبين"],["أبو سلمة","أبو سَلَمة","صحابيٌّ من أوائل من أسلم، وزوج أمّ سلمة قبل النبيّ ﷺ، مات من جرحٍ أصابه يوم أُحد.","person"],["أبو براء","أبو بَرَاء عامر بن مالك","سيّد قبيلة بني عامر في نجد، طلب أن يُبعث الصحابة إلى قومه، وتعهّد بحمايتهم.","person"],["فالحنوا","لَحَنَ","كلّموني بإشارة خفيّة أفهمها ولا يفهمها غيري"],["بنو أسد","بنو أسد","قبيلةٌ عربيّة كبيرة في نجد، تجهّزت لغزو المدينة بعد أُحد، ثم خرجت مع الأحزاب.","group"],["بني أسد","بنو أسد","قبيلةٌ عربيّة كبيرة في نجد، دعاها بعض زعمائها إلى حرب النبيّ ﷺ بعد أُحد.","group"],["التنعيم","التَّنْعِيم","موضعٌ قرب مكّة خارج حدود الحرم، أخرجوا إليه خُبيبًا ليقتلوه.","place"],["ابن أبي","عبد الله بن أُبَيّ","رأس المنافقين في المدينة، يُظهر الإسلام ويُخفي العداوة للمسلمين.","person"],["المدائن","المَدائن","عاصمة الفُرس، وفيها قصر كسرى الأبيض.","place"],["أم سلمة","أمّ سَلَمة","زوجة النبيّ ﷺ وأمّ المؤمنين، نزلت توبة أبي لبابة وهو في بيتها.","person"],["المِعول","المِعْوَل","أداة من حديد يُحفر بها ويُكسر الصخر"],["الكُدية","الكُدْيَة","قطعة أرض صلبة كالصخر يصعب حفرها"],["كفأتها","كَفَأَ","قلبتها على وجهها فانسكب ما فيها"],["استصرخ","اسْتَصْرَخَ","استنجد وطلب العون والنصرة"],["اللِّينة","اللِّينَة","النخلة"],["الكُراع","الكُرَاع","الخيل"],["بإهالةٍ","الإهالَة","دهن أو شحم مذاب يُؤكل مع الطعام"],["الحِرار","الحَرَّة (ج حِرار)","أرض صخورها سود بركانية يصعب السير فيها"],["السَّبَخة","السَّبَخَة","أرض مالحة لا تُنبت زرعًا"],["الأكحل","الأَكْحَل","عِرق كبير في وسط الذراع، إذا قُطع نزف كثيرًا"],["الرجيع","الرَّجيع","ماءٌ لقبيلة هُذيل، غُدر عنده بصحابةٍ خرجوا ليعلّموا الناس دينهم سنة ٤هـ.","event"],["النضير","بنو النَّضير","قبيلةٌ يهوديّة سكنت المدينة، همّت بقتل النبيّ ﷺ فأُخرجت منها.","group"],["الدَّبر","الدَّبْر","جماعة النحل أو الزنابير"],["الظُّلّة","الظُّلَّة","شيء يُظلّ من فوق كالسحابة"],["الرحى","الرَّحى","حجر كبير مستدير ثقيل يُطحن به الحبّ"],["كثيبًا","الكَثِيب","كومة من الرمل"],["قسيّهم","القَوْس (ج قِسِيّ)","أقواسهم التي يرمون بها السهام"],["الصُّفّة","الصُّفَّة","مكان مسقوف في آخر المسجد النبويّ يسكنه فقراء المسلمين"],["الفيء","الفَيْء","ما يأخذه المسلمون من أموال العدوّ دون قتال"],["فيافي","الفَيافي","صحارٍ واسعة لا ماء فيها"],["عَرَمرم","عَرَمْرَم","كثير العدد ضخم"],["النَّصَب","النَّصَب","التعب الشديد"],["يرتجز","ارْتَجَزَ","يُنشد شعرًا قصيرًا موزونًا (من بحر الرَّجَز)"],["بُهيمة","بُهَيْمَة","شاة صغيرة"],["تفتّوا","فَتَّ في عَضُدِه","تُضعفوا قوّة الناس وعزيمتهم"],["قريظة","بنو قُرَيْظة","قبيلةٌ يهوديّة سكنت أطراف المدينة، عاهدت النبيّ ﷺ ثم نقضت العهد يوم الأحزاب.","group"],["غطفان","غَطَفان","قبيلةٌ عربيّة كبيرة في نجد، كانت من أكبر الأحزاب التي حاصرت المدينة.","group"],["عيينة","عُيَيْنة بن حِصْن","زعيم بني فَزارة من غطفان، قاد قومه مع الأحزاب لحصار المدينة.","person"],["سلمان","سلمان الفارسيّ","صحابيٌّ من بلاد فارس، بحث طويلًا عن الدين الحقّ حتى أسلم، وهو صاحب فكرة الخندق.","person"],["رواحة","عبد الله بن رَوَاحة","صحابيٌّ أنصاريّ شاعر، كان النبيّ ﷺ يردّد من شعره وهو يحفر الخندق.","person"],["عكرمة","عِكْرِمة بن أبي جهل","فارسٌ من قريش، اقتحم الخندق ثم فرّ هاربًا، وأسلم بعد فتح مكّة.","person"],["حذيفة","حُذَيْفة بن اليمان","صحابيٌّ أرسله النبيّ ﷺ في ليلةٍ باردة إلى معسكر الأحزاب ليأتيه بخبرهم.","person"],["لبابة","أبو لُبابة","صحابيٌّ أنصاريّ من الأوس، كان حليفًا لبني قريظة، ربط نفسه في المسجد حتى تاب الله عليه.","person"],["الأوس","الأَوْس","إحدى قبيلتَي الأنصار في المدينة، وكانت حليفةً لبني قريظة قبل الإسلام.","group"],["أهيل","أَهْيَل","ليّن متفتّت ينهال ويتساقط ولا يتماسك"],["بُرمة","البُرْمَة","قِدر من حجر يُطبخ فيها الطعام"],["فَدفَدٍ","الفَدْفَد","مكان مرتفع صلب من الأرض"],["قطفًا","القِطْف","عنقود من العنب"],["بيضة","البَيْضَة","خوذة من حديد يلبسها المقاتل على رأسه"],["يوجف","أَوْجَفَ","يُسرع بالخيل أو الإبل في السير للغزو"],["يجوس","جاسَ","يتنقّل ويطوف في المكان باحثًا عن العدوّ"],["سَنِخة","سَنِخ","متغيّرة الطعم والرائحة لطول بقائها"],["خَمَصًا","الخَمَص","ضمور البطن وانكماشه من شدّة الجوع"],["صاعًا","الصّاع","مكيال قديم للحبوب، يعادل ملء الكفّين أربع مرّات"],["آطام","الأُطُم (ج آطام)","حصون وبيوت مرتفعة مبنيّة بالحجارة"],["طُنبًا","الطُّنُب","حبل تُشدّ به الخيمة إلى الوتد"],["سَحَرًا","السَّحَر","آخر الليل قبل طلوع الفجر"],["أنيس","عبد الله بن أُنَيْس","صحابيٌّ أنصاريّ شجاع، بعثه النبيّ ﷺ وحده فكفى المسلمين شرّ عدوٍّ يجمع لحربهم.","person"],["عاصم","عاصم بن ثابت","صحابيٌّ أنصاريّ رامٍ شجاع، أميرُ أصحاب الرجيع، حمى الله جسده من المشركين بعد قتله.","person"],["خبيب","خُبَيْب بن عَدِيّ","صحابيٌّ أنصاريّ أُسر عند الرجيع وبيع في مكّة، فقُتل صابرًا ثابتًا على دينه.","person"],["سليم","بنو سُلَيْم","قبيلةٌ عربيّة كبيرة في نجد، غدرت بعض بطونها بأصحاب بئر معونة، وخرجت مع الأحزاب.","group"],["خيبر","خَيْبَر","بلدةٌ ذات حصونٍ ونخيلٍ لليهود شماليّ المدينة، رحل إليها أكثر بني النضير.","place"],["صفية","صفيّة بنت عبد المطّلب","عمّة النبيّ ﷺ، قتلت رجلًا من اليهود كان يطوف بحصن النساء والصبيان.","person"],["كسرى","كِسْرى","لقبُ ملك الفُرس، وكانت دولته من أعظم دول ذلك الزمان.","person"],["قيصر","قَيْصَر","لقبُ ملك الروم، وكانت دولته من أعظم دول ذلك الزمان.","person"],["نعيم","نُعَيْم بن مسعود","رجلٌ من غطفان أسلم سرًّا يوم الخندق، ففرّق بين الأحزاب بحيلته.","person"],["تغطّ","غَطَّ","تغلي ويُسمع صوت غليانها لامتلائها"],["سَرح","السَّرْح","الإبل والماشية التي تُرسل لترعى"],["نجد","نَجْد","أرضٌ مرتفعة واسعة في وسط جزيرة العرب، شرقيّ المدينة، تسكنها قبائل كثيرة.","place"],["حيي","حُيَيّ بن أخطب","سيّد بني النضير، من أشدّ اليهود عداوةً للنبيّ ﷺ، حرّض الأحزاب وبني قريظة على المسلمين.","person"],["سلع","جبل سَلْع","جبلٌ صغير في المدينة، جعل المسلمون ظهورهم إليه والخندقَ أمامهم.","place"]],"hb":[["عبد الله بن أبي","عبد الله بن أُبَيّ بن سَلُول","رأس المنافقين في المدينة، يُظهر الإسلام ويُخفي العداوة، وكان أكثرَ من أشاع حديث الإفك.","person"],["محمد بن مسلمة","محمّد بن مَسْلَمة","صحابيٌّ أنصاريّ شجاع، كان النبيّ ﷺ يبعثه في المهمّات، وكان قائد الحرس في الحديبية.","person"],["عمرو بن العاص","عمرو بن العاص","من دُهاة قريش وعقلائها، أسلم بعد الحديبية، وفتح مصر فيما بعد.","person"],["عثمان بن طلحة","عثمان بن طلحة","من بني عبد الدار حَمَلة مفتاح الكعبة، أسلم بعد الحديبية مع خالد وعمرو.","person"],["سعد بن عبادة","سعد بن عُبادة","سيّد الخزرج من الأنصار، حمل راية الأنصار في غزوة المريسيع.","person"],["بيعة الرضوان","بيعة الرضوان","مبايعة الصحابة للنبيّ ﷺ تحت الشجرة في الحديبية، وقد أخبر الله أنّه رضي عنهم.","event"],["نحر الظهيرة","نَحْرُ الظَّهِيرة","وسط النهار حين يشتدّ الحرّ"],["كراع الغميم","كُرَاع الغَمِيم","وادٍ قرب عُسفان على الطريق الرئيس إلى مكّة، وقف فيه خالد ليصدّ المسلمين.","place"],["زيد بن أرقم","زيد بن أَرْقَم","صحابيٌّ أنصاريّ صغير السنّ، نقل كلام ابن أُبيّ، فصدّقه الله بآياتٍ من القرآن.","person"],["دومة الجندل","دُومة الجَنْدَل","بلدةٌ في شمال جزيرة العرب قرب الشام، كانت تسكنها قبيلة بني كلب.","place"],["صلاة الخوف","صلاة الخوف","صلاةٌ يصلّيها المسلمون في الحرب على هيئةٍ خاصّة، فتحرس طائفةٌ وتصلّي أخرى.","thing"],["حابس الفيل","حابس الفيل","هو الله تعالى، الذي منع فيل أبرهة وجيشه من دخول مكّة لهدم الكعبة.","thing"],["أبو العاص","أبو العاص بن الربيع","زوج زينب بنت النبيّ ﷺ، كان على الشرك ثم أسلم وهاجر بعد هذه الحادثة.","person"],["ابن القيم","ابن القيّم","عالمٌ مسلم كبير عاش في القرن الثامن الهجريّ، كتب في سيرة النبيّ ﷺ كتاب «زاد المعاد».","person"],["استرجاعه","الاسْتِرْجاع","قول: إنّا لله وإنّا إليه راجعون"],["الأحابيش","الأَحابيش","جماعات من القبائل تحالفت مع قريش"],["المريسيع","المُرَيْسِيع","ماءٌ لبني المصطلق قرب ساحل البحر الأحمر، وقعت عنده الغزوة فسُمّيت باسمه.","place"],["أبي يوسف","أبو يوسف","هو النبيّ يعقوب عليه السلام، قال حين فقد ابنه يوسف: فصبرٌ جميل.","person"],["الحديبية","الحُدَيْبِيَة","موضعٌ قرب مكّة على حدود الحرم، فيه بئر، نزل عنده المسلمون فسُمّي الصلح باسمه.","place"],["أبو جندل","أبو جَنْدَل","ابنُ سهيل بن عمرو، أسلم فقيّده أبوه، فهرب إلى المسلمين يوم كتابة الصلح.","person"],["أبي جندل","أبو جَنْدَل","ابنُ سهيل بن عمرو، أسلم فقيّده أبوه، فهرب إلى المسلمين يوم كتابة الصلح.","person"],["فكاتبها","كاتَبَ","اتّفق معها أن تدفع له مالًا فتصير حرّة"],["اليمامة","اليَمامة","منطقةٌ زراعيّة في وسط جزيرة العرب، كانت تمدّ مكّة بالقمح.","place"],["المصطلق","بنو المُصْطَلِق","بطنٌ من قبيلة خزاعة يسكن قرب الساحل بين مكّة والمدينة، جمع لحرب النبيّ ﷺ.","group"],["ابن أبي","عبد الله بن أُبَيّ","رأس المنافقين في المدينة، يُظهر الإسلام ويُخفي العداوة للنبيّ ﷺ وأصحابه.","person"],["أم مسطح","أمّ مِسْطَح","امرأةٌ من قرابة أبي بكر، أخبرت عائشة بما يقوله الناس عنها في حديث الإفك.","person"],["القصواء","القَصْواء","ناقة النبيّ ﷺ التي كان يركبها في أسفاره.","thing"],["الحليفة","ذو الحُلَيْفة","ميقات أهل المدينة قريبًا منها، يُحرمون منه للحجّ والعمرة.","place"],["المغيرة","المُغِيرة بن شُعْبة","صحابيٌّ من ثقيف، وقف بالسيف يحرس النبيّ ﷺ في الحديبية.","person"],["النجاشي","النَّجاشيّ","ملك الحبشة العادل، الذي أحسن إلى المسلمين المهاجرين إليه.","person"],["بنو بكر","بنو بَكْر","قبيلةٌ عربيّة حليفةٌ لقريش، كانت بينها وبين خزاعة عداوةٌ قديمة.","group"],["أم سلمة","أمّ سَلَمة","زوجة النبيّ ﷺ وأمّ المؤمنين، خرجت معه في الحديبية، وأشارت عليه برأيٍ حكيم.","person"],["العنبر","العَنْبَر","حوت بحريّ ضخم"],["وأشعره","أَشْعَرَ","شقّ جانب سنام البعير قليلًا حتى يسيل دمه، علامةً أنّه هدي"],["واحتسب","احْتَسَبَ","اصبر واطلب الأجر من الله"],["هودجها","الهَوْدَج","مقعد مغطّى على ظهر الجمل تركب فيه المرأة"],["كنانته","الكِنانة","جعبة صغيرة توضع فيها السهام"],["المِغفر","المِغْفَر","غطاء من حديد يلبسه المقاتل على رأسه"],["الدنيّة","الدَّنِيَّة","الأمر الذي فيه ذلّ ونقص"],["جويرية","جُوَيْرِية بنت الحارث","بنت سيّد بني المصطلق، تزوّجها النبيّ ﷺ فصارت من أمّهات المؤمنين، وكانت بركةً على قومها.","person"],["القعدة","ذو القَعْدة","الشهر الحادي عشر من الشهور الهجريّة، وهو من الأشهر الحُرُم التي يُمنع فيها القتال.","thing"],["الحليس","الحُلَيْس بن عَلْقَمة","سيّد الأحابيش، لمّا رأى الهدي طلب من قريش ألّا تصدّ المسلمين عن البيت.","person"],["الخَبَط","الخَبَط","ورق شجر يُضرب بالعصا فيتساقط، تأكله الإبل"],["جزائر","الجَزُور (ج جَزائر)","نوق تُذبح ويُؤكل لحمها"],["العِقد","العِقْد","قلادة تُلبس في العنق"],["الهدي","الهَدْي","إبل وأنعام تُساق إلى مكّة لتُذبح تقرّبًا إلى الله"],["الثَّمَد","الثَّمَد","ماء قليل في حفرة"],["العير","العِير","قافلة إبل تحمل التجارة"],["الإفك","الإِفْك","الكذب الشديد والاتّهام الباطل"],["القُرُب","القِراب (ج قُرُب)","أغماد السيوف وأغلفتها، أي سيوف غير مسلولة"],["زجرها","زَجَرَ","صاح بها ليحثّها على النهوض"],["نزحوه","نَزَحَ","أخذوا ماءه كلّه حتى نفد"],["العُوذ","العُوذ","النوق التي ولدت حديثًا؛ أي جاؤوا ليقيموا طويلًا"],["وَضوئه","الوَضُوء","الماء الذي يتوضّأ به"],["بغرزه","الغَرْز","ركاب الرَّحل؛ أي الزم أمره واتّبعه دائمًا"],["أفلاذ","الفِلْذَة (ج أفلاذ)","قطع؛ أي أعزّ أبنائها ورجالها"],["ثمامة","ثُمامة بن أُثال","سيّد بني حنيفة من أهل اليمامة، أُسر ثم أسلم، ومنع القمح عن قريش حتى يأذن النبيّ ﷺ.","person"],["عبيدة","أبو عُبيدة بن الجرّاح","صحابيٌّ من السابقين إلى الإسلام، سمّاه النبيّ ﷺ أمين هذه الأمّة.","person"],["عسفان","عُسْفان","بلدةٌ على الطريق بين المدينة ومكّة، قريبةٌ من مكّة.","place"],["صفوان","صفوان بن المُعَطَّل","صحابيٌّ كان يسير خلف الجيش، فوجد عائشة وحدها فحملها على ناقته إلى الجيش.","person"],["خزاعة","خُزاعة","قبيلةٌ عربيّة قرب مكّة، كانت حليفةً لبني هاشم ومحبّةً للنبيّ ﷺ تنصح له.","group"],["حنطةٍ","الحِنْطَة","القمح"],["يجيش","جاشَ","يفور ويتدفّق"],["صبوتَ","صَبَا","تركت دين آبائك إلى دين آخر"],["أناخ","أَنَاخَ","جعل الجمل يبرك على الأرض"],["فسُرّي","سُرِّيَ عنه","زال عنه ما كان فيه من شدّة"],["لأمة","اللَّأْمَة","عُدّة الحرب من درع وسلاح"],["خلأت","خَلَأَت","بركت الناقة وأبت أن تقوم"],["بخلُق","الخُلُق","طبع وعادة"],["عيبة","العَيْبَة","موضع السرّ والثقة؛ أي كانوا أهل نصحه وثقته"],["يرسف","رَسَفَ","يمشي ببطء وثقل لأنّه مقيّد"],["مِسعَرُ","مِسْعَر","مُشعل حرب يوقد نارها"],["غران","بطن غُرَان","وادٍ بين المدينة ومكّة قرب عُسفان، أُصيب عنده أصحاب الرجيع.","place"],["زينب","زينب بنت رسول الله ﷺ","كبرى بنات النبيّ ﷺ، أجارت زوجها أبا العاص حين جاءها هاربًا.","person"],["خالد","خالد بن الوليد","فارس قريش وقائد خيلها، أسلم بعد الحديبية، فسمّاه النبيّ ﷺ سيف الله.","person"],["بديل","بُدَيْل بن وَرْقاء","سيّدٌ من خزاعة، نقل للنبيّ ﷺ خبر قريش، ثم حمل كلامه إليهم.","person"],["عروة","عروة بن مسعود الثقفيّ","سيّدٌ من ثقيف أهل الطائف، جاء يفاوض عن قريش، ثم أسلم بعد ذلك.","person"],["قيصر","قَيْصَر","لقبُ ملك الروم، وكان من أعظم ملوك ذلك الزمان.","person"],["كسرى","كِسْرى","لقبُ ملك الفُرس، وكان من أعظم ملوك ذلك الزمان.","person"],["سهيل","سُهَيْل بن عمرو","خطيبُ قريش وأحد سادتها، أرسلته لكتابة الصلح، ثم أسلم يوم فتح مكّة.","person"],["بصير","أبو بَصِير","صحابيٌّ أسلم بمكّة وفرّ إلى المدينة، فلمّا رُدّ أقام على ساحل البحر يعترض قوافل قريش.","person"],["ضلع","الضِّلَع","عظم مقوّس من عظام جانب الصدر"],["قلّد","قَلَّدَ","علّق في عنق الهدي قلادة علامةً أنّه للذبح"],["ختن","الخَتَن","زوج البنت"],["سِيف","السِّيف","ساحل البحر"],["عوف","عبد الرحمن بن عوف","صحابيٌّ من السابقين إلى الإسلام ومن العشرة المبشّرين بالجنّة، وكان تاجرًا كريمًا.","person"]],"mk":[["العباس بن عبد المطلب","العَبّاس بن عَبْد المُطَّلِب","عمّ النبيّ ﷺ، حضر بيعة العقبة ليطمئنّ على ابن أخيه، وأسلم بعد ذلك.","person"],["عبد الله بن جدعان","عَبْد الله بن جُدْعان","سيّدٌ من قريش مشهور بالكرم، تحالفت القبائل في داره على نصرة المظلوم.","person"],["الوليد بن المغيرة","الوَليد بن المُغيرة","من أغنى سادة قريش وأشدّهم عداوةً للنبيّ ﷺ، وهو أبو خالد بن الوليد.","person"],["جعفر بن أبي طالب","جَعْفَر بن أبي طالِب","ابن عمّ النبيّ ﷺ وأخو عليّ، تكلّم عن المسلمين أمام النجاشي فأقنعه.","person"],["خباب بن الأرت","خَبّاب بن الأَرَتّ","صحابيّ من أوائل المسلمين، عذّبته قريش كثيرًا، وكان يعلّم الناس القرآن.","person"],["عمرو بن العاص","عَمْرو بن العاص","من دهاة قريش، أرسلوه ليردّ المهاجرين من الحبشة، ثم أسلم بعد سنين.","person"],["المطعم بن عدي","المُطْعِم بن عَدِيّ","سيّدٌ من قريش لم يُسلم، لكنّه أجار النبيّ ﷺ وحماه حين رجع من الطائف.","person"],["أسعد بن زرارة","أَسْعَد بن زُرارة","من أوائل من أسلم من الخزرج في يثرب، نزل عنده مصعب بن عمير.","person"],["زيد بن حارثة","زَيْد بن حارِثة","كان عبدًا عند خديجة فوهبته للنبيّ ﷺ، فأعتقه وتبنّاه، ومن أوّل من أسلم.","person"],["شعب أبي طالب","شِعْب أبي طالِب","وادٍ صغير بين جبال مكّة، حوصر فيه بنو هاشم وبنو المطّلب ثلاث سنين.","place"],["سدرة المنتهى","سِدْرة المُنْتَهى","شجرةٌ عظيمة في أعلى السماوات، وصل إليها النبيّ ﷺ ليلة المعراج.","place"],["سعد بن معاذ","سَعْد بن مُعاذ","سيّد الأوس في يثرب، لمّا أسلم أسلم قومه كلّهم.","person"],["عبد المطلب","عَبْد المُطَّلِب","جدّ النبيّ ﷺ وسيّدٌ في قريش، كفله بعد موت أمّه، ومات والنبيّ ﷺ في الثامنة.","person"],["بني المطلب","بَنو المُطَّلِب","أبناء المطّلب أخي هاشم، وقفوا مع بني هاشم يحمون النبيّ ﷺ في الحصار.","group"],["أبا الوليد","أَبو الوَليد","كنية عتبة بن ربيعة، سيّدٍ كبيرٍ من سادة قريش.","person"],["بيت المقدس","بَيْت المَقْدِس","مدينة القدس في فلسطين، وفيها المسجد الأقصى.","place"],["قيس عيلان","قَيْس عَيْلان","قبائل عربيّة كبيرة، منها هوازن وثقيف، قاتلت قريشًا في حرب الفجار.","group"],["أبا عمارة","أَبو عُمارة","كنية حمزة بن عبد المطّلب، عمّ النبيّ ﷺ.","person"],["يناكحوهم","ناكَحَ","تزوّج منهم وزوّجهم"],["يبايعوهم","بايَعَ","باع لهم واشترى منهم"],["البطارقة","البَطارِقة","كبار رجال الدولة والقادة عند ملوك النصارى"],["بني هاشم","بَنو هاشِم","عشيرة النبيّ ﷺ من قريش، يُنسبون إلى جدّه الأكبر هاشم.","group"],["أبو طالب","أَبو طالِب","عمّ النبيّ ﷺ وأبو عليّ وجعفر، كفله صغيرًا وحماه من قريش، ومات ولم يُسلم.","person"],["ابن هشام","ابن هِشام","عالمٌ قديم كتب سيرة النبيّ ﷺ في كتابٍ مشهور اسمه «سيرة ابن هشام».","person"],["المعدوم","المَعْدوم","الفقير الذي لا يملك شيئًا"],["أصلابهم","الأَصْلاب","الآباء؛ والمعنى: أولادهم وذرّيّاتهم"],["بني سعد","بَنو سَعْد","قبيلةٌ من هوازن تسكن البادية، عاش فيها النبيّ ﷺ رضيعًا عند حليمة.","group"],["أم أيمن","أُمّ أَيْمَن","خادمة آمنة وحاضنة النبيّ ﷺ في صغره، وكان يحبّها ويكرمها كثيرًا.","person"],["أبو لهب","أَبو لَهَب","عمّ النبيّ ﷺ، كان من أشدّ أعدائه، ونزلت فيه وفي امرأته سورة المسد.","person"],["أم جميل","أُمّ جَميل","زوجة أبي لهب، كانت تؤذي النبيّ ﷺ، وفيها نزل: «وامرأته حمّالة الحطب».","person"],["النجاشي","النَّجاشيّ","لقب ملك الحبشة، واسمه أصحمة، ملكٌ نصرانيّ عادل حمى المسلمين، ثم أسلم.","person"],["أبو جهل","أَبو جَهْل","عمرو بن هشام، من أشدّ أعداء النبيّ ﷺ في قريش، قُتل كافرًا يوم بدر.","person"],["الفاروق","الفاروق","لقب عمر بن الخطّاب؛ لأنّ الله فرّق به بين الحقّ والباطل.","person"],["الأنصار","الأَنْصار","أهل يثرب من الأوس والخزرج الذين آمنوا بالنبيّ ﷺ ونصروه.","group"],["الثريد","الثَّريد","خبز مقطّع يُبلّ بمرق اللحم، كان من أفخر طعام العرب"],["يمنعوه","مَنَعَه","حماه ودافع عنه من الأعداء"],["لينحرنّ","نَحَرَ","ذبح، وأصلها ذبح الإبل بطعنها في أعلى الصدر"],["الغمام","الغَمام","السحاب"],["مظلمته","المَظْلِمة","الحقّ الذي أُخذ من صاحبه ظلمًا"],["صداقها","الصَّداق","المهر الذي يدفعه الزوج لزوجته"],["السويق","السَّويق","دقيق قمح أو شعير محمّص، يُخلط بالماء ويؤكل"],["زمّلوني","زَمِّلوني","غطّوني ولفّوني بالثياب"],["صباحاه","يا صَباحاه","نداء يُصاح به عند الخطر ليجتمع الناس"],["بزمزمة","الزَّمْزَمة","كلام خفيّ غير مفهوم يتمتم به الكاهن"],["متوشّحًا","مُتَوَشِّحًا","معلّقًا السلاح على كتفه ومائلًا على صدره"],["يغتاله","اغْتالَ","قتله غدرًا وفي خفية"],["أفنُهدف","أَهْدَفَ","جعل نفسه هدفًا؛ أي نعرّض أنفسنا لسهام العرب"],["الحبشة","الحَبَشة","بلادٌ في شرق إفريقيا عبر البحر الأحمر (إثيوبيا اليوم)، هاجر إليها المسلمون.","place"],["الطائف","الطّائف","مدينةٌ في الجبال قرب مكّة تسكنها ثقيف، خرج إليها النبيّ ﷺ يدعو أهلها.","place"],["البراق","البُراق","دابّةٌ بيضاء أكبر من الحمار ودون البغل، ركبها النبيّ ﷺ ليلة الإسراء.","thing"],["الطفيل","الطُّفَيْل بن عَمْرو الدَّوْسيّ","سيّد قبيلة دوس وشاعرها، أسلم في مكّة ورجع يدعو قومه.","person"],["الخزرج","الخَزْرَج","إحدى القبيلتين الكبيرتين في يثرب، صار المسلمون منها من الأنصار.","group"],["العقبة","العَقَبة","مكانٌ عند منى قرب مكّة، بايع فيه الأنصارُ النبيَّ ﷺ سرًّا.","place"],["الركب","الرَّكْب","جماعة المسافرين معًا على الإبل أو الدوابّ"],["القِدح","القِدْح","سهم صغير بلا ريش يُكتب عليه ويُسحب في القرعة"],["الدية","الدِّيَة","مال يُدفع لأهل القتيل عوضًا عن دمه"],["الجدب","الجَدْب","قلّة المطر ويبس الأرض وقلّة الطعام"],["يحوطه","حاطَه","يحميه ويرعاه ويهتمّ بأمره"],["النَّبل","النَّبْل","السهام التي تُرمى بالقوس"],["الجَهد","الجَهْد","التعب والمشقّة الشديدة"],["وتقري","قَرى الضَّيف","أكرمه وقدّم له الطعام"],["نوائب","النَّوائب","المصائب والشدائد التي تنزل بالناس"],["مِشكاةٍ","المِشْكاة","فتحة في الجدار يوضع فيها المصباح؛ والمعنى: مصدر واحد"],["جواره","الجِوار","الحماية والأمان، يمنحها سيّد لمن يطلبها"],["عِيرهم","العِير","قافلة الإبل التي تحمل التجارة"],["أبرهة","أَبْرَهة الحَبَشيّ","قائدٌ حبشيّ حكم اليمن، جاء بجيشٍ فيه فيلة ليهدم الكعبة، فأهلكه الله بالطير.","person"],["حليمة","حَليمة السَّعْديّة","المرأة التي أرضعت النبيّ ﷺ وربّته صغيرًا في بادية بني سعد.","person"],["نينوى","نِينَوى","مدينةٌ قديمة في العراق قرب الموصل اليوم، بعث الله إليها النبيّ يونس.","place"],["الأوس","الأَوْس","القبيلة الكبيرة الثانية في يثرب مع الخزرج، ومنها سعد بن معاذ.","group"],["أتان","الأَتان","أنثى الحمار"],["أقرع","أَقْرَعَ","أجرى قرعة ليختار بالحظّ"],["نَسَمةً","النَّسَمة","إنسان أو نفس؛ والمعنى: طفل مبارك"],["قَزَعة","القَزَعة","قطعة صغيرة متفرّقة من السحاب"],["ثِمالُ","الثِّمال","ملجأ يرعى اليتامى ويطعمهم ويقوم بأمرهم"],["حلفًا","الحِلْف","اتّفاق وعهد بين جماعات على التعاون والتناصر"],["بَكرة","البَكْرة","الناقة الفتيّة الشابّة"],["عصمةٌ","العِصْمة","حماية ومَلجأ يمنع من الأذى"],["سدنة","السَّدَنة","خدّام الكعبة القائمون على مفاتيحها وشؤونها"],["أحاجّ","حاجَّ","دافع واحتجّ لصالحه"],["آمنة","آمِنة بِنت وَهْب","أمّ النبيّ ﷺ، ماتت بالأبواء في طريق عودتها من يثرب، وهو ابن ستّ سنين.","person"],["يثرب","يَثْرِب","الاسم القديم للمدينة المنوّرة قبل أن يهاجر إليها النبيّ ﷺ.","place"],["بصرى","بُصْرى","مدينةٌ قديمة في جنوب الشام (سوريا اليوم)، كانت قوافل قريش تصل إليها.","place"],["ثقيف","ثَقيف","القبيلة التي تسكن الطائف، ردّت النبيّ ﷺ وآذته حين جاء يدعوها.","group"],["عداس","عَدّاس","غلامٌ نصرانيّ من نينوى، قدّم العنب للنبيّ ﷺ في بستانٍ قرب الطائف.","person"],["عكاظ","عُكاظ","أشهر أسواق العرب قبل الإسلام، قرب الطائف، يجتمعون فيه للتجارة والشعر.","place"],["نذر","نَذَرَ","ألزم نفسه أمام الله أن يفعل شيئًا إن تحقّق ما يتمنّاه"],["تدرّ","دَرَّت","أخرجت الحليب من ضرعها"],["طستٍ","الطَّسْت","إناء كبير واسع يُغسل فيه"],["تبًّا","تَبًّا","دعاء بالهلاك والخسارة"],["قِطف","القِطْف","عنقود من العنب"]]};
const P=Object.keys(SG);
const DIA=/[ً-ْٰـ]/;
const isL=c=>c&&/[ء-ي]/.test(c);
const nz=s=>s.replace(/[ً-ْٰـ]/g,'');
const PRE=new Set(['','و','ف','ب','ل','ك','ال','وال','فال','بال','كال','لل','ول','فل','وب','فب','ولل','فلل']);
const IDX={};for(const p of P)IDX[p]=SG[p].map(e=>({n:nz(e[0]),h:e[1],m:e[2],t:e[3]||''}));window.SGD={IDX};
const TL={person:'شخصيّةٌ في القصّة',group:'قومٌ في القصّة',place:'مكانٌ في القصّة',event:'حدثٌ في القصّة',thing:'في هذه القصّة'};
const css=`.sgw{border-bottom:1.5px dotted rgba(var(--acr),.75);cursor:pointer;padding-bottom:1px}
.sgw:focus-visible{outline:2px solid rgba(var(--acr),.5);outline-offset:2px}
.sgar{position:absolute;top:50%;z-index:5;width:34px;height:34px;margin-top:-17px;border-radius:50%;display:grid;place-items:center;background:rgba(var(--k-paperr),.82);border:1px solid rgba(var(--acr),.35);color:var(--ac);box-shadow:0 2px 10px rgba(var(--k-inkr),.12);transition:opacity .25s}
.sgar svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.sgar.nx{left:4px}.sgar.pv{right:4px}
.sgar[hidden]{display:none}.sgar.off{opacity:.35}
.sgar.nx.pulse{animation:sgp 1.4s ease-in-out infinite}
@keyframes sgp{0%,100%{transform:translateX(0);box-shadow:0 0 0 0 rgba(var(--acr),.35)}50%{transform:translateX(-4px);box-shadow:0 0 0 8px rgba(var(--acr),0)}}
@media (prefers-reduced-motion:reduce){.sgar.nx.pulse{animation:none}}
.sgov .hjw,.sgov .mdw,.sgov .bdw,.sgov .uhw,.sgov .azw,.sgov .hbw,.sgov .mkw{padding-inline:42px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const SKIP='button,svg,.sgw,.mkgw,.gw,[class*="aya"],[class*="src"],[class*="nav"],[class*="parts"],.mkch,.azch,.hbch,.hjbr,.mdbr,.bdbr,.uhbr,.azbr,.hbbr,.mkbr';
function mark(box,p){const L=IDX[p];if(!L)return;const used=new Set();
 const ov=box.closest('section')||box;if(!ov._sgn)ov._sgn=new Map();const cn=ov.querySelector('.'+p+'n'),cp=ov.querySelector('.'+p+'pt');const cid=cn?(cp?cp.textContent.trim()+'|':'')+cn.textContent.trim():'';
 box.querySelectorAll('.sgw').forEach(e=>used.add(+e.dataset.sg));
 const tw=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,{acceptNode:t=>{const pe=t.parentElement;return(!pe||pe.closest(SKIP)||!/[ء-ي]/.test(t.nodeValue))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),ns=[];
 while(tw.nextNode())ns.push(tw.currentNode);
 for(const t0 of ns){let t=t0;
  for(;;){const v=t.nodeValue;let map=[],n='';for(let i=0;i<v.length;i++){if(!DIA.test(v[i])){map.push(i);n+=v[i]}}map.push(v.length);
   let best=null;
   L.forEach((e,k)=>{if(used.has(k))return;if(e.t&&cid&&ov._sgn.has(k)&&ov._sgn.get(k)!==cid)return;let from=0;for(;;){const i=n.indexOf(e.n,from);if(i<0)break;from=i+1;
     const j=i+e.n.length;if(isL(n[j]))continue;let s=i;while(s>0&&isL(n[s-1]))s--;if(!PRE.has(n.slice(s,i)))continue;
     if(!best||i<best.i)best={i,j,k};break}});
   if(!best)break;used.add(best.k);if(L[best.k].t&&cid&&!ov._sgn.has(best.k))ov._sgn.set(best.k,cid);
   const a=map[best.i];let b=map[best.j];while(b<v.length&&DIA.test(v[b]))b++;
   const mid=t.splitText(a),rest=mid.splitText(b-a),sp=document.createElement('span');
   sp.className='sgw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.sg=best.k;sp.dataset.sp=p;
   mid.replaceWith(sp);sp.appendChild(mid);t=rest}}}
function pop(p,k){const e=IDX[p][k];if(!e)return;const h=SG[p][k][1];
 if(typeof gwPop==='function'){gwPop(h,e.m,e.t?(TL[e.t]||TL.thing):'معناها في هذه القصّة');const g=document.getElementById('gwp');if(g)g.style.zIndex='80';return}
 alert(h+': '+e.m)}
const ARR=(d)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function setup(ov,p){if(ov._sg)return;ov._sg=1;
 const box=ov.querySelector('.'+p+'c'),nx=ov.querySelector('[data-'+p+'nx]'),pv=ov.querySelector('[data-'+p+'pv]');
 if(box){let q=0;const run=()=>{q=0;try{mark(box,p)}catch(e){}};run();
  new MutationObserver(()=>{if(!q)q=requestAnimationFrame(run)}).observe(box,{childList:true,subtree:true})}
 if(!nx)return;
 ov.classList.add('sgov');
 const a=document.createElement('button');a.className='sgar nx';a.type='button';a.setAttribute('aria-label','البطاقة التالية');a.innerHTML=ARR('M15 5l-7 7 7 7');
 const b=document.createElement('button');b.className='sgar pv';b.type='button';b.setAttribute('aria-label','البطاقة السابقة');b.innerHTML=ARR('M9 5l7 7-7 7');
 const host=ov.querySelector('.'+p+'w')||ov;if(getComputedStyle(host).position==='static')host.style.position='relative';
 host.appendChild(a);host.appendChild(b);
 let moves=+(localStorage.getItem('hqSgMoves')||0);if(moves<4)a.classList.add('pulse');
 const sync=()=>{a.hidden=nx.hidden;a.classList.toggle('off',nx.getAttribute('aria-disabled')==='true'||nx.disabled);b.hidden=!pv||pv.hidden};
 sync();new MutationObserver(sync).observe(nx.parentElement||ov,{attributes:true,subtree:true,childList:true});
 const go=btn=>{if(!btn)return;btn.click();if(a.classList.contains('pulse')){moves++;try{localStorage.setItem('hqSgMoves',moves)}catch(e){}if(moves>=4)a.classList.remove('pulse')}};
 a.addEventListener('click',e=>{e.stopPropagation();go(nx)});
 b.addEventListener('click',e=>{e.stopPropagation();go(pv)});
 for(const t of ['pointerdown','touchstart','mousedown'])for(const x of [a,b])x.addEventListener(t,e=>e.stopPropagation(),{passive:true});
}
document.addEventListener('click',e=>{const w=e.target.closest&&e.target.closest('.sgw');if(!w)return;e.stopPropagation();e.preventDefault();pop(w.dataset.sp,+w.dataset.sg)},true);
document.addEventListener('keydown',e=>{const w=e.target.closest&&e.target.closest('.sgw');if(w&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();pop(w.dataset.sp,+w.dataset.sg)}},true);
const scan=()=>document.querySelectorAll('body>section[role=dialog]').forEach(ov=>{const p=ov.className.split(' ')[0];if(SG[p])setup(ov,p)});
new MutationObserver(ms=>{for(const m of ms)for(const x of m.addedNodes)if(x.nodeType===1&&x.tagName==='SECTION'){setTimeout(scan,40);return}}).observe(document.body,{childList:true});
})();

;
/* ==== js/feat/073-nabi-merge.js ==== */
/*NABI-MERGE*/(function(){
/* حقيبة واحدة «مع النبي ﷺ» في الرئيسيّة، وفيها ثلاثة أبواب: «على خُطاه» و«كأنّك معه» و«سنّةٌ تعود» (حقيبة b6).
   الحقيبتان تبقيان كما هما في البيانات (الأسماء والمعرّفات والتقدّم المحفوظ والطريق والجوائز)، ويتغيّر العرض فقط. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iA=()=>BAGS.findIndex(b=>b.id==='b1'),iS=()=>BAGS.findIndex(b=>b.id==='bs'),iU=()=>BAGS.findIndex(b=>b.id==='b6');
if(iA()<0||iS()<0)return;
const T='مع النبي ﷺ';
const css=`.nbc{display:flex;flex-direction:column;gap:14px;margin-top:6px}
.nbd{position:relative;display:flex;align-items:center;gap:16px;width:100%;text-align:start;padding:20px 18px;border-radius:22px;background:var(--k-fbf7ee,#fbf7ee);border:1px solid rgba(var(--k-inkr,42,36,28),.1);color:var(--k-2a241c,#2a241c);box-shadow:0 6px 18px rgba(var(--k-inkr,42,36,28),.06);overflow:hidden;transition:transform .15s}
.nbd:active{transform:scale(.985)}
.nbd{border:1.5px solid color-mix(in srgb,var(--c) 32%,transparent)!important;background:color-mix(in srgb,var(--c) 6%,var(--k-fbf7ee,#fbf7ee))!important} .nbd::before{content:'';position:absolute;top:-46px;inset-inline-end:-38px;width:128px;height:128px;border-radius:50%;background:color-mix(in srgb,var(--c) 11%,transparent);pointer-events:none} .nbd::after{content:'';position:absolute;bottom:-30px;inset-inline-end:44px;width:60px;height:60px;border-radius:50%;border:1.5px dashed color-mix(in srgb,var(--c) 30%,transparent);pointer-events:none} .nbd>*{position:relative}
.nbd .ni{flex:0 0 58px;height:58px;border-radius:18px;display:grid;place-items:center;background:color-mix(in srgb,var(--c) 13%,transparent);color:var(--c)}
.nbd .ni svg{width:34px;height:34px;fill:none;stroke:currentColor;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.nbd .nt{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.nbd b{font:700 25px/1.35 "Amiri",serif;color:var(--k-2a241c,#2a241c)}
.nbd span{font:400 15px/1.7 "Noto Naskh Arabic",serif;color:var(--k-6b5e4a,#6b5e4a)}
.nbd small{font:600 12.5px "Noto Naskh Arabic",serif;color:var(--c)}
.nbd i{font-style:normal;font-size:22px;color:var(--k-8a7d68,#8a7d68)}
.nbn{margin:22px 0 0;text-align:center;font:400 13.5px/1.8 "Noto Naskh Arabic",serif;color:var(--k-8a7d68,#8a7d68)}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cnt=(n,one,two,pl,sg)=>n===1?one:n===2?two:(n%100>=3&&n%100<=10)?ar(n)+' '+pl:ar(n)+' '+sg;
const STO=['MAKKA','HIJRA','MADINA','BADR','UHUD','AHZAB','HUDAYBIYA'];
function aDone(){const b=BAGS[iA()];let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}return [d,b.titles.length]}
function nabi(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}try{if(typeof setAc==='function')setAc(null)}catch(e){}
 const A=BAGS[iA()],S=BAGS[iS()],U=iU()>=0?BAGS[iU()]:null,[d,n]=aDone(),ns=STO.filter(k=>window[k]&&window[k].open).length;
 const app=document.getElementById('app');
 app.innerHTML=`<section class="scr open pop nbs"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${A.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${T}</h2><p class="sub">سيرتُه وهديُه… في حقيبةٍ واحدة</p>
 <div class="nbc">
 <button class="nbd" data-bag="${iA()}" style="--c:${A.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="24" cy="22" r="8"/><circle cx="42" cy="24" r="7"/><path d="M10 52c2-12 8-18 14-18s12 6 14 18M32 52c2-10 6-15 10-15s9 5 11 15"/></svg></span><span class="nt"><b>كأنّك معه ﷺ</b><span>هديُه في يومك: كيف كان يعامل الناس</span><small>${d?`أتممتَ ${ar(d)} من ${cnt(n,'عنوان واحد','عنوانين','عناوين','عنوانًا')}`:cnt(n,'عنوان واحد','عنوانان','عناوين','عنوانًا')}</small></span><i aria-hidden="true">‹</i></button>
 <button class="nbd" data-bag="${iS()}" style="--c:${S.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 52c10-4 14-16 24-20s16-14 20-24"/><circle cx="10" cy="52" r="3.5"/><circle cx="54" cy="8" r="3.5"/><path d="M30 34l-3-5"/></svg></span><span class="nt"><b>على خُطاه ﷺ</b><span>قصّة حياته بالترتيب، محطّةً بعد محطّة</span><small>${cnt(ns,'محطّة واحدة','محطّتان','محطّات','محطّة')} من السيرة</small></span><i aria-hidden="true">‹</i></button>
 ${U?`<button class="nbd" data-bag="${iU()}" style="--c:${U.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="9"/><path d="M32 9v7M32 48v7M9 32h7M48 32h7M16 16l5 5M43 43l5 5M16 48l5-5M43 21l5-5"/></svg></span><span class="nt"><b>${U.name}</b><span>سننه في يومك، من الاستيقاظ إلى النوم</span><small>${cnt(U.titles.length,'عنوان واحد','عنوانان','عناوين','عنوانًا')}</small></span><i aria-hidden="true">‹</i></button>`:''}
 </div><p class="nbn">ابدأ بأيّها شئت، ويُحفظ ما تتمّه في كلٍّ منها.</p></section>`;
 window.scrollTo(0,0)}
window.NABI={open:nabi};
function patchHome(sec){const g=sec.querySelector('.bags');if(!g||g.dataset.nb)return;g.dataset.nb=1;
 const bs=g.querySelector(`[data-bag="${iS()}"]`);if(bs)bs.remove();if(iU()>=0){const u=g.querySelector(`[data-bag="${iU()}"]`);if(u)u.remove()}
 const a=g.querySelector(`[data-bag="${iA()}"]`);if(!a)return;
 a.removeAttribute('data-bag');a.setAttribute('data-nabi','');a.setAttribute('aria-label',T);
 const bn=a.querySelector('.bn');if(bn)bn.textContent=T;
 let sb=a.querySelector('.bsub');if(!sb){sb=document.createElement('small');sb.className='bsub';a.appendChild(sb)}sb.textContent='سيرتُه وهديُه'}
function patchBag(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x)return;
 const nm=h.textContent.trim();if(nm!==BAGS[iA()].name&&nm!==BAGS[iS()].name&&!(iU()>=0&&nm===BAGS[iU()].name))return;
 x.removeAttribute('data-home');x.setAttribute('data-nabi','');x.setAttribute('aria-label','رجوع إلى «'+T+'»')}
function scan(){const sec=document.querySelector('#app>section');if(!sec)return;if(sec.classList.contains('home'))patchHome(sec);else if(!sec.classList.contains('nbs'))patchBag(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-nabi]');if(!t)return;e.stopPropagation();e.preventDefault();nabi()},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();

;
/* ==== js/feat/074-sura-merge.js ==== */
/*SURA-MERGE*/(function(){
/* حقيبة واحدة «١١٤» في الرئيسيّة، وفيها ثلاثة أبواب: «تعرّف على السور» (حقيبة b4) و«ورتِّل» (حقيبة b11: التجويد) و«نحن نقصُّ عليك» (حقيبة b12: قصص الأنبياء).
   «السور» (حقيبة b15: القراءة والحفظ) انتقلت إلى داخل «طمأنينة»: انظر 119-hifz-b7.js. هنا يبقى اسمها، وتُحذف من الرئيسيّة.
   الحقائب تبقى كما هي في البيانات (المعرّفات والتقدّم المحفوظ والحفظ والمراجعة)، ويتغيّر العرض فقط.
   «السُّوَر» (اسمها قبلُ «آياتٌ في الصدور» ثمّ «الصُّحُف المكرّمة»، وغيّره إسماعيل في ٢٢ كانون الأوّل ٢٠٢٦). */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iK=()=>BAGS.findIndex(b=>b.id==='b4'),iQ=()=>BAGS.findIndex(b=>b.id==='b15'),iR=()=>BAGS.findIndex(b=>b.id==='b11'),iN=()=>BAGS.findIndex(b=>b.id==='b12');
if(iK()<0||iQ()<0)return;
const T='١١٤',NK='تعرّف على السور',NQ='السُّوَر';
BAGS[iQ()].name=NQ;
if(typeof LEARN!=='undefined'&&LEARN.b15)LEARN.b15='سورٌ كاملة (الحجر والسجدة): تقرؤها صفحةً صفحة مع معاني كلماتها، وتحفظها خطوةً خطوة مع التفسير الميسّر.';
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cnt=(n,one,two,pl,sg)=>n===1?one:n===2?two:(n%100>=3&&n%100<=10)?ar(n)+' '+pl:ar(n)+' '+sg;
function rLine(){const b=BAGS[iR()],n=b.titles.length;let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}
 return d?`أتممتَ ${ar(d)} من ${cnt(n,'درس واحد','درسين','دروس','درسًا')}`:cnt(n,'درس واحد','درسان','دروس','درسًا')}
function nLine(){const b=BAGS[iN()],n=b.titles.length;let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}
 return d?`أتممتَ ${ar(d)} من ${cnt(n,'قصّة واحدة','قصّتين','قصص','قصّة')}`:cnt(n,'قصّة واحدة','قصّتان','قصص','قصّة')}
function hub(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}try{if(typeof setAc==='function')setAc(null)}catch(e){}
 const K=BAGS[iK()],Q=BAGS[iQ()],R=iR()>=0?BAGS[iR()]:null,N=iN()>=0?BAGS[iN()]:null,app=document.getElementById('app');
 app.innerHTML=`<section class="scr open pop nbs sbs"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${K.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${T}</h2><p class="sub">سور القرآن وقصصه… تعرّفها، وترتّلها، وتقرأ قصصها</p>
 <div class="nbc">
 <button class="nbd" data-bag="${iK()}" style="--c:${K.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="28" cy="28" r="14"/><path d="M38 38l14 14"/><path d="M22 28h12M28 22v12"/></svg></span><span class="nt"><b>${NK}</b><span>مقصد كلّ سورة، وموضعها في المصحف، وما تتميّز به</span><small>${cnt(K.titles.length,'سورة واحدة','سورتان','سور','سورة')}</small></span><i aria-hidden="true">‹</i></button>
 ${R?`<button class="nbd" data-bag="${iR()}" style="--c:${R.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 34c6 0 6-10 12-10s6 20 12 20 6-20 12-20 6 10 12 10"/><path d="M8 50h48"/></svg></span><span class="nt"><b>${R.name}</b><span>أحكام التجويد، وكيف تقرأ علامات الضبط في المصحف</span><small>${rLine()}</small></span><i aria-hidden="true">‹</i></button>`:''}
 ${N?`<button class="nbd" data-bag="${iN()}" style="--c:${N.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 12h28l8 8v32H14z"/><path d="M42 12v8h8M22 28h20M22 36h20M22 44h12"/></svg></span><span class="nt"><b>${N.name}</b><span>قصص الأنبياء عليهم السلام كما جاءت في القرآن</span><small>${nLine()}</small></span><i aria-hidden="true">‹</i></button>`:''}
 </div><p class="nbn">ابدأ بأيّها شئت، ويُحفظ ما تتمّه في كلٍّ منها.</p></section>`;
 window.scrollTo(0,0)}
window.SURA={open:hub};
function patchHome(sec){const g=sec.querySelector('.bags');if(!g||g.dataset.sb)return;g.dataset.sb=1;
 const q=g.querySelector(`[data-bag="${iQ()}"]`);if(q)q.remove();[iR(),iN()].forEach(k=>{if(k<0)return;const r=g.querySelector(`[data-bag="${k}"]`);if(r)r.remove()})
 const a=g.querySelector(`[data-bag="${iK()}"]`);if(!a)return;
 a.removeAttribute('data-bag');a.setAttribute('data-sura','');a.setAttribute('aria-label',T);
 let sb=a.querySelector('.bsub');if(!sb){sb=document.createElement('small');sb.className='bsub';a.appendChild(sb)}sb.textContent='تعرّفها، ورتّلها'}
function patchBag(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x)return;
 const nm=h.textContent.trim();if(nm!==BAGS[iK()].name&&!(iR()>=0&&nm===BAGS[iR()].name)&&!(iN()>=0&&nm===BAGS[iN()].name))return;
 if(nm===BAGS[iK()].name)h.textContent=NK;
 x.removeAttribute('data-home');x.setAttribute('data-sura','');x.setAttribute('aria-label','رجوع إلى «'+T+'»')}
function scan(){const sec=document.querySelector('#app>section');if(!sec)return;if(sec.classList.contains('home'))patchHome(sec);else if(!sec.classList.contains('sbs'))patchBag(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-sura]');if(!t)return;e.stopPropagation();e.preventDefault();hub()},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();

;
/* ==== js/feat/075-last-merge.js ==== */
/*LAST-MERGE*/(function(){
/* حقيبة واحدة «المحطّة الأخيرة» في الرئيسيّة، وفيها بابان: «اقتربت الساعة» (حقيبة b3) و«فيها ما تشتهي الأنفس» (حقيبة b8).
   الحقيبتان تبقيان كما هما في البيانات (الأسماء والمعرّفات والتقدّم المحفوظ)، ويتغيّر العرض فقط. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iH=()=>BAGS.findIndex(b=>b.id==='b3'),iJ=()=>BAGS.findIndex(b=>b.id==='b8');
if(iH()<0||iJ()<0)return;
const T='المحطّة الأخيرة';
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cnt=(n,one,two,pl,sg)=>n===1?one:n===2?two:(n%100>=3&&n%100<=10)?ar(n)+' '+pl:ar(n)+' '+sg;
function line(i){const b=BAGS[i],n=b.titles.length;let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}
 return d?`أتممتَ ${ar(d)} من ${cnt(n,'عنوان واحد','عنوانين','عناوين','عنوانًا')}`:cnt(n,'عنوان واحد','عنوانان','عناوين','عنوانًا')}
function hub(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}try{if(typeof setAc==='function')setAc(null)}catch(e){}
 const H=BAGS[iH()],J=BAGS[iJ()],app=document.getElementById('app');
 app.innerHTML=`<section class="scr open pop nbs lbs"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${H.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${T}</h2><p class="sub">آخر ما يصل إليه المسافر… فماذا أعددتَ له؟</p>
 <div class="nbc">
 <button class="nbd" data-bag="${iH()}" style="--c:${H.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 10h28M18 54h28M20 10c0 14 24 14 24 22S20 40 20 54M44 10c0 14-24 14-24 22s24 8 24 22"/></svg></span><span class="nt"><b>${H.name}</b><span>علامات الساعة كما صحّت، وماذا أعددتَ لها</span><small>${line(iH())}</small></span><i aria-hidden="true">‹</i></button>
 <button class="nbd" data-bag="${iJ()}" style="--c:${J.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 54V28"/><path d="M32 30c-12 0-18-8-18-16 10 0 18 6 18 16zM32 30c12 0 18-8 18-16-10 0-18 6-18 16z"/><path d="M14 54h36"/></svg></span><span class="nt"><b>${J.name}</b><span>الجنّة كما وصفها القرآن والسنّة الصحيحة، والطريق إليها</span><small>${line(iJ())}</small></span><i aria-hidden="true">‹</i></button>
 </div><p class="nbn">ابدأ بأيّهما شئت، ويُحفظ ما تتمّه في كلٍّ منهما.</p></section>`;
 window.scrollTo(0,0)}
window.LASTSTOP={open:hub};
function patchHome(sec){const g=sec.querySelector('.bags');if(!g||g.dataset.ls)return;g.dataset.ls=1;
 const j=g.querySelector(`[data-bag="${iJ()}"]`);if(j)j.remove();
 const a=g.querySelector(`[data-bag="${iH()}"]`);if(!a)return;
 a.removeAttribute('data-bag');a.setAttribute('data-laststop','');a.setAttribute('aria-label',T);
 const bn=a.querySelector('.bn');if(bn)bn.textContent=T;
 let sb=a.querySelector('.bsub');if(!sb){sb=document.createElement('small');sb.className='bsub';a.appendChild(sb)}sb.textContent='الساعة، والجنّة'}
function patchBag(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x)return;
 const nm=h.textContent.trim();if(nm!==BAGS[iH()].name&&nm!==BAGS[iJ()].name)return;
 x.removeAttribute('data-home');x.setAttribute('data-laststop','');x.setAttribute('aria-label','رجوع إلى «'+T+'»')}
function scan(){const sec=document.querySelector('#app>section');if(!sec)return;if(sec.classList.contains('home'))patchHome(sec);else if(!sec.classList.contains('lbs'))patchBag(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-laststop]');if(!t)return;e.stopPropagation();e.preventDefault();hub()},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();

;
/* ==== js/feat/076-seerah-play.js ==== */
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
;
/* ==== js/feat/077-fit-text.js ==== */
/*FIT-TEXT*/(function(){
/* نصّ «اختر نهايتك» لا يُقصّ في الشاشات القصيرة: إن لم يتّسع الصندوق نصغّر الخطّ قليلًا حتى يظهر كلّه */
let q=0;
function fx(el){if(!el.isConnected||!el.clientHeight)return;
 if(el.dataset.fs0===undefined)el.dataset.fs0=el.style.getPropertyValue('--fs')||'';
 if(el.dataset.fs0)el.style.setProperty('--fs',el.dataset.fs0);
 let fs=parseFloat(getComputedStyle(el).getPropertyValue('--fs'))||24;
 while(el.scrollHeight>el.clientHeight+1&&fs>15){fs-=1;el.style.setProperty('--fs',fs+'px')}}
function fit(){q=0;document.querySelectorAll('.stx').forEach(fx)}
function soon(){if(!q)q=requestAnimationFrame(fit)}
new MutationObserver(soon).observe(document.body,{childList:true,subtree:true});
addEventListener('resize',soon);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);
})();
;
/* ==== js/feat/078-zahi-motion.js ==== */
/*ZAHI-MOTION*/(function(){
/* «زاهي»: حين تظهر البطاقة يدخل محتواها بلطف، مرّةً واحدة */
if(!('IntersectionObserver' in window))return;
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&document.documentElement.dataset.hqfl!==undefined){e.target.classList.add('zin');io.unobserve(e.target)}})},{threshold:.55});
function scan(){document.querySelectorAll('.sl:not([data-zo])').forEach(sl=>{sl.dataset.zo='';io.observe(sl)})}
/* قصص السيرة: كلّ بطاقة جديدة بلونٍ آخر، وتدخل بلطف */
const seen=new WeakMap();
function dlg(){document.querySelectorAll('body>section[role=dialog]').forEach(d=>{const p=d.classList[0];if(!p)return;const c=d.querySelector('.'+p+'c');const k=c&&c.firstElementChild;if(!k)return;
 const o=seen.get(d);if(o&&o.k===k)return;const n=o?o.n+1:0;seen.set(d,{k,n});d.dataset.zc=String(n%5);
 if(o&&document.documentElement.dataset.hqfl!==undefined){k.classList.remove('zpop');void k.offsetWidth;k.classList.add('zpop')}})}
let q=0;new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;scan()})}).observe(document.body,{childList:true,subtree:true});scan();
new MutationObserver(()=>requestAnimationFrame(dlg)).observe(document.body,{childList:true,subtree:true});
})();
;
/* ==== js/feat/079-zahi-font.js ==== */
/*ZAHI-FONT*/(function(){
/* «زاهي» يكتب بخطّ Baloo Bhaijaan 2 مكان «أميري»؛ خطّ المصحف «Amiri Quran» لا يتغيّر */
const CSS="@font-face { font-family: 'Amiri'; font-style: normal; font-weight: 400; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAIRsdO_q.woff2) format('woff2'); unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 400; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAI5sdO_q.woff2) format('woff2'); unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 400; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAI9sdO_q.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 400; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAIFsdA.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 600; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAIRsdO_q.woff2) format('woff2'); unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 600; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAI5sdO_q.woff2) format('woff2'); unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 600; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAI9sdO_q.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 600; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAIFsdA.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 700; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAIRsdO_q.woff2) format('woff2'); unicode-range: U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 700; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAI5sdO_q.woff2) format('woff2'); unicode-range: U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 700; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAI9sdO_q.woff2) format('woff2'); unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF; } @font-face { font-family: 'Amiri'; font-style: normal; font-weight: 700; font-display: swap; src: url(https://fonts.gstatic.com/s/baloobhaijaan2/v21/zYX9KUwuEqdVGqM8tPDdAA_Y-_bMAIFsdA.woff2) format('woff2'); unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }";
function apply(){const on=document.documentElement.hasAttribute('data-hqfl');let el=document.getElementById('hqzfont');
 if(on&&!el){el=document.createElement('style');el.id='hqzfont';el.textContent=CSS;document.head.appendChild(el)}
 else if(!on&&el)el.remove()}
apply();new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['data-hqfl']});
})();
;
/* ==== js/feat/087-salat.js ==== */
/*SALAT*/(function(){
/* مواقيت الصلاة من جداول تطبيق «أوائل» (al-awail.com) لمدن لبنان التسع، بإذنهم.
   كلّ جدول سنةٌ واحدة بالتوقيت الشتويّ (UTC+2)، ويُعاد كلّ سنة لليوم والشهر نفسيهما كما يفعل التطبيق
   (٢٩ شباط يصير ١ آذار لأنّ سنوات الجداول غير كبيسة). يُعرض بتوقيت الهاتف (فيدخل التوقيت الصيفيّ تلقائيًّا). */
const D=Math.PI/180,KEY='hqSalat',MEK='hqSalatMe';
/* [المعرّف في «أوائل»، الاسم، العرض، الطول، سنة الجدول، الأوقات]: لكلّ يوم ٦ أوقات (الفجر، الشروق، الظهر، العصر، المغرب، العشاء)،
   كلّ وقت حرفان = دقائق بعد منتصف الليل */
const CITIES=[
['1416647','بيروت المشاريع',33.872000,35.510000,2010,'4p6CB2DYFjH04p6CB2DZFkH14p6CB3DaFkH24p6CB3DaFlH24q6DB4DbFmH34q6DB4DcFnH44q6DB5DcFoH44q6DB6DdFpH54q6EB6DeFqH64q6EB7DfFrH74q6DB7DgFsH74q6DB8DhFtH84q6DB8DiFuH94q6DB9DiFvHA4p6DB9DjFvHA4p6CB9DjFwHB4p6CBADkFxHC4p6CBADlFyHD4p6CBBDmFzHE4p6BBBDnF-HF4p6BBCDoF_HG4p6BBCDpG0HH4o6ABDDpG1HI4o6ABDDqG2HJ4o69BDDrG3HJ4n68BDDsG4HK4n67BDDtG5HL4n67BDDuG6HM4m66BDDuG7HN4l65BDDvG8HO4k64BDDwG9HP4j64BDDxGAHQ4j63BDDyGBHQ4i62BDDzGCHR4i62BDDzGDHS4i61BDD-GEHT4h61BDD_GFHU4g60BDD_GGHV4f5_BDE0GHHW4e5-BCE1GIHX4d5yBCE1GIHX4c5xBCE2GJHY4b5wBCE2GKHY4a5vBCE3GLHZ4Z5uBCE4GMHa4Y5tBCE4GMHb4Y5sBCE5GOHc4X5rBCE6GPHd4W5qBCE7GQHe4W5pBCE8GRHf4V5oBCE9GSHf4U5nBCE9GTHg4T5mBCEAGUHh4S5lBCEAGVHi4R5kBBEBGVHi4Q5jBBEBGWHj4P5hBBECGXHk4O5gBBECGYHl4N5fBBEDGZHm4L5eBBEEGaHm4K5dBBEFGbHn4J5cBBEFGcHo4I5bBBEGGdHp4H5aBBEHGeHq4G5ZBBEHGfHr4E5YBAEHGfHr4E5XBAEIGgHs4C5WBAEIGhHs4B5VBAEIGhHt4A5UBAEJGiHu495TBAEJGjHv485SBAEKGkHw455QB9EKGlHy445OB9ELGmHz435NB9ELGnH-425MB9ELGnH_415LB9EMGoI03_5JB8EMGpI03-5IB7EMGpI13z5HB7EMGqI13y5FB7EMGrI23w5EB6EMGsI33u5BB5EMGsI33s59B5ENGtI43q57B4ENGuI53p56B4EOGvI63o55B4EOGwI73m53B4EPGxI83l52B4EPGyI93k50B4EPGyIA3i4_B3EPGzIB3g4-B2EPG-IC3e4zB2EOG_ID3c4xB1EPG_ID3a4vB1EPH0IE3Y4uB1EPH0IF3W4tB1EPH1IG3V4sB1EPH2IH3T4rB1EPH3II3R4pB0EPH3IJ3Q4oB0EPH4IK3N4mB0EQH5IM3N4mB0EQH6IM3M4lB0EQH7IN3K4jA_EQH7IN3J4iA_EQH8IO3I4hA-EQH9IP3G4fA-EQH9IQ3F4eA-EQHAIR3E4eA-EQHBIS3D4dA-EQHCIT3B4cA-EQHCIU394bA-EQHDIV384aA-EQHEIW374ZA-ERHFIY364YA-ERHGIZ354XA-ERHHIa344WA-ERHIIb334VA-ERHJIc324UA-ERHKId304SAzERHKIe2-4RAzERHKIf2y4QAyERHKIf2x4OAyERHLIg2w4NAyERHMIh2u4MAyERHNIi2t4LAyERHNIj2s4KAyERHOIk2q4JAyERHPIl2p4IAyERHQIn2o4HAyESHRIo2n4HAyESHSIp2m4GAyESHTIq2l4GAyETHUIr2k4GAyETHVIt2j4FAyETHVIu2h4EAyETHWIv2g4DAyETHXIw2e4CAyETHXIx2d4CAyETHYIy2b4CAyETHZIz2a4BAyETHZI-2Z4BAyETHaI_2Y4AAyEUHbJ02X4AAyEUHbJ12W4AAyEUHcJ22W49AyEUHdJ32V48AyEUHdJ42U48AyEUHeJ52T48AyEUHfJ62T47AyEUHfJ72T47AzEUHgJ82T47AzEUHhJ92S46A-EUHhJA2S46A-EVHiJB2R45A-EVHiJB2R44A-EVHjJC2Q44A-EUHjJD2Q44A-EVHkJE2Q44A-EVHkJE2P44A-EVHkJE2P44A_EWHlJF2P44A_EWHlJG2P44A_EWHmJH2P44A_EWHmJH2P44A_EWHmJH2P44A_EWHnJI2P44A_EWHnJI2O43A_EWHnJI2O43A_EWHnJI2O43A_EWHnJI2O43A_EWHoJJ2O43A_EWHoJJ2O43A_EWHoJJ2P44B0EXHoJK2P44B0EXHoJK2Q45B1EYHpJK2Q45B1EYHpJK2R45B2EYHpJK2R45B2EYHpJL2S46B2EYHpJL2T47B2EZHpJK2T47B2EZHpJJ2U48B3EZHpJJ2V49B3EZHpJJ2W49B3EaHpJJ2X4AB3EaHpJJ2Y4BB4EbHpJJ2Z4BB4EbHpJI2a4CB4EbHpJI2b4DB5EcHpJI2b4DB5EcHoJH2c4EB5EcHoJG2c4EB5EcHnJF2d4FB5EcHnJF2e4GB5EcHnJF2e4GB5EcHmJE2f4HB5EcHmJD2g4HB5EcHlJC2h4IB5EcHkJB2i4IB5EcHjJA2j4JB5EcHjJ92k4KB5EcHjJ82l4KB5EcHiJ72m4LB5EcHhJ62o4MB5EcHhJ52p4MB5EcHgJ42r4NB6EcHgJ32s4OB6EcHfJ22t4PB6EcHeJ12u4QB6EcHdJ02w4RB6EcHdJ02x4RB6EcHcI-2y4SB6EcHbIz2z4TB6EbHaIy2-4TB6EbHZIw2_4UB5EaHYIv304VB5EaHXIu314VB5EaHWIs324WB5EZHVIr334XB5EZHUIq354YB5EZHTIo364ZB4EYHSIn374aB4EYHRIm384aB4EYHQIk394bB4EXHPIj3A4cB4EXHOIi3B4dB4EWHNIh3C4eB4EWHMIg3D4fB4EVHLIf3E4fB3EVHKIe3E4fB2EUHIIc3F4fB2ETHHIa3H4gB2ETHGIZ3H4hB2ESHFIX3I4iB2ESHEIW3I4iB1ERHCIU3J4jB1EQHBIT3K4kB1EQHAIS3L4kB1EPH9IQ3M4kB0EOH7IO3N4mB0EOH6IN3O4nB0ENH5IM3Q4oB0ENH4IK3R4pB0ENH3IJ3S4qB0EMH2II3T4qA_ELH0IG3T4qA-EKG-IE3U4rA-EJGzIC3V4rAzEIGxIA3W4sAyEIGwI83X4sAyEHGuI63Y4tAyEGGtI53Z4uAyEGGsI43Z4uAxEFGqI23a4vAwEEGoI03a4vAwEDGnH_3b4wAwECGmH-3c4xAwECGlHy3d4xAvEBGjHw3e4xAuEAGhHu3f4yAuE9GgHt3g4zAuE8GfHs3h4-AuE8GeHr3i4_AuE7GdHq3j50AuE7GcHp3k51AuE6GbHo3l52AtE4GYHm3l53AtE3GXHk3m54AtE2GWHi3o55AtE1GUHh3o55AsE0GTHf3o55ArD_GRHd3o56ArD-GQHc3p57ArDzGPHb3p57AqDyGNHZ3q58AqDxGLHX3r58ApDwGKHW3s59ApDvGJHV3t5AApDuGIHU3t5AAoDtGGHS3u5BAoDsGFHR3u5BAnDrGDHP3u5BAnDqGCHO3v5BAmDpGBHN3v5CAmDoG9HL3w5DAlDnG8HK3x5EAlDmG7HJ3x5EAlDlG6HI3y5FAkDkG4HH3y5FAkDkG3HG3z5GAkDjG2HF3-5HAkDiG1HE3_5IAkDiG0HD405JAkDhF_HC415KAkDgF-HB415KAjDfFyH9425LAjDeFxH8435MAjDdFwH7435NAjDcFvH6445OAjDbFuH5455PAjDaFtH4465QAjDaFsH3475RAjDZFrH2485TAkDZFrH2495UAkDZFqH24A5VAkDYFpH14B5WAkDXFoH04B5XAkDWFnH04C5YAkDVFmG_4D5ZAkDUFlG-4E5aAkDUFkGz4F5bAkDTFjGy4G5cAlDTFjGy4G5cAlDSFiGx4H5dAlDSFiGx4I5eAlDRFhGw4J5fAlDRFgGw4K5gAlDQFfGv4L5hAmDQFfGv4M5iAmDPFeGu4N5kAmDPFdGu4N5lAmDPFdGt4O5mAnDPFdGt4P5nAnDPFdGt4P5oAnDOFcGs4Q5pAoDOFcGs4Q5pAoDNFbGs4R5qAoDNFbGs4S5rApDNFbGs4S5rApDNFaGr4T5sApDNFaGr4T5tApDNFaGr4U5uApDNFaGr4W5vApDNFaGr4X5wAqDOFaGs4Y5xArDOFaGs4Z5yArDOFaGs4a5zAsDOFaGs4b5-AsDOFZGs4c5_AtDOFaGs4c60AtDOFaGs4e61AtDOFaGt4e61AuDOFaGt4f62AuDOFaGt4g63AuDOFaGt4h64AvDPFbGt4h65AwDQFcGt4i66AxDQFcGt4i66AxDQFcGv4j67AxDQFcGv4j67AxDRFcGv4k68AyDRFcGv4k68AyDRFcGv4l69AzDSFdGw4l69AzDSFdGw4m6AA-DTFeGx4m6AA-DTFeGx4n6BA_DUFfGy4n6BA_DUFfGy4o6CB0DVFgGz4o6CB0DVFgGz4o6CB1DWFhG-4o6CB1DWFhG-4o6CB1DXFiG_'],
['1416782','بيروت',33.871944,35.509722,2010,'4p6IAzDTFeG_4p6JA-DUFeG_4p6KA-DUFfH04p6KA-DVFfH04p6KA_DWFgH14p6KA_DWFhH24p6KB0DXFiH24p6KB0DYFiH34p6KB0DZFjH44p6KB1DaFkH54p6LB1DaFlH54q6KB2DbFmH64q6JB2DcFnH74p6JB2DdFoH84p6JB3DeFpH94p6JB3DeFqH94p6JB4DfFrHA4p6IB4DgFrHB4p6IB4DhFsHC4p6IB5DiFtHD4o6HB5DjFuHE4o6HB5DkFvHE4o6GB5DkFwHF4o6GB6DlFxHG4n6FB6DmFzHH4n6FB6DnFzHI4n6EB6DoF-HJ4m6EB7DpF_HK4m6DB7DpG0HK4l6DB7DqG1HL4l6CB7DrG2HM4k6BB7DsG3HN4k6BB7DtG4HO4j6AB8DuG5HP4i69B8DuG6HQ4i68B8DvG7HQ4h68B8DwG8HR4g67B8DxG9HS4g66B8DxGAHT4f65B8DyGBHU4e64B8DzGCHV4d63B8D-GDHV4d62B8D-GEHW4c61B8D_GFHX4b60B8E0GGHY4a5_B8E0GHHZ4Z5-B8E1GIHa4Y5zB8E2GIHb4X5yB8E2GJHb4W5xB8E3GKHc4V5wB8E4GLHd4U5vB8E4GMHe4T5uB7E5GNHe4S5tB7E5GOHf4R5sB7E6GPHg4Q5rB7E7GPHh4P5pB7E7GRHi4O5oB7E8GSHj4N5nB7E8GSHj4K5kB6E9GUHl4J5jB6EAGVHm4I5iB6EAGWHn4H5hB5EBGWHn4F5fB5EBGXHo4E5eB5ECGYHp4D5dB5ECGZHq4B5cB5ECGZHr4A5aB4EDGaHr495ZB4EDGbHs475YB4EDGcHt465WB4EEGdHu465VB3EEGeHv455VB3EEGeHv435TB3EFGeHw425SB3EFGfHw405RB2EFGgHx3_5PB2EFGhHy3-5OB2EGGhHz3y5NB2EGGiH-3x5LB1EGGjH_3v5KB1EHGkI03u5JB1EHGlI03s5HB0EHGlI13r5GB0EHGmI23q5FB0EHGnI33o5DA_EIGoI43m5CA_EIGoI53l5BA_EIGpI63j59A_EIGqI63i58A-EIGrI73g56A-EJGrI83f55A-EJGsI93d54AzEJGtIA3c52AzEJGuIB3a51AzEJGuIC3Z50AyEJGvID3X4-AyEJGwIE3W4zAyEKGxIE3U4yAyEKGxIF3S4wAxEKGyIG3R4vAxEKGzIH3P4uAxEKG-II3O4tAwEKG-IJ3M4rAwEKG_IK3L4qAwEKH0IK3J4pAwEKH1IM3I4nAvEKH1IN3G4mAvEKH2IO3F4lAvEKH3IP3D4kAvEKH4IQ3C4jAvELH4IR3A4hAuELH5IS394gAuELH6IT374fAuELH7IU364eAuELH7IV344dAuELH8IW334cAtELH9IY314bAtELHAIZ304aAtELHBIa2_4ZAtELHBIb2z4YAtELHCIc2y4WAtELHDId2w4VAtELHEIe2v4UAsELHEIf2u4UAsELHFIg2s4TAsELHGIh2r4SAsELHHIi2q4RAsELHHIj2o4QAsEMHIIk2n4PAsEMHJIl2m4OAsEMHKIn2l4NAsEMHLIo2k4MAsEMHLIp2i4MAsEMHMIq2h4LAsEMHNIr2g4KAsEMHOIs2f4JAsEMHOIt2e4JAsEMHPIu2d4IAsEMHQIv2c4HAsEMHRIw2b4HAsENHRIx2a4GAsENHSIy2Z4GAsENHTIy2Y4FAsENHTI-2X4FAsENHUI_2W4EAsENHVJ02V4EAtENHVJ12V4DAtENHWJ22U4DAtEOHXJ32T4DAtEOHXJ42S4CAtEOHYJ52S4CAtEOHZJ62R4BAtEOHZJ62R4BAtEOHaJ72Q4BAuEPHaJ82Q4BAuEPHbJ92P4AAuEPHbJA2P4AAuEPHcJA2O4AAuEPHcJB2O4AAvEPHdJC2O4AAvEQHdJC2N4AAvEQHeJD2N4AAvEQHeJD2N4AAvEQHfJE2N4AAvEQHfJE2N4AAwERHgJF2N4AAwERHgJF2N4AAwERHgJG2N4AAwERHhJG2N4AAxESHhJG2N4AAxESHhJH2N4BAxESHhJH2N4BAxESHiJH2N4BAxESHiJI2N4BAyETHiJI2O4CAyETHiJI2O4CAyETHiJI2O4CAyETHiJI2P4DAzETHiJI2P4DAzEUHiJI2Q4DAzEUHjJI2Q4EAzEUHjJI2R4EAzEUHiJI2R4FAzEUHiJH2S4FA-EVHiJH2T4FA-EVHiJH2T4GA-EVHiJH2U4GA-EVHiJG2V4HA-EVHiJG2W4HA_EVHiJF2W4IA_EWHhJF2X4JA_EWHhJE2Y4JA_EWHhJE2Y4KA_EWHgJD2a4KA_EWHgJD2b4LA_EWHgJC2b4MA_EWHfJB2c4MB0EWHfJB2d4NB0EWHeJA2e4NB0EWHeJ92f4OB0EWHdJ82g4PB0EXHdJ82h4PB0EXHcJ72i4QB0EXHcJ62j4RB0EXHbJ52k4RB0EWHaJ42m4SB0EWHaJ32n4TB0EWHZJ22o4UB0EWHYJ12p4UB0EWHYJ02q4VB0EWHXI_2q4WB0EWHWI-2s4WB0EWHVIz2t4XB0EWHVIx2u4YB0EWHUIw2v4ZB0EVHTIv2w4ZB0EVHSIu2x4aB0EVHRIt2z4bA_EVHQIr2-4bA_EUHPIq2_4cA_EUHOIp304dA_EUHNIo314eA_EUHMIm324eA_ETHLIl334fA_ETHKIk344gA-ETHJIi354hA-ESHIIh364hA-ESHHIf374iA-ERHGIe384jA-ERHEId394jAzERHDIb3B4kAzEQHCIa3C4lAzEQHBIY3D4mAzEPHAIX3E4mAyEPH9IV3F4nAyEOH7IU3G4oAyEOH6IS3H4oAyENH5IR3I4pAxEMH4IP3J4qAxEMH2IO3K4rAxELH1IM3L4rAxELH0IL3M4sAwEKG_IJ3N4tAwEJGzII3N4tAwEJGyIG3O4uAvEIGxIF3P4vAvEHGvID3Q4vAvEHGuIC3R4wAuEGGtI93S4xAuEFGrI93T4xAuEEGqI73T4yAtEEGoI63V4zAtEDGnI43V4zAtECGmI23W4-AsEBGkI13X4_AsEAGjH_3Y50AsEAGiH-3Z50ArE9GgHy3a52ArE8GeHx3b52ArE7GdHv3c52AqE6GbHu3d53AqE5GbHt3d54ApE5GZHr3e54ApE4GYHp3f55ApE3GWHo3g56AoE2GVHm3g58AoE1GTHl3h58AoE0GSHj3i58AnD_GRHi3j59AnD-GPHh3k5AAnDzGOHf3k5AAmDyGNHe3l5BAmDyGLHc3m5BAmDxGKHb3n5CAlDwGJHZ3o5DAlDvGHHY3o5EAlDuGGHX3p5EAkDtGEHV3q5FAkDsGDHU3r5GAkDrGCHT3r5HAjDqGAHR3s5HAjDpG9HQ3t5IAjDoG8HP3u5JAjDnG7HO3u5KAiDmG5HM3v5KAiDlG4HL3w5LAiDlG3HK3x5MAiDkG1HJ3x5NAhDjG0HH3y5OAhDiF_HG3z5OAhDhF-HF3-5PAhDgFzHE3-5QAhDfFxHD3_5RAgDeFwHC405SAgDdFvHB415SAgDdFuH9415TAgDcFtH8425UAgDbFsH7435VAgDaFrH6445WAgDZFqH5455XAgDYFoH4455YAgDYFnH3465YAfDXFmH3475ZAfDWFlH2485aAfDVFkH1485bAfDVFjH0495cAfDUFiG_4A5dAfDTFhG-4B5eAfDSFgG-4C5fAfDSFgGz4C5gAfDRFfGy4D5hAfDQFeGx4E5hAfDQFdGx4F5iAgDPFdGw4F5jAgDPFcGv4G5kAgDOFbGv4H5lAgDOFaGu4I5mAgDNFaGu4J5nAgDNFZGt4K5oAgDMFZGt4K5pAgDMFYGs4L5qAhDLFXGs4M5rAhDLFXGs4N5sAhDLFWGr4O5tAhDKFWGr4O5uAiDKFVGr4P5vAiDKFVGq4Q5wAiDJFVGq4R5xAiDJFUGq4S5xAjDJFUGq4S5yAjDJFUGp4T5zAjDIFTGp4U5-AkDIFTGp4V5_AkDIFTGp4W60AkDIFTGp4W61AlDIFTGp4X62AlDIFTGp4Y62AmDIFTGp4Z63AmDIFTGp4Z64AmDIFTGp4a65AnDIFTGp4b66AnDIFTGp4b67AoDIFTGq4c67AoDJFTGq4d68ApDJFTGq4e69ApDJFTGq4e6AApDJFTGr4f6AAqDKFUGr4g6BAqDKFUGr4g6CArDKFUGs4h6CArDLFUGs4h6DAsDLFVGs4i6DAsDLFVGt4i6EAtDMFWGt4j6FAtDMFWGu4k6FAuDNFXGu4k6GAuDNFXGv4l6GAvDOFYGv4l6GAvDOFYGw4l6HAwDPFZGw4m6HAwDPFZGx4m6IAxDQFaGx4n6IAxDRFbGy4n6JAyDRFbGz4n6JAyDSFcGz'],
['2798114','بيروت الصائغ',33.870000,35.510000,2010,'596JB5DUFtG_5A6KB5DUFtG_5A6KB6DVFuH05A6KB6DWFvH15A6KB6DXFwH15A6KB7DXFxH25B6KB7DYFxH35B6KB8DZFyH45B6KB8DaFzH45B6KB9DbF-H55B6KB9DbF_H65B6KB9DcG0H75B6KBADdG1H85B6JBADeG2H95B6JBADfG3H95A6JBBDgG4HA5A6JBBDgG5HB5A6JBBDhG5HC5A6IBCDiG6HD5A6IBCDjG7HD596IBCDkG8HE596HBDDlG9HF596HBDDmGAHG586GBDDmGBHH586GBDDnGCHI586FBEDoGDHI576FBEDpGEHJ576EBEDqGFHK566EBEDrGGHL566DBEDsGHHM556CBFDsGIHN556BBFDtGJHO546BBFDuGKHO536ABFDvGLHP5369BFDwGMHQ5268BFDwGNHR5168BFDxGOHS5167BFDyGPHT5066BFDzGQHU4_65BFDzGRHU4-64BFD-GSHV4z63BFD_GTHW4z62BFE0GUHX4y61BFE0GVHY4x60BFE1GWHZ4w5_BFE2GXHa4v5-BFE2GYHa4u5zBFE3GZHb4t5yBFE4GZHc4s5xBFE4GaHd4r5wBFE5GbHe4q5vBFE5GcHe4p5uBFE6GdHf4o5tBFE7GeHg4n5rBEE7GfHh4m5qBEE8GgHi4l5pBEE8GhHj4j5oBEE9GhHj4i5nBEE9GiHk4h5lBEEAGjHl4g5kBDEAGkHm4f5jBDEBGlHn4c5iBDEBGmHn4b5hBDECGmHo4a5fBCECGnHp4Z5eBCECGoHq4X5dBCECGpHr4W5bBCEDGqHs4V5aBCEDGrHs4T5ZBBEEGrHt4S5XBBEEGsHu4R5WBBEEGtHv4P5VBAEFGuHw4O5TBAEFGvHx4N5SBAEFGvHx4L5RBAEGGwHy4K5PB9EGGxH-4I5OB9EGGyH-4H5NB9EGGyH_4G5LB8EHGzI04E5KB8EHG-I04D5JB8EHG_I14B5HB8EHG_I24A5GB7EIH0I3485FB7EIH1I4475DB7EIH2I5465CB6EIH2I6445AB6EIH3I64359B6EJH4I74158B5EJH5I84056B5EJH5I93-55B5EJH6IA3z54B5EJH7IB3x52B4EJH8IC3w51B4EKH8ID3u50B4EKH9IE3t4-B3EKHAIF3r4zB3EKHBIG3q4yB3EKHCIH3p4xB3EKHCII3n4vB2EKHDII3m4uB2EKHEIJ3k4tB2EKHEIK3j4rB2ELHFIL3h4qB1ELHGIM3g4pB1ELHHIN3f4oB1ELHIIO3d4mB1ELHIIP3c4lB0ELHJIQ3a4kB0ELHKIR3Z4jB0ELHLIS3Y4iB0ELHLIT3W4hB0ELHMIV3V4fA_ELHNIW3U4eA_ELHOIX3S4dA_ELHOIY3R4cA_ELHPIZ3Q4bA_ELHQIa3O4aA_EMHRIb3N4ZA-EMHRIc3M4YA-EMHSId3L4XA-EMHTIe3J4WA-EMHUIf3I4VA-EMHVIg3H4UA-EMHVIh3G4TA-EMHWIi3F4SA-EMHXIj3D4RA-EMHYIl3C4QA-EMHYIm3B4PA-EMHZIn3A4PA-EMHaIo394OA-EMHbIp384NA-EMHbIq374MAzENHcIr364LAzENHdIs354LA-ENHeIt344KA-ENHeIt334JA-ENHfIu324JA-ENHgIv324IA-ENHhIw314IA-ENHhIx304HA-ENHiIy2_4GA-ENHjIz2_4GA-EOHjI-2-4FA-EOHkI_2z4FA-EOHlJ02y4EA-EOHlJ12y4EA-EOHmJ22x4EA_EOHnJ32x4DA_EPHnJ42w4DA_EPHoJ52w4DA_EPHpJ62v4CA_EPHpJ72v4CA_EPHqJ72u4CA_EPHqJ82u4CB0EQHrJ92u4BB0EQHrJA2u4BB0EQHsJA2t4BB0EQHsJB2t4BB0EQHtJC2t4BB1ERHtJC2t4BB1ERHuJD2t4BB1ERHuJE2t4BB1ERHvJE2t4BB1ERHvJF2t4BB2ESHvJF2t4BB2ESHwJG2t4BB2ESHwJG2t4BB2ESHwJG2t4BB2ESHxJH2t4BB3ETHxJH2t4CB3ETHxJH2u4CB3ETHxJH2u4CB3ETHxJI2u4CB4ETHyJI2u4DB4EUHyJI2v4DB4EUHyJI2v4DB4EUHyJI2w4EB4EUHyJI2w4EB5EVHyJI2x4EB5EVHzJI2x4FB5EVHyJI2y4FB5EVHyJI2y4GB5EVHyJH2z4GB6EWHyJH2z4HB6EWHyJH2-4HB6EWHxJH2_4IB6EWHxJG2_4IB6EWHxJG304JB6EWHxJF314JB7EWHxJF324KB7EXHwJE324KB7EXHwJE334LB7EXHwJD344LB7EXHvJD354MB7EXHvJC364NB7EXHuJB364NB7EXHuJB374OB7EXHtJA384PB7EXHtJ9394PB8EXHsJ83A4QB8EXHsJ83B4RB8EXHrJ73C4RB8EXHrJ63D4SB8EXHqJ53E4TB8EXHpJ43F4TB8EXHpJ33G4UB8EXHoJ23H4VB8EXHnJ13H4VB8EXHnJ03I4WB8EXHmI_3J4XB8EXHlI-3K4XB8EWHkIy3L4YB7EWHjIx3M4ZB7EWHiIw3N4aB7EWHiIv3O4aB7EWHhIu3P4bB7EVHgIs3Q4cB7EVHfIr3R4cB7EVHeIp3S4dB7EVHdIo3T4eB7EUHcIm3U4fB6EUHbIl3V4fB6EUHaIj3W4gB6ETHZIi3X4hB6ETHYIh3Y4iB6ETHWIf3Z4iB6ESHVIe3a4jB5ESHUId3b4kB5ERHTIb3c4kB5ERHSIa3d4lB5EQHRIY3d4mB4EQHPIX3e4mB4EPHOIV3f4nB4EPHNIU3g4oB4EOHMIS3h4pB3EOHLIR3i4pB3ENHJIP3j4qB3ENHIIO3k4rB2EMHHIM3l4rB2ELHGIL3l4sB2ELHEIJ3m4tB2EKHDII3n4tB1EJHCIG3o4uB1EJHAIF3p4vB1EIH9ID3q4vB0EHH8IC3q4wB0EHH6IA3r4xB0EGH5I93s4yA_EFH4I73t4yA_EEH2I63u4zA_EEH1I43v4-A-EDG_I33v4-A-ECG-I13w4_A-EBGzH_3x50AzEAGxH-3y50AzEAGwHy3y51AyE9GuHx3z52AyE8GtHv3-52AyE7GsHu3_53AxE6GqHs4054AxE5GpHr4054AxE4GoHp4155AwE4GmHo4256AwE3GlHm4356AwE2GjHl4357AvE1GiHj4458AvE0GhHi4559AvD_GfHh4659AuD-GeHf465AAuDzGcHe475BAuDyGbHc485BAtDxGaHb495CAtDwGYHZ495DAtDvGXHY4A5EAsDuGWHX4B5EAsDuGUHV4B5FAsDtGTHU4C5GArDsGRHT4D5HArDrGQHR4E5HArDqGPHQ4E5IArDpGOHP4F5JAqDoGMHN4G5KAqDnGLHM4H5KAqDmGKHL4H5LApDlGIHK4I5MApDkGHHI4J5NApDjGGHH4K5NApDiGFHG4K5OApDhGDHF4L5PAoDhGCHE4M5QAoDgGBHD4N5RAoDfGAHC4N5SAoDeG9HA4O5SAoDdG7H94P5TAoDcG6H84Q5UAnDbG5H74P5VAnDbG4H64Q5WAnDaG3H54R5XAnDZG2H44S5YAnDYG1H34T5YAnDXG0H34T5ZAnDXF_H24U5aAnDWF-H14V5bAnDVFzH04W5cAnDUFyG_4X5dAnDUFxG-4X5eAnDTFwGz4Y5fAnDSFvGz4Z5gAnDSFvGy4a5hAnDRFuGx4b5hAnDQFtGx4b5iAnDQFsGw4c5jAnDPFrGv4d5kAnDPFrGv4e5lAnDOFqGu4f5mAnDOFpGu4g5nAoDNFpGt4g5oAoDNFoGt4h5pAoDMFnGs4i5qAoDMFnGs4j5rAoDLFmGr4k5sAoDLFmGr4l5tApDLFlGr4l5uApDKFlGq4m5vApDKFkGq4n5wApDKFkGq4o5wAqDJFkGq4p5xAqDJFjGp4p5yAqDJFjGp4q5zArDJFjGp4r5-ArDJFjGp4s5_ArDJFiGp4t60AsDIFiGp4t61AsDIFiGp4u62AsDIFiGp4v63AtDIFiGp4w63AtDIFiGp4x64AuDIFiGp4x65AuDJFiGp4y66AuDJFiGp4z67AvDJFiGp4z67AvDJFiGq4-68AwDJFiGq4_69AwDJFiGq506AAxDKFjGq506AAxDKFjGr516BAyDKFjGr516CAyDKFjGr526CAzDLFkGs536DAzDLFkGs536EA-DMFkGs546EA-DMFlGt546FA_DMFlGt556FA_DNFmGu556GB0DNFmGu566GB0DOFnGv566HB1DPFnGv576HB1DPFoGw576IB2DQFoGx586IB2DQFpGx586IB3DRFqGy586JB3DSFqGy596JB3DSFrGz596JB4DTFsG-'],
['1421448','طرابلس',34.433333,35.850000,2021,'4v6JB2DYFhG_4v6JB2DZFhH04w6JB3DaFiH04w6JB3DbFjH14w6JB4DcFkH24w6JB4DcFlH34w6JB5DdFlH34w6JB5DdFmH44w6JB6DeFnH54w6JB6DeFoH64w6JB7DfFpH64w6JB7DfFqH74w6JB7DgFrH84w6JB8DgFsH94w6IB8DhFsHA4w6IB8DhFtHB4w6IB8DiFuHB4w6IB9DiFvHC4v6HB9DjFwHD4v6HB9DkFxHE4v6GBADlFyHF4v6GBADmFzHG4u6FBADnF-HG4u6FBADoF_HH4t6EBBDpG0HI4t6EBBDpG1HJ4t6DBBDqG2HK4s6DBBDrG3HL4s6CBBDsG4HM4r6BBCDtG5HN4q6BBCDtG6HN4q6ABBDtG7HO4p69BBDtG8HP4p68BBDuG9HQ4o68BBDvGAHR4n67BBDwGBHS4n66BBDxGCHS4m65BBDxGDHT4l64BBDyGEHU4k63BBDzGFHV4k62BCD-GGHW4j61BCD-GHHX4i60BCD_GIHY4h5_BCE0GJHY4g5-BCE0GKHZ4f5zBCE1GLHa4e5yBBE2GMHb4c5xBBE2GNHc4c5wBBE3GOHd4b5vBBE4GPHd4a5uBAE4GPHe4Z5tBAE5GQHf4Y5sBAE6GRHg4X5rBAE6GSHh4W5pB9E7GTHi4V5oB9E7GUHi4U5nB9E8GVHj4S5mB9E8GWHk4R5lB9E9GXHl4Q5jB9E9GXHm4P5iB8EAGYHn4N5hB8EAGZHn4M5fB8EBGaHo4L5eB8EBGbHp4K5dB8ECGcHq4I5cB6ECGdHr4H5aB6EDGdHs4G5ZB6EDGeHt4E5YB6EDGfHt4D5WB5EEGgHu4C5VB5EEGhHv4A5UB5EFGiHw495SB4EFGiHx475RB4EGGjHy465QB4EGGkHz455OB4EGGlHz435NB3EHGmH-425LB3EHGmH_405KB3EHGnI03_5JB2EIGoI13z5HB2EIGpI23y5GB2EIGqI33w5FB2EJGqI33v5DB1EJGrI43t5CB1EJGsI53s5AB1EKGtI63q59B0EKGtI73p58B0EKGuI83n56B0ELGvI93m55B0ELGwIA3k54B0ELGwIB3j52B0ELGxIC3h51B0ELGyID3g50A_EMGzIE3e4-A_EMGzIF3d4zA_EMG-IG3b4yA-EMG_IH3a4wA-ENH0II3Y4vA-ENH1IJ3X4uA-ENH1IK3V4sAyENH2IL3T4rAyENH3IM3S4qAyEOH4IN3Q4oAyEOH4IO3P4nAxEOH5IP3N4mAxEOH6IQ3M4lAxEOH7IR3K4jAxEOH8IS3J4iAxEOH8IT3H4hAwEPH9IU3G4gAwEPHAIV3F4fAwEPHBIW3D4dAwEPHCIX3C4cAwEPHCIY3A4bAvEPHDIZ394aAvEPHEIa374ZAvEPHFIc364YAvEPHFId354XAvEPHGIe334WAvEPHHIf324VAvEPHIIg314UAuEPHJIh2_4TAuEQHKIi2-4SAuEQHKIj2z4RAuEQHLIl2x4QAuEQHMIm2w4PAuEQHNIn2v4OAtEQHOIo2u4NAtEQHOIp2s4MAtEQHPIq2r4LAsERHQIr2q4LAsERHRIs2p4KAsERHSIu2o4JAsERHSIv2n4IAsERHTIw2m4IAtERHUIx2l4HAtERHVIy2k4GAtERHVIz2j4FAtESHWI-2i4FAtESHXI_2h4EAtESHYJ02g4EAtERHYJ12f4DAtERHZJ22e4DAtESHaJ32d4CAtESHaJ42c4CAuESHbJ52c4BAuESHcJ62b4BAuESHcJ72a4AAuESHdJ82a4AAuETHeJ92Z4AAuETHeJA2Y49AuETHfJB2Y49AuETHgJB2X49AuETHgJC2X49AuETHhJD2W48AuETHhJE2W48AuETHiJF2W48AuETHiJF2V48AvETHjJG2V48AvETHjJH2V48AvEUHkJH2V48AvEUHkJI2V48AvEUHlJI2U48AwEUHlJJ2U48AwEVHlJJ2U48AwEVHmJK2U48AwEVHmJK2U48AwEWHmJK2U48AxEWHmJL2V48AxEXHnJL2V48AxEXHnJL2V49AxEXHnJM2V49AxEXHnJM2V49AyEYHnJM2W49AyEYHoJM2W4AAyEYHoJM2W4AAyEYHoJM2X4AAyEYHoJM2X4BAzEYHoJM2Y4BAzEYHoJM2Y4BAzEYHoJM2Z4CAzEYHoJL2Z4CAzEYHoJL2a4DA-EYHnJL2b4DA-EYHnJL2b4EA-EZHnJK2c4EA-EZHnJK2d4FA-EZHnJJ2d4FA-EZHnJJ2e4GA_EZHmJJ2f4GA_EZHmJI2g4HA_EZHmJH2h4HA_EaHlJH2i4IA_EaHlJG2i4JA_EaHlJF2j4JA_EaHkJF2k4KA_EaHkJE2l4LB0EaHjJD2m4LB0EaHjJC2n4MB0EaHiJC2o4MB0EaHiJB2p4NB0EaHhJA2q4OB0EaHgJ92r4PB0EaHgJ82s4PB0EaHfJ72t4QB0EaHdJ62u4RB0EaHeJ52v4RB0EaHdJ42w4SB0EZHcJ32x4TB0EZHbJ12y4UB0EZHbJ02z4UB0EZHaI_2_4VB0EZHZI-304WB0EZHYIz314WA_EYHXIx324XA_EYHWIw334YA_EYHVIv344ZA_EYHUIu354ZA_EXHTIs364aA_EXHSIr374bA_EXHRIq384cA_EWHQIo394cA-EWHPIn3A4dA-EWHOIl3B4eA-EVHNIk3C4fA-EVHMIj3D4fA-EVHLIh3E4gA-EUHKIg3G4hAzEUHIIe3H4hAzETHHId3I4iAzETHGIb3J4jAzESHFIa3K4kAzESHEIY3L4kAzERHCIX3M4lAzERHBIV3N4mAyEQHAIU3O4nAyEPH9IS3P4nAyEPH7IR3P4oAyEOH6IP3Q4pAxENH5IO3R4pAxENH3IM3S4qAxEMH2IL3T4rAxEKH1IJ3U4sAxEKG_IH3V4sAxEJG-IF3W4tAxEJGyIE3X4uAwEIGxIC3Y4vAwEHGwIB3Z4vAvEGGuI93a4wAvEGGtI83b4wAvEFGsI63b4xAvEEGqI53c4yAuEDGpI33d4zAuECGoI23e4zAtECGmI03f4-AtEBGlH_3g4_AtEAGjHz3h50AsE9GiHx3i50AsE8GgHw3i51AsE7GfHu3j52ArE6GdHt3k52ArE5GcHr3l53ArE4GbHq3m54AqE3GaHo3n55AqE2GYHn3n55AqE1GXHl3o56ApE0GVHk3p57ApD_GUHi3q57ApD-GSHh3q58AoDzGRHf3r59AoDyGQHe3s5AAnDxGOHc3t5AAnDwGNHb3t5BAnDvGMHZ3u5CAnDuGKHY3v5DAmDtGJHX3w5DAmDtGHHV3x5EAlDsGGHU3x5FAlDrGFHT3y5GAlDqGDHR3z5GAlDpGCHQ3-5HAlDoGBHP3_5IAkDnG9HN3_5JAkDmG8HM405KAkDlG7HL415KAjDkG6HK425LAjDjG4HI425MAjDiG3HH435NAjDhG2HG445OAiDgG1HF455OAiDfF_HE455PAiDeF-HD465QAiDeFzHC475RAiDdFyHB485SAiDcFxHA485TAiDbFvH8495TAiDaFuH74A5UAhDZFtH64B5VAhDYFsH54C5WAhDYFrH44C5XAhDXFqH34D5YAhDWFpH24E5ZAhDVFoH24F5aAhDVFnH14F5aAiDVFmH04G5bAiDVFlG_4H5cAiDUFkG-4I5dAjDUFjG-4J5eAjDTFiGz4K5fAjDSFiGy4K5gAjDSFhGx4L5hAjDRFgGx4M5iAjDQFfGw4N5jAjDQFeGv4O5kAkDPFeGv4P5lAkDPFdGu4P5mAkDOFcGu4Q5nAkDOFcGt4R5oAkDNFbGt4S5pAkDNFbGs4T5qAkDMFaGs4T5rAlDMFaGs4U5rAlDMFZGr4V5sAlDLFZGr4W5tAlDLFYGr4X5uAmDLFYGq4X5vAmDKFXGq4Y5wAmDKFXGq4Z5xAnDKFXGq4a5yAnDKFWGp4b5zAoDKFWGp4b5-AoDKFWGp4c5_ApDKFWGp4d60ApDKFVGp4e61ApDKFVGp4f62ApDKFVGp4f62AqDKFVGp4g63AqDKFVGp4h64ArDLFVGp4i65ArDLFVGp4i66AsDLFVGq4j67AsDMFVGq4k67AtDMFVGq4k68AtDNFWGq4l69AuDNFWGq4m6AAuDOFWGr4m6AAvDOFWGr4n6BAvDPFXGr4o6CAwDPFXGs4o6CAwDQFYGs4p6DAxDQFYGt4p6DAxDRFYGt4q6EAyDRFZGt4q6EAyDSFZGu4r6FAzDSFaGu4r6FAzDTFaGv4s6GA-DTFbGv4s6GA-DUFbGw4t6HA_DUFcGx4t6HA_DVFdGx4u6HB0DVFdGy4u6IB0DWFeGy4u6IB1DWFfGz4v6IB1DWFfG-4v6JB2DXFgG-'],
['1417121','البقاع',34.150000,35.666667,2010,'4u6BAxDSFhG_4u6BAyDTFiH04u6CAyDTFjH04u6CAzDUFkH14v6CAzDVFlH24v6CAzDWFlH24v6CA-DWFmH34v6CA-DXFnH44v6CA_DYFoH54v6CA_DZFpH64v6CB0DaFqH64v6CB0DaFrH74v6CB0DbFrH84v6CB1DcFsH94v6BB1DdFtH94v6BB2DeFuHA4v6BB2DfFvHB4v6BB2DfFwHC4v6AB3DgFxHD4u6AB3DhFyHE4u6AB3DiFzHE4u69B3DjF-HF4u69B4DkF_HG4t68B4DlG0HH4t68B4DlG1HI4t67B4DmG2HJ4s67B5DnG3HJ4s66B5DoG4HK4r66B5DpG5HL4r65B5DqG6HM4q65B5DqG7HN4q64B5DrG7HO4p63B6DsG8HP4p62B6DtG9HP4o62B6DuGAHQ4n61B6DuGBHR4n60B6DvGCHS4m5_B6DwGDHT4l5_B6DxGEHU4k5-B6DxGFHU4k5zB6DyGGHV4j5yB6DzGHHW4i5xB6D-GIHX4h5wB6D-GJHY4g5vB6D_GKHZ4f5uB6E0GLHZ4f5tB6E0GMHa4e5sB6E1GMHb4d5rB6E2GNHc4c5qB6E2GOHd4b5pB6E3GPHd4a5oB6E3GQHe4Z5nB6E4GRHf4Y5mB5E5GSHg4W5kB5E5GTHh4V5jB5E6GUHi4U5iB5E6GVHi4T5hB5E7GVHj4S5gB5E7GWHk4Q5dB4E8GYHm4O5cB4E9GZHm4N5bB4E9GZHn4M5aB4EAGaHo4L5YB3EAGbHp4J5XB3EAGcHq4I5WB3EBGdHq4H5VB3EBGdHr4G5TB2ECGeHs4E5SB2ECGfHt4D5RB2ECGgHu4C5PB2EDGhHu4A5OB1EDGhHv495NB1EDGiHw475LB1EEGjHx465KB1EEGkHy455JB0EEGkHz435HB0EEGlHz425GB0EFGmH-405FA_EFGnH_3_5DA_EFGnI03z5CA_EFGoI13y5BA-EGGpI23x59A-EGGqI33v58A-EGGrI33u56A-EGGrI43s55AzEGGsI53r54AzEHGtI63p52AzEHGuI73o51AyEHGuI83m50AyEHGvI93l4-AyEHGwIA3j4zAxEHGxIA3i4yAxEIGxIB3g4wAxEIGyIC3f4vAxEIGzID3d4uAwEIG-IE3c4sAwEIG-IF3a4rAwEIG_IG3Z4qAvEIH0IH3X4oAvEIH1II3W4nAvEIH1IJ3U4mAvEIH2IK3T4lAuEJH3IL3R4jAuEJH4IM3Q4iAuEJH4IN3O4hAuEJH5IO3N4gAtEJH6IP3L4eAtEJH7IQ3K4dAtEJH7IR3J4cAtEJH8IS3H4bAtEJH9IT3G4aAsEJHAIU3E4ZAsEJHAIV3D4XAsEJHBIW3B4WAsEJHCIX3A4VAsEJHDIY394UAsEJHEIZ374TArEJHEIa364SArEJHFIc354RArEJHGId334QArEKHHIe324PArEKHIIf314OArEKHIIg2_4NArEKHJIh2-4MArEKHKIi2z4LArEKHLIj2y4KArEKHLIk2w4JAqEKHMIl2v4IAqEKHNIm2u4HAqEKHOIo2t4HAqEKHPIp2s4GAqEKHPIq2r4FAqEKHQIr2q4EAqEKHRIs2p4EAqEKHSIt2n4DAqELHSIu2m4CAqELHTIv2l4BAqELHUIw2l4BAqELHVIx2k4AArELHVIy2j4AArELHWIz2i49ArELHXI-2h48ArELHXI_2g48ArELHYJ02f47ArEMHZJ12f47ArEMHZJ22e47ArEMHaJ32d46ArEMHbJ42d46ArEMHbJ52c45AsEMHcJ62b45AsEMHdJ72b45AsENHdJ72a44AsENHeJ82a44AsENHeJ92Z44AsENHfJA2Z44AtENHfJA2Z44AtENHgJB2Y43AtEOHhJC2Y43AtEOHhJC2Y43AtEOHhJD2Y43AtEOHiJE2X43AuEOHiJE2X43AuEPHjJF2X43AuEPHjJF2X43AuEPHkJG2X43AvEPHkJG2X43AvEPHkJH2X43AvEQHlJH2X44AvEQHlJH2X44AvEQHlJH2X44AwEQHlJI2Y44AwERHmJI2Y44AwERHmJI2Y45AwERHmJI2Z45AwERHmJI2Z45AxERHmJI2Z46AxESHmJI2a46AxESHmJI2a46AxESHmJI2b47AxESHmJI2b47AyESHmJI2c47AyETHmJI2c48AyETHmJI2d48AyETHmJH2d49AyETHmJH2e49AzETHmJH2f4AAzETHmJG2f4AAzEUHlJG2g4BAzEUHlJG2h4BAzEUHlJF2i4CAzEUHlJF2j4DA-EUHkJE2j4DA-EUHkJD2k4EA-EUHkJD2l4EA-EUHjJC2m4FA-EVHjJB2n4GA-EVHiJB2o4GA-EVHiJA2p4HA-EVHhJ92q4IA-EVHhJ82r4IA-EVHgJ72s4JA-EVHgJ72t4KA-EVHfJ62u4KA-EVHeJ52v4LA-EVHeJ42w4MA-EVHdJ32x4MA-EVHcJ22y4NA-EUHcJ12z4OA-EUHbJ02-4OA-EUHaI-2_4PA-EUHZIz304QA-EUHYIy314RA-EUHXIx324RA-EUHXIw334SA-ETHWIv344TA-ETHVIt354UA-ETHUIs364UA-ETHTIr374VA-ETHSIq384WA-ESHRIo394WAzESHQIn3A4XAzESHPIm3B4YAzERHOIk3C4ZAzERHNIj3D4ZAzERHMIi3E4aAzEQHLIg3F4bAyEQHJIf3G4cAyEPHIId3H4cAyEPHHIc3I4dAyEPHGIb3J4eAyEOHFIZ3K4eAxEOHEIY3L4fAxENHCIW3M4gAxENHBIV3N4hAxEMHAIT3O4hAwELH9IS3P4iAwELH7IQ3Q4jAwEKH6IP3R4jAvEKH5IN3S4kAvEJH4IM3T4lAvEJH2IK3U4lAuEIH1IJ3U4mAuEHH0IH3V4nAuEHG-IG3W4oAuEGGzIE3X4oAtEFGyIC3Y4pAtEEGwIB3Z4qAtEEGvI93a4qAsEDGuI83b4rAsECGsI63b4sAsECGrI53c4sArEBGqI33d4tArEAGoI23e4uAqE9GnI03f4uAqE8GlH_3g4vAqE8GkHz3g4wApE7GjHy3h4wApE6GhHw3i4xApE5GgHv3j4yAoE4GeHt3k4yAoE3GdHs3k4zAoE2GcHq3l4-AnE2GaHp3m4-AnE1GZHn3n4_AnE0GXHm3o50AmD_GWHk3o51AmD-GVHj3p51AmDzGTHh3q52AlDyGSHg3r53AlDxGRHe3r53AlDwGPHd3s54AkDvGOHc3t55AkDvGMHa3u55AkDuGLHZ3u56AjDtGKHX3v57AjDsGIHW3w58AjDrGHHV3x58AiDqGGHT3x59AiDpGEHS3y5AAiDoGDHR3z5BAhDnGCHP3-5BAhDmGBHO3-5CAhDlG9HN3_5DAhDkG8HM405EAgDjG7HK405EAgDjG5HJ415FAgDiG4HI425GAgDhG3HH435HAfDgG2HG435HAfDfG1HF445IAfDeF_HD455JAfDdF-HC465KAfDcFzHB465LAfDbFyHA475MAeDbFxH9485MAeDaFwH8495NAeDZFvH7495OAeDYFuH64A5PAeDXFtH54B5QAeDXFrH44C5RAeDWFqH34D5RAeDVFpH24D5SAeDUFpH14E5TAeDUFoH14F5UAeDTFnH04G5VAeDSFmG_4G5WAeDRFlG-4H5XAeDRFkGz4I5YAeDQFjGz4J5ZAeDPFiGy4K5ZAeDPFiGx4K5aAeDOFhGx4L5bAeDOFgGw4M5cAeDNFfGw4N5dAeDNFfGv4O5eAeDMFeGu4O5fAeDMFdGu4P5gAeDLFdGt4Q5hAfDLFcGt4R5iAfDKFcGt4S5jAfDKFbGs4S5kAfDJFbGs4T5kAfDJFaGr4U5lAgDJFaGr4V5mAgDIFZGr4W5nAgDIFZGr4W5oAgDIFZGq4X5pAhDIFYGq4Y5qAhDIFYGq4Z5rAhDHFYGq4Z5sAiDHFXGq4a5tAiDHFXGq4b5tAiDHFXGq4c5uAjDHFXGp4d5vAjDHFXGp4d5wAjDHFXGq4e5xAkDHFXGq4f5yAkDHFXGq4g5zAlDHFXGq4g5zAlDHFXGq4h5-AmDHFXGq4i5_AmDHFXGq4i60AmDIFXGq4j60AnDIFXGr4k61AnDIFXGr4k62AoDIFYGr4l63AoDJFYGs4m63ApDJFYGs4m64ApDJFZGs4n64AqDKFZGt4n65AqDKFZGt4o66ArDKFaGt4p66ArDLFaGu4p67AsDLFbGu4q67AsDMFbGv4q68AtDMFcGv4r68AtDMFcGw4r69AuDNFdGw4r69AuDOFdGx4s6AAvDPFeGy4s6AAvDPFfGy4t6AAwDQFfGz4t6BAwDRFgGz4t6BAxDRFhG-4u6BAxDSFhG_'],
['1420769','مجدل عنجر',33.916667,36.016667,2010,'4x6JA_DUFhGy4y6JA_DUFiGy4y6JA_DVFjGz4y6JB0DVFjGz4y6JB0DVFkG-4y6JB1DWFlG_4y6JB1DXFlG_4y6JB1DXFmH04y6JB2DYFnH14z6JB2DZFoH24z6JB2DaFpH34z6JB3DbFqH44z6IB3DcFrH44y6IB3DcFrH44y6IB4DeFsH54y6IB4DeFsH54y6HB4DeFvH74y6HB4DfFvH74y6HB5DgFwH94y6GB5DhFxHA4y6FB5DiFyHA4x6FB5DjFyHA4x6FB6DkF-HC4w6EB6DkF-HC4w6EB6DkF_HD4v6DB6DlG0HE4u6DB7DnG0HE4u6DB7DnG1HF4t6CB7DoG2HF4t6CB8DpG2HG4t6CB8DpG4HH4s6BB8DqG5HI4s6BB9DsG7HK4s6AB9DtG8HK4r6AB9DtG8HK4q69B9DtG9HL4p68B9DuGAHM4p67B9DvGBHN4o66B9DwGCHO4o65B9DxGDHP4n64B9DyGEHQ4n63B9DzGFHR4l62B9DzGGHS4l61B9D-GHHS4k60B9D_GIHT4j5_B9E0GJHU4i5-B9E1GKHV4h5zB9E1GLHW4h5yB9E2GMHX4g5xB9E2GNHY4f5wB9E3GOHZ4e5vB9E4GPHZ4d5uB9E4GQHa4c5tB9E5GRHb4b5sB9E6GSHc4Z5qB8E6GSHc4Z5pB8E6GTHd4X5oB8E7GUHe4W5nB8E7GVHf4V5lB8E8GXHh4T5jB7E9GXHh4R5iB7E9GYHi4Q5hB7EAGZHj4P5gB7EAGaHk4N5eB6EAGaHk4M5dB6EAGbHl4L5cB6EBGcHm4J5aB5EBGcHm4I5ZB5EBGdHn4H5YB5ECGeHo4G5XB5ECGfHp4E5VB4ECGfHp4D5UB4EDGgHq4C5TB4EDGhHr4A5SB4EFGiHs495RB4EFGjHt485QB4EFGkHu475OB2EFGlHu455MB2EFGlHv435KB2EGGmHw425JB2EGGnHx415IB1EGGoHy3_5GB1EGGoHy3z5FB1EGGpHz3y5EB1EHGqH_3w5CB0EHGqH_3w5AB0EIGsI13v59B0EIGtI23s57A_EIGtI23r56A_EIGuI33q55A_EJGvI43o54A_EJGwI53m52A-EJGwI63l51A-EJGxI63j4_AzEJGyI83h4-AzEJGyI83g4zAzEJGzIA3f4xAyEJG-IB3c4wAyEJG-IB3b4vAyEJG_IC3a4uAyEJH0ID3Z4sAxEJH1IE3W4rAxEJH1IE3V4qAxEJH2IF3U4pAxEJH3IG3S4nAwEJH4II3R4mAwEJH5IJ3P4lAwEKH5IJ3O4kAwEKH6IL3N4jAwEKH7IM3L4hAvEKH7IM3L4hAvEKH8IN3J4gAvEKH8IO3I4fAvEKH9IP3G4eAvEKHAIQ3F4cAuEKHBIR3D4bAuEKHBIS3C4aAuEKHCIT3A4ZAuEKHDIV394YAuEKHEIW384XAuEKHFIX374WAuEKHGIY354WAuEKHGIZ344VAuEKHHIa324TAtEKHHIa304SAtEKHIIb2_4RAtEKHJId2z4RAtEKHJId2y4RAtEKHKIe2x4PAtEKHLIf2w4OAtEKHMIh2v4NAtEKHNIi2t4NAtEKHNIi2s4MAtEKHOIl2r4LAtEKHPIm2q4KAtELHQIn2p4JAtELHRIo2o4JAtELHRIo2n4IAtELHSIq2n4HAtELHTIr2m4HAtELHTIr2m4HAuEMHVIt2l4HAuEMHVIt2k4GAuEMHWIv2j4GAuEMHWIv2i4FAuEMHXIw2g4FAuEMHXIx2g4EAuEMHYIy2g4DAuEMHZIz2f4DAvENHaI-2f4DAvENHaJ02d4CAvENHbJ02d4CAvENHcJ12d4CAvENHcJ12c4CAvENHcJ22c4CAwEOHeJ42b4CAwEOHeJ42a4CAwEOHeJ42a4CAwEOHfJ52a4CAxEPHgJ62a4CAxEPHgJ72a4BAxEPHhJ82a4BAxEPHhJ82Z4BAxEPHhJ82Z4CAyEQHiJ92Z4CAyEQHiJ92Z4CAyEQHjJA2Z4CAyEQHjJB2a4CAzERHkJC2a4CAzERHkJC2a4CAzERHkJC2a4CAzERHkJC2a4CAzERHkJC2b4DA-ESHlJD2b4DA-ESHlJD2b4DA-ESHlJD2b4DA-ESHlJD2b4DA-ESHlJD2b4DA-ESHlJD2b4DA-ESHlJC2c4FA_ETHlJC2d4FA_ETHlJC2d4FA_ETHlJC2e4FA_ETHlJC2e4FA_ETHlJC2f4GA_ETHlJB2g4GA_ETHlJB2g4GA_ETHkJA2g4IB0EUHkJA2h4IB0EUHkJA2i4IB0EUHkJA2j4KB1EVHkJA2k4KB1EVHkJ92k4KB1EVHkJ82l4LB1EVHjJ82n4LB1EVHjJ82o4MB1EVHiJ62p4MB1EVHiJ52p4NB1EVHhJ42p4OB1EVHgJ32r4OB1EVHgJ32s4PB1EVHfJ22t4PB1EVHfJ22u4PB1EVHeJ02v4QB1EVHeJ02v4QB1EVHdI_2x4RB1EVHdI_2x4SB1EVHcI-2y4TB1EVHbIz2y4UB1EVHbIy2-4UB1EVHaIx2_4VB1EVHZIw304WB1EUHYIv314XB1EUHXIs334XB1EUHXIs344YB1EUHWIr354ZB1EUHVIp364aB1EUHUIo374bB1EUHTIn394bB1EUHTIn3A4cB1EUHSIl3C4dB1ETHRIk3D4eB1ETHQIj3E4fB1ETHPIi3F4fB0ETHOIg3G4fB0ESHNIf3H4gB0ESHMIe3I4hB0ESHLId3J4iA_ERHJIa3K4iA_ERHIIZ3L4jA_EQHHIX3M4kA_EQHGIW3N4kA-EPHEIU3O4lA-EOHDIT3P4mA-EOHCIR3Q4mA-EOHCIR3Q4mAzENHAIQ3R4nAzENH9IP3S4oAzENH8IM3T4pAzEMH7IL3T4pAyELH5IJ3V4qAyEKH4IH3W4rAyEKH3IG3W4rAxEJH1IE3Y4sAxEJH0ID3Z4tAxEIG_IC3Z4tAwEHGzIB3a4uAwEGGyI93c4vAwEGGxI83c4vAvEFGvI63d4wAvEEGuI43d4wAuEDGsI23f4xAuEDGrI13g4yAuECGqI03g4yAtEBGoHz3i4zAtEBGnHy3j4-AtEAGmHx3j4-AsE9GkHv3l4_AsE8GjHu3l4_ArE7GhHs3l51ArE5GfHq3m52ArE5GeHp3n53ArE4GdHo3o53AqE3GbHm3p54AqE3GaHl3q55AqE2GZHk3r56AqE2GYHj3t56ApE0GXHi3u57ApD_GWHh3v58ApD_GVHg3v59ApD-GTHe3v59AoDzGRHc3w5BAoDxGPHa3x5CAoDxGOHY3y5DAoDwGNHX3y5DAnDuGLHV3z5EAnDuGKHU3-5FAnDtGJHT3-5FAmDrGHHR3_5GAmDrGGHQ405HAmDqGFHP405HAlDpGDHN415IAlDoGCHM425JAlDoGBHL435KAlDnGAHK445KAkDlG8HI455LAkDlG7HH465MAkDkG6HG465NAkDjG5HF465NAjDiG3HD475OAjDhG2HC485PAjDgG1HB495QAjDgG0HA4A5RAjDfF_H94A5RAiDdFzH74B5SAiDdFyH64C5TAiDcFxH64D5UAiDbFwH54E5VAiDaFvH44F5WAiDZFuH34F5XAiDYFtH24F5XAhDXFrH04G5YAhDXFqG_4H5ZAhDWFpG-4H5aAhDVFoG-4J5bAhDVFnGz4J5cAhDUFmGy4K5dAhDTFlGx4K5eAhDSFkGw4L5fAhDRFjGv4L5gAhDQFiGu4M5hAhDPFhGt4O5iAhDPFhGt4O5iAhDPFgGt4Q5kAiDPFgGt4Q5lAiDOFfGs4R5mAiDNFfGr4S5mAiDNFeGr4S5nAiDNFdGq4T5oAiDMFcGq4U5oAiDMFcGq4V5qAjDMFcGq4X5rAjDLFbGp4X5sAjDLFaGo4X5sAjDLFaGo4Z5uAkDLFaGo4a5uAkDLFaGo4a5wAlDLFZGo4b5xAlDKFZGo4b5yAlDKFYGn4c5yAlDKFYGn4d5-AmDKFYGn4d5-AmDKFXGm4e5_AmDJFXGm4f5_AmDJFXGm4g61AnDJFXGm4h61AnDJFXGm4h62AnDIFWGm4h62AnDIFWGm4i64AoDIFWGm4j64AoDIFWGm4j64AoDIFWGm4k66ApDIFWGm4l66ApDJFWGn4m67AqDKFXGn4n69ArDKFXGn4n69ArDKFXGo4o6AAsDKFYGp4p6AAsDKFYGp4p6AAsDLFYGp4q6CAtDLFYGp4q6CAtDLFYGp4q6CAtDLFYGp4r6DAuDMFZGq4r6DAuDMFZGq4s6EAvDNFaGr4s6EAvDNFaGr4t6FAwDOFbGs4u6GAxDPFcGt4v6HAyDQFdGu4v6HAyDQFdGu4w6HAyDQFeGv4w6HAzDSFeGv4w6HAzDSFfGw4x6IA-DTFgGx'],
['1421197','بعلبك',34.005648,36.212542,2010,'596JA_DTFsG-596JA_DTFsG-596JA_DTFsG-596JA_DTFsG-596JA_DTFsG-596JA_DTFsG-596JA_DTFsG-5A6JB2DYFyH35A6JB2DYFyH35A6JB2DYFyH35A6JB2DYFyH35A6JB2DYFyH35A6JB2DYFyH35A6JB2DYFyH35A6JB5DeG3H95A6JB5DeG3H95A6JB5DeG3H95A6JB5DeG3H95A6JB5DeG3H95A6JB5DeG3H95A6JB5DeG3H9586GB7DkGAHE586GB7DkGAHE586GB7DkGAHE586GB7DkGAHE586GB7DkGAHE586GB7DkGAHE586GB7DkGAHE556DB9DqGGHK556DB9DqGGHK556DB9DqGGHK546BB9DsGKHN546BB9DsGKHN546BB9DsGKHN546BB9DsGKHN546BB9DsGKHN546BB9DsGKHN546BB9DsGKHN4_65BADyGQHT4_65BADyGQHT4_65BADyGQHT4_65BADyGQHT4_65BADyGQHT4_65BADyGQHT4_65BADyGQHT4v5zBAE1GXHZ4v5zBAE1GXHZ4v5zBAE1GXHZ4v5zBAE1GXHZ4v5zBAE1GXHZ4v5zBAE1GXHZ4v5zBAE1GXHZ4o5rB9E5GdHe4o5rB9E5GdHe4o5rB9E5GdHe4o5rB9E5GdHe4o5rB9E5GdHe4o5rB9E5GdHe4o5rB9E5GdHe4q5iB8E9GjHk4q5iB8E9GjHk4q5iB8E9GjHk4q5iB8E9GjHk4q5iB8E9GjHk4q5iB8E9GjHk4q5iB8E9GjHk4Y5eB6ECGoHq4Y5eB6ECGoHq4Y5eB6ECGoHq4Y5eB6ECGoHq4Y5eB6ECGoHq4Y5eB6ECGoHq4Y5eB6ECGoHq4O5QB5EFGuHw4O5QB5EFGuHw4O5QB5EFGuHw4O5QB5EFGuHw4O5QB5EFGuHw4O5QB5EFGuHw4O5QB5EFGuHw4F5GB3EJGzI04F5GB3EJGzI04F5GB3EJGzI04F5GB3EJGzI04F5GB3EJGzI04F5GB3EJGzI04F5GB3EJGzI0445AB0EJH3I5445AB0EJH3I5445AB0EJH3I54053A_EJH5I94053A_EJH5I94053A_EJH5I94053A_EJH5I94053A_EJH5I94053A_EJH5I94053A_EJH5I93s4wAzEKHAIF3s4wAzEKHAIF3s4wAzEKHAIF3s4wAzEKHAIF3s4wAzEKHAIF3s4wAzEKHAIF3s4wAzEKHAIF3i4nAzEKHFIN3i4nAzEKHFIN3i4nAzEKHFIN3i4nAzEKHFIN3i4nAzEKHFIN3i4nAzEKHFIN3i4nAzEKHFIN3Y4fAwELHLIU3Y4fAwELHLIU3Y4fAwELHLIU3Y4fAwELHLIU3Y4fAwELHLIU3Y4fAwELHLIU3Y4fAwELHLIU3P4ZAvELHQIa3P4ZAvELHQIa3M4WAvELHSIe3M4WAvELHSIe3M4WAvELHSIe3M4WAvELHSIe3M4WAvELHSIe3M4WAvELHSIe3M4WAvELHSIe3E4QAuEMHXIl3E4QAuEMHXIl3E4QAuEMHXIl3E4QAuEMHXIl3E4QAuEMHXIl3E4QAuEMHXIl3E4QAuEMHXIl364LAuEMHcIs364LAuEMHcIs364LAuEMHcIs364LAuEMHcIs364LAuEMHcIs364LAuEMHcIs364LAuEMHcIs304GAuENHiIz304GAuENHiIz304GAuENHiIz304GAuENHiIz304GAuENHiIz304GAuENHiIz304GAuENHiIz2x4DAvEOHmJ32x4DAvEOHmJ32x4DAvEOHmJ32w4CAvEOHoJ62w4CAvEOHoJ62w4CAvEOHoJ62w4CAvEOHoJ62w4CAvEOHoJ62w4CAvEOHoJ62w4CAvEOHoJ62t4AAwEQHsJB2t4AAwEQHsJB2t4AAwEQHsJB2t4AAwEQHsJB2t4AAwEQHsJB2t4AAwEQHsJB2t4AAwEQHsJB2s4AAyERHvJF2s4AAyERHvJF2s4AAyERHvJF2s4AAyERHvJF2s4AAyERHvJF2s4AAyERHvJF2s4AAyERHvJF2t4BAzESHxJH2t4BAzESHxJH2t4BAzESHxJH2t4BAzESHxJH2t4BAzESHxJH2t4BAzESHxJH2t4BAzESHxJH2v4DA_EUHyJH2v4DA_EUHyJH2w4EA_EUHyJH2w4EA_EUHyJH2w4EA_EUHyJH2w4EA_EUHyJH2w4EA_EUHyJH2w4EA_EUHyJH2w4EA_EUHyJH2-4HB0EVHxJF2-4HB0EVHxJF2-4HB0EVHxJF2-4HB0EVHxJF2-4HB0EVHxJF2-4HB0EVHxJF2-4HB0EVHxJF344LB1EWHuJB344LB1EWHuJB344LB1EWHuJB344LB1EWHuJB344LB1EWHuJB344LB1EWHuJB344LB1EWHuJB3A4QB2EWHrJ53A4QB2EWHrJ53A4QB2EWHrJ53A4QB2EWHrJ53A4QB2EWHrJ53A4QB2EWHrJ53A4QB2EWHrJ53G4VB2EWHmI-3G4VB2EWHmI-3G4VB2EWHmI-3K4XB2EWHkIx3K4XB2EWHkIx3K4XB2EWHkIx3K4XB2EWHkIx3K4XB2EWHkIx3K4XB2EWHkIx3K4XB2EWHkIx3R4cB1EUHdIo3R4cB1EUHdIo3R4cB1EUHdIo3R4cB1EUHdIo3R4cB1EUHdIo3R4cB1EUHdIo3R4cB1EUHdIo3X4hB0ESHWIf3X4hB0ESHWIf3X4hB0ESHWIf3X4hB0ESHWIf3X4hB0ESHWIf3X4hB0ESHWIf3X4hB0ESHWIf3d4mA-EOHOIV3d4mA-EOHOIV3d4mA-EOHOIV3d4mA-EOHOIV3d4mA-EOHOIV3d4mA-EOHOIV3d4mA-EOHOIV3j4rAyEKHFIK3j4rAyEKHFIK3j4rAyEKHFIK3m4tAyEJHBIG3m4tAyEJHBIG3m4tAyEJHBIG3m4tAyEJHBIG3m4tAyEJHBIG3m4tAyEJHBIG3m4tAyEJHBIG3s4yAvEDH1I53s4yAvEDH1I53s4yAvEDH1I53s4yAvEDH1I53s4yAvEDH1I53s4yAvEDH1I53s4yAvEDH1I53x50AtE8GuHw3x50AtE8GuHw3x50AtE8GuHw3x50AtE8GuHw3x50AtE8GuHw3x50AtE8GuHw3x50AtE8GuHw4055AqE2GkHm4055AqE2GkHm4055AqE2GkHm4055AqE2GkHm4055AqE2GkHm4055AqE2GkHm4055AqE2GkHm465AAoDxGaHc465AAoDxGaHc475CAnDwGXHZ475CAnDwGXHZ475CAnDwGXHZ475CAnDwGXHZ475CAnDwGXHZ475CAnDwGXHZ475CAnDwGXHZ4C5HAlDpGOHP4C5HAlDpGOHP4C5HAlDpGOHP4C5HAlDpGOHP4C5HAlDpGOHP4C5HAlDpGOHP4C5HAlDpGOHP4H5MAjDjGFHH4H5MAjDjGFHH4H5MAjDjGFHH4H5MAjDjGFHH4H5MAjDjGFHH4H5MAjDjGFHH4H5MAjDjGFHH4N5SAiDcG7H64N5SAiDcG7H64N5SAiDcG7H64N5SAiDcG7H64N5SAiDcG7H64N5SAiDcG7H64N5SAiDcG7H64S5YAhDZF_H24S5YAhDZF_H24S5YAhDZF_H24U5aAhDUFyG_4U5aAhDUFyG_4U5aAhDUFyG_4U5aAhDUFyG_4U5aAhDUFyG_4U5aAhDUFyG_4U5aAhDUFyG_4a5hAhDQFuGw4a5hAhDQFuGw4a5hAhDQFuGw4a5hAhDQFuGw4a5hAhDQFuGw4a5hAhDQFuGw4a5hAhDQFuGw4g5nAiDMFnGs4g5nAiDMFnGs4g5nAiDMFnGs4g5nAiDMFnGs4g5nAiDMFnGs4g5nAiDMFnGs4g5nAiDMFnGs4m5uAkDJFkGq4m5uAkDJFkGq4m5uAkDJFkGq4m5uAkDJFkGq4m5uAkDJFkGq4m5uAkDJFkGq4m5uAkDJFkGq4r5-AmDIFiGo4r5-AmDIFiGo4t60AmDIFiGo4t60AmDIFiGo4t60AmDIFiGo4t60AmDIFiGo4t60AmDIFiGo4t60AmDIFiGo4t60AmDIFiGo4y66ApDIFhGp4y66ApDIFhGp4y66ApDIFhGp4y66ApDIFhGp4y66ApDIFhGp4y66ApDIFhGp4y66ApDIFhGp516BAtDKFhGr516BAtDKFhGr516BAtDKFhGr516BAtDKFhGr516BAtDKFhGr516BAtDKFhGr516BAtDKFhGr556FAwDNFmGu556FAwDNFmGu556FAwDNFmGu556FAwDNFmGu556FAwDNFmGu556FAwDNFmGu556FAwDNFmGu586IAzDRFqGy586IAzDRFqGy586IAzDRFqGy'],
['2798190','عرسال',34.181303,36.419640,2010,'4q6JA_DUFhGy4r6JA_DUFiGy4r6JA_DVFjGz4r6JB0DVFjGz4r6JB0DVFkG-4r6JB1DWFlG_4r6JB1DXFlG_4r6JB1DXFmH04r6JB2DYFnH14s6JB2DZFoH24s6JB2DaFpH34s6JB3DbFqH44s6IB3DcFrH44r6IB3DcFrH44r6IB4DeFsH54r6IB4DeFsH54r6HB4DeFvH74r6HB4DfFvH74r6HB5DgFwH94r6GB5DhFxHA4r6FB5DiFyHA4q6FB5DjFyHA4q6FB6DkF-HC4p6EB6DkF-HC4p6EB6DkF_HD4o6DB6DlG0HE4n6DB7DnG0HE4n6DB7DnG1HF4m6CB7DoG2HF4m6CB8DpG2HG4m6CB8DpG4HH4l6BB8DqG5HI4l6BB9DsG7HK4l6AB9DtG8HK4k6AB9DtG8HK4j69B9DtG9HL4i68B9DuGAHM4i67B9DvGBHN4h66B9DwGCHO4h65B9DxGDHP4g64B9DyGEHQ4g63B9DzGFHR4e62B9DzGGHS4e61B9D-GHHS4d60B9D_GIHT4c5_B9E0GJHU4b5-B9E1GKHV4a5zB9E1GLHW4a5yB9E2GMHX4Z5xB9E2GNHY4Y5wB9E3GOHZ4X5vB9E4GPHZ4W5uB9E4GQHa4V5tB9E5GRHb4U5sB9E6GSHc4S5qB8E6GSHc4S5pB8E6GTHd4Q5oB8E7GUHe4P5nB8E7GVHf4O5lB8E8GXHh4M5jB7E9GXHh4K5iB7E9GYHi4J5hB7EAGZHj4I5gB7EAGaHk4G5eB6EAGaHk4F5dB6EAGbHl4E5cB6EBGcHm4C5aB5EBGcHm4B5ZB5EBGdHn4A5YB5ECGeHo495XB5ECGfHp475VB4ECGfHp465UB4EDGgHq455TB4EDGhHr435SB4EFGiHs425RB4EFGjHt415QB4EFGkHu405OB2EFGlHu3-5MB2EFGlHv3y5KB2EGGmHw3x5JB2EGGnHx3w5IB1EGGoHy3u5GB1EGGoHy3s5FB1EGGpHz3r5EB1EHGqH_3p5CB0EHGqH_3p5AB0EIGsI13o59B0EIGtI23l57A_EIGtI23k56A_EIGuI33j55A_EJGvI43h54A_EJGwI53f52A-EJGwI63e51A-EJGxI63c4_AzEJGyI83a4-AzEJGyI83Z4zAzEJGzIA3Y4xAyEJG-IB3V4wAyEJG-IB3U4vAyEJG_IC3T4uAyEJH0ID3S4sAxEJH1IE3P4rAxEJH1IE3O4qAxEJH2IF3N4pAxEJH3IG3L4nAwEJH4II3K4mAwEJH5IJ3I4lAwEKH5IJ3H4kAwEKH6IL3G4jAwEKH7IM3E4hAvEKH7IM3E4hAvEKH8IN3C4gAvEKH8IO3B4fAvEKH9IP394eAvEKHAIQ384cAuEKHBIR364bAuEKHBIS354aAuEKHCIT334ZAuEKHDIV324YAuEKHEIW314XAuEKHFIX304WAuEKHGIY2-4WAuEKHGIZ2z4VAuEKHHIa2x4TAtEKHHIa2v4SAtEKHIIb2u4RAtEKHJId2s4RAtEKHJId2r4RAtEKHKIe2q4PAtEKHLIf2p4OAtEKHMIh2o4NAtEKHNIi2m4NAtEKHNIi2l4MAtEKHOIl2k4LAtEKHPIm2j4KAtELHQIn2i4JAtELHRIo2h4JAtELHRIo2g4IAtELHSIq2g4HAtELHTIr2f4HAtELHTIr2f4HAuEMHVIt2e4HAuEMHVIt2d4GAuEMHWIv2c4GAuEMHWIv2b4FAuEMHXIw2Z4FAuEMHXIx2Z4EAuEMHYIy2Z4DAuEMHZIz2Y4DAvENHaI-2Y4DAvENHaJ02W4CAvENHbJ02W4CAvENHcJ12W4CAvENHcJ12V4CAvENHcJ22V4CAwEOHeJ42U4CAwEOHeJ42T4CAwEOHeJ42T4CAwEOHfJ52T4CAxEPHgJ62T4CAxEPHgJ72T4BAxEPHhJ82T4BAxEPHhJ82S4BAxEPHhJ82S4CAyEQHiJ92S4CAyEQHiJ92S4CAyEQHjJA2S4CAyEQHjJB2T4CAzERHkJC2T4CAzERHkJC2T4CAzERHkJC2T4CAzERHkJC2T4CAzERHkJC2U4DA-ESHlJD2U4DA-ESHlJD2U4DA-ESHlJD2U4DA-ESHlJD2U4DA-ESHlJD2U4DA-ESHlJD2U4DA-ESHlJC2V4FA_ETHlJC2W4FA_ETHlJC2W4FA_ETHlJC2X4FA_ETHlJC2X4FA_ETHlJC2Y4GA_ETHlJB2Z4GA_ETHlJB2Z4GA_ETHkJA2Z4IB0EUHkJA2a4IB0EUHkJA2b4IB0EUHkJA2c4KB1EVHkJA2d4KB1EVHkJ92d4KB1EVHkJ82e4LB1EVHjJ82g4LB1EVHjJ82h4MB1EVHiJ62i4MB1EVHiJ52i4NB1EVHhJ42i4OB1EVHgJ32k4OB1EVHgJ32l4PB1EVHfJ22m4PB1EVHfJ22n4PB1EVHeJ02o4QB1EVHeJ02o4QB1EVHdI_2q4RB1EVHdI_2q4SB1EVHcI-2r4TB1EVHbIz2r4UB1EVHbIy2t4UB1EVHaIx2u4VB1EVHZIw2v4WB1EUHYIv2w4XB1EUHXIs2y4XB1EUHXIs2z4YB1EUHWIr2-4ZB1EUHVIp2_4aB1EUHUIo304bB1EUHTIn324bB1EUHTIn334cB1EUHSIl354dB1ETHRIk364eB1ETHQIj374fB1ETHPIi384fB0ETHOIg394fB0ESHNIf3A4gB0ESHMIe3B4hB0ESHLId3C4iA_ERHJIa3D4iA_ERHIIZ3E4jA_EQHHIX3F4kA_EQHGIW3G4kA-EPHEIU3H4lA-EOHDIT3I4mA-EOHCIR3J4mA-EOHCIR3J4mAzENHAIQ3K4nAzENH9IP3L4oAzENH8IM3M4pAzEMH7IL3M4pAyELH5IJ3O4qAyEKH4IH3P4rAyEKH3IG3P4rAxEJH1IE3R4sAxEJH0ID3S4tAxEIG_IC3S4tAwEHGzIB3T4uAwEGGyI93V4vAwEGGxI83V4vAvEFGvI63W4wAvEEGuI43W4wAuEDGsI23Y4xAuEDGrI13Z4yAuECGqI03Z4yAtEBGoHz3b4zAtEBGnHy3c4-AtEAGmHx3c4-AsE9GkHv3e4_AsE8GjHu3e4_ArE7GhHs3e51ArE5GfHq3f52ArE5GeHp3g53ArE4GdHo3h53AqE3GbHm3i54AqE3GaHl3j55AqE2GZHk3k56AqE2GYHj3m56ApE0GXHi3n57ApD_GWHh3o58ApD_GVHg3o59ApD-GTHe3o59AoDzGRHc3p5BAoDxGPHa3q5CAoDxGOHY3r5DAoDwGNHX3r5DAnDuGLHV3s5EAnDuGKHU3t5FAnDtGJHT3t5FAmDrGHHR3u5GAmDrGGHQ3v5HAmDqGFHP3v5HAlDpGDHN3w5IAlDoGCHM3x5JAlDoGBHL3y5KAlDnGAHK3z5KAkDlG8HI3-5LAkDlG7HH3_5MAkDkG6HG3_5NAkDjG5HF3_5NAjDiG3HD405OAjDhG2HC415PAjDgG1HB425QAjDgG0HA435RAjDfF_H9435RAiDdFzH7445SAiDdFyH6455TAiDcFxH6465UAiDbFwH5475VAiDaFvH4485WAiDZFuH3485XAiDYFtH2485XAhDXFrH0495YAhDXFqG_4A5ZAhDWFpG-4A5aAhDVFoG-4C5bAhDVFnGz4C5cAhDUFmGy4D5dAhDTFlGx4D5eAhDSFkGw4E5fAhDRFjGv4E5gAhDQFiGu4F5hAhDPFhGt4H5iAhDPFhGt4H5iAhDPFgGt4J5kAiDPFgGt4J5lAiDOFfGs4K5mAiDNFfGr4L5mAiDNFeGr4L5nAiDNFdGq4M5oAiDMFcGq4N5oAiDMFcGq4O5qAjDMFcGq4Q5rAjDLFbGp4Q5sAjDLFaGo4Q5sAjDLFaGo4S5uAkDLFaGo4T5uAkDLFaGo4T5wAlDLFZGo4U5xAlDKFZGo4U5yAlDKFYGn4V5yAlDKFYGn4W5-AmDKFYGn4W5-AmDKFXGm4X5_AmDJFXGm4Y5_AmDJFXGm4Z61AnDJFXGm4a61AnDJFXGm4a62AnDIFWGm4a62AnDIFWGm4b64AoDIFWGm4c64AoDIFWGm4c64AoDIFWGm4d66ApDIFWGm4e66ApDJFWGn4f67AqDKFXGn4g69ArDKFXGn4g69ArDKFXGo4h6AAsDKFYGp4i6AAsDKFYGp4i6AAsDLFYGp4j6CAtDLFYGp4j6CAtDLFYGp4j6CAtDLFYGp4k6DAuDMFZGq4k6DAuDMFZGq4l6EAvDNFaGr4l6EAvDNFaGr4m6FAwDOFbGs4n6GAxDPFcGt4o6HAyDQFdGu4o6HAyDQFdGu4p6HAyDQFeGv4p6HAzDSFeGv4p6HAzDSFfGw4q6IA-DTFgGx'],
['2797335','حاصبيا',33.398246,35.685180,2010,'566JA_DUFmGy566JA_DVFnGz566JB0DVFnGz566JB0DVFoG-566JB1DWFpG_566JB1DXFpG_566JB1DXFqH0566JB2DYFrH1576JB2DZFsH2576JB2DaFtH3576JB3DbFuH3576IB3DcFvH4566IB3DcFvH4566IB4DeFwH5566IB4DeFwH5566HB4DeFxH7566HB4DfFyH7566HB5DgF-H9566GB5DhF_HA566FB5DiG0HA556FB5DjG0HA556FB6DkG2HC546EB6DkG2HC546EB6DkG3HD536DB6DlG4HE526DB7DnG4HE526DB7DnG5HF516CB7DoG6HF516CB8DoG6HG516CB8DpG8HH506BB8DqG9HI506BB9DsGBHK506AB9DtGCHK4_6AB9DtGCHK4-69B9DtGDHL4z68B9DuGEHM4z67B9DvGFHN4y66B9DwGGHO4y65B9DxGHHP4x64B9DyGIHQ4x63B9DzGJHR4v62B9DzGKHS4v61B9D-GLHS4u60B9D_GMHT4t5_B9E0GNHU4s5-B9E1GOHV4r5zB9E1GPHW4r5yB9E2GQHX4q5xB9E2GRHY4p5wB9E3GSHZ4o5vB9E4GTHZ4o5uB9E4GUHa4l5sB9E6GWHc4l5sB9E6GWHc4j5qB8E6GWHc4j5pB8E6GXHd4h5oB8E7GYHe4g5nB8E7GZHf4f5lB8E8GbHh4d5jB7E9GbHh4b5iB7E9GcHi4a5hB7EAGdHj4Z5gB7EAGeHk4X5eB6EAGeHk4W5dB6EAGfHl4V5cB6EBGgHm4T5aB5EBGgHm4S5ZB5EBGhHn4R5YB5ECGiHo4Q5XB5ECGjHp4O5VB4ECGjHp4N5UB4EDGkHq4M5TB4EDGlHr4K5SB4EFGmHs4J5RB4EFGnHt4I5QB4EFGoHu4H5OB2EFGpHu4F5MB2EFGpHv4D5KB2EGGqHw4C5JB2EGGrHx4B5IB1EGGsHy495GB1EGGsHy475FB1EGGtHz465EB1EHGuH_445CB0EHGuH_445AB0EIGwI14359B0EIGxI24057A_EIGxI23_56A_EIGyI33-55A_EJGzI43y54A_EJG-I53w52A-EJG-I63v52A-EJG_I73t4_AzEJH0I83r4-AzEJH0I83q4zAzEJH1IA3p4xAyEJH2IB3m4wAyEEH2IB3l4vAyEFH3IC3k4uAyEGH4ID3j4sAxEHH5IE3g4rAxEHH5IE3f4qAxEIH6IF3e4pAxEJH7IG3c4nAwEJH8II3b4mAwEJH9IJ3Z4lAwEKH9IJ3Y4kAwEKHAIL3X4jAwEKHBIM3V4hAvEKHBIM3V4hAvEKHCIN3T4gAvEKHCIO3S4fAvEKHDIP3Q4eAvEKHEIQ3P4cAuEKHFIR3N4bAuEKHFIS3M4aAuEKHGIT3K4ZAuEKHHIV3J4YAuEKHIIW3I4XAuEKHJIX3H4WAuEKHKIY3F4WAuEKHKIZ3E4VAuEKHLIa3C4TAtEKHLIa3A4SAtEKHMIb394RAtEKHNId374RAtEKHNId364QAtEKHOIe354PAtEKHPIf344OAtEKHQIh334NAtEKHRIi314NAtEKHRIi304MAtEKHSIl2_4LAtEKHTIm2-4NAtELHUIn2z4JAtELHVIo2y4JAtELHVIo2x4IAtELHWIq2x4HAtELHXIr2w4HAtELHXIr2w4HAuEMHZIt2v4HAuEMHZIt2u4GAuEMHaIv2t4GAuEMHaIv2s4FAuEMHbIw2q4FAuEMHbIx2q4EAxEMHcIy2q4DAxEMHdIz2p4DAvENHeI-2p4DAvENHeJ02n4CAvENHfJ02n4CAvENHgJ12n4CAvENHgJ12m4CAvENHgJ22m4CAwEOHiJ42l4CAwEOHiJ42k4CAwEOHiJ42k4CAwEOHjJ52k4CAxEPHkJ62k4CAxEPHkJ72k4CAxEPHlJ82k4CAxEPHlJ82j4CAxEPHlJ82j4CAyEQHmJ92j4CAyEQHmJ92j4CAyEQHnJA2j4CAyEQHnJB2k4CAzERHoJC2k4CAzERHoJC2k4CAzERHoJC2k4CAzERHoJC2k4CAzERHoJC2l4DA-ESHpJD2l4DA-ESHpJD2l4DA-ESHpJD2l4DA-ESHpJD2l4DA-ESHpJD2l4DA-ESHpJD2l4DA-ESHpJC2m4FA_ETHpJC2n4FA_ETHpJC2n4FA_ETHpJC2o4FA_ETHpJC2o4FA_ETHpJC2p4GA_ETHpJB2q4GA_ETHpJB2q4GA_ETHoJA2q4IB0EUHoJA2r4IB0EUHoJA2s4IB0EUHoJA2t4KB1EVHoJA2u4KB1EVHoJ92u4KB1EVHoJ82v4LB1EVHnJ82x4KB1EVHnJ82y4MB1EVHmJ62z4MB1EVHmJ52z4NB1EVHlJ42z4OB1EVHkJ32_4OB1EVHkJ3304PB1EVHjJ2314PB1EVHjJ2324PB1EVHiJ0334QB1EVHiJ0334QB1EVHhI_354RB1EVHhI_354RB1EVHhI_364TB1EVHfIz364UB1EVHfIy384UB1EVHeIx394VB1EVHdIw3A4WB1EUHcIv3B4XB1EUHbIs3D4XB1EUHbIs3E4YB1EUHaIr3F4ZB1EUHZIp3G4aB1EUHYIo3H4bB1EUHXIn3J4bB1EUHXIn3K4cB1EUHWIl3M4dB1ETHVIk3N4eB1ETHUIj3O4fB1ETHUIi3P4fB0ETHTIg3Q4fB0ESHRIf3R4gB0ESHQIe3S4hB0ESHPId3T4iA_ERHNIa3U4iA_ERHMIZ3V4jA_EQHLIX3W4kA_EQHKIW3X4kA-EPHIIU3Y4lA-EOHHIT3Z4mA-EOHGIR3a4mA-EOHGIR3a4mAzENHEIQ3b4nAzENHDIP3c4oAzENHCIM3d4pAzEMHBIL3d4pAyELHAIJ3f4qAyEKH8IH3g4rAyEKH7IG3g4rAxEJH5IE3i4sAxEJH4IC3j4tAxEIH3IC3j4tAwEHH1IB3k4uAwEGH0I93m4vAwEGG_I83m4vAvEFGzI63n4wAvEEGyI43n4wAuEDGwI23p4xAuEDGvI13q4yAuECGuI03q4yAtEBGsHz3s4zAtEBGrHy3t4-AtEAGqHx3t4-AsE9GoHv3v4_AsE8GnHu3v4_ArE7GlHs3v51ArE5GjHq3w52ArE5GiHp3x53ArE4GhHo3y53AqE3GfHm3z54AqE3GeHl3-55AqE2GdHk3_56AqE2GcHj4156ApE0GbHi4257ApD_GaHh4358ApD_GZHg4359ApD-GXHe4159AoDzGVHc445BAoDxGTHa455CAoDxGSHY485DAoDwGRHX485DAnDuGPHV485EAnDuGPHU485FAnDtGOHT485FAmDrGLHR495GAmDrGKHQ4A5HAmDqGJHP4A5HAlDpGHHN4B5IAlDoGGHM4C5JAlDoGFHL4D5KAlDnGEHK4E5KAkDlGCHI4F5LAkDlGBHH4G5MAkDkGAHG4G5NAkDjG9HF4G5NAjDiG7HD4H5OAjDhG6HC4I5PAjDgG5HB4K5QAjDgG4HA4K5RAjDfG3H94K5RAiDdG1H74L5SAiDdG0H64M5TAiDcF_H64N5UAiDbF-H54O5VAiDaFzH34P5WAiDZFyH34P5XAiDYFxH24P5XAhDXFvH04Q5YAhDXFuG_4R5ZAhDWFtG-4R5aAhDVFsG-4T5bAhDVFrGz4T5cAhDUFqGy4U5dAhDTFpGx4U5eAhDSFoGw4V5fAhDRFnGv4V5gAhDQFmGu4W5hAhDPFlGt4Y5iAhDPFlGt4Y5iAhDPFkGt4a5kAiDPFkGt4a5lAiDOFjGs4b5mAiDNFjGr4c5mAiDNFiGr4c5nAiDNFhGq4d5oAiDMFgGq4e5oAiDMFgGq4f5qAjDMFgGq4h5rAjDLFfGp4h5sAjDLFeGo4h5sAjDLFeGo4j5uAkDLFeGo4k5uAkDLFdGo4k5wAlDLFdGo4l5xAlDLFdGo4l5yAlDKFcGn4m5yAlDKFcGn4n5-AmDKFcGn4n5-AmDKFbGm4o5_AmDJFbGm4p5_AmDJFbGm4q61AnDJFbGm4r61AnDJFbGm4r62AnDIFaGm4r62AnDIFaGm4s64AoDIFaGm4t64AoDIFaGm4t64AoDIFaGm4u66ApDIFaGm4v66ApDJFaGn4w67AqDKFbGn4x69ArDKFbGn4x69ArDKFbGo4y69ArDKFbGo4z6AAsDKFcGp4z6AAsDLFcGp4-6CAtDLFcGp4-6CAtDLFcGp4-6CAtDLFcGp4_6DAuDMFdGq4_6DAuDMFdGq506EAvDNFeGr506EAvDNFeGr516FAwDOFfGs526GAxDPFgGt536HAyDQFhGu536HAyDQFhGu546HAyDQFiGv546HAzDSFiGv546HAzDSFjGw546HAzDSFjGw546HAzDSFjGw']];
const B64='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',ALL=['fajr','sunrise','dhuhr','asr','maghrib','isha'];
const NM={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'},PR=['fajr','dhuhr','asr','maghrib','isha'];
const A=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
/* الساعة والأوقات بالأرقام الإنكليزيّة (طلب إسماعيل)، والتاريخ وعدد الأيّام بالعربيّة */
const E=n=>String(n).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
/* جداول بيروت الثلاثة في موضع واحد؛ و«أوائل» يختار جدول المشاريع لوسط بيروت */
const DEF=0,BEY=['1416647','1416782','2798114'],FAR=80;
const val=(s,i)=>B64.indexOf(s[2*i])*64+B64.indexOf(s[2*i+1]);
const km=(c,la,lo)=>Math.hypot(c[2]-la,(c[3]-lo)*Math.cos(la*D))*111;
/* أقرب جدول إلى الموقع؛ وإن كان أحد جداول بيروت يبقى جدول بيروت المختار */
function nearest(la,lo,keep){let i=0,d=1e9;CITIES.forEach((c,j)=>{const x=km(c,la,lo);if(x<d){d=x;i=j}});
 if(BEY.includes(CITIES[i][0]))i=keep!=null&&BEY.includes(CITIES[keep][0])?keep:DEF;return{i,d}}
const lab=(d,i)=>(d<20?'قرب ':'موقعي · ')+CITIES[i][1];
function place(){let o=null;try{o=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
 if(o){let i=CITIES.findIndex(c=>c[0]===o.id);const g=isFinite(o.lat)&&isFinite(o.lng);
  if(i<0&&g)i=nearest(o.lat,o.lng).i; /* محفوظ قبل اعتماد جداول «أوائل» */
  if(i>=0)return o.gps&&g?{i,n:lab(km(CITIES[i],o.lat,o.lng),i),gps:1,lat:o.lat,lng:o.lng}:{i,n:CITIES[i][1]}}
 return{i:DEF,n:CITIES[DEF][1]}}
function me(){try{const o=JSON.parse(localStorage.getItem(MEK)||'null');if(o&&isFinite(o.lat)&&isFinite(o.lng))return o}catch(e){}const p=place();return p.gps?p:null}
function day(dt,p){const c=CITIES[p.i],m=dt.getMonth(),d=dt.getDate(),u=Date.UTC(dt.getFullYear(),m,d),o={};
 const n=Math.round((Date.UTC(c[4],m,d)-Date.UTC(c[4],0,1))/864e5);
 ALL.forEach((k,j)=>{o[k]=new Date(u+(val(c[5],n*6+j)-120)*60000)});return o}
const hm=t=>{if(!t)return'—';let h=t.getHours()%12||12;return E(h+':'+String(t.getMinutes()).padStart(2,'0'))};
function next(p){const now=new Date(),t=day(now,p);for(const k of PR)if(t[k]&&t[k]>now)return{k,t:t[k],today:t};const tm=new Date(now);tm.setDate(tm.getDate()+1);return{k:'fajr',t:day(tm,p).fajr,today:t,tmr:1}}
/* الليل من المغرب إلى فجر اليوم التالي، كما في «أوائل»: المنتصف والثلث الأخير يُعدّان من الفجر رجوعًا بدقائق كاملة */
function night(p,now){const t=day(now,p),o=new Date(now);let m,f;
 if(now<t.fajr){o.setDate(o.getDate()-1);m=day(o,p).maghrib;f=t.fajr}else{o.setDate(o.getDate()+1);m=t.maghrib;f=day(o,p).fajr}
 const n=Math.round((f-m)/6e4),at=k=>new Date(f-Math.floor(n/k)*6e4);return{mid:at(2),third:at(3)}}
function left(t){const m=Math.max(0,Math.ceil((t-new Date())/60000)),h=Math.floor(m/60),mm=m%60;return h?E(h+':'+String(mm).padStart(2,'0')):E(mm)+' د'}
const ICO='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 27V17c0-5 4.5-7.5 10-11 5.5 3.5 10 6 10 11v10z"/><path d="M3 27h26M13 27v-5a3 3 0 0 1 6 0v5M16 6V3"/></svg>';
function bar(){const p=place(),n=next(p);if(!n.t)return'';return`<button class="slb" data-salat><span class="sli">${ICO}</span><span class="t"><small>الصلاة القادمة · ${p.n}</small><b>${NM[n.k]} <em>${hm(n.t)}</em></b></span><span class="cd">${left(n.t)}<i>متبقٍّ</i></span></button>`}
function paint(){const h=document.querySelector('#app .home');if(!h)return;const old=h.querySelector('.slb'),html=bar();
 if(old){old.outerHTML=html;return}const at=h.querySelector('.dly');if(at&&html)at.insertAdjacentHTML('beforebegin',html)}
/*SALAT-PAGE2: صفحة المواقيت: ساعة وعدّاد للصلاة القادمة، وتقليب الأيام، والليل */
let OFF=0,PK=0;const IQ={fajr:25,dhuhr:20,asr:20,maghrib:10,isha:20};
const SVS={sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',
 hz:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.5 17a5.5 5.5 0 0 1 11 0M2.5 20.5h19M12 6.5v2.2M4.7 10.7l1.6 1.4M19.3 10.7l-1.6 1.4"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/></svg>'};
const RIC={fajr:'hz',sunrise:'sun',dhuhr:'sun',asr:'sun',maghrib:'hz',isha:'moon'};
const hms=ms=>{const t=Math.max(0,Math.floor(ms/1000));return E(String(Math.floor(t/3600)).padStart(2,'0')+':'+String(Math.floor(t/60)%60).padStart(2,'0')+':'+String(t%60).padStart(2,'0'))};
const clk=d=>{let h=d.getHours(),ap=h<12?'ص':'م';h=h%12||12;return E(h+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0'))+' '+ap};
const pn=(k,t)=>k==='dhuhr'&&t&&t.getDay()===5?'الجمعة':NM[k];
/* ليلة يومٍ معيّن: من مغربه إلى فجر اليوم التالي، بطريقة night() نفسها */
function nightOf(dt,p){const t=day(dt,p),o=new Date(dt);o.setDate(o.getDate()+1);const m=t.maghrib,f=day(o,p).fajr,n=Math.round((f-m)/6e4),at=k=>new Date(f-Math.floor(n/k)*6e4);return{mid:at(2),third:at(3)}}
/* الصلاة السابقة والقادمة الآن */
function span(p){const now=new Date(),L=[];[-1,0,1].forEach(x=>{const d=new Date(now);d.setDate(d.getDate()+x);const t=day(d,p);PR.forEach(k=>t[k]&&L.push({k,t:t[k]}))});
 for(let i=1;i<L.length;i++)if(L[i].t>now)return{a:L[i-1],b:L[i]};return null}
function hand(len,w,c){return`<line class="${c}" x1="50" y1="50" x2="50" y2="${50-len}" stroke-width="${w}" stroke-linecap="round"/>`}
function dial(){let s='<svg class="s2k" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" class="kf"/>';for(let i=0;i<12;i++)s+=`<line x1="50" y1="7" x2="50" y2="${i%3?11:14}" stroke-width="${i%3?1.6:2.6}" transform="rotate(${i*30} 50 50)"/>`;
 return s+hand(24,4,'kh')+hand(34,3,'km')+hand(38,1.4,'ks')+'<circle cx="50" cy="50" r="3.2" class="kc"/></svg>'}
function tick(){const s=document.querySelector('#app .sl2');if(!s)return;const p=place(),now=new Date(),sp=span(p);if(!sp)return;
 if(s.dataset.nx!==String(+sp.b.t))return page({keep:1});
 const q=x=>s.querySelector(x);q('.s2cd').textContent=hms(sp.b.t-now);q('.s2now').textContent=clk(now);
 q('.s2pg u').style.width=Math.min(100,Math.max(0,(now-sp.a.t)/(sp.b.t-sp.a.t)*100)).toFixed(1)+'%';
 const h=now.getHours()%12,m=now.getMinutes(),x=now.getSeconds();
 [['.kh',h*30+m/2],['.km',m*6+x/10],['.ks',x*6]].forEach(([c,a])=>q(c).setAttribute('transform',`rotate(${a} 50 50)`))}
const CHV=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
function page(msg){const p=place(),now=new Date(),dt=new Date(now);dt.setDate(dt.getDate()+OFF);const t=day(dt,p),sp=span(p),ng=nightOf(dt,p);
 const wd=dt.toLocaleDateString('ar-LB-u-nu-arab',{weekday:'long'}),gd=dt.toLocaleDateString('ar-LB-u-nu-arab',{day:'numeric',month:'long',year:'numeric'});
 let hj='';try{hj=new Intl.DateTimeFormat('ar-LB-u-ca-islamic-umalqura-nu-arab',{day:'numeric',month:'long',year:'numeric'}).format(dt)}catch(e){}
 const jan=new Date(dt.getFullYear(),0,1).getTimezoneOffset(),jul=new Date(dt.getFullYear(),6,1).getTimezoneOffset(),sum=jan!==jul&&dt.getTimezoneOffset()===Math.min(jan,jul);
 const dl=OFF===0?'اليوم':OFF===1?'غدًا':OFF===-1?'أمس':(OFF>0?'بعد ':'قبل ')+A(Math.abs(OFF))+(Math.abs(OFF)<11?' أيام':' يومًا');
 const nxk=sp&&sp.b.t.toDateString()===dt.toDateString()?sp.b.k:null,iq=sp&&new Date(+sp.b.t+IQ[sp.b.k]*60000);
 const rows=ALL.map(k=>`<li class="p-${k}${k==='sunrise'?' sr':''}${k===nxk?' nx':''}"><i>${SVS[RIC[k]]}</i><span>${pn(k,t[k])}</span><b>${hm(t[k])}</b></li>`).join('');
 document.getElementById('app').innerHTML=`<section class="scr open pop slp sl2" data-nx="${sp?+sp.b.t:''}"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button></div>
 <h2 class="s2tt">مواقيت الصلاة</h2><div class="s2h"><b>${wd} ${gd}</b>${hj?`<small>${hj}</small>`:''}</div>
 <button class="s2pl${PK?' on':''}" data-slpick aria-expanded="${PK?'true':'false'}"><span>${p.n}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg><em>${sum?'صيفي':'شتوي'}</em></button>
 ${PK||(msg&&(msg.t||msg.busy))?`<div class="s2pk">${msg&&msg.t?`<p class="slmg">${msg.t}</p>`:''}<div class="slc">${(m=>m?`<button data-slme class="${p.gps?'on':''}">موقعي المحفوظ</button>`:'')(me())}<button class="gps" data-slgps>${msg&&msg.busy?'جارٍ تحديد موقعك…':me()?'حدّث موقعي':'حسب موقعي'}</button>${CITIES.map((c,i)=>`<button data-slc="${i}" class="${!p.gps&&p.i===i?'on':''}">${c[1]}</button>`).join('')}</div></div>`:''}
 ${sp?`<div class="s2c"><div class="s2t">${dial()}<div class="s2n"><small>${pn(sp.b.k,sp.b.t)} بعد</small><b class="s2cd">${hms(sp.b.t-now)}</b><small>الساعة الآن <span class="s2now">${clk(now)}</span></small></div></div>
 <div class="s2pg"><span>${pn(sp.a.k,sp.a.t)} ${hm(sp.a.t)}</span><i><u></u></i><span>${pn(sp.b.k,sp.b.t)} ${hm(sp.b.t)}</span></div>
 <p class="s2iq">إقامة ${pn(sp.b.k,sp.b.t)} بعد الأذان بـ${E(IQ[sp.b.k])} دقيقة: <b>${hm(iq)}</b></p></div>`:''}
 <button class="qbtn" data-qbl><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg></i><span>اتجاه القبلة</span>${CHV('M15 6l-6 6 6 6')}</button>
 <div class="s2d"><button data-sld="-1" aria-label="اليوم السابق">${CHV('M9 6l6 6-6 6')}</button><b>${dl}</b><button data-sld="1" aria-label="اليوم التالي">${CHV('M15 6l-6 6 6 6')}</button></div>
 <ul class="s2l">${rows}</ul>
 <div class="s2f"><span><i>${SVS.moon}</i>منتصف الليل<b>${hm(ng.mid)}</b></span><span><i>${SVS.moon}</i>الثلث الأخير<b>${hm(ng.third)}</b></span></div>
 
 <p class="slm">المواقيت من جداول تطبيق «أوائل» (al-awail.com) لمدن لبنان، و«حسب موقعي» يختار أقرب جدول إليك. الأوقات بتوقيت هاتفك.</p></section>`;
 if(!msg||!msg.keep)window.scrollTo(0,0);tick()}
setInterval(()=>{if(!document.hidden)tick()},1000);
document.addEventListener('click',e=>{if(e.target.closest('[data-slc],[data-slme]'))PK=0;const b=e.target.closest('[data-sld],[data-slpick]');if(!b)return;e.stopPropagation();
 if(b.hasAttribute('data-slpick')){PK=PK?0:1;return page({keep:1})}
 OFF=Math.max(-30,Math.min(30,OFF+ +b.dataset.sld));page({keep:1})},true);

function save(o){localStorage.setItem(KEY,JSON.stringify(o))}
/* يحفظ الموقع مع أقرب جدول؛ وإن كان بعيدًا عن جداول لبنان يبقى المكان المختار */
function use(o,msg){const r=nearest(o.lat,o.lng,place().i);if(r.d>FAR)return page({t:'جداول «أوائل» هنا لمدن لبنان فقط، وموقعك بعيد عنها، فبقي المكان المختار.'});
 save(Object.assign({},o,{id:CITIES[r.i][0],gps:1}));page(msg)}
/* «حسب موقعي» يحفظ الموقع على الجهاز؛ وإن تعذّر الموقع أو جاء تقريبيًّا جدًّا يبقى المحفوظ */
function gps(){const m=me();if(!navigator.geolocation)return page({t:'تحديد الموقع غير متاح على هذا الجهاز.'});page({busy:1});
 navigator.geolocation.getCurrentPosition(q=>{const la=q.coords.latitude,lo=q.coords.longitude,acc=q.coords.accuracy||0;
  if(m&&acc>3000)return use(m,{t:'الموقع الآن تقريبيّ، فبقيت الأوقات على موقعك المحفوظ. شغّل الموقع الدقيق وحاول مرّة أخرى.'});
  if(nearest(la,lo).d>FAR)return page({t:'جداول «أوائل» هنا لمدن لبنان فقط، وموقعك بعيد عنها، فبقي المكان المختار.'});
  const o={lat:la,lng:lo,acc:Math.round(acc),t:Date.now()};localStorage.setItem(MEK,JSON.stringify(o));use(o,{t:'حُفظ موقعك على هذا الجهاز، ويبقى ولو أطفأتَ الموقع.'})},
  ()=>{if(m)return use(m,{t:'تعذّر تحديد موقعك الآن، فبقيت الأوقات على موقعك المحفوظ.'});page({t:'تعذّر تحديد موقعك. شغّل الموقع وحاول مرّة أخرى، أو اختر مدينة.'})},
  {enableHighAccuracy:true,timeout:20000,maximumAge:0})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-salat],[data-slc],[data-slgps],[data-slme]');if(!b)return;e.stopPropagation();
 if(b.hasAttribute('data-salat'))return page();if(b.hasAttribute('data-slgps'))return gps();if(b.hasAttribute('data-slme')){const m=me();return m?use(m):page()}save({id:CITIES[+b.dataset.slc][0]});page()},true);
const H=home;home=function(){const r=H.apply(this,arguments);paint();return r};window.home=home;
setInterval(()=>{if(document.hidden)return;if(document.querySelector('#app .home'))paint();else{const s=document.querySelector('#app .slp');if(s&&!s.classList.contains('sl2')&&!s.querySelector('[data-slgps]').textContent.includes('…')&&!s.querySelector('.slmg'))page()}},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&document.querySelector('#app .home'))paint()});
paint();
window.hqSalat={day,place,night,me,open:()=>page(),city:()=>{const c=CITIES[place().i];return{n:c[1],lat:c[2],lng:c[3]}}};
})();
;
/* ==== js/feat/089-lib-link.js ==== */
/*LIB-LINK*/(function(){
/* «مكتبتي» رابطٌ بجانب «ماذا في الحقائب؟» بدل البطاقة الكبيرة */
if(typeof home!=='function')return;
function mv(){if(window.HQ_LIB_OFF)return;const h=document.querySelector('.home');if(!h)return;h.querySelectorAll('.rwh,.rwpair').forEach(e=>e.remove());
 const L=h.querySelector('.hlinks [data-learn]');if(L&&!h.querySelector('.hlinks [data-rwpg]'))L.insertAdjacentHTML('afterend','<button class="hlk" data-rwpg>مكتبتي</button>')}
const H=home;home=function(){const r=H.apply(this,arguments);mv();return r};window.home=home;mv();
})();
;
/* ==== js/feat/091-opt-designs.js ==== */
/*OPT-DESIGNS*/document.documentElement.dataset.od='c';/* خيارات الأسئلة: ملصقات مرسومة */
;
/* ==== js/feat/093-quran-font.js ==== */
/*QURAN-FONT*/(function(){
const SK=/^(SCRIPT|STYLE|TEXTAREA|INPUT|SVG|svg)$/;
function run(root){
 if(!root||root.nodeType!==1||SK.test(root.nodeName))return;
 if(!(root.textContent||'').includes('\uFD3F'))return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{let e=n.parentNode;while(e&&e!==root){if(SK.test(e.nodeName))return 2;e=e.parentNode}return 1}});
 const ns=[];let n;while(n=tw.nextNode())ns.push(n);
 let inq=false;
 for(const t of ns){
  const d=t.data;if(!d)continue;
  const has=/[\uFD3E\uFD3F]/.test(d);
  if(!has){if(inq&&d.trim()&&t.parentNode&&!t.parentNode.closest('.qa'))mark(t);continue}
  const segs=[];let cur='',ci=inq;
  for(const ch of d){
   if(ch==='\uFD3F'&&!ci){if(cur)segs.push([cur,false]);cur=ch;ci=true}
   else if(ch==='\uFD3E'&&ci){cur+=ch;segs.push([cur,true]);cur='';ci=false}
   else cur+=ch}
  if(cur)segs.push([cur,ci]);inq=ci;
  if(t.parentNode&&t.parentNode.closest('.qa'))continue;
  if(segs.every(x=>x[1]||!x[0].trim())){mark(t);continue}
  if(!segs.some(x=>x[1]))continue;
  const f=document.createDocumentFragment();
  for(const [x,q] of segs){if(q){const sp=document.createElement('span');sp.className='qa';sp.textContent=x;f.appendChild(sp)}else f.appendChild(document.createTextNode(x))}
  t.parentNode.replaceChild(f,t)}
}
function mark(t){const p=t.parentNode;if(!p)return;
 const only=[...p.childNodes].every(c=>c===t||(c.nodeType===3&&!c.data.trim()));
 if(only&&p!==document.body&&!/^(P|DIV|LI|SECTION|ARTICLE|BUTTON|LABEL)$/.test(p.nodeName)){p.classList.add('qa');return}
 if(only&&p.nodeName!=='BODY'){p.classList.add('qa');return}
 const sp=document.createElement('span');sp.className='qa';p.replaceChild(sp,t);sp.appendChild(t)}
let q=new Set(),pend=false;
function flush(){pend=false;const a=[...q];q.clear();for(const r of a)if(r.isConnected&&!a.some(o=>o!==r&&o.contains(r)))run(r)}
new MutationObserver(ms=>{for(const m of ms)for(const x of m.addedNodes){if(x.nodeType===1)q.add(x);else if(x.nodeType===3&&x.parentNode)q.add(x.parentNode)}if(q.size&&!pend){pend=true;requestAnimationFrame(flush)}}).observe(document.documentElement,{childList:true,subtree:true});
const go=()=>run(document.body);document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
;
/* ==== js/feat/095-rihlat-hub.js ==== */
/*RIHLAT-HUB*/(function(){
/* «رحلات» في الرئيسيّة: حقيبةٌ تجمع حقائب المستوى الثاني. فيها الآن «بينَ الدفّتين» (b17)، و«أصلُها ثابت» [data-asl] ويفتحه 154-bd-book. البيانات والتقدّم كما هما، ويتغيّر العرض فقط. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iB=()=>BAGS.findIndex(b=>b.id==='b17');
if(iB()<0)return;
const T='رحلات',TC='#e0603f';
/* «رحلات» مقفلة حتّى يجتاز المسافر الامتحان الكامل. عند النجاح: localStorage.hqRihlatOpen='1' */
const LOCK_ON=false;/* القفل جاهز، ويُشغَّل حين يُبنى الامتحان: اجعلها true */
const OPEN=()=>{if(!LOCK_ON)return true;try{return localStorage.getItem('hqRihlatOpen')==='1'}catch(e){return false}};
const LOCK='<svg class="rlk" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.6"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/><circle cx="12" cy="15.2" r="1.3"/></svg>';
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cnt=(n,one,two,pl,sg)=>n===1?one:n===2?two:(n%100>=3&&n%100<=10)?ar(n)+' '+pl:ar(n)+' '+sg;
function line(i){const b=BAGS[i],n=b.titles.length;let d=0;try{if(typeof isDone==='function')b.titles.forEach(t=>{if(isDone(b,t))d++})}catch(e){}
 return cnt(n,'باب واحد','بابان','أبواب','بابًا')}
function hub(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}try{if(typeof setAc==='function')setAc(null)}catch(e){}
 const B=BAGS[iB()],app=document.getElementById('app');
 app.innerHTML=`<section class="scr open pop nbs rhs"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${TC}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${T}</h2><p class="sub">رحلاتٌ أعمق من الحقائب</p>
 <div class="nbc">
 <button class="nbd${OPEN()?'':' rlkd'}" ${OPEN()?`data-bag="${iB()}"`:'disabled aria-disabled="true"'} style="--c:${B.color}"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 18c-6-5-14-6-22-5v34c8-1 16 0 22 5 6-5 14-6 22-5V13c-8-1-16 0-22 5z"/><path d="M32 18v34"/></svg></span><span class="nt"><b>${B.name}</b><span>علوم القرآن: كيف نزل، وكيف جُمع وكُتب، وكيف نفهمه</span><small>${OPEN()?line(iB()):'مقفلة'}</small></span><i aria-hidden="true">‹</i></button>
 <button class="nbd${OPEN()?'':' rlkd'}" ${OPEN()?'data-asl':'disabled aria-disabled="true"'} style="--c:#2f7a54"><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 56V26M32 40c-9 0-14-5-14-13 9 0 14 5 14 13zM32 32c0-10 5-16 15-17 0 11-5 17-15 17zM20 56h24"/></svg></span><span class="nt"><b>أصلُها ثابت</b><span>التوحيد وأركان الإيمان، من «توحيد ربّ العبيد»</span><small>${OPEN()?'٧ أبواب، والباقي لاحقًا':'مقفلة'}</small></span><i aria-hidden="true">‹</i></button>
 </div>${OPEN()?'<p class="nbn">ويُحفظ ما تتمّه من أبوابهما.</p>':`<div class="rlkb">${LOCK}<b>مقفلة</b><span>تُفتح بعد أن تجتاز الامتحان الكامل.</span></div>`}</section>`;
 window.scrollTo(0,0)}
window.RIHLAT={open:hub};
function patchHome(sec){const g=sec.querySelector('.bags');if(!g||g.dataset.rh)return;g.dataset.rh=1;
 const a=g.querySelector(`[data-bag="${iB()}"]`);if(!a)return;
 a.removeAttribute('data-bag');a.setAttribute('data-rihlat','');a.setAttribute('aria-label',T);a.style.setProperty('--c',TC);
 const n=a.querySelector('.bn');if(n)n.textContent=T;
 let s=a.querySelector('.bsub');if(OPEN()){if(s)s.remove()}else{if(!s){s=document.createElement('small');s.className='bsub';a.appendChild(s)}s.innerHTML=LOCK+' مقفلة'}a.classList.toggle('rlkh',!OPEN())}
function patchBag(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x)return;
 if(h.textContent.trim()!==BAGS[iB()].name)return;
 x.removeAttribute('data-home');x.setAttribute('data-rihlat','');x.setAttribute('aria-label','رجوع إلى «'+T+'»');
 /* معنى الاسم، تحت العنوان */
 if(!sec.querySelector('.rnm')){const sub=h.nextElementSibling&&h.nextElementSibling.tagName==='P'?h.nextElementSibling:h;
  sub.insertAdjacentHTML('afterend',`<div class="rnm"><b>لماذا «بينَ الدفّتين»؟</b><span>الدفّتان: غلافا المصحف، من أوّله ومن آخره. وما بينهما هو القرآن كلّه، من الفاتحة إلى الناس، لا يخالطه غيره.</span></div>`)}}
function mark(on,t){const d=document.documentElement;if(on){d.setAttribute('data-f17','');d.setAttribute('data-bdd',(t&&t.id)||'')}else{d.removeAttribute('data-f17');d.removeAttribute('data-bdd')}}
if(typeof run==='function'){const _run=run;run=function(t,o){mark(!!(o&&o.bi!=null&&BAGS[o.bi]&&BAGS[o.bi].id==='b17'),t);return _run.apply(this,arguments)}}
/* لا تكملة قبل الجواب: ما بعد أوّل سؤالٍ لم يُجَب يختفي حتّى يُجاب عنه */
const RQT={game:1,num:1,order:1,match:1,build:1,sort:1,spot:1};
const rqSet=(el,c,on)=>{if(el.classList.contains(c)!==on)el.classList.toggle(c,on)};
function rqGate(){const f=document.getElementById('feed');if(!f)return;const on=document.documentElement.hasAttribute('data-f17');let lock=false;
 let shown=0;f.querySelectorAll(':scope>.sl').forEach(s=>{const q=on&&!lock&&RQT[s.dataset.t]&&!s.classList.contains('fin');if(s.classList.contains('rqh')&&!(on&&lock))shown++;rqSet(s,'rqh',on&&lock);rqSet(s,'rqlk',!!q);if(q)lock=true});
 if(shown&&typeof fitAll==='function'){fitAll();clearTimeout(rqGate.t);rqGate.t=setTimeout(fitAll,300)}}
if(typeof run==='function'){const _rq=run;run=function(){const r=_rq.apply(this,arguments);rqGate();const f=document.getElementById('feed');if(f&&document.documentElement.hasAttribute('data-f17'))new MutationObserver(rqGate).observe(f,{subtree:true,attributes:true,attributeFilter:['class']});return r}}
/* أشكال للبطاقات: نقاطٌ مرقّمة {pts}، ومقارنة {cmp}، وكلماتٌ في كبسولات {chips} */
const RX={pts:x=>`<ol class="rpts">${x.pts.map(p=>`<li><span>${Array.isArray(p)?`<b>${p[0]}</b>${p[1]?' '+p[1]:''}`:p}</span></li>`).join('')}</ol>`,
 cmp:x=>`<div class="rcmp">${x.cmp.map(p=>`<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>`,
 chips:x=>`<div class="rchips">${x.chips.map(p=>`<span>${p}</span>`).join('')}</div>`,
 rows:x=>`<div class="rrows">${x.rows.map(p=>`<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>`,
 tiles:x=>`<div class="rtiles">${x.tiles.map(p=>`<span>${p}</span>`).join('<i></i>')}</div>`,
 stat:x=>`<div class="rstat">${x.stat.map(p=>`<div><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>`,
 flow:x=>`<div class="rflow">${x.flow.map(p=>`<span>${p}</span>`).join('<i>←</i>')}</div>`,
 ex:x=>`<div class="rex"><b>${x.k||'بعبارةٍ أبسط'}</b><span>${x.ex}</span></div>`};
const RK=['pts','cmp','chips','rows','tiles','stat','flow','ex'];
const rk=x=>x&&typeof x==='object'?(RK.find(k=>x[k])||''):'';
const BK='عن كتاب «المفيد في علوم الكتاب المجيد»';
try{if(!document.getElementById('bdfont'))document.head.insertAdjacentHTML('beforeend','<link id="bdfont" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Scheherazade+New:wght@700&display=swap">')}catch(e){}
if(typeof taleHTML==='function'){const _t0=taleHTML;taleHTML=function(c){
 const f17=document.documentElement.hasAttribute('data-f17');
 if(!f17||!c||!c.l)return _t0.apply(this,arguments);
 const ex=[],l=c.l.filter(x=>!(x&&x.sm===BK)).map(x=>{const k=rk(x);if(!k)return x;ex.push(RX[k](x));return '§R'+(ex.length-1)+'§'});
 const c2=Object.assign({},c,{l});const a=[...arguments];a[0]=c2;
 const i=G.t.cards.indexOf(c);if(i>=0)G.t.cards[i]=c2;let h;try{h=_t0.apply(this,a)}finally{if(i>=0)G.t.cards[i]=c}
 h=h.replace(/<p class="tlp">§R(\d+)§<\/p>/g,(m,n)=>ex[+n]);
 const ti=G.t.cards.filter(x=>x.t==='tale'),k=ti.indexOf(c),dk=k%2===1;
 h=h.replace(/<span class="kind">([^<]+?) \/ ([^<]+?)<\/span>/,'<span class="kind rkd"><b>$1</b><i></i>$2</span>');
 h=h.replace('<div class="tale"',`<div class="tale${dk?' bdk':''}"`);
 if(c.tag)h=h.replace('<h3 class="tlh">',`<span class="rtag">${c.tag}</span><h3 class="tlh">`);
 if(k===0)h=h.replace(/(<span class="rtag">|<h3 class="tlh">)/,'<span class="bdem" aria-hidden="true"></span>$1');
 let nx='';h=h.replace(/<button class="tlnx"[^>]*>[\s\S]*?<\/button>/,m=>{nx=m;return ''});
 const end=h.lastIndexOf('</div>');h=h.slice(0,end)+`<div class="rft"><span>${BK}</span>${nx}</div>`+h.slice(end);
 return h}}
if(typeof taleHTML==='function'){const _tale=taleHTML;taleHTML=function(){const h=_tale.apply(this,arguments);return document.documentElement.hasAttribute('data-f17')?h.replace(/(class="tale[^"]*" style="font-size:)([\d.]+)px/,(m,a,f)=>a+(+f+2.5)+'px'):h}}
function scan(){if(!document.getElementById('feed'))mark(false);
 const sec=document.querySelector('#app>section');if(!sec)return;if(sec.classList.contains('home'))patchHome(sec);else if(!sec.classList.contains('rhs'))patchBag(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-rihlat]');if(!t)return;e.stopPropagation();e.preventDefault();hub()},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();

;
/* ==== js/feat/096-bag-order.js ==== */
/*BAG-ORDER*/(function(){
const ORD=['b7','b5','sura','nabi','b13','b9','last','b2','b14','b16','b10'];const GRP={b1:'nabi',bs:'nabi',b6:'nabi',b4:'sura',b12:'sura',b11:'sura',b15:'sura',b3:'last',b8:'last',b17:'b16'};
window.BAGRANK=id=>{const k=ORD.indexOf(GRP[id]||id);return k<0?ORD.length-1.5:k};
const key=e=>e.hasAttribute('data-nabi')?'nabi':e.hasAttribute('data-laststop')?'last':e.hasAttribute('data-sura')?'sura':e.hasAttribute('data-rihlat')?'b16':(e.dataset.bag!=null&&typeof BAGS!=='undefined'&&BAGS[+e.dataset.bag]?BAGS[+e.dataset.bag].id:'?');
const rank=e=>BAGRANK(key(e));
function srt(a){if(a.length<2)return;const r=a.map(rank);if(r.every((v,i)=>!i||r[i-1]<=v))return;const w=a[0].parentNode,anchor=a[a.length-1].nextSibling;a.map((e,i)=>[r[i],i,e]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]).forEach(x=>w.insertBefore(x[2],anchor))}
function fix(){const w=document.querySelector('#app .bags');if(w)srt([...w.children]);const L=[...document.querySelectorAll('#app .lrr[data-bag]')];if(L.length&&L.every(e=>e.parentNode===L[0].parentNode))srt(L)}
const app=document.getElementById('app');if(app)new MutationObserver(fix).observe(app,{childList:true,subtree:true});fix();
})();
;
/* ==== js/feat/099-zk-dir.js ==== */
/*ZK-DIR*/(function(){
const K='hqZkDir',on=()=>localStorage.getItem(K)==='h';
const IC={h:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>',
v:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4"/></svg>'};
function btn(b){const h=on();b.innerHTML=h?IC.v:IC.h;b.setAttribute('aria-label',h?'اعرض الأذكار من الأعلى إلى الأسفل':'اعرض الأذكار جنبًا إلى جنب')}
function apply(f){if(!f)return;const h=on();f.classList.toggle('zkh',h);
 f.scrollBy=function(o){if(f.classList.contains('zkh')&&o&&typeof o==='object'&&o.top!=null&&o.left==null)o={left:(o.top<0?1:-1)*f.clientWidth,behavior:o.behavior};return Element.prototype.scrollBy.call(f,o)};
 f.scrollTo=function(o){if(f.classList.contains('zkh')&&o&&typeof o==='object'&&o.top!=null&&o.left==null)o={left:-Math.round(o.top/(f.clientHeight||1))*f.clientWidth,behavior:o.behavior};return Element.prototype.scrollTo.call(f,o)}}
const _fit=fitAll;fitAll=function(){const r=_fit.apply(this,arguments);try{document.querySelectorAll('#feed .zx').forEach(z=>z.classList.toggle('zov',z.scrollHeight>z.clientHeight+2&&z.scrollTop+z.clientHeight<z.scrollHeight-4))}catch(e){}return r};
document.addEventListener('scroll',e=>{const z=e.target;if(z&&z.classList&&z.classList.contains('zx'))z.classList.toggle('zov',z.scrollTop+z.clientHeight<z.scrollHeight-4)},true);
const _run=run;
run=function(t,o){const r=_run.apply(this,arguments);
 try{if(G&&G.t&&G.t.hisn){const f=document.getElementById('feed'),top=document.querySelector('#app .top');apply(f);
  if(top&&!top.querySelector('.zdir')){const b=document.createElement('button');b.className='x zdir';btn(b);top.appendChild(b)}}}catch(e){}
 return r};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.zdir');if(!b)return;e.stopPropagation();
 const f=document.getElementById('feed');if(!f)return;const cur=G&&G.cur!=null?f.querySelector(`.sl[data-i="${G.cur}"]`):null;
 localStorage.setItem(K,on()?'v':'h');apply(f);btn(b);
 if(cur)cur.scrollIntoView({behavior:'instant',block:'start',inline:'start'});
 if(typeof toast==='function')toast(on()?'صارت الأذكار جنبًا إلى جنب: اسحب يمينًا ويسارًا':'رجعت الأذكار من الأعلى إلى الأسفل');
 if(typeof fitAll==='function')setTimeout(fitAll,120)},true);
})();
;
/* ==== js/feat/101-zk-show.js ==== */
/*ZK-SHOW*/(function(){
/* طمأنينة: النصّ ظاهر دائمًا، والذكر يتّسع كلّه في البطاقة بلا تمرير: أكبر خطّ يتّسع له */
zkM=function(){return 0};
const MAX=40,MIN=12;
function fits(z,sl,inn){return z.scrollHeight<=z.clientHeight+1&&z.scrollWidth<=z.clientWidth+1&&inn.scrollHeight<=inn.clientHeight+1&&inn.getBoundingClientRect().bottom<=sl.getBoundingClientRect().bottom+1}
function grow(sl){const z=sl.querySelector('.zx'),inn=sl.querySelector('.in');if(!z||!inn||!z.isConnected||!sl.clientHeight)return;
 inn.style.zoom='';z.classList.remove('zov');
 let lo=MIN,hi=MAX;z.style.fontSize=lo+'px';if(!fits(z,sl,inn))return;
 while(hi-lo>.5){const mid=(lo+hi)/2;z.style.fontSize=mid+'px';if(fits(z,sl,inn))lo=mid;else hi=mid}
 z.style.fontSize=Math.floor(lo*2)/2+'px';
 if(lo<24&&!sl.classList.contains('ztight')){sl.classList.add('ztight');const was=lo;grow(sl);if(parseFloat(z.style.fontSize)<=was+.5){sl.classList.remove('ztight');grow1(sl)}}}
function grow1(sl){const z=sl.querySelector('.zx'),inn=sl.querySelector('.in');let lo=MIN,hi=MAX;z.style.fontSize=lo+'px';if(!fits(z,sl,inn))return;while(hi-lo>.5){const mid=(lo+hi)/2;z.style.fontSize=mid+'px';if(fits(z,sl,inn))lo=mid;else hi=mid}z.style.fontSize=Math.floor(lo*2)/2+'px'}
function all(){try{document.querySelectorAll('#feed .sl[data-t="zk"]').forEach(sl=>{sl.classList.remove('ztight');grow(sl)})}catch(e){}}
const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);all();return r};
if(document.fonts)document.fonts.addEventListener('loadingdone',()=>{clearTimeout(all.t);all.t=setTimeout(all,60)});
let lastW=0,lastH=0;addEventListener('resize',()=>{if(innerWidth===lastW&&innerHeight===lastH)return;lastW=innerWidth;lastH=innerHeight;clearTimeout(all.r);all.r=setTimeout(all,200)});
/* خيار طريقة العرض في صفحة الحقيبة */
const K='hqZkDir',IV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4"/></svg>',IH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg>';
function seg(){const h=localStorage.getItem(K)==='h';return `<p class="zdlbl">طريقة عرض الأذكار</p><div class="zdseg" role="group" aria-label="طريقة عرض الأذكار"><button data-zdset="v" class="${h?'':'on'}" aria-pressed="${!h}">${IV}من الأعلى للأسفل</button><button data-zdset="h" class="${h?'on':''}" aria-pressed="${h}">${IH}جنبًا إلى جنب</button></div>`}
/* أذكار الصباح والمساء: «الصحيح» أو «الصحيح + المختلف فيه» */
function seg2(){const all=localStorage.getItem('hqZkAll')==='1';return `<p class="zdlbl">أذكار الصباح والمساء</p><div class="zdseg" role="group" aria-label="أذكار الصباح والمساء"><button data-zkall="0" class="${all?'':'on'}" aria-pressed="${!all}">الصحيح</button><button data-zkall="1" class="${all?'on':''}" aria-pressed="${all}">الصحيح + المختلف فيه</button></div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zkall]');if(!b)return;e.stopPropagation();localStorage.setItem('hqZkAll',b.dataset.zkall);
 b.parentNode.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 if(typeof toast==='function')toast(b.dataset.zkall==='1'?'سيظهر المختلف فيه بعد الصحيح':'سيظهر الصحيح فقط')},true);
/* الإعدادات خلف أيقونة الحقيبة في أعلى صفحة طمأنينة: طريقة العرض، والصحيح أو الصحيح + المختلف فيه */
const GEAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
function zsClose(){document.querySelectorAll('.zkset').forEach(x=>x.remove())}
function zsOpen(){zsClose();const el=document.createElement('div');el.className='zkset';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','إعدادات الأذكار');
 el.innerHTML=`<div class="zkset-c"><div class="zkset-h"><b>إعدادات الأذكار</b><button class="zkset-x" data-zksetx aria-label="إغلاق">✕</button></div>${seg()}${seg2()}</div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'))}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('.hic.zkset-btn')){e.stopPropagation();zsOpen();return}
 const p=t.closest('.zkset');if(p&&(t.closest('[data-zksetx]')||!t.closest('.zkset-c'))){e.stopPropagation();zsClose()}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')zsClose();if((e.key==='Enter'||e.key===' ')&&document.activeElement&&document.activeElement.classList&&document.activeElement.classList.contains('zkset-btn')){e.preventDefault();zsOpen()}});
function scan(){const bi=typeof BAGS!=='undefined'?BAGS.findIndex(b=>b.id==='b7'):-1;if(bi<0)return;const sc=document.querySelector('#app .scr.open');if(!sc){zsClose();return}if(!sc.querySelector(`[data-play^="${bi}."]`)){zsClose();return}
 const h=sc.querySelector('.bar .hic');if(!h||h.classList.contains('zkset-btn'))return;h.classList.add('zkset-btn');h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-label','إعدادات الأذكار');h.insertAdjacentHTML('beforeend','<i class="zkset-g" aria-hidden="true">'+GEAR+'</i>')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zdset]');if(!b)return;e.stopPropagation();localStorage.setItem(K,b.dataset.zdset);
 const g=b.parentNode;g.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})},true);
const app=document.getElementById('app');if(app)new MutationObserver(scan).observe(app,{childList:true});scan();
})();
;
/* ==== js/feat/104-dua-tash.js ==== */
/*DUA-TASH*/(function(){
const H=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function wrapG(x,g){if(!g||!g.length)return x;const parts=x.split(/([\s،؛]+)/),done={};
 g.forEach(e=>{for(let k=0;k<parts.length;k++){if(!done[k]&&parts[k]===e[0]){parts[k]=`<span class="gw" role="button" tabindex="0" data-dm="${H(e[1])}">${e[0]}</span>`;done[k]=1;break}}});
 return parts.join('')}
window.duaHTML=function(c,i){const n=c.x.replace(/[\u064B-\u0652\u0670]/g,'').length,f=n<60?36:n<120?30:n<220?25:n<340?21.5:n<470?19.5:18;
 return `<span class="kind">دعاء</span>${c.from?`<span class="frm">${c.from}</span>`:''}<p class="dux" style="font-size:${f}px"><span class="duw">«${wrapG(c.x,c.g)}»</span></p><p class="dus">${c.s}</p><button class="ghost dush" data-dush="${i}">شارك الدعاء ↗</button>`};
window.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('.gw[data-dm]');if(!g)return;e.stopImmediatePropagation();e.stopPropagation();e.preventDefault();
 gwPop(g.textContent,g.dataset.dm,'معنى الكلمة')},true);
window.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest&&e.target.closest('.gw[data-dm]');if(!g)return;e.preventDefault();gwPop(g.textContent,g.dataset.dm,'معنى الكلمة')},true);
})();
;
/* ==== js/feat/105-sl-tash.js ==== */
/*SL-TASH*/(function(){
const SLG={"النُّشُورُ": "البعث بعد الموت.", "التَّيَمُّنُ": "البدء باليمين.", "غُفْرَانَكَ": "أسألك مغفرتك.", "وَاسْتَنْثَرَ": "أخرج الماء من أنفه بعد استنشاقه.", "فَنَثَرَ": "أخرج الماء من أنفه.", "طُهُورُ": "وضوء.", "قَفَاهُ": "مؤخّر رأسه، عند العنق.", "تَنَعُّلِهِ": "لُبسه نعله.", "أَشْرَعَ": "أدخل الغَسل إلى أعلى.", "الْعَضُدِ": "ما بين المرفق والكتف.", "دَفَّ": "صوت المشي الخفيف.", "إِسْبَاغُ": "إتمام الوضوء وإكماله.", "انْتَعَلَ": "لبس نعله.", "بِمَيَامِنِكُمْ": "بالجهة اليمنى.", "حَوْلٍ": "قدرة وحيلة.", "وَوُقِيتَ": "حُفظتَ من الشرّ.", "وَتَنَحَّى": "ابتعد.", "مَبِيتَ": "مكان تبيتون فيه.", "التَّامَّةِ": "الكاملة؛ والمراد: الأذان.", "لَاسْتَبَقُوا": "لتسابقوا إليه.", "السَّكِينَةُ": "الهدوء والتأنّي.", "وَالْوَقَارُ": "الرزانة وغضّ البصر وخفض الصوت.", "الْخُطَا": "الخطوات.", "أَمَّنَ": "قال: آمين.", "سُتْرَةٍ": "شيء يضعه المصلّي أمامه، كالجدار أو العصا.", "وَلْيَدْنُ": "وليقترب.", "حَذْوَ": "مقابل، وبمحاذاة.", "مَنْكِبَيْهِ": "كتفيه.", "فُرُوعَ": "أعالي.", "طَأْطَأَ": "خفض.", "هَصَرَ": "ثناه ومدّه مستويًا.", "يُشْخِصْ": "لم يرفعه.", "يُصَوِّبْهُ": "لم يخفضه.", "فَرَّجَ": "باعد.", "إِبْطَيْهِ": "ما تحت الكتفين.", "عَقِبَيْهِ": "مؤخّر قدميه.", "زَبَدِ": "الرغوة البيضاء على سطح الماء.", "دُبُرَ": "عَقِب، أي بعد انتهاء.", "بِالْمُعَوِّذَاتِ": "سور الإخلاص والفلق والناس.", "مُصَلَّاهُ": "مكان صلاته.", "اضْطَجَعَ": "استلقى على جنبه.", "شِقِّهِ": "جنبه.", "شِقِّكَ": "جنبك.", "عَدْلَ": "مثلَ أجر.", "رِقَابٍ": "عبيدٍ يُعتَقون.", "لَوَزَنَتْهُنَّ": "لرجحت عليهنّ.", "أَفْشُوا": "انشروا.", "يَلِيكَ": "ما يقرب منك.", "مُتَّكِئًا": "مائلًا أو مستندًا.", "الْأَكْلَةَ": "الوجبة الواحدة.", "الْقُنُوتِ": "القيام في الصلاة.", "مَضْجَعَكَ": "فراشك ومكان نومك.", "مَضْجَعَهُ": "فراشه ومكان نومه.", "فَلْيَنْفُضْ": "فليحرّكه ليسقط ما عليه.", "كَفَتَاهُ": "أغنتاه وحفظتاه.", "بَرَاءَةٌ": "خلاص ونجاة.", "الْفِطْرَةِ": "الإسلام.", "مِرَارٍ": "مرّات.", "يَدْلُكُ": "يمرّ بيده على العضو وهو يغسله.", "بِالْمُدِّ": "مقدار ملء الكفّين تقريبًا.", "مَدًّا": "ممدودتين، مرفوعتين.", "لِيَتَخَيَّرْ": "ليختر.", "رَطْبًا": "لا يتوقّف عن الذكر.", "حَافِظٌ": "ملَكٌ يحفظك.", "إِزَارِهِ": "ثوبه الذي يلبسه في أسفل بدنه."};
function wrap(root){if(!root)return;try{hgAll(root)}catch(e){}
 root.querySelectorAll('.slr').forEach(r=>{const done={};const tw=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),L=[];let n;
  while(n=tw.nextNode()){if(!n.parentElement.closest('.gw'))L.push(n)}
  L.forEach(n=>{const parts=n.nodeValue.split(/([\s\u060C\u061B:.!\u061F\u2026\u00AB\u00BB]+)/);if(!parts.some(p=>SLG[p]&&!done[p]))return;const fr=document.createDocumentFragment();
   parts.forEach(p=>{if(p&&SLG[p]&&!done[p]){done[p]=1;const sp=document.createElement('span');sp.className='gw';sp.setAttribute('role','button');sp.tabIndex=0;sp.dataset.dm=SLG[p];sp.textContent=p;fr.appendChild(sp)}else if(p)fr.appendChild(document.createTextNode(p))});
   n.parentNode.replaceChild(fr,n)})})}
const o=window.sunList;if(typeof o!=='function')return;
window.sunList=function(){const r=o.apply(this,arguments);try{wrap(document.querySelector('.slp'))}catch(e){}return r};
})();
;
/* ==== js/feat/107-zk-theme.js ==== */
/*ZK-THEME*/(function(){
/* تصميم أذكار الصباح والمساء والنوم: ورد اليوم، عنوان بخطّ الرقعة، بطاقة بعلامة اقتباس، شارتا العدد والمصدر */
const TH={h0:'m',h1:'e',h2:'n',h3:'r',h4:'r'};
const ICON={m:'<svg viewBox="0 0 24 24" fill="none" stroke="#ee8a55" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="#ee8a55"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></svg>',
e:'<svg viewBox="0 0 24 24"><path d="M15.5 3.2A9 9 0 1 0 20.8 16 7.2 7.2 0 0 1 15.5 3.2z" fill="#e9c46a"/></svg>',
n:'<svg viewBox="0 0 24 24"><path d="M14.5 3.5A8.5 8.5 0 1 0 20.5 15 6.8 6.8 0 0 1 14.5 3.5z" fill="#e9c46a"/><path d="M19 3.6l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" fill="#c9b6ff"/></svg>'};
ICON.r='<svg viewBox="0 0 24 24"><path d="M12 3.2c3.4 3.6 5.6 6.8 5.6 9.6a5.6 5.6 0 0 1-11.2 0c0-2.8 2.2-6 5.6-9.6z" fill="#3f9c88"/><path d="M9.6 13.4a2.6 2.6 0 0 0 2.4 2.6" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
ICON.s='<svg viewBox="0 0 24 24" fill="none" stroke="#3f9c88" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11.5" rx="2.5"/><path d="M9 8V5.6A1.6 1.6 0 0 1 10.6 4h2.8A1.6 1.6 0 0 1 15 5.6V8M8.5 8v11.5M15.5 8v11.5"/></svg>';
const BOOK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 7.5h7M9 11h5"/></svg>';
const esc=x=>String(x).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const QUOTE='<svg viewBox="0 0 24 24"><path d="M10 6.5C6.6 7.6 4.5 10.3 4.5 13.9v3.6h5.2v-5.2H7.3c.2-1.9 1.4-3.3 3.3-3.9zm9.5 0c-3.4 1.1-5.5 3.8-5.5 7.4v3.6h5.2v-5.2h-2.4c.2-1.9 1.4-3.3 3.3-3.9z"/></svg>';
const W={1:'مرّة واحدة',2:'مرّتان',3:'ثلاث مرّات',4:'أربع مرّات',5:'خمس مرّات',6:'ستّ مرّات',7:'سبع مرّات',8:'ثماني مرّات',9:'تسع مرّات',10:'عشر مرّات',100:'مئة مرّة'};
const times=n=>W[n]||(ar(n)+(n<=10?' مرّات':' مرّة'));
const th=()=>G&&G.t&&G.t.hisn&&TH[G.t.id];/* hisn: أبواب «المُضغة» لها المعرّفات نفسها h1–h3 */
const _h=zkHTML;
zkHTML=function(c,i){const k=th();if(!k)return _h.apply(this,arguments);
 const L=zkList(G.t),p=L.findIndex(x=>x.c===c),q=!!c.q;
 const src=/﴿/.test(c.s)||ref(c.s)||/^سورة /.test(c.s)?c.s:'رواه '+c.s,ok=c.g==='صحيح'&&!c.ng;
 const lbl=c.rd?`الجولة ${ar(c.rd)} من ${ar(c.rdN)}`:times(c.n);
 return `<div class="ztin"><p class="zt-top">${G.t.id==='h4'?ICON.s:ICON[k]}<span>${G.t.top||'وِرد اليوم'}</span></p>
 <h2 class="zt-title">${G.t.name}</h2>
 <div class="zt-card"><span class="zt-q">${QUOTE}</span><p class="zt-h">${c.h}</p>
 <div class="zx${q?' zq':''}${c.x.split(/\s+/).length<=7?' ztc':''}">${c.x}</div>
 <div class="zt-meta"><button class="zt-src" data-ztsrc="${i}" aria-label="المصدر${c.f||c.f2?' والفائدة':''}">${BOOK}</button>${ok?'<b class="zt-g">صحيح</b>':c.g==='مختلف فيه'?'<b class="zt-g zt-mx">مختلف فيه</b>':''}</div></div>
 <div class="zt-pr" data-zl="${esc(lbl)}" data-zh="${p===0?'1':''}"><div class="zt-line"><i></i></div><span class="zt-cnt">${lbl}${p===0?' · اضغط على البطاقة':''}</span></div>
 <button class="zc" data-zc="${i}" hidden><span class="z0">اضغط</span><small>من ${ar(c.n)}</small></button>
 <div class="zt-foot"><span class="zt-pg"><span>${G.t.name}</span><b>${ar(p+1)} من ${ar(L.length)}</b></span><button class="zt-nx" data-ztnx>${p+1<L.length?'يتبع <span class="ztar" aria-hidden="true"></span>':'تمّ ✓'}</button></div></div>`};
const _t=zkTap;
/* العدّ: خطّ رفيع يمتلئ مع كلّ ضغطة، وبعد آخر مرّة ينتقل وحده إلى الذكر التالي (zkTap الأصلي يفعل ذلك) */
zkTap=function(i){S.hz=S.hz||{};/* كان ينقصها فيتوقّف الانتقال بعد آخر مرّة */const r=_t.apply(this,arguments);try{const sl=document.querySelector(`#feed .sl[data-i="${i}"]`),c=G.t.cards[i],n=(G.zk||{})[i]||0;if(sl&&c){const pr=sl.querySelector('.zt-pr');if(pr){pr.querySelector('.zt-line i').style.width=Math.min(100,n/c.n*100)+'%';const t=pr.querySelector('.zt-cnt');t.textContent=n>=c.n?'✓':c.n>1?`${ar(n)} من ${ar(c.n)}`:pr.dataset.zl;pr.classList.toggle('done',n>=c.n);pr.classList.remove('bump');void pr.offsetWidth;pr.classList.add('bump')}}}catch(e){}return r};
/* الضغط في أيّ مكان على بطاقة الذكر يُعدّ */
document.addEventListener('click',e=>{if(!th())return;const t=e.target;if(!t.closest)return;const sl=t.closest('#feed .sl[data-t="zk"]');if(!sl)return;
 if(t.closest('button,a,input,textarea,.gw,[role="button"],#gwp,.ztsp'))return;if(String(window.getSelection&&getSelection()||'').length>1)return;
 const i=+sl.dataset.i;if(!isNaN(i))zkTap(i)});
/* المصدر والفائدة خلف أيقونة الكتاب */
function srcPop(i){const c=G.t.cards[i];if(!c)return;close();const src=/﴿/.test(c.s)||ref(c.s)||/^سورة /.test(c.s)?c.s:'رواه '+c.s;
 const el=document.createElement('div');el.className='ztsp';el.setAttribute('role','dialog');el.setAttribute('aria-label','المصدر');
 el.innerHTML=`<div class="ztsp-c"><p class="ztsp-k">${BOOK}<span>المصدر</span></p><p class="ztsp-s">${src}${c.g?` · <b class="${c.g==='صحيح'?'ok':'mx'}">${c.g}</b>`:''}</p>${c.f?`<p class="ztsp-f">${c.f}</p>`:''}${c.f2?`<p class="ztsp-f">${c.f2}</p>`:''}<button class="ztsp-x" data-ztspx>حسنًا</button></div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'))}
function close(){document.querySelectorAll('.ztsp').forEach(x=>x.remove())}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const b=t.closest('[data-ztsrc]');if(b){e.stopPropagation();srcPop(+b.dataset.ztsrc);return}
 const p=t.closest('.ztsp');if(p&&(t.closest('[data-ztspx]')||!t.closest('.ztsp-c'))){e.stopPropagation();close()}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const need=(sl,lim=19)=>{const z=sl.querySelector('.zx'),inn=sl.querySelector('.in');if(!z||!inn)return false;return parseFloat(z.style.fontSize||'99')<lim||z.scrollHeight>z.clientHeight+1||inn.getBoundingClientRect().bottom>sl.getBoundingClientRect().bottom+1};
const _fa=fitAll;fitAll=function(){if(!th())return _fa.apply(this,arguments);const S=[...document.querySelectorAll('#feed .sl[data-t="zk"]')];S.forEach(sl=>sl.classList.remove('zt2','zt3'));let r=_fa.apply(this,arguments);let again=false;S.forEach(sl=>{if(need(sl)){sl.classList.add('zt2');again=true}});if(again){r=_fa.apply(this,arguments);again=false;S.forEach(sl=>{if(sl.classList.contains('zt2')&&need(sl,15)){sl.classList.add('zt3');again=true}});if(again)r=_fa.apply(this,arguments)}return r};
/* بطاقات المقاطع (من آداب النوم، إذا أعجبك شيء) بنفس تصميم بطاقة الذكر */
const ref=x=>/:\s*[٠-٩]/.test(x||'')&&!/رواه|عليه|حديث/.test(x||'');
const _sh=slideHTML;
slideHTML=function(c,i){const h=_sh.apply(this,arguments);const k=th();if(!k||!c||c.t!=='reel')return h;
 try{const w=document.createElement('div');w.innerHTML=h;const inn=w.querySelector('.in');if(!inn)return h;
  const last=i===G.t.cards.length-1;
  const L=c.l.map(l=>typeof l==='string'?`<div class="zt-rq"><p class="zt-rx">${l}</p></div>`:l.q?`<div class="zt-rq"><p class="zt-rx${/:\s*[٠-٩]/.test(l.s||'')&&!/رواه|عليه|حديث/.test(l.s||'')?' qa':''}">${l.q}</p>${l.s?`<span class="zt-s">${ref(l.s)?l.s:'رواه '+l.s}</span>`:''}</div>`:`<p class="zt-f">${l.sm}</p>`).join('');
  inn.innerHTML=`<div class="ztin ztrl"><p class="zt-top">${ICON[k]}<span>${G.t.name}</span></p><h2 class="zt-title">${c.k}</h2>
  <div class="zt-card"><span class="zt-q">${QUOTE}</span><div class="zt-rls">${L}</div></div>
  <div class="zt-foot"><span class="zt-pg"><span>${G.t.name}</span></span><button class="zt-nx" data-ztnx>${last?'تمّ ✓':'يتبع <span class="ztar" aria-hidden="true"></span>'}</button></div></div>`;
  return w.innerHTML}catch(e){return h}};
function rlFit(){if(!th())return;document.querySelectorAll('#feed .sl[data-t="reel"] .zt-rls').forEach(x=>{const sl=x.closest('.sl'),inn=sl.querySelector('.in');
 const ok=()=>x.scrollHeight<=x.clientHeight+1&&inn.scrollHeight<=inn.clientHeight+1&&inn.getBoundingClientRect().bottom<=sl.getBoundingClientRect().bottom+1;
 let lo=12,hi=26;x.style.fontSize=lo+'px';if(!ok())return;while(hi-lo>.5){const m=(lo+hi)/2;x.style.fontSize=m+'px';if(ok())lo=m;else hi=m}x.style.fontSize=Math.floor(lo*2)/2+'px'})}
const _fa2=fitAll;fitAll=function(){const r=_fa2.apply(this,arguments);try{rlFit()}catch(e){}return r};
if(document.fonts)document.fonts.addEventListener('loadingdone',()=>{clearTimeout(rlFit.t);rlFit.t=setTimeout(rlFit,80)});
/* بطاقة النهاية: أيقونة القسم فوق العنوان */
const _e=end;end=function(){const r=_e.apply(this,arguments);const k=th();if(k){const e=document.querySelector('#endin .endc');if(e&&!e.querySelector('.zt-top'))e.insertAdjacentHTML('afterbegin',`<p class="zt-top">${ICON[k]}<span>طمأنينة</span></p>`)}return r};
const _r=run;
run=function(t,o){const k=t&&t.hisn&&TH[t.id];if(k)document.documentElement.dataset.zt=k;else delete document.documentElement.dataset.zt;return _r.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ztnx]');if(!b)return;e.stopPropagation();const f=document.getElementById('feed');if(f)f.scrollBy({top:f.clientHeight,behavior:'smooth'})},true);
const app=document.getElementById('app');if(app)new MutationObserver(()=>{if(!document.getElementById('feed'))delete document.documentElement.dataset.zt}).observe(app,{childList:true});
})();
;
/* ==== js/feat/108-zk-split.js ==== */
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
/* (كان هنا تعديلٌ لسؤال «رتّب»؛ أُزيل مع السؤال) */
})();
;
/* ==== js/feat/110-zk-basmala.js ==== */
/*ZK-BASMALA*/(function(){
/* طمأنينة: البسملة على سطر لحالها، ونصّ الذكر مضبوط من الجهتين */
const B='بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';
const RX=/(<div class="zx[^"]*"[^>]*>)([\s\S]*?)<\/div>/;
const BS=/^\s*(بسم الله الرحمن الرحيم:?|بِسۡمِ\s+\S+\s+\S+\s+\S+(?:\s*﴿١﴾)?)\s*/;
const _h=zkHTML;
zkHTML=function(c,i){const h=_h.apply(this,arguments);try{return h.replace(RX,(m,d,x)=>d+'<div class="zxi">'+x.replace(BS,(q,b)=>'<span class="zbs">'+(/^بسم /.test(b)?B:b)+'</span>')+'</div></div>')}catch(e){return h}};
})();
;
/* ==== js/feat/112-du-lav.js ==== */
/*DU-LAV*/(function(){
const Q='<svg viewBox="0 0 24 24"><path d="M10 7H6.5A2.5 2.5 0 0 0 4 9.5V13a2 2 0 0 0 2 2h2.2c-.2 1.5-1 2.6-2.7 3.3l.6 1.4C9.2 18.6 10 16.3 10 13.5V7zm10 0h-3.5A2.5 2.5 0 0 0 14 9.5V13a2 2 0 0 0 2 2h2.2c-.2 1.5-1 2.6-2.7 3.3l.6 1.4c3.1-1.1 3.9-3.4 3.9-6.2V7z"/></svg>';
const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3.5l.6 1.4 1.4.6-1.4.6L17 7.5l-.6-1.4-1.4-.6 1.4-.6z" fill="currentColor" stroke="none"/></svg>';
const on=()=>!!document.documentElement.dataset.du;
const D=n=>{try{return ar(n)}catch(e){return String(n)}};
const _d=window.duaHTML;
window.duaHTML=function(c,i){const h=_d.apply(this,arguments);if(!on()||!G||!G.t)return h;
 try{const w=document.createElement('div');w.innerHTML=h;const p=w.querySelector('.dux'),fr=w.querySelector('.frm');
  const L=G.t.cards.filter(x=>x.t==='dua'),n=L.indexOf(c);
  return `<div class="dlin"><div class="dl-top">${MOON}<span>${BAGS.find(b=>b.id==='b5').name}</span></div><h2 class="dl-title">${G.t.name}</h2>
  <div class="dl-card"><span class="dl-q" aria-hidden="true">${Q}</span>${fr?`<p class="dl-h">${fr.textContent}</p>`:''}${p.outerHTML}
  <div class="dl-chips"><span class="dl-n">دعاء</span><span class="dl-s">${c.s}</span></div><button class="dl-sh" data-dush="${i}">شارك الدعاء ↗</button></div>
  <div class="dl-foot"><span>${G.t.name}  <b>${n>=0?D(n+1)+' من '+D(L.length):''}</b></span><button class="dl-nx" data-dlnx>يتبع ↓</button></div></div>`}catch(e){return h}};
function fits(sl){const inn=sl.querySelector('.in'),x=sl.querySelector('.dlin .dux'),w=x&&x.querySelector('.duw');if(!inn||!x)return true;
 return (w?w.scrollHeight<=x.clientHeight+1:x.scrollHeight<=x.clientHeight+1)&&inn.scrollHeight<=inn.clientHeight+1&&inn.getBoundingClientRect().bottom<=sl.getBoundingClientRect().bottom+1}
function grow(sl){const x=sl.querySelector('.dlin .dux');if(!x)return 0;let lo=13,hi=34;x.style.fontSize=lo+'px';x.style.lineHeight='';
 while(hi-lo>.5){const m=(lo+hi)/2;x.style.fontSize=m+'px';if(fits(sl))lo=m;else hi=m}lo=Math.floor(lo*2)/2;x.style.fontSize=lo+'px';return lo}
function ttl(sl){const t=sl.querySelector('.dl-title');if(!t)return;t.style.fontSize='';t.style.whiteSpace='nowrap';let f=parseFloat(getComputedStyle(t).fontSize);while(t.scrollWidth>t.clientWidth+1&&f>20){f-=1;t.style.fontSize=f+'px'}}
function all(){if(!on())return;try{document.querySelectorAll('#feed .sl[data-t="dua"]').forEach(sl=>{if(!sl.querySelector('.dlin'))return;const inn=sl.querySelector('.in');if(inn)inn.style.zoom='';
  sl.classList.remove('dl1','dl2','dlj');ttl(sl);let f=grow(sl);if(f<21){sl.classList.add('dl1');f=grow(sl)}if(f<17){sl.classList.add('dl2');f=grow(sl)}
  const x=sl.querySelector('.dlin .dux'),w=x&&x.querySelector('.duw');if(w&&w.offsetHeight/(f*1.95)>5.5){sl.classList.add('dlj');grow(sl)}})}catch(e){}}
const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);all();return r};
if(document.fonts)document.fonts.addEventListener('loadingdone',()=>{clearTimeout(all.t);all.t=setTimeout(all,60)});
let lw=0,lh=0;addEventListener('resize',()=>{if(innerWidth===lw&&innerHeight===lh)return;lw=innerWidth;lh=innerHeight;clearTimeout(all.r);all.r=setTimeout(all,200)});
const _r=run;
run=function(t,o){const b=o&&o.bi!=null&&BAGS[o.bi],k=b&&b.id==='b5'&&t&&/^d\d+$/.test(t.id||'');if(k)document.documentElement.dataset.du=t.id;else delete document.documentElement.dataset.du;
 const r=_r.apply(this,arguments);if(k)setTimeout(all,30);return r};
const _b=bag;bag=function(){delete document.documentElement.dataset.du;return _b.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dlnx]');if(!b)return;e.stopPropagation();const f=document.getElementById('feed');if(f)f.scrollBy({top:f.clientHeight,behavior:'smooth'})},true);
})();
;
/* ==== js/feat/114-b8-garden.js ==== */
/*B8-GARDEN*/(function(){
const FL='<svg viewBox="0 0 24 24"><g fill="currentColor"><circle cx="12" cy="6.5" r="3.6"/><circle cx="17" cy="10.2" r="3.6"/><circle cx="15.1" cy="16" r="3.6"/><circle cx="8.9" cy="16" r="3.6"/><circle cx="7" cy="10.2" r="3.6"/></g><circle cx="12" cy="11.6" r="2.6" fill="#F7D774"/></svg>';
const LF='<svg viewBox="0 0 24 24" fill="#fff"><path d="M5 19C5 10 11 5 20 4c-.5 9-5.5 15-14 15zm1.3-1.3c3-3 6-6.2 9.2-10.2-3.8 3.2-7 6.4-9.2 10.2z"/></svg>';
const on=()=>document.documentElement.dataset.bk==='b8';
const D=n=>{try{return ar(n)}catch(e){return String(n)}};
const _t=taleHTML;
taleHTML=function(c,i){const h=_t.apply(this,arguments);if(!on()||!G||!G.t)return h;
 try{const w=document.createElement('div');w.innerHTML=h;const tl=w.querySelector('.tale');if(!tl)return h;
  const L=G.t.cards.filter(x=>x.t==='tale'),n=L.indexOf(c);
  return `<div class="gdin"><div class="gd-top">${FL}<span>${BAGS.find(b=>b.id==='b8').name}</span></div><h2 class="gd-title">${G.t.name}</h2>
  <div class="gd-card"><span class="gd-q" aria-hidden="true">${LF}</span>${tl.outerHTML}</div>
  <div class="gd-foot"><span>${G.t.name}  <b>${n>=0?D(n+1)+' من '+D(L.length):''}</b></span><button class="gd-nx" data-gdnx>يتبع ↓</button></div></div>`}catch(e){return h}};
function fits(sl){const inn=sl.querySelector('.in'),x=sl.querySelector('.gd-card .tale');if(!inn||!x)return true;
 return x.scrollHeight<=x.clientHeight+1&&inn.scrollHeight<=inn.clientHeight+1&&inn.getBoundingClientRect().bottom<=sl.getBoundingClientRect().bottom+1}
function grow(sl){const x=sl.querySelector('.gd-card .tale');if(!x)return 0;let lo=12,hi=21;x.style.fontSize=lo+'px';
 while(hi-lo>.25){const m=(lo+hi)/2;x.style.fontSize=m+'px';if(fits(sl))lo=m;else hi=m}lo=Math.floor(lo*4)/4;x.style.fontSize=lo+'px';return lo}
function ttl(sl){const t=sl.querySelector('.gd-title');if(!t)return;t.style.fontSize='';let f=parseFloat(getComputedStyle(t).fontSize);while(t.scrollWidth>t.clientWidth+1&&f>18){f-=1;t.style.fontSize=f+'px'}}
function all(){if(!on())return;try{document.querySelectorAll('#feed .sl[data-t="tale"]').forEach(sl=>{if(!sl.querySelector('.gdin'))return;const inn=sl.querySelector('.in');if(inn)inn.style.zoom='';
  sl.classList.remove('gd1','gd2');ttl(sl);let f=grow(sl);if(f<15.5){sl.classList.add('gd1');ttl(sl);f=grow(sl)}if(f<14){sl.classList.add('gd2');grow(sl)}})}catch(e){}}
const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);all();return r};
if(document.fonts)document.fonts.addEventListener('loadingdone',()=>{clearTimeout(all.t);all.t=setTimeout(all,60)});
let lw=0,lh=0;addEventListener('resize',()=>{if(innerWidth===lw&&innerHeight===lh)return;lw=innerWidth;lh=innerHeight;clearTimeout(all.r);all.r=setTimeout(all,200)});
const _r=run;
run=function(t,o){const b=o&&o.bi!=null&&BAGS[o.bi];if(b&&b.id==='b8'){document.documentElement.dataset.bk='b8';document.documentElement.dataset.gd=(t&&/^f[1-6]$/.test(t.id))?t.id:'f1'}else if(document.documentElement.dataset.bk==='b8')delete document.documentElement.dataset.bk;
 const r=_r.apply(this,arguments);if(on())setTimeout(all,30);return r};
const _b=bag;bag=function(){if(document.documentElement.dataset.bk==='b8')delete document.documentElement.dataset.bk;return _b.apply(this,arguments)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gdnx]');if(!b)return;e.stopPropagation();const f=document.getElementById('feed');if(f)f.scrollBy({top:f.clientHeight,behavior:'smooth'})},true);
})();
;
/* ==== js/feat/116-du-flow.js ==== */
/*DU-FLOW*/(function(){
/* «فإنّي قريب»: بعد بطاقة النهاية بطاقةٌ تمهّد للباب التالي (اسمه ورقمه بألوانه)،
   فإذا سحبتَ إليها أو ضغطتَ «أكمل» دخلتَ الباب التالي مباشرة بلا قفزة.
   ولا زرّ «رجوع إلى الحقيبة» في نهاية الباب (✕ في الأعلى يكفي). */
const isDu=()=>G&&!G.daily&&!G.mix&&!G.rev&&BAGS[G.bi]&&BAGS[G.bi].id==='b5'&&G.t&&/^d\d+$/.test(G.t.id||'');
const D=n=>{try{return ar(n)}catch(e){return String(n)}};
let ob=null,go=false,fin=false;
function next(){const b=BAGS[G.bi];return b&&b.titles[G.ti+1]}
function add(){if(ob){ob.disconnect();ob=null}go=false;if(!isDu())return;const nx=next(),f=document.getElementById('feed');if(!nx||!f)return;
 const b=BAGS[G.bi],ti=G.ti,cur=G.t.id,n=nx.cards.filter(c=>c.t==='dua').length;
 const mo=(document.querySelector('#feed .dl-top svg')||{}).outerHTML||'';
 f.insertAdjacentHTML('beforeend',`<section class="sl dunx" data-i="dunx" data-t="dunx"><div class="bgx"></div><div class="in"><div class="dlin"><div class="dl-top">${mo}<span>${b.name}</span></div><h2 class="dl-title">${nx.name}</h2>
 <div class="dunx-mid"><p class="dunx-k">الباب ${D(ti+2)} من ${D(b.titles.length)}</p>${n?`<p class="dunx-n">${cnt(n,['دعاءٌ واحد','دعاءان','أدعية','دعاءً'])}</p>`:''}<div class="dunx-dots" aria-hidden="true"><i></i><i></i><i></i></div></div></div></div></section>`);
 const s=f.lastElementChild,h=document.documentElement;
 ob=new IntersectionObserver(es=>es.forEach(e=>{if(go)return;const r=e.intersectionRatio;
  if(r>=.15)h.dataset.du=nx.id;else if(G&&G.t&&G.t.id===cur)h.dataset.du=cur;
  if(r>=.6){go=true;ob.disconnect();ob=null;setTimeout(()=>{fin=true;play(G.bi,ti+1)},380)}}),{root:f,threshold:[0,.15,.3,.6]});
 ob.observe(s)}
const _r=run;run=function(){if(ob){ob.disconnect();ob=null}const r=_r.apply(this,arguments);
 if(fin){fin=false;const f=document.getElementById('feed');if(f&&isDu())f.classList.add('dufin')}
 add();return r};
const _e=end;end=function(){const r=_e.apply(this,arguments);if(!isDu())return r;const e=document.querySelector('#endin .endc');if(!e)return r;
 e.querySelectorAll('[data-bag]').forEach(x=>x.remove());
 if(next()&&!e.querySelector('.dunx-h'))e.insertAdjacentHTML('beforeend','<p class="dunx-h">أو اسحب للأعلى ↑</p>');return r};
/* «أكمل»: انزل إلى بطاقة التمهيد بنفس حركة السحب */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-nxt]');if(!b||!isDu())return;const f=document.getElementById('feed'),s=f&&f.querySelector('.sl.dunx');if(!s)return;
 e.stopImmediatePropagation();e.preventDefault();s.scrollIntoView({behavior:'smooth',block:'start'})},true);
})();

;
/* ==== js/feat/118-sura-read.js ==== */
/*SURA-READ*/(function(){
/* «السور» (b15): صفحات القراءة أريح للعين.
   رقم الآية يلتصق بآخر كلمة فيها (لا يبدأ به سطر)، وسطر «الآيات ٦–١٥ · ١/٢» يُكتب «الآيات ٦–١٥ (١ من ٢)».
   نصّ الآيات لا يتغيّر، وخطّها يبقى خطّ القرآن الموحّد في التطبيق. */
if(typeof musHTML!=='function')return;
const _m=musHTML;
musHTML=function(c,i){let h=_m(c,i);
 h=h.replace(/<\/span> <span class="mn">/g,'</span>\u00a0<span class="mn">');
 /* «·» بجانب الأرقام العربيّة يشبه الصفر «٠»، فيُكتب الجزء بين قوسين */
 if(c.sub){const p=c.sub.split(' · '),m=p[1]&&p[1].match(/^([٠-٩]+)\/([٠-٩]+)$/);
  const s='<bdi>'+p[0]+'</bdi>'+(m?' <bdi>('+m[1]+' من '+m[2]+')</bdi>':p[1]?'، <bdi>'+p.slice(1).join('، ')+'</bdi>':'');
  h=h.replace('<small>'+c.sub+'</small>','<small>'+s+'</small>')}
 if(c.meta)h=h.replace('<p class="mum">'+c.meta+'</p>','<p class="mum">'+c.meta.split(' · ').join('، ')+'</p>');
 return h.replace('<div class="mus" style="font-size:25px">','<div class="mus sr" style="font-size:27px">')};
/* كان التصغير ليتّسع النصّ يجري قبل أن يصل خطّ القرآن، فيُحسب على خطّ بديل أعرض فتصغر الآيات أكثر من اللازم.
   بعد وصول الخطّ (وعند تغيّر حجم الشاشة) تُعاد الصفحات إلى حجمها الأوّل ثمّ تُصغَّر بقدر ما يلزم فقط. */
const BASE='27px';
function refit(){const m=document.querySelectorAll('#feed .sl[data-t=mus] .mus.sr');if(!m.length||typeof fitAll!=='function')return;
 m.forEach(x=>{x.style.fontSize=BASE;x.style.lineHeight='';const n=x.closest('.in');if(n)n.style.zoom=''});try{fitAll()}catch(e){}}
function later(){const v=document.querySelector('#feed .sl[data-t=mus] .muv');if(!v)return;
 const ff=getComputedStyle(v).fontFamily,go=()=>setTimeout(refit,80);
 try{document.fonts.load('400 27px '+ff,'بسم الله').then(go,go)}catch(e){go()}
 try{document.fonts.ready.then(go)}catch(e){}}
if(typeof run==='function'){const _r=run;run=function(){const x=_r.apply(this,arguments);try{later()}catch(e){}return x}}
addEventListener('resize',()=>{clearTimeout(refit.t);refit.t=setTimeout(refit,260)});
})();

;
/* ==== js/feat/119-hifz-b7.js ==== */
/*HIFZ-B7*/(function(){
/* «السور» (حقيبة b15: القراءة والحفظ) تُفتح من داخل «طمأنينة» (b7)، لأنّ الحفظ وِردٌ يومي كالأذكار.
   صفٌّ أخير في صفحة طمأنينة يفتح الحقيبة كما هي، والرجوع منها يعود إلى طمأنينة.
   البيانات والمعرّفات والتقدّم المحفوظ (S.hf) كما هي؛ يتغيّر المدخل فقط. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const i7=()=>BAGS.findIndex(b=>b.id==='b7'),iQ=()=>BAGS.findIndex(b=>b.id==='b15');
if(i7()<0||iQ()<0)return;
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function line(){const b=BAGS[iQ()];let a=0,n=0;try{if(typeof hfProg==='function')b.titles.forEach(t=>{const x=hfProg(t);if(x){a+=x.ay;n+=x.n}})}catch(e){}
 return a?`حفظتَ ${ar(a)} من ${ar(n)} آية`:'حفظ السور: '+b.titles.map(t=>t.name).join(' · ')}
function patch7(sec){if(sec.querySelector('[data-hfb7]'))return;const ts=sec.querySelectorAll(`.ti[data-play^="${i7()}."]`);if(!ts.length)return;
 const B=BAGS[i7()],Q=BAGS[iQ()];
 ts[ts.length-1].insertAdjacentHTML('afterend',`<button class="ti" data-bag="${iQ()}" data-hfb7><span class="n" style="background:${B.color}">${ar(B.titles.length+1)}</span><span><h3>${Q.name}</h3><p>${line()}</p></span></button>`)}
function patchQ(sec){const h=sec.querySelector('h2.bn'),x=sec.querySelector('.bar .x[data-home]');if(!h||!x||h.textContent.trim()!==BAGS[iQ()].name)return;
 x.removeAttribute('data-home');x.setAttribute('data-hfb7back','')}
function scan(){const sec=document.querySelector('#app>section');if(!sec||sec.classList.contains('home'))return;patch7(sec);patchQ(sec)}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-hfb7back]');if(!t)return;e.stopPropagation();e.preventDefault();bag(i7());window.scrollTo(0,0)},true);
new MutationObserver(scan).observe(document.getElementById('app'),{childList:true});scan();
})();

;
/* ==== js/feat/125-zk-order.js ==== */
/*ZK-ORDER*/(function(){
/* أذكار الصباح والمساء: كلّ مستخدم يرتّبها كما يحبّ من «إعدادات الأذكار»، ويُحفظ ترتيبه على جهازه (hqZkOrd_h0 / hqZkOrd_h1).
   لا يتغيّر نصّ ولا عدد ولا تقدّم: يتغيّر ترتيب البطاقات فقط. الصحيح يُرتَّب بين الصحيح، والمختلف فيه بين المختلف فيه (ويبقى بعد الصحيح). */
const TT={h0:'أذكار الصباح',h1:'أذكار المساء'},KEY=id=>'hqZkOrd_'+id;
const b7=()=>typeof BAGS!=='undefined'&&BAGS.find(b=>b.id==='b7');
const ttl=id=>{const b=b7();return b&&(b.titles||[]).find(t=>t.id===id)};
const zks=id=>{const t=ttl(id);return t?t.cards.filter(c=>c.t==='zk'&&c.id):[]};
const mx=c=>c.g==='مختلف فيه';
function load(id){try{const a=JSON.parse(localStorage.getItem(KEY(id))||'null');return Array.isArray(a)?a.filter(x=>typeof x==='string'):null}catch(e){return null}}
/* ترتيب المستخدم + أيّ ذكر جديد يُضاف لاحقًا يأخذ مكانه بعد الذكر الذي يسبقه في الترتيب الأصلي */
function merge(def,saved){if(!saved)return def.slice();const set=new Set(def),out=[];saved.forEach(x=>{if(set.has(x)&&!out.includes(x))out.push(x)});
 def.forEach((x,k)=>{if(out.includes(x))return;let p=k-1;while(p>=0&&!out.includes(def[p]))p--;out.splice(p<0?0:out.indexOf(def[p])+1,0,x)});return out}
function cur(id){const L=zks(id),def=L.map(c=>c.id),o=merge(def,load(id)),by={};L.forEach(c=>by[c.id]=c);
 /* الصحيح أوّلًا ثمّ المختلف فيه، كلٌّ بترتيبه */
 const cs=o.map(x=>by[x]);if(ttl(id).mix)return o;/* mix: قائمة واحدة، المختلف فيه في مكانه */return [...cs.filter(c=>!mx(c)),...cs.filter(mx)].map(c=>c.id)}
function isDef(id,o){const d=zks(id).map(c=>c.id);return o.length===d.length&&o.every((x,k)=>x===d[k])}
function store(id,o){try{if(isDef(id,o))localStorage.removeItem(KEY(id));else localStorage.setItem(KEY(id),JSON.stringify(o))}catch(e){}}
window.zkOrder={cur,load,merge};
/* تطبيق الترتيب عند فتح الأذكار (قبل فصل المختلف فيه) */
if(typeof zkPrep==='function'){const _p=zkPrep;zkPrep=function(t){try{if(t&&t.hisn&&TT[t.id]&&ttl(t.id)&&load(t.id)){const o=cur(t.id),pos={};o.forEach((x,k)=>pos[x]=k);
  const z=t.cards.filter(c=>c.t==='zk'&&c.id in pos).sort((a,b)=>pos[a.id]-pos[b.id]);let k=0;
  t={...t,cards:t.cards.map(c=>c.t==='zk'&&c.id in pos?z[k++]:c)}}}catch(e){}return _p(t)}}

/* ---------- الواجهة ---------- */
const I={
 ord:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M3.5 7.5 7 4l3.5 3.5M3.5 16.5 7 20l3.5-3.5M13 7h8M13 12h8M13 17h8"/></svg>',
 up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>',
 dn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
 grip:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
 chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>'};
const A=n=>typeof ar==='function'?ar(n):String(n);
const anyOwn=()=>!!(load('h0')||load('h1'));
/* سطر في «إعدادات الأذكار» يفتح صفحة الترتيب */
function rowHTML(){return `<button class="zko-open" data-zkord><span class="zko-oi">${I.ord}</span><span class="zko-ot"><b>ترتيب أذكار الصباح والمساء</b><small>${anyOwn()?'ترتيبك الخاص':'الترتيب الأصلي'}</small></span><span class="zko-oc">${I.chev}</span></button>`}
function addRow(){document.querySelectorAll('.zkset .zkset-c').forEach(c=>{if(c.querySelector('.zko-open'))return;c.insertAdjacentHTML('beforeend','<p class="zdlbl">ترتيب الأذكار</p>'+rowHTML())})}
new MutationObserver(addRow).observe(document.body,{childList:true});

let tab='h0';
function close(){document.querySelectorAll('.zko').forEach(x=>x.remove())}
function open(){close();document.querySelectorAll('.zkset').forEach(x=>x.remove());
 const el=document.createElement('div');el.className='zko';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','ترتيب الأذكار');
 el.innerHTML=`<div class="zko-c"><div class="zko-h"><button class="zko-bk" data-zkobk aria-label="رجوع إلى الإعدادات">${I.back}</button><b>ترتيب الأذكار</b><button class="zkset-x" data-zkox aria-label="إغلاق">✕</button></div>
  <div class="zdseg zko-tabs" role="group" aria-label="أيّ الأذكار">${Object.keys(TT).map(k=>`<button data-zkotab="${k}" class="${k===tab?'on':''}" aria-pressed="${k===tab}">${TT[k]}</button>`).join('')}</div>
  <p class="zko-hint">اسحب من <span class="zko-gi">${I.grip}</span> أو استعمل الأسهم. يُحفظ ترتيبك على هذا الجهاز.</p>
  <div class="zko-l" id="zkol"></div>
  <div class="zko-f"><button class="zko-rs" data-zkors>الترتيب الأصلي</button><button class="zko-ok" data-zkox>تمّ</button></div></div>`;
 document.body.appendChild(el);draw();requestAnimationFrame(()=>el.classList.add('on'))}
function rows(o,by,off){return o.map((x,k)=>{const c=by[x],d=mx(c);return `<li class="zko-r${d?' mx':''}${d&&off?' off':''}" data-id="${x}"><span class="zko-n">${A(k+1)}</span><span class="zko-t">${c.h}${c.n>1?`<small>×${A(c.n)}</small>`:''}${d&&ttl(tab).mix?'<em class="zko-mx">مختلف فيه</em>':''}</span>
  <button class="zko-m" data-zkomv="-1" aria-label="ارفع «${c.h}»" ${k?'':'disabled'}>${I.up}</button><button class="zko-m" data-zkomv="1" aria-label="أنزل «${c.h}»" ${k<o.length-1?'':'disabled'}>${I.dn}</button>
  <span class="zko-g" data-zkog aria-hidden="true">${I.grip}</span></li>`}).join('')}
function draw(flash){const box=document.getElementById('zkol');if(!box)return;const st=box.scrollTop,L=zks(tab),by={};L.forEach(c=>by[c.id]=c);
 const o=cur(tab),ok=o.filter(x=>!mx(by[x])),no=o.filter(x=>mx(by[x])),all=localStorage.getItem('hqZkAll')==='1';
 if(ttl(tab).mix){box.innerHTML=`<ol class="zko-ol" data-grp="all">${rows(o,by,!all)}</ol>${no.length&&!all?'<p class="zko-sep"><small>الباهت مختلف فيه، ولا يظهر إلّا إذا اخترت «الصحيح + المختلف فيه»</small></p>':''}`}else box.innerHTML=`<ol class="zko-ol" data-grp="ok">${rows(ok,by)}</ol>${no.length?`<p class="zko-sep">المختلف فيه<small>${all?'يظهر بعد الصحيح':'لا يظهر إلّا إذا اخترت «الصحيح + المختلف فيه»'}</small></p><ol class="zko-ol${all?'':' off'}" data-grp="no">${rows(no,by)}</ol>`:''}`;
 box.scrollTop=st;const rs=document.querySelector('.zko-rs');if(rs){rs.disabled=isDef(tab,o);rs.textContent='الترتيب الأصلي';delete rs.dataset.sure}
 if(flash){const r=box.querySelector(`.zko-r[data-id="${flash}"]`);if(r){r.classList.add('fl');const rb=r.getBoundingClientRect(),bb=box.getBoundingClientRect();if(rb.top<bb.top||rb.bottom>bb.bottom)r.scrollIntoView({block:'nearest'})}}}
function readDOM(){const out=[];document.querySelectorAll('#zkol .zko-r').forEach(r=>out.push(r.dataset.id));return out}
function move(id,d){const box=document.getElementById('zkol');const r=box.querySelector(`.zko-r[data-id="${id}"]`);if(!r)return;const s=d<0?r.previousElementSibling:r.nextElementSibling;if(!s)return;
 if(d<0)r.parentNode.insertBefore(r,s);else r.parentNode.insertBefore(s,r);store(tab,readDOM());draw(id);
 const b=document.querySelector(`#zkol .zko-r[data-id="${id}"] [data-zkomv="${d}"]`);if(b&&!b.disabled)b.focus();else{const o=document.querySelector(`#zkol .zko-r[data-id="${id}"] [data-zkomv="${-d}"]`);o&&o.focus()}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
 if(t.closest('[data-zkord]')){e.stopPropagation();open();return}
 const z=t.closest('.zko');if(!z)return;e.stopPropagation();
 if(t.closest('[data-zkox]')||!t.closest('.zko-c')){close();if(typeof toast==='function'&&t.closest('[data-zkox]'))toast(anyOwn()?'سيظهر بترتيبك':'الترتيب الأصلي');return}
 if(t.closest('[data-zkobk]')){close();const h=document.querySelector('.hic.zkset-btn');h&&h.click();return}
 const tb=t.closest('[data-zkotab]');if(tb){tab=tb.dataset.zkotab;z.querySelectorAll('[data-zkotab]').forEach(x=>{const on=x===tb;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});document.getElementById('zkol').scrollTop=0;draw();return}
 const mv=t.closest('[data-zkomv]');if(mv&&!mv.disabled){move(mv.closest('.zko-r').dataset.id,+mv.dataset.zkomv);return}
 const rs=t.closest('[data-zkors]');if(rs&&!rs.disabled){if(!rs.dataset.sure){rs.dataset.sure='1';rs.textContent='متأكّد؟ اضغط مرّة ثانية';clearTimeout(rs._t);rs._t=setTimeout(()=>{if(rs.isConnected){delete rs.dataset.sure;rs.textContent='الترتيب الأصلي'}},3000);return}
  try{localStorage.removeItem(KEY(tab))}catch(e){}draw();if(typeof toast==='function')toast('رجع '+TT[tab]+' إلى الترتيب الأصلي')}},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.zko'))close()});

/* السحب من المقبض: يتحرّك الذكر مع الإصبع ويُترك في مكانه الجديد داخل مجموعته */
let D=null;
document.addEventListener('pointerdown',e=>{const g=e.target.closest&&e.target.closest('[data-zkog]');if(!g)return;const r=g.closest('.zko-r'),box=document.getElementById('zkol');if(!r||!box)return;
 e.preventDefault();try{g.setPointerCapture(e.pointerId)}catch(x){}
 D={r,box,g,y0:e.clientY,off:0,id:r.dataset.id,y:e.clientY,raf:0};r.classList.add('drag');document.body.classList.add('zko-dragging');tick()},true);
function place(){const{r}=D;r.style.transform=`translateY(${D.y-D.y0}px)`;
 let p=r.previousElementSibling,n=r.nextElementSibling;const mid=el=>{const b=el.getBoundingClientRect();return b.top+b.height/2};
 const rb=r.getBoundingClientRect(),c=rb.top+rb.height/2;
 if(p&&c<mid(p)){const h=p.getBoundingClientRect().height;r.parentNode.insertBefore(r,p);D.y0-=h;r.style.transform=`translateY(${D.y-D.y0}px)`}
 else if(n&&c>mid(n)){const h=n.getBoundingClientRect().height;r.parentNode.insertBefore(n,r);D.y0+=h;r.style.transform=`translateY(${D.y-D.y0}px)`}}
function tick(){if(!D)return;const bb=D.box.getBoundingClientRect(),E=48;let s=0;if(D.y<bb.top+E)s=-Math.ceil((bb.top+E-D.y)/6);else if(D.y>bb.bottom-E)s=Math.ceil((D.y-bb.bottom+E)/6);
 if(s){const b=D.box.scrollTop;D.box.scrollTop+=s;const m=D.box.scrollTop-b;if(m){D.y0-=m;place()}}D.raf=requestAnimationFrame(tick)}
document.addEventListener('pointermove',e=>{if(!D)return;e.preventDefault();D.y=e.clientY;place()},{passive:false,capture:true});
function end(){if(!D)return;cancelAnimationFrame(D.raf);const id=D.id;D.r.style.transform='';D.r.classList.remove('drag');document.body.classList.remove('zko-dragging');D=null;store(tab,readDOM());draw(id)}
document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
})();
/*ZK-ORDER*/

;
/* ==== js/feat/127-zk-calm.js ==== */
/*ZK-CALM*/(function(){
/* طمأنينة: «تصميم البطاقات» في «إعدادات الأذكار»: «ملوّن» (الحالي) أو «هادئ» (صفحة بيضاء كالكتاب). يُحفظ على الجهاز (hqZkSkin) */
const K='hqZkSkin',get=()=>{try{return localStorage.getItem(K)==='calm'?'calm':''}catch(e){return ''}};
function apply(){const v=get(),h=document.documentElement;if(v)h.dataset.zs=v;else delete h.dataset.zs}
apply();
function seg(){const c=get()==='calm';return `<p class="zdlbl">تصميم البطاقات</p><div class="zdseg zkskin" role="group" aria-label="تصميم البطاقات"><button data-zskin="" class="${c?'':'on'}" aria-pressed="${!c}"><i class="zsk c1" aria-hidden="true"></i>ملوّن</button><button data-zskin="calm" class="${c?'on':''}" aria-pressed="${c}"><i class="zsk c2" aria-hidden="true"></i>هادئ</button></div>`}
function add(){document.querySelectorAll('.zkset .zkset-c').forEach(c=>{if(c.querySelector('.zkskin'))return;
 const at=[...c.querySelectorAll('.zdlbl')].find(p=>/ترتيب الأذكار/.test(p.textContent));if(at)at.insertAdjacentHTML('beforebegin',seg());else c.insertAdjacentHTML('beforeend',seg())})}
new MutationObserver(add).observe(document.body,{childList:true});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-zskin]');if(!b)return;e.stopPropagation();
 try{if(b.dataset.zskin)localStorage.setItem(K,b.dataset.zskin);else localStorage.removeItem(K)}catch(x){}apply();
 b.parentNode.querySelectorAll('button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
 if(typeof toast==='function')toast(b.dataset.zskin?'ستظهر الأذكار بالتصميم الهادئ':'ستظهر الأذكار بالتصميم الملوّن')},true);
})();
/*ZK-CALM*/

;
/* ==== js/feat/129-du-yad.js ==== */
/*DU-YAD*/(function(){
/* «فإنّي قريب»: أبواب كتاب «من يدعوني؟ أدعية شاملة جامعة» (جمع د. تركي الميمان) عناوينَ بعد الستّة الأولى، بلا ما سبق في الحقيبة. النصّ والتشكيل كما في الكتاب؛ المصدر مختصرٌ من حاشيته (اختيار إسماعيل، ٢٢ كانون الأول ٢٠٢٦) */
const b=typeof BAGS!=="undefined"&&BAGS.find(x=>x.id==="b5");if(!b)return;
const T=[{"id": "d7", "name": "محامد بين يدي الدعاء", "cards": [{"t": "dua", "bg": "teal", "x": "اللهُمَّ إِنِّي أَسْأَلُكَ بِأَنَّ لَكَ الْحَمْدَ، لا إِلَهَ إِلَّا أَنْتَ، وَحْدَكَ لا شَرِيكَ لَكَ، الْمَنَّانَ بَدِيعَ السَّمَوَاتِ وَالْأَرْضِ، ذَا الْجَلَالِ وَالْإِكْرَامِ", "s": "رواه أبو داود (١٤٩٥)، والترمذي (٣٥٤٤)، وابن ماجه (٣٨٥٨)، صحيح بطرقه كما قال محققو المسند", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ أَنِّي أَشْهَدُ أَنَّكَ أَنْتَ اللهُ، لا إِلَهَ إِلَّا أَنْتَ، الْأَحَدُ الصَّمَدُ الَّذِي لَمْ يَلِدْ، وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ", "s": "رواه أبو داود (١٤٩٤)، والترمذي (٣٤٧٥)، صححه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ لكَ الحَمْدُ، أَنْتَ نُورُ السَّمَوَاتِ وَالأَرْضِ، وَلَكَ الحَمْدُ، أَنْتَ قَيَّامُ السَّمَوَاتِ وَالأَرْضِ، وَلَكَ الحَمْدُ، أَنْتَ رَبُّ السَّمَوَاتِ وَالأَرْضِ وَمَن فِيهِنَّ، أَنْتَ الحَقُّ، وَوَعْدُكَ الحَقُّ، وَقَوْلُكَ الحَقُّ، وَلِقَاؤُكَ حَقٌّ، وَالْجَنَّةُ حَقٌّ، وَالنَّارُ حَقٌّ، وَالسَّاعَةُ حَقٌّ، اللَّهُمَّ لكَ أَسْلَمْتُ، وَبِكَ آمَنْتُ، وَعَلَيْكَ تَوَكَّلْتُ، وإِلَيْكَ أَنَبْتُ، وَبِكَ خَاصَمْتُ، وإِلَيْكَ حَاكَمْتُ", "s": "رواه مسلم (٧٦٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهمَّ لكَ الحمدُ لا قابِضَ لما بسَطتَ، ولا باسِطَ لما قبضتَ، ولا هاديَ لمَن أضللتَ، ولا مُضِلَّ لمَن هدَيتَ، ولا مُعْطِيَ لما منعتَ، ولا مانعَ لما أعطيتَ، ولا مُقَرِّبَ لما باعدتَ، ولا مُبَاعِدَ لما قرَّبتَ", "s": "رواه البزار (٣٧٢٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ لَكَ الْحَمْدُ كُلُّهُ، وَلَكَ الْمُلْكُ كُلُّهُ، بِيَدِكَ الْخَيْرُ كُلُّهُ، إِلَيْكَ يُرْجَعُ الْأَمْرُ كُلُّهُ، عَلَانِيَتُهُ وَسِرُّهُ، فَأَهْلٌ أَنْ تُحْمَدَ، إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", "s": "رواه أحمد (٢٣٣٥٥)، قال الهيثمي: فيه راوٍ لم يُسَمَّ", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهُمَّ رَبَّنَا لَكَ الْحَمْدُ مِلْءَ السَّمَوَاتِ، وَمِلْءَ الْأَرْضِ، وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ، أَهْلَ الثَّنَاءِ وَالْمَجْدِ، لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ", "s": "رواه مسلم (٤٧٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "يا ذا الجلالِ والإكرامِ", "s": "رواه الترمذي (٣٥٢٥)، صححه الألباني", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d8", "name": "مغفرة الذنوب", "cards": [{"t": "dua", "bg": "night", "x": "﴿رَبَّنَا ٱغۡفِرۡ لِي وَلِوَٰلِدَيَّ وَلِلۡمُؤۡمِنِينَ يَوۡمَ يَقُومُ ٱلۡحِسَابُ﴾", "s": "سورة إبراهيم: ٤١", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "﴿رَبِّ إِنِّي ظَلَمۡتُ نَفۡسِي فَٱغۡفِرۡ لِي﴾", "s": "سورة القصص: ١٦", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "﴿رَّبِّ ٱغۡفِرۡ لِي وَلِوَٰلِدَيَّ وَلِمَن دَخَلَ بَيۡتِيَ مُؤۡمِنٗا وَلِلۡمُؤۡمِنِينَ وَٱلۡمُؤۡمِنَٰتِۖ﴾", "s": "سورة نوح: ٢٨", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "﴿رَبَّنَا ٱغۡفِرۡ لَنَا ذُنُوبَنَا وَإِسۡرَافَنَا فِيٓ أَمۡرِنَا وَثَبِّتۡ أَقۡدَامَنَا وَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ﴾", "s": "سورة آل عمران: ١٤٧", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "﴿رَبَّنَا ٱغۡفِرۡ لَنَا وَلِإِخۡوَٰنِنَا ٱلَّذِينَ سَبَقُونَا بِٱلۡإِيمَٰنِ وَلَا تَجۡعَلۡ فِي قُلُوبِنَا غِلّٗا لِّلَّذِينَ ءَامَنُواْ رَبَّنَآ إِنَّكَ رَءُوفٞ رَّحِيمٌ﴾", "s": "سورة الحشر: ١٠", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "﴿رَّبِّ ٱغۡفِرۡ وَٱرۡحَمۡ وَأَنتَ خَيۡرُ ٱلرَّـٰحِمِينَ﴾", "s": "سورة المؤمنون: ١١٨", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "﴿رَبَّنَا لَا تُؤَاخِذۡنَآ إِن نَّسِينَآ أَوۡ أَخۡطَأۡنَاۚ رَبَّنَا وَلَا تَحۡمِلۡ عَلَيۡنَآ إِصۡرٗا كَمَا حَمَلۡتَهُۥ عَلَى ٱلَّذِينَ مِن قَبۡلِنَاۚ رَبَّنَا وَلَا تُحَمِّلۡنَا مَا لَا طَاقَةَ لَنَا بِهِۦۖ وَٱعۡفُ عَنَّا وَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَآۚ﴾", "s": "سورة البقرة: ٢٨٦", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "﴿رَبَّنَآ ءَامَنَّا فَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَا وَأَنتَ خَيۡرُ ٱلرَّـٰحِمِينَ﴾", "s": "سورة المؤمنون: ١٠٩", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "﴿رَبَّنَا ظَلَمۡنَآ أَنفُسَنَا وَإِن لَّمۡ تَغۡفِرۡ لَنَا وَتَرۡحَمۡنَا لَنَكُونَنَّ مِنَ ٱلۡخَٰسِرِينَ﴾", "s": "سورة الأعراف: ٢٣", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "﴿أَنتَ وَلِيُّنَا فَٱغۡفِرۡ لَنَا وَٱرۡحَمۡنَاۖ وَأَنتَ خَيۡرُ ٱلۡغَٰفِرِينَ﴾", "s": "سورة الأعراف: ١٥٥", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "﴿رَبَّنَا فَٱغۡفِرۡ لَنَا ذُنُوبَنَا وَكَفِّرۡ عَنَّا سَيِّـَٔاتِنَا وَتَوَفَّنَا مَعَ ٱلۡأَبۡرَارِ رَبَّنَا وَءَاتِنَا مَا وَعَدتَّنَا عَلَىٰ رُسُلِكَ وَلَا تُخۡزِنَا يَوۡمَ ٱلۡقِيَٰمَةِۖ إِنَّكَ لَا تُخۡلِفُ ٱلۡمِيعَادَ﴾", "s": "سورة آل عمران: ١٩٣–١٩٤", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "﴿رَبَّنَآ إِنَّنَآ ءَامَنَّا فَٱغۡفِرۡ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ ٱلنَّارِ﴾", "s": "سورة آل عمران: ١٦", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ اغْفِرْ لِي خَطِيئَتِي وَجَهْلِي وَإِسْرَافِي فِي أَمْرِي وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، اللَّهُمَّ اغْفِرْ لِي جِدِّي وَهَزْلِي وَخَطَئِي وَعَمْدِي وكلُّ ذلكَ عِنْدِي", "s": "رواه البخاري (٦٣٩٨)، ومسلم (٢٧١٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهُمَّ اغْفِرْ لَنَا ذُنُوبَنَا، وَظُلْمَنَا، وَهَزْلَنَا، وَجِدَّنَا، وَعَمْدَنَا، وَكُلَّ ذَلِكَ عِنْدَنَا", "s": "رواه أحمد (٦٦١٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، وَمَا أَسْرَفْتُ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ لا إِلَهَ إِلَّا أَنْتَ", "s": "رواه مسلم (٧٧١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ اغْفِرْ لي ذَنْبِي كُلَّهُ، دِقَّهُ، وجِلَّهُ، وأَوَّلَهُ وآخِرَهُ، وعَلانِيَتَهُ وسِرَّهُ", "s": "رواه مسلم (٤٨٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهُمَّ إِنِّي أَسْأَلُكَ يَا اللهُ، الْوَاحِدُ الْأَحَدُ الصَّمَدُ، الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ، أَنْ تَغْفِرَ لِي ذُنُوبِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ", "s": "رواه أبو داود (١٤٩٤)، والترمذي (٣٤٧٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهُمَّ اغْفِرْ لِلْمُسْلِمِينَ وَالْمُسْلِمَاتِ، وَالْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ", "s": "رواه البيهقي في السنن الكبرى (٣١٤٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ اغْفِرْ لي ذَنْبِي", "s": "رواه النسائي (٩٩٠٨)، صحح النووي إسناده", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهُمَّ اغْفِرْ لِي خَطَايَايَ وَذُنُوبِي كُلَّهَا", "s": "رواه ابن السني في عمل اليوم والليلة (١١٦)، والحاكم (٥٩٤٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهُمَّ بَاعِدْ بَيْنِي وبيْنَ خَطَايَايَ كما بَاعَدْتَ بيْنَ المَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِن خَطَايَايَ كما يُنَقَّى الثَّوْبُ الأبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْنِي مِن خَطَايَايَ بالثَّلْجِ وَالْمَاءِ وَالْبَرَدِ", "s": "رواه البخاري (٧٤٤)، ومسلم (٥٩٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "ربِّ اغفِر لِي خَطيئَتِي وجَهلِي، وإسْرافِي فِي أَمري كُلِّهِ، ومَا أنتَ أعلَم بِه مِني، اللهُمَّ اغفِر لِي خَطَأي كلَّهُ، وعَمدي وجَهلِي وهَزلِي، وكُلُ ذَلِك عِندِي", "s": "رواه البخاري (٦٣٩٨)، ومسلم (٢٧١٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهُمَّ اغفِر لِي مَا قَدمتُ ومَا أَخرتُ، ومَا أسررتُ ومَا أَعلنتُ، أنتَ المُقدِّمُ وأنتَ المُؤخِر، وأَنتَ عَلى كُل شَيءٍ قَدير", "s": "رواه البخاري (٦٣٩٨)، ومسلم (٢٧١٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهُمَّ اغْفِرْ لِي مَا أَخْطَأْتُ وَمَا تَعَمَّدْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، وَمَا جَهِلْتُ وَمَا تَعَمَّدْتُ", "s": "رواه النسائي (١٠٨٣٠)، وأحمد (١٩٩٢٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "ربِّ اغفِرْ لي، وتُبْ عليَّ، إنك أنت التوابُ الغفورُ", "s": "رواه أبو داود (١٥١٦)، والترمذي (٣٤٣٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ إِنَّكَ تَعْلَمُ سَرِيرَتِي وَعَلَانِيَتِي؛ فَاقْبَلْ مَعْذِرَتِي، وَتَعْلَمُ مَا فِي نَفْسِي وَمَا عِنْدِي؛ فَاغْفِرْ لِي ذُنُوبِي، وَتَعْلَمُ حَاجَتِي؛ فَأَعْطِنِي سُؤْلِي", "s": "رواه الدارقطني في المؤتلف والمختلف (٤/ ١٩٤١)، والبيهقي في الدعوات الكبير (٢٦٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي، وَأَخْسِئْ شَيْطَانِي، وَفُكَّ رِهَانِي، وَاجْعَلْنِي فِي النَّدِيِّ الْأَعْلَى", "s": "رواه أبو داود (٥٠٥٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهمَّ اغْفِرْ لِي جَمِيعَ مَا سَلَفَ مِنْ ذُنُوبِي، وَاعْصِمْنِي فِيمَا بَقِيَ مِنْ عُمْرِي، وَارْزُقْنِي أَعْمَالًا زَاكِيَةً تَرْضَى بِهَا عَنِّي", "s": "رواه ابن أبي الدنيا في كتاب الذكر، كما في الترغيب والترهيب للمنذري (٢٤٢٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ اغفرْ لي ذنوبي وخطاياي كلَّها", "s": "رواه ابن السني في عمل اليوم والليلة (١١٦)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهمَّ إني أسألُك برحمتِك التي وسَعَتْ كلَّ شيءٍ؛ أن تغفرَ لي", "s": "رواه ابن ماجه (١٧٥٣)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d9", "name": "الجنة والنار", "cards": [{"t": "dua", "bg": "night", "x": "﴿رَبَّنَا مَا خَلَقۡتَ هَٰذَا بَٰطِلٗا سُبۡحَٰنَكَ فَقِنَا عَذَابَ ٱلنَّارِ﴾", "s": "سورة آل عمران: ١٩١", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "﴿رَبِّ ٱبۡنِ لِي عِندَكَ بَيۡتٗا فِي ٱلۡجَنَّةِ﴾", "s": "سورة التحريم: ١١", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "﴿رَبَّنَا ٱصۡرِفۡ عَنَّا عَذَابَ جَهَنَّمَۖ إِنَّ عَذَابَهَا كَانَ غَرَامًا﴾", "s": "سورة الفرقان: ٦٥", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ، وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَعُوذُ بِكَ مِنَ النَّارِ، وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَسْأَلُكَ أَنْ تَجْعَلَ كُلَّ قَضَاءٍ قضيتهِ لِي خَيْرًا", "s": "رواه ابن ماجه (٣٨٤٦)، وأحمد (٢٥١٨٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ إني أسألك الْفَوْزَ بِالْجَنَّةِ، وَالنَّجاةَ مِنَ النَّارِ", "s": "رواه الحاكم (١٩٥٧)، والبيهقي في الدعوات الكبير (٣٣٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهمَّ إني أَسْأَلُكَ الدَّرَجَاتِ الْعُلَى مِنَ الْجَنَّةِ", "s": "رواه الطبراني في المعجم الأوسط (٢٦٦٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهُمَّ أَجِرْنِي مِنَ النَّارِ", "s": "رواه أبو داود (٥٠٧٩)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ نَجِّنِي مِنَ النَّارِ", "s": "رواه الطبراني في المعجم الأوسط (٢٦٦٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ فِتْنَةِ النَّارِ، وَعَذَابِ النَّارِ، وَمِنْ فِتْنَةِ الْقَبْرِ، وَعَذَابِ الْقَبْرِ", "s": "رواه البخاري (٦٣٧٧)، ومسلم (٥٨٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "رَبِّ أَعُوذُ بِكَ مِنْ حَالِ أَهْلِ النَّارِ", "s": "رواه الترمذي (٣٥٩٩)، وابن ماجه (٣٨٣٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ إني أسألك الفردوس الأعلى من الجنة", "s": "مستفاد من حديث البخاري (٢٧٩٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهمَّ إني أسألُك النَّعيمَ المقيمَ يومَ القيامةِ", "s": "رواه البزار (٣٧٢٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهمَّ إني أسألك الجنةَ مِنْ غيرِ حساب، مع أول زُمْرَةٍ يدخلونها", "s": "مستفاد من حديث البخاري (٤٩٦٥)، ومسلم (٢٢٠)؛ والبخاري (٣٣٢٧)", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d10", "name": "الهداية والاستقامة", "cards": [{"t": "dua", "bg": "plum", "x": "اللهمَّ ﴿ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ﴾", "s": "سورة الفاتحة: ٦–٧", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهمَّ اهْدِنِي لِأَحْسَنِ الْأَخْلَاقِ، لا يَهْدِي لِأَحْسَنِهَا إِلَّا أَنْتَ، وَاصْرِفْ عَنِّي سَيِّئَهَا، لَا يَصْرِفُ عَنِّي سَيِّئَهَا إِلَّا أَنْتَ", "s": "رواه مسلم (٧٧١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهمَّ اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ، إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ", "s": "رواه مسلم (٧٧٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ اهْدِنِي لِصَالِحِ الْأَعْمَالِ وَالْأَخْلاقِ، إِنَّهُ لا يَهْدِي لِصَالِحِهَا وَلا يَصْرِفُ سَيِّئَهَا إِلَّا أَنْتَ", "s": "رواه الطبراني في المعجم الصغير (٦١٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهُمَّ أَسْتَهْدِيكَ لِأَرْشَدِ أَمْرِي، وَأَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي", "s": "رواه أحمد (١٦٢٦٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، إِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، إِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ", "s": "رواه أبو داود (١٤٢٥)، والترمذي (٤٦٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهمَّ إنِّي أسألُك خَشيَتَك في الغيبِ والشَّهادةِ، وأسأَلُك كلمةَ الحَقِّ في الغضَبِ والرِّضا، وأسألُك القَصْدَ في الغِنى والفقرِ، وأسأَلُك نَعيمًا لا يَنفَدُ، وقُرَّةَ عينٍ لا تنقطِعُ، وأسألُك الرِّضا بعدَ القضاءِ، وأسأَلُك بَرْدَ العيشِ بعدَ الموتِ، وأسأَلُك لَذَّةَ النَّظرِ إلى وجْهِك الكريمِ، والشَّوقَ إلى لِقائِك، في غيرِ ضَرَّاءَ مُضِرَّةٍ، ولا فِتْنةٍ مُضِلَّةٍ، اللَّهمَّ زَيِّنَّا بزينةِ الإيمانِ، واجعَلْنا هُداةً مُهتَدين", "s": "رواه النسائي (١٣٠٥)، وأحمد (١٨٣٢٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ صِحَةً فِي إِيمَانٍ، وَإِيمَانًا فِي حُسْنِ خُلُقٍ، وَنَجَاحًا يَتْبَعُهُ فَلَاحٌ، وَرَحْمَةً مِنْكَ وَعَافِيَةً، وَمَغْفِرَةً مِنْكَ وَرِضْوَانًا", "s": "رواه النسائي (٩٨٤٩)، والطبراني في المعجم الأوسط (٩٣٣٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهُمَّ يَسِّرْ لِي لِلْيُسْرَى، وَجَنِّبْنِي لِلْعُسْرَى، وَاغْفِرْ لِي فِي الْآخِرَةِ وَالْأُولَى، اللهُمَّ اجْعَلْنِي مِنْ أَئِمَّةِ الْمُتَّقِينَ، وَاجْعَلْنِي مِنْ وَرَثَةِ جَنَّةِ النَّعِيمِ، وَلَا تُخْزِنِي يَوْمَ يُبْعَثُونَ", "s": "الفاكهي في أخبار مكة (١٤١١)، وأبو نعيم في حلية الأولياء (١/ ٣٠٨)، قال ابن تيمية: رواه الطبراني بإسناد صحيح", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ أَصْلِحْ ذاتَ بينِنا، وأَلِّفْ بين قلوبِنا، واهْدِنا سُبُلَ السلامِ، ونَجِّنا من الظلماتِ إلى النورِ، وجَنِّبْنا الفواحشَ ما ظَهَر منها وما بَطَن، اللهمَّ بارِكْ لنا في أسماعِنا، وأبصارِنا، وقلوبِنا، وأزواجِنا، وذُرِّيَّاتِنا، وتُبْ علينا، إنك أنت التوابُ الرحيمُ، واجعلنا شاكِرِينَ لنِعْمَتِكَ، مُثْنِينَ بها، قابِلِينَ لها، وأَتِمَّها علينا", "s": "رواه أبو داود (٩٦٩)، وضعّف الألباني إسناده فيه، وانظر: صحيح الأدب المفرد للألباني (٢٣٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهُمَّ أَصْلِحْ ذَاتَ بَيْنِنَا، وَاهْدِنَا سُبُلَ السَّلَامِ، وَأَخْرِجْنَا مِنَ الظُّلُمَاتِ إِلَى النُّورِ، وَاصْرِفْ عَنَّا الْفَوَاحِشَ مَا ظَهَرَ مِنْهَا وَمَا بَطَنَ", "s": "رواه الطبراني في الدعاء (١٤٣٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ أَلْهِمْنِي رُشْدِي، وَأَعِذْنِي مِنْ شَرِّ نَفْسِي", "s": "رواه الترمذي (٣٤٨٣)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ خِرْ لِي، وَاخْتَرْ لِي", "s": "رواه الترمذي (٣٥١٦)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهمَّ اصرفْ عَنِّي السوءَ والفحشاء، واجعلْني مِنْ عبادك المخلصين", "s": "مستفاد من سورة يوسف: ٢٤", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d11", "name": "صلاح القلب", "cards": [{"t": "dua", "bg": "gold", "x": "﴿رَبَّنَا لَا تُزِغۡ قُلُوبَنَا بَعۡدَ إِذۡ هَدَيۡتَنَا وَهَبۡ لَنَا مِن لَّدُنكَ رَحۡمَةًۚ إِنَّكَ أَنتَ ٱلۡوَهَّابُ﴾", "s": "سورة آل عمران: ٨", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ ثَبِّتْ رَجَاءَكَ فِي قَلْبِي، وَاقْطَعْهُ مِمَّنْ سِوَاكَ، حَتَّى لَا أَرْجُوَ أَحَدًا غَيْرَكَ", "s": "رواه ابن أبي الدنيا في الفرج بعد الشدة (٥٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهمَّ إني أَسْأَلُكَ حُبَّكَ، وَحُبَّ مَنْ يُحِبُّكَ، وَحُبَّ عَمَلٍ يُقَرِّبُ إِلَى حُبِّكَ", "s": "رواه الترمذي (٣٢٣٥)، وأحمد (٢٢١٦٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ إنِّي أسألُكَ حُبَّكَ، وحُبَّ من يُحبُّكَ، والعملَ الَّذي يُبلِّغُني حُبَّكَ. اللهُمَّ اجعلْ حُبَّكَ أحَبَّ إليَّ من نَفْسِي وأَهْلِي، ومن الماءِ البارِدِ", "s": "رواه الترمذي (٣٤٩٠)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهمَّ إني أسألُك إيمانًا دائمًا، وعلمًا نافعًا، وهديًا قيِّمًا", "s": "رواه ابن أبي شيبة في كتاب الإيمان (١٠٦)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهُمَّ اجْعَلْنِي مِمَّنْ يُحِبُّكَ وَيُحِبُّ مَلَائِكَتَكَ وَرُسُلَكَ وَعِبَادَكَ الصَّالِحِينَ، اللهُمَّ حَبِّبْنِي إِلَيْكَ وَإِلَى مَلَائِكَتِكَ وَإِلَى عِبَادِكَ الصَّالِحِينَ", "s": "رواه ابن أبي شيبة (٢٩٨٦١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا", "s": "رواه مسلم (٢٧٢٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ إني أسألُك إيمانًا يباشرُ قلبي، حتى أعلمَ أنه لا يُصِيبُنِي إلا ما كَتَبْتَ لي، ورَضِّنِي من المَعِيشةِ بما قَسَمْتَ لي", "s": "رواه البزار (٥٣٨٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهمَّ طَهِّرْ قلبي من النفاقِ، وعملي من الرياءِ، ولساني من الكذبِ، وعيني من الخيانةِ؛ فإنك تعلمُ خائنةَ الأعْيُنِ وما تُخْفِي الصدورُ", "s": "رواه البيهقي في الدعوات الكبير (٢٥٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ اجْعَلْ سَرِيرَتِي خَيْرًا مِنْ عَلَانِيَتِي، وَاجْعَلْ عَلَانِيَتِي صَالِحَةً", "s": "رواه الترمذي (٣٥٨٦)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهُمَّ زِدْنِي إِيمَانًا، وَيَقِينًا، وَفَهْمًا، وَعِلْمًا", "s": "رواه الطبراني في المعجم الأوسط (٨٥٤٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهمَّ إِنِّي أسأَلُكَ التوفيقَ لمحابِّكَ منَ الأعمالِ، وصدقَ التوكلِ عليكَ، وحسنَ الظنِّ بكَ", "s": "رواه أبو نعيم في حلية الأولياء (٨/ ٢٢٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهُمَّ اجْعَلْ حُبَّكَ أَحَبَّ الْأَشْيَاءِ إِلَيَّ، وَاجْعَلْ خَوْفَكَ أَخْوَفَ الْأَشْيَاءِ إِلَيَّ، وَاقْطَعْ عَنِّي حَاجَاتِ الدُّنْيَا بِالشَّوْقِ إِلَى لِقَائِكَ، وَإِذَا أَقْرَرْتَ أَعْيُنَ أَهْلِ الدُّنْيَا مِنْ دُنْيَاهُمْ؛ فَأَقِرَّ عَيْنِي مِنْ عِبَادَتِكَ", "s": "رواه أبو نعيم في حلية الأولياء (٨/ ٢٨٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهُمَّ اقْسِمْ لَنَا مِنْ خَشْيَتِكَ مَا يَحُولُ بَيْنَنَا وَبَيْنَ مَعَاصِيكَ، وَمِنْ طَاعَتِكَ مَا تُبَلِّغُنَا بِهِ جَنَّتَكَ، وَمِنَ اليَقِينِ مَا تُهَوِّنُ بِهِ عَلَيْنَا مُصِيبَاتِ الدُّنْيَا", "s": "رواه الترمذي (٣٥٠٢)، صححه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهُمَّ ارزُقني حبَّكَ، وحبَّ مَن ينفعُني حبُّهُ عندَكَ", "s": "رواه الترمذي (٣٤٩١)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهمَّ حَبِّبْ إليْنا الإيمانَ وزَيِّنْهُ في قُلوبِنا، وكَرِّهْ إليْنا الكُفرَ والفُسوقَ والعِصيانَ، واجعَلْنا مِن الرَّاشِدينَ", "s": "رواه البزار (٣٧٢٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهمَّ أعطني إيمانًا ويقينًا ليسَ بعدَهُ كفرٌ", "s": "رواه الترمذي (٣٤١٩)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهم اشف قلبي من الشهوات والشبهات", "s": "مستفاد من كلام ابن القيم في مفتاح دار السعادة (١/ ١١٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ اجْعَلْ عَمَلِي كُلَّهُ صَالِحًا، وَاجْعَلْهُ لِوَجْهِكَ خَالِصًا، وَلَا تَجْعَلْ لِأَحَدٍ فِيهِ شَيْئًا", "s": "ابن القيم في الداء والدواء (١٣٢)", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d12", "name": "الخاتمة الحسنة", "cards": [{"t": "dua", "bg": "rose", "x": "اللَّهُمَّ ﴿أَنتَ وَلِيِّۦ فِي ٱلدُّنۡيَا وَٱلۡأٓخِرَةِۖ تَوَفَّنِي مُسۡلِمٗا وَأَلۡحِقۡنِي بِٱلصَّـٰلِحِينَ﴾", "s": "سورة يوسف: ١٠١", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "﴿رَبَّنَآ أَفۡرِغۡ عَلَيۡنَا صَبۡرٗا وَتَوَفَّنَا مُسۡلِمِينَ﴾", "s": "سورة الأعراف: ١٢٦", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ أَحْيِنِي مَا كَانَتِ الْحَيَاةُ خَيْرًا لِي، وَتَوَفَّنِي إِذَا كَانَتِ الْوَفَاةُ خَيْرًا لِي", "s": "رواه البخاري (٥٦٧١)، ومسلم (٢٦٨٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهمَّ إني أَعُوذُ بِكَ أَنْ يَتَخَبَّطَنِي الشَّيْطَانُ عِنْدَ الْمَوْتِ، وَأَعُوذُ بِكَ أَنْ أَمُوتَ فِي سَبِيلِكَ مُدْبِرًا، وَأَعُوذُ بِكَ أَنْ أَمُوتَ لَدِيغًا", "s": "رواه أبو داود (١٥٥٢)، والنسائي (٥٥٣١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ ارْزُقْنِي شَهَادَةً فِي سَبِيلِكَ", "s": "رواه البخاري (١٨٩٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ اجْعَلْ خَيْرَ عُمْرِي آخِرَهُ، وَخَيْرَ عَمَلِي خَوَاتِمَهُ، وَخَيْرَ أَيَّامِي يَوْمَ أَلْقَاكَ", "s": "رواه الطبراني في المعجم الأوسط (٩٤٤٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهمَّ توفَّنا مسلِمينَ، وألحِقنا بالصَّالِحينَ، غيرَ خزايا ولا مَفتونينَ", "s": "رواه البزار (٣٧٢٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "يَا وَلِيَّ الْإِسْلَامِ وَأَهْلِهِ، ثَبِّتْنِي بِهِ حَتَّى أَلْقَاكَ", "s": "رواه الطبراني في المعجم الأوسط (٦٦١)، رجاله ثقات", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهمَّ إِذَا أَرَدْتَ بِعِبَادِكَ فِتْنَةً؛ فَاقْبِضْنِي إِلَيْكَ غَيْرَ مَفْتُونٍ", "s": "رواه الترمذي (٣٢٣٣)، وأحمد (٣٤٨٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهمَّ ارزقني عملًا صالحًا يجري بعد موتي", "s": "مستفاد من حديث مسلم (١٦٣١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهمَّ ثَبِّتْنِي بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ", "s": "مستفاد من سورة إبراهيم: ٢٧، وانظر تفسير البغوي (٤/ ٣٤٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهُمَّ إِذْ هَدَيْتَنِي لِلْإِسْلَامِ؛ فَلَا تَنْزِعْنِي مِنْهُ، وَلَا تَنْزِعْهُ مِنِّي، حَتَّى تَقْبِضَنِي وَأَنَا عَلَيْهِ", "s": "رواه أبو نعيم في حلية الأولياء (١/ ٣٠٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهُمَّ اقبضني على أحبِّ عمل صالح ترضاه عني", "s": "مستفاد من حديث أحمد (١٧٧٨٤)، صححه الألباني", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d13", "name": "العلم النافع", "cards": [{"t": "dua", "bg": "teal", "x": "﴿رَّبِّ زِدۡنِي عِلۡمٗا﴾", "s": "سورة طه: ١١٤", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهمَّ فَقِّهْنِي في الدين، وعلِّمْنِي التأويل", "s": "رواه أحمد (٣١٠٢)، صححه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهمَّ اغنني بالعلمِ، وزيِّنِّي بالحِلمِ، وكرِّمني بالتَّقوى، وجمِّلني بالعافيةِ", "s": "رواه ابن النجار كما في الجامع الصغير للسيوطي (١٥٣٢)، والرافعي في التدوين في أخبار قزوين (٢/ ٣٢٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهمَّ فقهني في الدين، وحببني إلى الناس", "s": "الذهبي في سير أعلام النبلاء (٤/ ٥٦٤–٥٦٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ وَفِّقْنِي، وَاهْدِنِي، وَسَدِّدْنِي، وَاجْمَعْ لِي بَيْنَ الصَّوَابِ وَالثَّوَابِ، وَأَعِذْنِي مِنَ الْخَطَأِ وَالْحِرْمَانِ", "s": "ابن القيم في إعلام الموقعين (٤/ ١٩٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "يَا معلم آدم وَإِبْرَاهِيم عَلمنِي", "s": "ابن عبد الهادي في العقود الدرية من مناقب شيخ الإسلام ابن تيمية (٤٢)", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d14", "name": "تفريج الهموم", "cards": [{"t": "dua", "bg": "teal", "x": "﴿رَبِّ نَجِّنِي مِنَ ٱلۡقَوۡمِ ٱلظَّـٰلِمِينَ﴾", "s": "سورة القصص: ٢١", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "﴿رَبِّ ٱشۡرَحۡ لِي صَدۡرِي وَيَسِّرۡ لِيٓ أَمۡرِي وَٱحۡلُلۡ عُقۡدَةٗ مِّن لِّسَانِي يَفۡقَهُواْ قَوۡلِي﴾", "s": "سورة طه: ٢٥–٢٨", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ، وَقَهْرِ الرِّجَالِ", "s": "رواه أبو داود (١٥٥٥)، والبيهقي في الدعوات الكبير (٣٠٥)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ لا سَهْلَ إِلا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذا شِئْتَ سهلا", "s": "رواه ابن حبان (٩٧٤)، والبيهقي في الدعوات الكبير (٢٦٦)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهمَّ أَجِرْني في مُصيبَتِي واخلُفْ لي خيرًا منها", "s": "رواه مسلم (٩١٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهمَّ آنِسْ وَحشتي، وارحَمْ غُربتي", "s": "رواه أحمد (٢١٦٩٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ، وَغَلَبَةِ الْعَدُوِّ، وَشَمَاتَةِ الْأَعْدَاءِ", "s": "رواه النسائي (٥٤٧٥)، وأحمد (٦٦١٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ اكْفِنِي مَا أَهَمَّنِي، وَمَا لا أَهْتَمُّ بِهِ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، وَزَوِّدْنِي التَّقْوَى، وَاغْفِرْ لِي ذَنْبِي، وَوَجِّهْنِي لِلْخَيْرِ حَيْثُ مَا تَوَجَّهْتُ", "s": "رواه أبو يعلى (٢٧٧٠)، وابن السني في عمل اليوم والليلة (٤٩٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ اجْعَلْ لِي مِنْ كُلِّ مَا أَهَمَّنِي وَكَرَبَنِي مِنْ أَمْرِ دُنْيَايَ وَآخِرَتِي؛ فَرَجًا وَمَخْرَجًا", "s": "رواه ابن أبي الدنيا في الفرج بعد الشدة (٥١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ رَحْمَتَكَ أَرْجُو، فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لا إِلَهَ إِلَّا أَنْتَ", "s": "رواه أبو داود (٥٠٩٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهمَّ انْصُرْنَا عَلَى مَنْ عَادَانَا، وَلَا تَجْعَلْ مُصِيبَتَنَا فِي دِينِنَا، وَلَا تَجْعَلِ الدُّنْيَا أَكْبَرَ هَمِّنَا، وَلَا مَبْلَغَ عِلْمِنَا، وَلَا تُسَلِّطْ عَلَيْنَا مَنْ لَا يَرْحَمُنَا", "s": "رواه الترمذي (٣٥٠٢)، صححه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "لَا إِلَهَ إِلا اللهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلا اللهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلا أَنْتَ رَبُّ السَّمَاوَاتِ وَرَبُّ الْأَرْضِ، وَرَبُّ الْعَرْشِ الْكَرِيمِ", "s": "رواه البخاري (٦٣٤٦)، ومسلم (٢٧٣٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "يا حي يا قيوم، برحمتك أستغيث", "s": "رواه الترمذي (٣٥٢٤)، حسّنه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ ضِيقِ الدُّنْيَا، وَضِيقِ يَوْمِ الْقِيَامَةِ", "s": "رواه أبو داود (٥٠٨٥)، والنسائي (١٠٧٠٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهُ اللهُ رَبِّي لا أُشرِكُ به شيئًا", "s": "رواه أبو داود (١٥٢٥)، والنسائي (١٠٤٨٣)، قال الألباني: إسناده صحيح", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهُمَّ أَقِلْنِي عَثْرَتِي، وَآمِنْ رَوْعَتِي، وَاسْتُرْ عَوْرَتِي، وَانْصُرْنِي عَلَى مَنْ بَغَى عَلَيَّ، وَأَرِنِي فِيهِ ثَأْرِي", "s": "رواه الطبراني في المعجم الأوسط (٥٩٨٢)", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d15", "name": "العافية والشفاء", "cards": [{"t": "dua", "bg": "gold", "x": "ربِّ ﴿مَسَّنِيَ ٱلضُّرُّ وَأَنتَ أَرۡحَمُ ٱلرَّـٰحِمِينَ﴾", "s": "سورة الأنبياء: ٨٣", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ اذْهِبِ البَاسَ، رَبَّ النَّاسِ، وَاشْفِ أَنْتَ الشَّافِي، لا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لا يُغَادِرُ سَقَمًا", "s": "رواه البخاري (٥٧٤٢)، ومسلم (٢١٩١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهمَّ داوني بدوائك، واشفني بشفائِك، وأغْنِني بفضلِك عمَّن سِواك", "s": "رواه الطبراني في الدعاء (١/ ٣٤٣)، وابن السني في عمل اليوم والليلة (١/ ٥٧٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهمَّ أَمْتِعْنِي بِسَمْعِي، وَبَصَرِي، وَقُوَّتِي؛ فِي سَبِيلِكَ", "s": "رواه الحاكم (١٩٣٣)، والبزار (٢٢٩٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهمَّ مَتِّعْنَا بِأَسْمَاعِنَا وَأَبْصَارِنَا وَقُوَّتِنَا مَا أَحْيَيْتَنَا، وَاجْعَلْهُ الوَارِثَ مِنَّا", "s": "رواه الترمذي (٣٥٠٢)، صحّحه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهمَّ عَافِنِي فِي جَسَدِي، ومَتِّعْنِي بِسَمْعِي وَبَصَرِي مَا أَبْقَيْتَنِي، وَاجْعَلْهُمَا الْوَارِثَ مِنِّي", "s": "رواه الطبراني في المعجم الأوسط (٥٩٨٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهمَّ مَتِّعْنِي بشبابي", "s": "رواه ابن أبي شيبة (٣١٧٥٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهمَّ جمِّلْني، وأدِمْ جمالَي", "s": "رواه البيهقي في دلائل النبوة (٦/ ٢١١)، قال البيهقي: هذا إسناد صحيح موصول", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d16", "name": "الوالدان والأولاد", "cards": [{"t": "dua", "bg": "teal", "x": "﴿رَبِّ أَوۡزِعۡنِيٓ أَنۡ أَشۡكُرَ نِعۡمَتَكَ ٱلَّتِيٓ أَنۡعَمۡتَ عَلَيَّ وَعَلَىٰ وَٰلِدَيَّ وَأَنۡ أَعۡمَلَ صَٰلِحٗا تَرۡضَىٰهُ وَأَدۡخِلۡنِي بِرَحۡمَتِكَ فِي عِبَادِكَ ٱلصَّـٰلِحِينَ﴾", "s": "سورة النمل: ١٩", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "﴿رَبِّ أَوۡزِعۡنِيٓ أَنۡ أَشۡكُرَ نِعۡمَتَكَ ٱلَّتِيٓ أَنۡعَمۡتَ عَلَيَّ وَعَلَىٰ وَٰلِدَيَّ وَأَنۡ أَعۡمَلَ صَٰلِحٗا تَرۡضَىٰهُ وَأَصۡلِحۡ لِي فِي ذُرِّيَّتِيٓۖ إِنِّي تُبۡتُ إِلَيۡكَ وَإِنِّي مِنَ ٱلۡمُسۡلِمِينَ﴾", "s": "سورة الأحقاف: ١٥", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "﴿رَّبِّ ٱرۡحَمۡهُمَا كَمَا رَبَّيَانِي صَغِيرٗا﴾", "s": "سورة الإسراء: ٢٤", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "﴿رَبَّنَا هَبۡ لَنَا مِنۡ أَزۡوَٰجِنَا وَذُرِّيَّـٰتِنَا قُرَّةَ أَعۡيُنٖ وَٱجۡعَلۡنَا لِلۡمُتَّقِينَ إِمَامًا﴾", "s": "سورة الفرقان: ٧٤", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "﴿رَبِّ هَبۡ لِي مِن لَّدُنكَ ذُرِّيَّةٗ طَيِّبَةًۖ إِنَّكَ سَمِيعُ ٱلدُّعَآءِ﴾", "s": "سورة آل عمران: ٣٨", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "﴿رَبِّ ٱجۡعَلۡنِي مُقِيمَ ٱلصَّلَوٰةِ وَمِن ذُرِّيَّتِيۚ رَبَّنَا وَتَقَبَّلۡ دُعَآءِ﴾", "s": "سورة إبراهيم: ٤٠", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "﴿رَبِّ لَا تَذَرۡنِي فَرۡدٗا وَأَنتَ خَيۡرُ ٱلۡوَٰرِثِينَ﴾", "s": "سورة الأنبياء: ٨٩", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "﴿رَبِّ هَبۡ لِي مِنَ ٱلصَّـٰلِحِينَ﴾", "s": "سورة الصافات: ١٠٠", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهمَّ ﴿وَٱجۡنُبۡنِي وَبَنِيَّ أَن نَّعۡبُدَ ٱلۡأَصۡنَامَ﴾", "s": "سورة إبراهيم: ٣٥", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "ربِّ هَبْ لِي مِنْ لَدُنْكَ وَلِيًّا", "s": "مستفاد من دعاء زكريا عليه السلام (سورة مريم: ٥)، تفسير السعدي (٤٨٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهمَّ أكثرْ مالي، وولدي، وبارك لي فيما أعطيتني", "s": "مستفاد من حديث البخاري (٦٣٤٤)، ومسلم (٢٤٨٠)", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d17", "name": "الرزق الحلال", "cards": [{"t": "dua", "bg": "rose", "x": "اللهمَّ ﴿وَٱرۡزُقۡنَا وَأَنتَ خَيۡرُ ٱلرَّـٰزِقِينَ﴾", "s": "سورة المائدة: ١١٤", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "﴿رَبِّ إِنِّي لِمَآ أَنزَلۡتَ إِلَيَّ مِنۡ خَيۡرٖ فَقِيرٞ﴾", "s": "سورة القصص: ٢٤", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "﴿رَّبِّ أَنزِلۡنِي مُنزَلٗا مُّبَارَكٗا وَأَنتَ خَيۡرُ ٱلۡمُنزِلِينَ﴾", "s": "سورة المؤمنون: ٢٩", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ اجْعَلْ أَوْسَعَ رِزْقِكَ عَلَيَّ عِنْدَ كِبَرِ سِنِّي، وَانْقِطَاعِ عُمْرِي", "s": "رواه الطبراني في المعجم الأوسط (٣٦١١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفَقْرِ، وَالْقِلَّةِ، وَالذِّلَّةِ", "s": "رواه أبو داود (١٥٤٤)، والنسائي (٥٤٦٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي، وَبَارِكْ لِي فِيهِ، وَاخْلُفْ عليّ كل غائبة بخير", "s": "رواه البخاري في الأدب المفرد (٦٨١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ اقضِ عَنِّي الدَّيْنَ، وَأَغْنِنِي مِنَ الفقرِ", "s": "رواه مسلم (٢٧١٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهمَّ أعوذ بك مِنْ شَرِّ فِتْنَةِ الْغِنَى، وَمِنْ شَرِّ فِتْنَةِ الْفَقْرِ", "s": "رواه البخاري (٦٣٦٨)، ومسلم (٥٨٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهمَّ ارحَمْني رحمةً تُغنيني بها عن رحمةِ من سِواك", "s": "رواه الطبراني في المعجم الصغير (٥٥٨)، حسّنه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ اجْعَلْ غِنَائِي فِي قَلْبِي، وَرَغِّبْنِي فِيمَا عِنْدَكَ، وَبَارِكْ لِي فِيمَا رَزَقْتَنِي، وَأَغْنِنِي عَمَّا حَرَّمْتَ عَلَيَّ", "s": "رواه ابن أبي شيبة (٣٠٠٠٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ أَنْعِشْنِي، وَاجْبُرْنِي", "s": "رواه ابن السني في عمل اليوم والليلة (١١٦)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهمَّ بارِكْ لي في تجارتي", "s": "رواه ابن عساكر في تاريخ دمشق (٥٨١٢)، المطالب العالية (٤٠٤٤)، قال ابن حجر: إسناده حسن على شرط أبي داود", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهُمَّ وَسِّعِ لي فِي داري، وَبارِكْ لي في رِزْقِي", "s": "رواه النسائي (٩٩٠٨)، صحّح النووي إسناده", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d18", "name": "الخير العام", "cards": [{"t": "dua", "bg": "teal", "x": "اللهمَّ ﴿۞وَٱكۡتُبۡ لَنَا فِي هَٰذِهِ ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ إِنَّا هُدۡنَآ إِلَيۡكَۚ﴾", "s": "سورة الأعراف: ١٥٦", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهمَّ إنِّي أسألُك من الخيرِ كلِّه، عاجلِه وآجلِه، ما علِمتُ منه وما لم أعلمُ، وأعوذُ بك من الشرِّ كلِّه، عاجلِه وآجلِه، ما علِمتُ منه وما لم أعلمُ، اللهمَّ إنِّي أسألُك من خيرِ ما سألَك به عبدُك ونبيُّك، وأعوذُ بك من شرِّ ما عاذ به عبدُك ونبيُّك", "s": "رواه ابن ماجه (٣٨٤٦)، وأحمد (٢٥١٨٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهُمَّ إِنِّي أَسألُك مِن الخَير كُله عَاجِله وآجِله، مَا عَلمتُ مِنه ومَا لَم أَعلم، وأعوذُ بِك مِن الشَرِ كُلِهِ عَاجِله وآجِله مَا عَلمتُ مِنه ومَا لَم أَعلم، وأَسألُك الجَنةَ ومَا قَربَ إِليها مِن قَولٍ أَو عَملٍ، وأعوذُ بك مِن النَّار، ومَا قَربَ إِليها مِن قَول أَوْ عَملٍ، وأَسألُك مِمَا سَألَك بِه مُحمدٌ، وأَعوذُ بِك مِمَا تَعوذَ مِنه مُحمدٌ، ومَا قَضيتَ لِي مِن قَضاءٍ فَاجعل عَاقِبتَه رَشداً", "s": "رواه البخاري في الأدب المفرد (٦٣٩)، صحّحه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِيشَةً نَقِيَّةً، وَمِيتَةً سَوِيَّةً، وَمَرَدًّا غَيْرَ مُخْزٍ وَلَا فَاضِحٍ", "s": "رواه الحاكم (١٩٨٦)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ فِعْلَ الخَيْرَاتِ، وَتَرْكَ الْمُنْكَرَاتِ، وَحُبَّ الْمَسَاكِينِ", "s": "رواه الترمذي (٣٢٣٣)، وأحمد (٣٤٨٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهمَّ إنِّي أسأَلُكَ عِلمًا نافعًا، ورزقًا طيِّبًا، وعمَلًا مُتقبَّلًا", "s": "رواه النسائي (٩٩٣٠)، وابن ماجه (٩٢٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهمَّ إني أسألُك موجباتِ رحمتِك، وعزائمَ مغفرتِك، والغنيمةَ من كلِّ برٍّ، والسلامةَ من كلِّ إثمٍ، اللهمَّ لا تدعْ لنا ذنبًا إلا غفرتَه، ولا همًّا إلا فرجته، ولا دَينًا إلا قضيتَه، ولا حاجةً من حوائجِ الدنيا والآخرةِ إلا قضيتَها، برحمتِك يا أرحمَ الراحمينَ", "s": "رواه الطبراني في المعجم الأوسط (٣٣٩٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهُمَّ إِنِّي أَسْأَلُكَ فَوَاتِحَ الْخَيْرِ وَخَوَاتِمَهُ، وَجَوَامِعَهُ، وَأَوَّلَهُ وَآخِرَهُ، وَظَاهِرَهُ وَبَاطِنَهُ", "s": "رواه الطبراني في المعجم الكبير (٧١٧)، والحاكم (١٩١١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ أَنْ تَرْفَعَ ذِكْرِي، وَتَضَعَ وِزْرِي، وَتُصْلِحَ أَمْرِي، وَتُطَهِّرَ قَلْبِي، وَتَحفَظَ فَرْجِي، وَتَنُّورَ لِي قَلْبِي، وَتَغْفِرَ ذَنْبِي", "s": "رواه الطبراني في المعجم الأوسط (٦٢١٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَسْأَلَةِ، وَخَيْرَ الدُّعَاءِ، وَخَيْرَ النَّجَاحِ، وَخَيْرَ الْعَمَلِ، وَخَيْرَ الثَّوَابِ، وَخَيْرَ الْحَيَاةِ، وَخَيْرَ الْمَمَاتِ", "s": "رواه الحاكم (١٩١١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهمَّ إنِّي أسألُك أن تُبارِكَ لي في نفسي، وفي سمعي، وفي بصَري، وفي رُوحي، وفي خَلْقي، وفي خليقتي، وأهلي، وفي محياي، وفي مماتي، اللهمَّ وثقِّلْ حسناتي", "s": "الهيثمي في مجمع الزوائد (١٧٣٨٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ مَا آتِي، وَخَيْرَ مَا أَفْعَلُ، وَخَيْرَ مَا أَعْمَلُ، وَخَيْرَ مَا بَطَنَ، وَخَيْرَ مَا ظَهَرَ", "s": "رواه الحاكم (١٩١١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْأَمْنَ، وَالْإِيمَانَ، وَالصَّبْرَ، وَالشُّكْرَ، وَالْغِنَى، وَالْعَفَافَ", "s": "رواه ابن أبي شيبة (٢٩١٩٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَجْأَةِ الْخَيْرِ، وَأَعُوذُ بِكَ مِنْ فَجْأَةِ الشَّرِّ", "s": "رواه أبو يعلى في مسنده (٣٣٧١)، وابن السني في عمل اليوم والليلة (٣٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهمَّ إني أسألك الْعَفْوَ، وَالْعَافِيَةَ، وَالْيَقِينَ، فِي الآخِرَةِ وَالأُولَى", "s": "رواه الترمذي (٣٥٥٨)، والنسائي (١٠٧١٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ كُلِّ خَيْرٍ خَزَائِنُهُ بِيَدِكَ، وَأَعُوذُ بِكَ مِنْ كُلِّ شَرٍّ خَزَائِنُهُ بِيَدِكَ", "s": "رواه الطبراني في الدعاء (١٤٤٥)، وابن حبان (٩٣٤)", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d19", "name": "النصر على الأعداء", "cards": [{"t": "dua", "bg": "gold", "x": "﴿رَبَّنَآ أَفۡرِغۡ عَلَيۡنَا صَبۡرٗا وَثَبِّتۡ أَقۡدَامَنَا وَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ﴾", "s": "سورة البقرة: ٢٥٠", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "﴿أَنتَ مَوۡلَىٰنَا فَٱنصُرۡنَا عَلَى ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ﴾", "s": "سورة البقرة: ٢٨٦", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "﴿رَبَّنَا لَا تَجۡعَلۡنَا فِتۡنَةٗ لِّلۡقَوۡمِ ٱلظَّـٰلِمِينَ وَنَجِّنَا بِرَحۡمَتِكَ مِنَ ٱلۡقَوۡمِ ٱلۡكَٰفِرِينَ﴾", "s": "سورة يونس: ٨٥-٨٦", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "﴿رَبِّ ٱنصُرۡنِي عَلَى ٱلۡقَوۡمِ ٱلۡمُفۡسِدِينَ﴾", "s": "سورة العنكبوت: ٣٠", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ إنِّي أجعَلُكَ في نُحورِهم، وأعوذُ بك مِن شُرورِهم", "s": "رواه أبو داود (١٥٣٧)، والنسائي (٨٦٣١)، صحّح إسناده العراقي", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ أَنْتَ عَضُدِي وَنَصِيرِي، بِكَ أَحُولُ، وَبِكَ أَصُولُ، وَبِكَ أُقَاتِلُ", "s": "رواه أبو داود (٢٦٣٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "حَسْبُنَا اللهُ وَنِعْمَ الوَكِيلُ", "s": "رواه البخاري (٤٥٦٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ، وَرَبَّ الْعَرْشِ الْعَظِيمِ، كُنْ لِي جَارًا مِنْ فُلَانِ بْنِ فُلَانٍ، وَأَحْزَابِهِ مِنْ خَلَائِقِكَ؛ أَنْ يَفْرُطَ عَلَيَّ أَحَدٌ مِنْهُمْ، أَوْ يَطْغَى، عَزَّ جَارُكَ، وَجَلَّ ثَنَاؤُكَ، وَلَا إِلَهَ إِلَّا أَنْتَ", "s": "رواه البخاري في الأدب المفرد (٧٠٧)، صحّحه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهُ أَكْبَرُ، اللهُ أَعَزُّ مِنْ خَلْقِهِ جَمِيعًا، اللهُ أَعَزُّ مِمَّا أَخَافُ وَأَحْذَرُ، وَأَعُوذُ بِاللهِ الَّذِي لا إِلَهَ إِلَّا هُوَ، الْمُمْسِكُ السَّمَاوَاتِ السَّبْعَ أَنْ يَقَعْنَ عَلَى الْأَرْضِ إِلَّا بِإِذْنِهِ؛ مِنْ شَرِّ عَبْدِكَ فُلَانٍ وَجُنُودِهِ وَأَتْبَاعِهِ وَأَشْيَاعِهِ مِنَ الْجِنِّ وَالْإِنْسِ، اللَّهُمَّ كُنْ لِي جَارًا مِنْ شَرِّهِمْ، جَلَّ ثَنَاؤُكَ، وَعَزَّ جَارُكَ، وَتَبَارَكَ اسْمُكَ، وَلَا إِلَهَ غَيْرُكَ", "s": "رواه البخاري في الأدب المفرد (٧٠٨)، صحّحه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ اكْفِنِيهِمْ بِمَا شِئْتَ", "s": "رواه مسلم (٣٠٠٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ مُنْزِلَ الكِتَابِ، سَرِيعَ الحِسَابِ، اهْزِمِ الأَحْزَابَ، اللَّهُمَّ اهْزِمْهُمْ وَزَلْزِلْهُمْ", "s": "رواه البخاري (٤١١٥)، ومسلم (١٧٤٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ قَاتِلِ الْكَفَرَةَ الَّذِينَ يُكَذِّبُونَ رُسُلَكَ، وَيَصُدُّونَ عَنْ سَبِيلِكَ، وَاجْعَلْ عَلَيْهِمْ رِجْزَكَ وَعَذَابَكَ، اللَّهُمَّ قَاتِلِ الْكَفَرَةَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَهَ الْحَقِّ", "s": "رواه أحمد (١٥٤٩٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهمَّ انصر المستضعفين من المسلمين، اللَّهمَّ إنَّهم حُفاةٌ فاحملْهم، اللَّهمَّ إنَّهم عُراةٌ فاكسُهم، اللَّهمَّ إنَّهم جياعٌ فأشبعهم", "s": "رواه أبو داود (٢٧٤٧)، حسّنه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللهمَّ انصُرْني على مَن ظلمني، وأَرِني فيه ثَأْرِي، وأَقِرَّ بذلك عَيْنِي", "s": "رواه الطبراني في المعجم الأوسط (٥٩٨٢)", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d20", "name": "التعوّذ من الشرور", "cards": [{"t": "dua", "bg": "teal", "x": "﴿رَّبِّ أَعُوذُ بِكَ مِنۡ هَمَزَٰتِ ٱلشَّيَٰطِينِ وَأَعُوذُ بِكَ رَبِّ أَن يَحۡضُرُونِ﴾", "s": "سورة المؤمنون: ٩٧-٩٨", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "أَعُوذُ باللهِ السَّمِيعِ العَلِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ؛ مِنْ هَمْزِهِ وَنَفْخِهِ وَنَفْثِهِ", "s": "رواه أبو داود (٧٧٥)، والترمذي (٢٤٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّةِ، مِنْ غَضَبِهِ، وَعِقَابِهِ، وَشَرِّ عِبَادِهِ، وَمِنْ هَمَزَاتِ الشَّيَاطِينِ، وَأَنْ يَحْضُرُونِ", "s": "رواه الترمذي (٣٥٢٨)، وأحمد (٦٦٩٦)، قال أحمد شاكر: إسناده صحيح", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "أَعُوذُ بكَلِمَاتِ اللهِ التَّامَّةِ، مِن كُلِّ شيطَانٍ وهَامَّةٍ، ومِنْ كُلِّ عَيْنٍ لامَّةٍ", "s": "رواه البخاري (٣٣٧١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَدَمِ، وَأَعُوذُ بِكَ مِنَ التَّرَدِّي، وَأَعُوذُ بِكَ مِنَ الْغَمِّ، وَالْغَرَقِ، وَالْحَرَقِ، وَالْهَرَمِ", "s": "رواه أبو داود (١٥٥٢)، والنسائي (٥٥٣١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ، وَالْكَسَلِ، وَالْجُبْنِ، وَالْبُخْلِ، وَالْهَرَمِ، وَعَذَابِ الْقَبْرِ", "s": "رواه مسلم (٢٧٢٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهمَّ إنِّي أعوذُ بك مِن عِلم لا يَنفَعُ، وقلبٍ لا يَخشَعُ، ودُعاءٍ لا يُسمَعُ، ونفْسٍ لا تَشبَعُ، اللَّهمَّ إنِّي أعوذُ بك مِن هؤلاء الأربَعِ", "s": "رواه النسائي (٥٤٧٠)، وأحمد (١٤٠٢٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهمَّ إنِّي أعوذُ بك مِن شرِّ ما أعطَيتَنا، ومِن شرِّ ما مَنعتَنا", "s": "رواه البزار (٣٧٢٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ", "s": "رواه أبو داود (٥٠٩٤)، والنسائي (٥٤٨٦)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهم إنِّي أعوذُ بك منَ المأثمِ والمغرمِ", "s": "رواه البخاري (٨٣٢)، ومسلم (٥٨٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهمَّ إني أعوذُ بكَ مِنْ جارِ السُّوءِ، ومِنْ زوجٍ تشيِّبني قبلَ المشيب، ومِنْ ولدٍ يكونُ عليّ رَبًّا، ومن مال يكونُ عليّ عذابًا، ومن خليلٍ ماكر", "s": "رواه الطبراني في الدعاء (١٣٣٩)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالْفَقْرِ، وَعَذَابِ الْقَبْرِ", "s": "رواه النسائي (١٣٤٧)، وأحمد (٢٠٣٩٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الشِّقَاقِ، وَالنِّفَاقِ، وَسُوءِ الْأَخْلَاقِ", "s": "رواه أبو داود (١٥٤٦)، والنسائي (٥٤٧١)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ", "s": "رواه البخاري (١٣٧٧)، ومسلم (٥٩٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُوعِ، فَإِنَّهُ بِئْسَ الضَّجِيعُ، وَأَعُوذُ بِكَ مِنَ الْخِيَانَةِ، فَإِنَّهَا بِئْسَتِ الْبِطَانَةُ", "s": "رواه أبو داود (١٥٤٧)، والنسائي (٥٤٦٨)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، وَوَسْوَسَةِ الصَّدْرِ، وَشَتَاتِ الْأَمْرِ", "s": "رواه الترمذي (٣٥٢٠)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ، الَّتِي لَا يُجَاوِزُهُنَّ بَرٌّ وَلَا فَاجِرٌ؛ مِنْ شَرِّ مَا خَلَقَ وَذَرَأَ وَبَرَأَ، وَمِنْ شَرِّ مَا يَنْزِلُ مِنَ السَّمَاءِ، وَمِنْ شَرِّ مَا يَعْرُجُ فِيهَا، وَمِنْ شَرِّ مَا ذَرَأَ فِي الْأَرْضِ، وَمِنْ شَرِّ مَا يَخْرُجُ مِنْهَا، وَمِنْ شَرِّ فِتَنِ اللَّيْلِ وَالنَّهَارِ، وَمِنْ شَرِّ كُلِّ طَارِقٍ إِلَّا طَارِقًا يَطْرُقُ بِخَيْرٍ، يَا رَحْمَنُ", "s": "رواه أحمد (١٥٤٦١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لا أَعْلَمُ", "s": "رواه أبو يعلى (٥٨)، والبخاري في الأدب المفرد (٧١٦)، صحّحه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللهمَّ أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ", "s": "رواه مسلم (٢٧١٣)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللَّهُمَّ إنِّي أعوذُ بعزَّتِكَ، لا إلهَ إلَّا أنتَ؛ ألَّا تُضلَّنِي", "s": "رواه مسلم (٢٧١٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللهمَّ إني أعوذُ بك من يومِ السُّوءِ، ومن ليلةِ السُّوءِ، ومن ساعةِ السُّوءِ، ومن صاحِبِ السُّوءِ، ومن جارِ السُّوءِ في دارِ المُقَامَةِ", "s": "رواه الطبراني في المعجم الكبير (٨١٠)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهمَّ إني أعوذُ بك من الْفِتَنِ؛ مَا ظَهَرَ مِنْهَا وَمَا بَطَنَ", "s": "مستفاد من حديث مسلم (٢٨٦٧)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَأَسْأَلُكَ أَنْ تَعْزِمَ لِي عَلَى رُشْدِ أَمْرِي", "s": "رواه ابن أبي شيبة (٢٩٩٦٤)، والطحاوي في شرح مشكل الآثار (٢٥٢٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهُمَّ قِنِي مِنَ الْفِتْنَةِ بِمَا وَقَيْتَ بِهِ الصَّالِحِينَ مِنْ عِبَادِكَ", "s": "رواه الحاكم (٥٥٣٤)", "from": "من كتاب «من يدعوني؟»"}]}, {"id": "d21", "name": "دعوات عامة", "cards": [{"t": "dua", "bg": "teal", "x": "﴿رَبَّنَا تَقَبَّلۡ مِنَّآۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلۡعَلِيمُ﴾", "s": "سورة البقرة: ١٢٧", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "﴿رَّبِّ أَدۡخِلۡنِي مُدۡخَلَ صِدۡقٖ وَأَخۡرِجۡنِي مُخۡرَجَ صِدۡقٖ وَٱجۡعَل لِّي مِن لَّدُنكَ سُلۡطَٰنٗا نَّصِيرٗا﴾", "s": "سورة الإسراء: ٨٠", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "﴿رَبِّ هَبۡ لِي حُكۡمٗا وَأَلۡحِقۡنِي بِٱلصَّـٰلِحِينَ وَٱجۡعَل لِّي لِسَانَ صِدۡقٖ فِي ٱلۡأٓخِرِينَ وَٱجۡعَلۡنِي مِن وَرَثَةِ جَنَّةِ ٱلنَّعِيمِ وَٱغۡفِرۡ لِأَبِيٓ إِنَّهُۥ كَانَ مِنَ ٱلضَّآلِّينَ وَلَا تُخۡزِنِي يَوۡمَ يُبۡعَثُونَ﴾", "s": "سورة الشعراء: ٨٣-٨٧", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "﴿رَبَّنَآ ءَامَنَّا فَٱكۡتُبۡنَا مَعَ ٱلشَّـٰهِدِينَ﴾", "s": "سورة المائدة: ٨٣", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "﴿رَبَّنَآ ءَاتِنَا مِن لَّدُنكَ رَحۡمَةٗ وَهَيِّئۡ لَنَا مِنۡ أَمۡرِنَا رَشَدٗا﴾", "s": "سورة الكهف: ١٠", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "﴿رَبِّ فَلَا تَجۡعَلۡنِي فِي ٱلۡقَوۡمِ ٱلظَّـٰلِمِينَ﴾", "s": "سورة المؤمنون: ٩٤", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "﴿رَبَّنَا لَا تَجۡعَلۡنَا فِتۡنَةٗ لِّلَّذِينَ كَفَرُواْ وَٱغۡفِرۡ لَنَا رَبَّنَآۖ إِنَّكَ أَنتَ ٱلۡعَزِيزُ ٱلۡحَكِيمُ﴾", "s": "سورة الممتحنة: ٥", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهمَّ ﴿وَٱجۡعَل لَّنَا مِن لَّدُنكَ وَلِيّٗا وَٱجۡعَل لَّنَا مِن لَّدُنكَ نَصِيرًا﴾", "s": "سورة النساء: ٧٥", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ أَوْزِعْنِي أَنْ أُوَفِّيَ بِعَهْدِكَ الَّذِي عَاهَدْتَنِي عَلَيْهِ، اللَّهُمَّ اجْعَلْنِي مِنْ أَئِمَّةِ الْمُتَّقِينَ وَاجْعَلْنِي مِنْ وَرَثَةِ جَنَّةِ النَّعِيمِ، وَاغْفِرْ لِي خَطِيئَتِي يَوْمَ الدِّينِ", "s": "رواه ابن أبي شيبة (٢٩٨٦١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهمَّ إنِّي أسأَلُكَ من صالِحِ ما تُؤتِي الناسَ، من المالِ، والأَهلِ، والوَلَدِ غيرِ الضَّالِّ ولا المُضِلِّ", "s": "رواه الترمذي (٣٥٨٦)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللهم اجعَلْنِي أَخْشَاكَ حتى كأني أراكَ، وأَسْعِدْنِي بتَقْواكَ، ولا تُشْقِنِي بمعصيتِك، وخِرْ لي في قضائِك، وبارِكْ لي في قَدَرِكَ؛ حتى لا أُحِبَّ تعجيلَ ما أَخَّرْتَ، ولا تأخيرَ ما عَجَّلْتَ، واجعلْ غِنَايَ في نفسي", "s": "رواه الطبراني في الأوسط (٥٩٨٢)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهمَّ إنَّكَ تعلَمُ سَريرتي وعلانيتي فاقبَلْ معذِرتي، وتعلَمُ حاجتي فأعطِني سُؤْلي، وتعلَمُ ما في نَفْسي فاغفِرْ لي ذَنْبي", "s": "رواه الطبراني في المعجم الأوسط (٥٩٧٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهمَّ ابسُطْ علَينا مِن بركاتِك، ورَحمتِك، وفضلِكَ، ورِزقِك", "s": "رواه البزار (٣٧٢٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهمَّ بَارِكْ لَنَا فِي أَسْمَاعِنَا، وَأَبْصَارِنَا، وَأَزْوَاجِنَا، وَذُرِّيَّاتِنَا، وَمَعَايِشِنَا، وَتُبْ عَلَيْنَا، إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ، اللَّهُمَّ اجْعَلْنَا شَاكِرِينَ لِنِعَمِكَ مُثْنِينَ بِهَا، قَابِلِيهَا", "s": "رواه أبو داود (٩٦٩)، والطبراني في المعجم الأوسط (١٠٤٢٦)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ أَحْسِنْ عَاقِبَتَنَا فِي الْأُمُورِ كُلِّهَا، وَأَجِرْنَا مِنْ خِزْيِ الدُّنْيَا وَعَذَابِ الْآخِرَةِ", "s": "رواه أحمد (١٧٦٦٥)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللهمَّ أطل حياتي، واغفر ذنبي", "s": "رواه البخاري في الأدب المفرد (٦٥٣)، وأبو يعلى (٤٢٣٦)، صحّح إسناده ابن حجر", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ احْفَظْنِي بِالْإِسْلَامِ قَائِمًا، وَاحْفَظْنِي بِالْإِسْلَامِ قَاعِدًا، وَاحْفَظْنِي بِالْإِسْلَامِ رَاقِدًا، وَلَا تُشْمِتْ بِي عَدُوًّا حَاسِدًا", "s": "رواه الطبراني في الدعاء (١٤٤٥)، وابن حبان (٩٣٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "rose", "x": "اللَّهمَّ زِدنا ولا تَنقُصنا، وأَكْرِمنا ولا تُهِنَّا، وأعطِنا ولا تحرِمنا، وآثرِنا ولا تؤثِرْ علَينا، وأرضِنا وارضَ عنَّا", "s": "رواه الترمذي (٣١٧٣)، ضعّفه الألباني", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "teal", "x": "اللَّهُمَّ يَسِّرْ لي جَلِيسًا صَالِحًا", "s": "رواه البخاري (٦٢٧٨)، ومسلم (٨٢٤)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "night", "x": "اللهمَّ حبِّبْنِي إلى عبادك المؤمنين، وحبِّبْ إليَّ المؤمنين", "s": "مستفاد من حديث مسلم (٢٤٩١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "plum", "x": "اللَّهُمَّ ثَبِّتْنِي، واجْعَلْنِي هَادِيًا مَهْدِيًّا", "s": "مستفاد من حديث البخاري (٣٠٣٥)، ومسلم (٢٤٧٦)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "green", "x": "اللَّهُمَّ هَبْ لِي نَفْسًا مُطْمَئِنَّةً إِلَيْكَ", "s": "مدارج السالكين، ابن القيم (٢/ ٤٨١)", "from": "من كتاب «من يدعوني؟»"}, {"t": "dua", "bg": "gold", "x": "اللَّهُمَّ أَعِزَّنِي بِطَاعَتِكَ، وَلَا تُذِلَّنِي بِمَعْصِيَتِكَ", "s": "الداء والدواء، ابن القيم (٥٩)", "from": "من كتاب «من يدعوني؟»"}]}];
T.forEach(t=>{if(!b.titles.some(x=>x.id===t.id))b.titles.push(t)});
/* الآية وحدها: بلا علامتي «» حولها (﴿﴾ تكفي) */
const _d=window.duaHTML;if(_d)window.duaHTML=function(c){const h=_d.apply(this,arguments),x=String(c&&c.x||"").trim();if(typeof h!=="string"||!/^﴿/.test(x)||!/﴾$/.test(x))return h;return h.replace(/(<span class="duw">)«/,"$1").replace(/»(<\/span><\/p>)/,"$1")};
})();

;
/* ==== js/feat/132-b1-design.js ==== */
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

;
/* ==== js/feat/133-learn-fresh.js ==== */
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

;
/* ==== js/feat/134-b1-looks.js ==== */
/* «كأنّك معه ﷺ»: شكل «فسيفساء» (css/133-b1-looks.css) فوق ترتيب css/131-b1-design.css */
document.documentElement.dataset.b1v='mosaic';

;
/* ==== js/feat/138-b1-read.js ==== */
/* «كأنّك معه ﷺ» (b1): بعد fitAll نرجّع الخطّ لحجمه (بلا تصغير ولا zoom)؛ الكلام الطويل تمرّره البطاقة (css/137-b1-read.css). */
(function(){const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);try{if(document.documentElement.dataset.bk==='b1')document.querySelectorAll('#feed .sl:not([data-i="end"])').forEach(sl=>{const inn=sl.querySelector('.in');if(inn)inn.style.zoom='';sl.querySelectorAll('.tale,.lines,.stx').forEach(e=>{e.style.fontSize='';e.style.lineHeight=''})})}catch(e){}return r}})();

;
/* ==== js/feat/140-zk-align.js ==== */
/*ZK-ALIGN*/(function(){
/* محاذاة نصّ الذكر: ضبطٌ (justify) حين تمتلئ الأسطر، ووسطٌ حين يترك الضبط فراغاتٍ واسعة بين الكلمات */
const MAX=.6;/* أوسع فراغ زائد مقبول بين كلمتين، بنسبة حجم الخطّ */
function gap(zxi){const cs=getComputedStyle(zxi),fs=parseFloat(cs.fontSize)||16;
 const W=zxi.getBoundingClientRect().width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);if(!(W>0))return -1;
 const sa=zxi.style.textAlign,sl=zxi.style.textAlignLast;zxi.style.textAlign='right';zxi.style.textAlignLast='right';
 const L=[];try{const tw=document.createTreeWalker(zxi,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest('.zbs')?2:1});let n;
  while(n=tw.nextNode()){const re=/\S+/g;let m;while(m=re.exec(n.data)){const rg=document.createRange();rg.setStart(n,m.index);rg.setEnd(n,m.index+m[0].length);
   for(const x of rg.getClientRects()){if(!(x.width>0))continue;const cy=x.top+x.height/2;let l=L.find(l=>Math.abs(l.cy-cy)<fs*.55);if(!l){l={cy,a:x.left,z:x.right,n:0};L.push(l)}l.a=Math.min(l.a,x.left);l.z=Math.max(l.z,x.right);l.n++}}}}
 finally{zxi.style.textAlign=sa;zxi.style.textAlignLast=sl}
 L.sort((a,b)=>a.cy-b.cy);let g=0;for(let i=0;i<L.length-1;i++){const l=L[i];if(l.n>1)g=Math.max(g,(W-(l.z-l.a))/(l.n-1)/fs)}return g}
function all(){if(!document.documentElement.hasAttribute('data-zt'))return;
 document.querySelectorAll('#feed .sl[data-t="zk"] .zx').forEach(zx=>{const zxi=zx.querySelector(':scope>.zxi');if(!zxi)return;const g=gap(zxi);if(g<0)return;zx.classList.toggle('zta',g>MAX)})}
const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);try{all()}catch(e){}return r};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{try{all()}catch(e){}});
})();

;
/* ==== js/feat/141-b2-looks.js ==== */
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

;
/* ==== js/feat/147-saa-map.js ==== */
/* «إلّا ما سعى» (b14): شكل «خريطة السعي». صفحة الحقيبة دربٌ واحد فيه ثماني محطّات فوق خطوط تضاريس؛
   وداخل المحطّة دربٌ صغير فوق البطاقات يتقدّم معك. ما قطعتَه خطٌّ متّصل، وما بقي منقّط. */
(()=>{const D=document.documentElement,INK='#1D2B33',MUT='#6B7C83',ACC='#A03A1C';
const is=i=>{const b=BAGS[i];return b&&b.id==='b14'};
/* خطّ تضاريس: دائرة مشوّهة بنعومة */
const ring=(cx,cy,r,s)=>{let d='';for(let i=0;i<60;i++){const a=i/60*Math.PI*2,k=r*(1+.13*Math.sin(2*a+s)+.07*Math.sin(3*a+2*s)+.03*Math.sin(5*a+s));d+=(i?'L':'M')+(cx+k*Math.cos(a)).toFixed(1)+' '+(cy+k*Math.sin(a)).toFixed(1)}return d+'Z'};
const hill=(cx,cy,n,s,r0=24,st=26)=>{let o='';for(let i=0;i<n;i++)o+=`<path d="${ring(cx,cy,r0+i*st,s+i*.09)}"${i%4===3?' stroke-width="2"':''}/>`;return o};
const svg=(w,h,inn,cl)=>`<svg class="${cl}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#C2CECB" stroke-width="1">${inn}</g></svg>`;
const PIN=`<svg viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#B9C7C4" stroke-width="1.2">${hill(195,170,10,1.1,44,24)}</g><path d="M195 170C150 190 120 168 84 196S30 262-20 250" fill="none" stroke="${MUT}" stroke-width="2.4" stroke-dasharray=".1 8" stroke-linecap="round"/><circle cx="195" cy="170" r="24" fill="#E6EBE9" stroke="${ACC}" stroke-width="2"/><circle cx="195" cy="170" r="13" fill="${ACC}"/></svg>`;
const clear=()=>document.querySelectorAll('.smtr').forEach(x=>x.remove());
const off=()=>{if(D.dataset.bk==='b14')delete D.dataset.bk;clear()};
/* صفحة الحقيبة: الدرب يمرّ بمراكز الأرقام فعلًا، فيُعاد رسمه إن تغيّر حجم الشاشة */
function route(){const s=document.querySelector('#app>section.smap');if(!s)return;const N=[...s.querySelectorAll('.ti .n')];if(!N.length)return;
 let v=s.querySelector('.smrt');if(!v){v=document.createElementNS('http://www.w3.org/2000/svg','svg');v.setAttribute('class','smrt');v.setAttribute('aria-hidden','true');s.prepend(v)}
 const o=s.getBoundingClientRect(),P=N.map(n=>{const r=n.getBoundingClientRect();return[r.left-o.left+r.width/2,r.top-o.top+r.height/2,n.parentElement.classList.contains('dn')]});
 v.innerHTML=P.slice(1).map((p,i)=>{const a=P[i],m=(a[1]+p[1])/2;return `<path d="M${a[0]} ${a[1]}C${a[0]} ${m} ${p[0]} ${m} ${p[0]} ${p[1]}" class="${a[2]?'on':''}"/>`}).join('')}
const _b=bag;bag=function(i){if(is(i)){clear();D.dataset.bk='b14'}else off();const r=_b.apply(this,arguments);
 if(is(i)){const s=document.querySelector('#app>section.scr.open');if(s&&!s.classList.contains('smap')){s.classList.add('smap');
  s.insertAdjacentHTML('afterbegin',svg(390,1100,hill(40,560,8,.6)+hill(330,980,7,2.4)+hill(350,60,6,4),'smbg'));
  const sub=s.querySelector('.sub');if(sub)sub.innerHTML='<span class="qa">﴿وَأَن لَّيۡسَ لِلۡإِنسَٰنِ إِلَّا مَا سَعَىٰ﴾</span><small>النجم: ٣٩</small>';
  const h=s.querySelector('.lvh2');if(h)h.innerHTML=h.innerHTML.replace('مستويات اجتزتَها','محطّات قطعتَها');
  const T=BAGS[i].titles;s.querySelectorAll('.ti').forEach((t,j)=>{if(lvStars(T[j])>=1)t.classList.add('dn');const p=t.querySelector('p');if(p&&t.classList.contains('cu'))p.textContent='أنت هنا'});
  route();setTimeout(route,80);setTimeout(route,600);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(route)}}
 return r};
addEventListener('resize',()=>{clearTimeout(route.t);route.t=setTimeout(route,120)});
const _h=home;home=function(){off();return _h.apply(this,arguments)};
/* داخل المحطّة */
const _r=run;run=function(t,o){const ok=o&&o.bi!=null&&is(o.bi);if(ok){clear();D.dataset.bk='b14'}else off();const r=_r.apply(this,arguments);
 if(ok){const T=BAGS[o.bi].titles,k=T.indexOf(t),f=document.getElementById('feed'),S=f?[...f.querySelectorAll('.sl')]:[];
  S.forEach((s,j)=>{const b=s.querySelector('.bgx');if(b)b.innerHTML=s.dataset.t==='reel'?'':svg(390,844,j%2?hill(20,760,8,2.4+j*.3):hill(370,90,8,.7+j*.3),'smbg');const c=s.querySelector('.rsc');if(c)c.innerHTML=PIN});
  const ttl=document.querySelector('.top .ttl');if(ttl&&k>=0)ttl.dataset.step=`المحطّة ${ar(k+1)} من ${ar(T.length)}`;
  /* الدرب الصغير: نقطة لكلّ بطاقة */
  const n=S.length,W=300,x=j=>W-10-(W-20)*(n>1?j/(n-1):0),y=j=>j%2?7:15;
  const seg=j=>{const m=(x(j)+x(j+1))/2;return `<path data-j="${j}" d="M${x(j)} ${y(j)}C${m} ${y(j)} ${m} ${y(j+1)} ${x(j+1)} ${y(j+1)}"/>`};
  const e=document.createElement('div');e.className='smtr';e.setAttribute('aria-hidden','true');
  e.innerHTML=`<svg viewBox="0 0 ${W} 22">${S.slice(1).map((_,j)=>seg(j)).join('')}${S.map((_,j)=>`<circle data-c="${j}" cx="${x(j)}" cy="${y(j)}" r="3"/>`).join('')}<circle class="me" r="5.5" cx="${x(0)}" cy="${y(0)}"/></svg>`;document.body.appendChild(e);
  let last=-1;const up=()=>{const c=Math.min(n-1,Math.round(f.scrollTop/Math.max(1,f.clientHeight)));if(c===last)return;last=c;e.classList.toggle('dk',!!S[c]&&S[c].dataset.t==='reel');
   e.querySelectorAll('path').forEach((p,j)=>p.classList.toggle('on',j<c));e.querySelectorAll('[data-c]').forEach((p,j)=>p.classList.toggle('on',j<c));const m=e.querySelector('.me');m.setAttribute('cx',x(c));m.setAttribute('cy',y(c))};
  if(f){f.addEventListener('scroll',up,{passive:true});up()}}
 return r};
const _e=end;end=function(){const r=_e.apply(this,arguments);if(D.dataset.bk==='b14'){const k=document.querySelector('#endin .lvk');if(k)k.textContent=k.textContent.replace('المستوى','المحطّة')}return r};
const mo=new MutationObserver(()=>{const a=document.getElementById('app');if(a&&!a.querySelector('#feed'))clear()});
const st=()=>{const a=document.getElementById('app');if(a)mo.observe(a,{childList:true})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',st);else st();
})();

;
/* ==== js/data/152-tashkeel.js ==== */
/* تشكيل الكلمات: محرّكٌ واحد + نصوص «إلّا ما سعى» (b14). القاعدة (طلب صاحب التطبيق ٢٣-١٢):
   ١) تشكيلٌ كامل: الآيات والأحاديث فقط (hd، وكلمات بطاقات الترتيب bw).
   ٢) حركةٌ أو حركتان: كلمةٌ قد تُقرأ خطأً (keep: تُترك كما كُتبت).
   ٣) بلا حركات، والشدّة تبقى: المواقف والأسئلة والأزرار والعناوين.
   add: حركةٌ تُضاف لكلمةٍ كانت بلا حركات · all: الأحاديث بين «» تُشكَّل في السؤال وأسطر الخلاصة أيضًا.
   bw: كلمات الترتيب بمسافة، أو بـ | إذا كانت القطعة أكثر من كلمة.
   qs: حقيبة التجويد: ما بين «» وكلمات التصنيف وحروف tjl أمثلةٌ تبقى كما كُتبت.
   حقيبةٌ جديدة: hqTashkeel('bN',{hd:[…],bw:[…],keep:[…]}) */
function hqTashkeel(id,o){const b=BAGS.find(x=>x.id===id);if(!b)return;
 const bare=s=>s.replace(/[\u064B-\u0652]/g,''),EDGE=/^[«…\s]+|[»….!؟\s]+$/g,key=s=>bare(s).replace(EDGE,'');
 const M=new Map((o.hd||[]).map(h=>[key(h),h.replace(EDGE,'')])),MW=new Map((o.bw||[]).map(h=>[bare(h.replace(/\|/g,' ')),h.split(/\|/.test(h)?'|':' ')])),K=new Set(o.keep||[]),AD=o.add||{},TK=new Set(o.titleKeep||[]);
 /* ما بين ﴿﴾ آيةٌ: لا يُمسّ أبدًا */
 const PR=o.qs?/(﴿[^﴾]*﴾|<b class="tjl">.*?<\/b>|«[^«»]*»)/:/(﴿[^﴾]*﴾)/,light=(s,tl)=>s.split(PR).map(p=>p[0]==='﴿'||o.qs&&(p[0]==='«'||p.startsWith('<b class="tjl">'))?p:p.replace(/[\u0621-\u0652]+/g,w=>{if((tl?TK:K).has(w))return w;w=w.replace(/[\u064B-\u0650\u0652]/g,'');return !tl&&AD[w]||w})).join('');
 const full=s=>{const h=M.get(key(s));return h?(s.match(/^[«…\s]+/)||[''])[0]+h+(s.match(/[»….!؟\s]+$/)||[''])[0]:null};
 /* hd=1: الأحاديث بين «» تُشكَّل كاملةً؛ غيرها يُخفَّف. الآيات بين ﴿﴾ لا تُمسّ */
 const txt=(s,hd)=>s.split(/(﴿[^﴾]*﴾)/).map(p=>p[0]==='﴿'?p:!hd?light(p):p.split(/(«[^«»]*»)/).map(x=>x[0]==='«'&&full(x)||light(x)).join('')).join('');
 const line=l=>typeof l==='string'?txt(l,o.all):Array.isArray(l)?[txt(l[0],o.all),...l.slice(1)]:l.p?{...l,p:(l.g||[]).reduce((x,g)=>x.includes(g[0])?x:x.replace(light(g[0]),g[0]),txt(l.p))}:l.sm?{...l,sm:light(l.sm)}:l.q?{...l,q:full(l.q)||l.q,s:l.s&&light(l.s)}:l;
 const ttl=x=>/﴿/.test(x)?x:light(x,1);
 b.titles.forEach(t=>{t.name=ttl(t.name);(t.cards||[]).concat(t.more||[]).forEach(c=>{
  (c.t==='sum'?['k','h','n']:['k','h']).forEach(f=>{if(typeof c[f]==='string')c[f]=ttl(c[f])});
  ['q','u'].forEach(f=>{if(typeof c[f]==='string')c[f]=txt(c[f],o.all)});
  ['r','x'].forEach(f=>{if(typeof c[f]==='string')c[f]=full(c[f])||txt(c[f],1)});
  if(typeof c.s==='string')c.s=txt(c.s);
  if(Array.isArray(c.o)&&!c.qf)c.o=c.o.map(x=>txt(x));
  if(Array.isArray(c.p))c.p=c.p.map(p=>p.map(x=>txt(x)));
  if(Array.isArray(c.b))c.b=c.b.map(x=>light(x,1));
  if(Array.isArray(c.m))c.m=c.m.map(m=>[m[0],txt(m[1])]);
  if(Array.isArray(c.w)&&!o.qs){if(Array.isArray(c.w[0]))c.w=c.w.map(w=>[light(w[0]),w[1]]);else c.w=MW.get(c.w.map(bare).join(' '))||c.w}
  if(c.cw&&o.cw&&o.cw[bare(c.cw)])c.cw=o.cw[bare(c.cw)];
  if(Array.isArray(c.l))c.l=c.l.map(line);
  if(c.nodes)Object.values(c.nodes).forEach(n=>{if(n.x)n.x=n.x.map(x=>txt(x));if(n.c)n.c=n.c.map(a=>[txt(a[0]),a[1]]);if(n.h)n.h=txt(n.h,1);if(n.s)n.s=light(n.s)})})})}
hqTashkeel('b14',{
hd:['نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالفَرَاغُ',
'حَتَّى يُسْأَلَ عَنْ عُمُرِهِ فِيمَ أَفْنَاهُ، وَعَنْ عِلْمِهِ فِيمَ فَعَلَ، وَعَنْ مَالِهِ مِنْ أَيْنَ اكْتَسَبَهُ وَفِيمَ أَنْفَقَهُ، وَعَنْ جِسْمِهِ فِيمَ أَبْلَاهُ',
'فَإِذَا سَأَلْتُمُ اللهَ فَاسْأَلُوهُ الفِرْدَوْسَ، فَإِنَّهُ أَوْسَطُ الجَنَّةِ وَأَعْلَى الجَنَّةِ','وَيُبْغِضُ سَفْسَافَهَا','اعْقِلْهَا وَتَوَكَّلْ',
'فَمَا مَرَّ بِي نِصْفُ شَهْرٍ حَتَّى تَعَلَّمْتُهُ',
'فَحَامِلُ المِسْكِ إِمَّا أَنْ يُحْذِيَكَ، وَإِمَّا أَنْ تَبْتَاعَ مِنْهُ، وَإِمَّا أَنْ تَجِدَ مِنْهُ رِيحًا طَيِّبَةً، وَنَافِخُ الكِيرِ إِمَّا أَنْ يُحْرِقَ ثِيَابَكَ، وَإِمَّا أَنْ تَجِدَ رِيحًا خَبِيثَةً',
'فَإِنَّ لَوْ تَفْتَحُ عَمَلَ الشَّيْطَانِ',
'فَلَا تَقُلْ: لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا، وَلَكِنْ قُلْ: قَدَرُ اللهِ وَمَا شَاءَ فَعَلَ، فَإِنَّ لَوْ تَفْتَحُ عَمَلَ الشَّيْطَانِ',
'لَا عَدْوَى وَلَا طِيَرَةَ، وَيُعْجِبُنِي الفَأْلُ','كَلِمَةٌ طَيِّبَةٌ','أَحَبُّ الأَعْمَالِ إِلَى اللهِ أَدْوَمُهَا وَإِنْ قَلَّ','كَانَ عَمَلُهُ دِيمَةً',
'احْرِصْ عَلَى مَا يَنْفَعُكَ، وَاسْتَعِنْ بِاللهِ، وَلَا تَعْجِزْ',
'إِذَا أَمْسَيْتَ فَلَا تَنْتَظِرِ الصَّبَاحَ، وَإِذَا أَصْبَحْتَ فَلَا تَنْتَظِرِ المَسَاءَ، وَخُذْ مِنْ صِحَّتِكَ لِمَرَضِكَ، وَمِنْ حَيَاتِكَ لِمَوْتِكَ',
'إِذَا أَصْبَحْتَ فَلَا تَنْتَظِرِ المَسَاءَ','بَادِرُوا بِالأَعْمَالِ فِتَنًا كَقِطَعِ اللَّيْلِ المُظْلِمِ','اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ العَجْزِ وَالكَسَلِ',
'كُلُّكُمْ رَاعٍ، وَكُلُّكُمْ مَسْؤُولٌ عَنْ رَعِيَّتِهِ','فَسَدِّدُوا وَقَارِبُوا وَأَبْشِرُوا',
'لَكِنِّي أَصُومُ وَأُفْطِرُ، وَأُصَلِّي وَأَرْقُدُ، وَأَتَزَوَّجُ النِّسَاءَ، فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي','إِنَّ اللهَ كَتَبَ الإِحْسَانَ عَلَى كُلِّ شَيْءٍ'],
bw:['وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا فَاسْتَبِقُوا الخَيْرَاتِ','احْرِصْ عَلَى مَا يُعْجِبُكَ وَاسْتَعِنْ بِاللهِ وَلَا تَعْجِزْ','احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللهِ وَلَا تَعْجِزْ','إِنَّ اللهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّى يُغَيِّرُوا مَا بِأَنْفُسِهِمْ','وَأَنْ لَيْسَ لِلإِنْسَانِ إِلَّا مَا سَعَى'],
cw:{'ينفعك':'يَنْفَعُكَ'},
keep:['يُسأل','فيمَ','مَن','نبيَّه','الدينَ','دِيمة','قدَرُ','سُئلت','جِراب','فأيَّ','صاحبَ','فصُعق','يُرد','مَثَلٌ','متداوَل','جِدّوا','تُرجعك','يُسر','نرَ','انقطعتُ','فعلتُ','قرّرتَ','قرأتَها','أمسكتَ','أغلقتَ','وفتحتَ','أنهيتَ','وكنتَ','غيّرتَ','حفظتَه','عملتَ','تعِد'],titleKeep:['مَثَل']});
/* «قِف هنا» (b9). خيارٌ ليس من القرآن كان بين قوسي الآية ﴿﴾، فصارت الخيارات الثلاثة نصًّا عاديًّا بلا أقواس */
(()=>{const b=BAGS.find(x=>x.id==='b9'),t=b&&b.titles.find(x=>x.id==='t8'),c=t&&t.cards.find(x=>x.t==='game');if(c)c.o=['يا عبادي','يا أيّها العاصون','يا أيّها الناس']})();
hqTashkeel('b9',{hd:['وَإِنْ ذَكَرَنِي فِي مَلَأٍ ذَكَرْتُهُ فِي مَلَأٍ خَيْرٍ مِنْهُمْ','لَوْ دَنَا مِنِّي لَاخْتَطَفَتْهُ المَلَائِكَةُ عُضْوًا عُضْوًا'],
keep:['ذكرتَ','يرَ','وُدِّع','سيُعطاه','يُوصف','جُحرَ','استحضرتَ','كرهتَه','رأيتَ','أخذتَ','سلّمتَ','يُغفر','تُسلب','ادعُ','أحسِن','شكرتَها','العبدَ']});
/* «سنّةٌ تعود» (b6) */
hqTashkeel('b6',{all:1,hd:[
'فَجَلَسَ يَمْسَحُ النَّوْمَ عَنْ وَجْهِهِ بِيَدِهِ، ثُمَّ قَرَأَ العَشْرَ الآيَاتِ الخَوَاتِمَ مِنْ سُورَةِ آلِ عِمْرَانَ',
'الحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَمَا أَمَاتَنَا','الحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَمَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
'إِذَا اسْتَيْقَظَ أَحَدُكُمْ مِنْ مَنَامِهِ فَتَوَضَّأَ فَلْيَسْتَنْثِرْ ثَلَاثًا؛ فَإِنَّ الشَّيْطَانَ يَبِيتُ عَلَى خَيْشُومِهِ',
'كَانَ النَّبِيُّ ﷺ إِذَا قَامَ مِنَ اللَّيْلِ يَشُوصُ فَاهُ بِالسِّوَاكِ',
'فَلَا يَغْمِسْ يَدَهُ فِي الإِنَاءِ حَتَّى يَغْسِلَهَا ثَلَاثًا؛ فَإِنَّهُ لَا يَدْرِي أَيْنَ بَاتَتْ يَدُهُ',
'حَدِّثْنِي بِأَرْجَى عَمَلٍ عَمِلْتَهُ فِي الإِسْلَامِ… فَإِنِّي سَمِعْتُ دَفَّ نَعْلَيْكَ بَيْنَ يَدَيَّ فِي الجَنَّةِ',
'غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ',
'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
'إِلَّا فُتِحَتْ لَهُ أَبْوَابُ الجَنَّةِ الثَّمَانِيَةُ، يَدْخُلُ مِنْ أَيِّهَا شَاءَ',
'كَانَ النَّبِيُّ ﷺ يُعْجِبُهُ التَّيَمُّنُ فِي تَنَعُّلِهِ وَتَرَجُّلِهِ وَطُهُورِهِ، وَفِي شَأْنِهِ كُلِّهِ',
'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ','حَلَّتْ لَهُ شَفَاعَتِي يَوْمَ القِيَامَةِ',
'لَوْلَا أَنْ أَشُقَّ عَلَى أُمَّتِي لَأَمَرْتُهُمْ بِالسِّوَاكِ','لَوْلَا أَنْ أَشُقَّ عَلَى أُمَّتِي لَأَمَرْتُهُمْ بِالسِّوَاكِ عِنْدَ كُلِّ صَلَاةٍ',
'إِذَا دَخَلَ أَحَدُكُمُ المَسْجِدَ فَلْيَقُلْ: اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ، وَإِذَا خَرَجَ فَلْيَقُلْ: اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
'إِذَا دَخَلَ أَحَدُكُمُ المَسْجِدَ فَلَا يَجْلِسْ حَتَّى يُصَلِّيَ رَكْعَتَيْنِ',
'مَا مِنْ عَبْدٍ مُسْلِمٍ يُصَلِّي لِلَّهِ كُلَّ يَوْمٍ ثِنْتَيْ عَشْرَةَ رَكْعَةً تَطَوُّعًا غَيْرَ فَرِيضَةٍ إِلَّا بَنَى اللهُ لَهُ بَيْتًا فِي الجَنَّةِ',
'رَكْعَتَا الفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا',
'يُصْبِحُ عَلَى كُلِّ سُلَامَى مِنْ أَحَدِكُمْ صَدَقَةٌ… وَيُجْزِئُ مِنْ ذَلِكَ رَكْعَتَانِ يَرْكَعُهُمَا مِنَ الضُّحَى',
'لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ','غُفِرَتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ البَحْرِ',
'مَنْ قَرَأَ آيَةَ الكُرْسِيِّ دُبُرَ كُلِّ صَلَاةٍ مَكْتُوبَةٍ لَمْ يَمْنَعْهُ مِنْ دُخُولِ الجَنَّةِ إِلَّا أَنْ يَمُوتَ',
'فَمَاتَ مِنْ يَوْمِهِ قَبْلَ أَنْ يُمْسِيَ فَهُوَ مِنْ أَهْلِ الجَنَّةِ، وَمَنْ قَالَهَا مِنَ اللَّيْلِ وَهُوَ مُوقِنٌ بِهَا فَمَاتَ قَبْلَ أَنْ يُصْبِحَ فَهُوَ مِنْ أَهْلِ الجَنَّةِ',
'إِنَّهُ لَيُغَانُ عَلَى قَلْبِي، وَإِنِّي لَأَسْتَغْفِرُ اللهَ فِي اليَوْمِ مِئَةَ مَرَّةٍ','مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللهُ عَلَيْهِ عَشْرًا',
'يَا غُلَامُ، سَمِّ اللهَ، وَكُلْ بِيَمِينِكَ','يَا غُلَامُ، سَمِّ اللهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ',
'وَلَا يَمْسَحْ يَدَهُ بِالمِنْدِيلِ حَتَّى يَلْعَقَ أَصَابِعَهُ؛ فَإِنَّهُ لَا يَدْرِي فِي أَيِّ طَعَامِهِ البَرَكَةُ',
'إِنَّ اللهَ لَيَرْضَى عَنِ العَبْدِ أَنْ يَأْكُلَ الأَكْلَةَ فَيَحْمَدَهُ عَلَيْهَا، أَوْ يَشْرَبَ الشَّرْبَةَ فَيَحْمَدَهُ عَلَيْهَا',
'كَانَ يَتَنَفَّسُ فِي الشَّرَابِ ثَلَاثًا',
'أَوَلَا أَدُلُّكُمْ عَلَى شَيْءٍ إِذَا فَعَلْتُمُوهُ تَحَابَبْتُمْ؟ أَفْشُوا السَّلَامَ بَيْنَكُمْ',
'مَا مِنْ مُسْلِمَيْنِ يَلْتَقِيَانِ فَيَتَصَافَحَانِ إِلَّا غُفِرَ لَهُمَا قَبْلَ أَنْ يَفْتَرِقَا',
'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ… إِلَّا غُفِرَ لَهُ مَا كَانَ فِي مَجْلِسِهِ ذَلِكَ',
'بِالسِّوَاكِ','قَالَ الشَّيْطَانُ: لَا مَبِيتَ لَكُمْ وَلَا عَشَاءَ',
'إِذَا أَوَى أَحَدُكُمْ إِلَى فِرَاشِهِ فَلْيَنْفُضْ فِرَاشَهُ بِدَاخِلَةِ إِزَارِهِ؛ فَإِنَّهُ لَا يَدْرِي مَا خَلَفَهُ عَلَيْهِ',
'إِذَا أَتَيْتَ مَضْجَعَكَ فَتَوَضَّأْ وُضُوءَكَ لِلصَّلَاةِ، ثُمَّ اضْطَجِعْ عَلَى شِقِّكَ الأَيْمَنِ',
'فَقَرَأَ فِيهِمَا: قُلْ هُوَ اللهُ أَحَدٌ، وَقُلْ أَعُوذُ بِرَبِّ الفَلَقِ، وَقُلْ أَعُوذُ بِرَبِّ النَّاسِ، ثُمَّ يَمْسَحُ بِهِمَا مَا اسْتَطَاعَ مِنْ جَسَدِهِ',
'فَسَبِّحَا ثَلَاثًا وَثَلَاثِينَ، وَاحْمَدَا ثَلَاثًا وَثَلَاثِينَ، وَكَبِّرَا أَرْبَعًا وَثَلَاثِينَ؛ فَهُوَ خَيْرٌ لَكُمَا مِنْ خَادِمٍ',
'لَنْ يَزَالَ عَلَيْكَ مِنَ اللهِ حَافِظٌ، وَلَا يَقْرَبَكَ شَيْطَانٌ حَتَّى تُصْبِحَ'],
keep:['مَن','يُسنّ','استَك','تطهّرتُ','صلّيتُ','كُتب','غُفر','رُفعت','فُتحت','غُفرت','دخلتَ','توكّلتُ','يُجزئ','يُمسي','يُسرف','أكلتَ','حمدتَ','وكُلْ','يُتنفّس','مسلمَين','سُئلت','ذكرتَ','أدركتُم','تُطفئ','وعليًّا'],
add:{'دبر':'دُبُر','كثر':'كثُر','شقّ':'شِقّ','الشقّ':'الشِّقّ','شقّك':'شِقّك','قرأتها':'قرأتَها'}});
/* «اقتربت الساعة» (b3) */
hqTashkeel('b3',{all:1,hd:[
'مَا المَسْؤُولُ عَنْهَا بِأَعْلَمَ مِنَ السَّائِلِ','أَنْتَ مَعَ مَنْ أَحْبَبْتَ','بُعِثْتُ أَنَا وَالسَّاعَةَ كَهَاتَيْنِ','وَمَاذَا أَعْدَدْتَ لَهَا',
'وَأَنْ تَرَى الحُفَاةَ العُرَاةَ العَالَةَ رِعَاءَ الشَّاءِ يَتَطَاوَلُونَ فِي البُنْيَانِ',
'فَإِذَا ضُيِّعَتِ الأَمَانَةُ فَانْتَظِرِ السَّاعَةَ','إِذَا وُسِّدَ الأَمْرُ إِلَى غَيْرِ أَهْلِهِ فَانْتَظِرِ السَّاعَةَ',
'يَتَقَارَبُ الزَّمَانُ، وَيَنْقُصُ العَمَلُ، وَيُلْقَى الشُّحُّ، وَيَكْثُرُ الهَرْجُ','القَتْلُ القَتْلُ',
'لَا تَقُومُ السَّاعَةُ حَتَّى يَمُرَّ الرَّجُلُ بِقَبْرِ الرَّجُلِ فَيَقُولُ: يَا لَيْتَنِي مَكَانَهُ',
'مَا بَيْنَ خَلْقِ آدَمَ إِلَى قِيَامِ السَّاعَةِ خَلْقٌ أَكْبَرُ مِنَ الدَّجَّالِ',
'مَا بُعِثَ نَبِيٌّ إِلَّا أَنْذَرَ أُمَّتَهُ الأَعْوَرَ الكَذَّابَ، أَلَا إِنَّهُ أَعْوَرُ، وَإِنَّ رَبَّكُمْ لَيْسَ بِأَعْوَرَ، وَإِنَّ بَيْنَ عَيْنَيْهِ مَكْتُوبٌ: كَافِرٌ',
'أَرْبَعُونَ يَوْمًا: يَوْمٌ كَسَنَةٍ، وَيَوْمٌ كَشَهْرٍ، وَيَوْمٌ كَجُمُعَةٍ','أَتَكْفِينَا فِيهِ صَلَاةُ يَوْمٍ','لَا، اقْدُرُوا لَهُ قَدْرَهُ',
'لَيْسَ مِنْ بَلَدٍ إِلَّا سَيَطَؤُهُ الدَّجَّالُ، إِلَّا مَكَّةَ وَالمَدِينَةَ','فَيَطْلُبُهُ حَتَّى يُدْرِكَهُ بِبَابِ لُدٍّ فَيَقْتُلُهُ',
'مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الكَهْفِ عُصِمَ مِنَ الدَّجَّالِ','إِنَّهَا لَنْ تَقُومَ حَتَّى تَرَوْنَ قَبْلَهَا عَشْرَ آيَاتٍ',
'الدُّخَانَ، وَالدَّجَّالَ، وَالدَّابَّةَ، وَطُلُوعَ الشَّمْسِ مِنْ مَغْرِبِهَا، وَنُزُولَ عِيسَى ابْنِ مَرْيَمَ، وَيَأْجُوجَ وَمَأْجُوجَ، وَثَلَاثَةَ خُسُوفٍ: خَسْفٌ بِالمَشْرِقِ، وَخَسْفٌ بِالمَغْرِبِ، وَخَسْفٌ بِجَزِيرَةِ العَرَبِ، وَآخِرُ ذَلِكَ نَارٌ تَخْرُجُ مِنَ اليَمَنِ تَطْرُدُ النَّاسَ إِلَى مَحْشَرِهِمْ',
'خَسْفٌ بِالمَشْرِقِ، وَخَسْفٌ بِالمَغْرِبِ، وَخَسْفٌ بِجَزِيرَةِ العَرَبِ','وَآخِرُ ذَلِكَ نَارٌ تَخْرُجُ مِنَ اليَمَنِ، تَطْرُدُ النَّاسَ إِلَى مَحْشَرِهِمْ',
'لَا تَقُومُ السَّاعَةُ حَتَّى تَطْلُعَ الشَّمْسُ مِنْ مَغْرِبِهَا، فَإِذَا طَلَعَتْ فَرَآهَا النَّاسُ آمَنُوا أَجْمَعُونَ',
'إِنْ قَامَتِ السَّاعَةُ وَفِي يَدِ أَحَدِكُمْ فَسِيلَةٌ، فَإِنِ اسْتَطَاعَ أَنْ لَا تَقُومَ حَتَّى يَغْرِسَهَا فَلْيَغْرِسْهَا','فَإِنِ اسْتَطَاعَ أَنْ لَا تَقُومَ حَتَّى يَغْرِسَهَا فَلْيَغْرِسْهَا'],
bw:['اقْتَرَبَتِ السَّاعَةُ وَانْشَقَّ القَمَرُ','وَلْتَنْظُرْ نَفْسٌ مَا قَدَّمَتْ لِغَدٍ','أَنْتَ مَعَ مَنْ أَحْبَبْتَ','مِنْ عَذَابِ جَهَنَّمَ|وَمِنْ عَذَابِ القَبْرِ|وَمِنْ فِتْنَةِ المَحْيَا وَالمَمَاتِ|وَمِنْ شَرِّ فِتْنَةِ المَسِيحِ الدَّجَّالِ'],
keep:['سُئله','أعددتَ','أعددتُ','وُسِّد','الهَرْج','يُعرف','اقدُروا','مَن','لُدّ','يُستعاذ','ذُكر','أُمر'],titleKeep:['يُرفع']});
/* «فيها ما تشتهي الأنفس» (b8) */
hqTashkeel('b8',{all:1,hd:[
'قَالَ اللهُ تَعَالَى: أَعْدَدْتُ لِعِبَادِي الصَّالِحِينَ مَا لَا عَيْنٌ رَأَتْ، وَلَا أُذُنٌ سَمِعَتْ، وَلَا خَطَرَ عَلَى قَلْبِ بَشَرٍ',
'مَوْضِعُ سَوْطٍ فِي الجَنَّةِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا',
'إِنَّ أَوَّلَ زُمْرَةٍ يَدْخُلُونَ الجَنَّةَ عَلَى صُورَةِ القَمَرِ لَيْلَةَ البَدْرِ، ثُمَّ الَّذِينَ يَلُونَهُمْ عَلَى أَشَدِّ كَوْكَبٍ دُرِّيٍّ فِي السَّمَاءِ إِضَاءَةً',
'فِي الجَنَّةِ ثَمَانِيَةُ أَبْوَابٍ، فِيهَا بَابٌ يُسَمَّى الرَّيَّانَ، لَا يَدْخُلُهُ إِلَّا الصَّائِمُونَ','نَعَمْ، وَأَرْجُو أَنْ تَكُونَ مِنْهُمْ',
'فَإِنَّهُ نَهْرٌ وَعَدَنِيهِ رَبِّي عَزَّ وَجَلَّ','إِنَّ فِي الجَنَّةِ لَشَجَرَةً يَسِيرُ الرَّاكِبُ فِي ظِلِّهَا مِئَةَ عَامٍ لَا يَقْطَعُهَا',
'إِنَّ لَكُمْ أَنْ تَصِحُّوا فَلَا تَسْقَمُوا أَبَدًا، وَإِنَّ لَكُمْ أَنْ تَحْيَوْا فَلَا تَمُوتُوا أَبَدًا، وَإِنَّ لَكُمْ أَنْ تَشِبُّوا فَلَا تَهْرَمُوا أَبَدًا، وَإِنَّ لَكُمْ أَنْ تَنْعَمُوا فَلَا تَبْأَسُوا أَبَدًا',
'أَمْشَاطُهُمُ الذَّهَبُ، وَرَشْحُهُمُ المِسْكُ','اذْهَبْ فَادْخُلِ الجَنَّةَ، فَإِنَّ لَكَ مِثْلَ الدُّنْيَا وَعَشَرَةَ أَمْثَالِهَا',
'تَسْخَرُ مِنِّي، أَوْ تَضْحَكُ مِنِّي، وَأَنْتَ المَلِكُ','أُحِلُّ عَلَيْكُمْ رِضْوَانِي، فَلَا أَسْخَطُ عَلَيْكُمْ بَعْدَهُ أَبَدًا',
'فَيَكْشِفُ الحِجَابَ، فَمَا أُعْطُوا شَيْئًا أَحَبَّ إِلَيْهِمْ مِنَ النَّظَرِ إِلَى رَبِّهِمْ عَزَّ وَجَلَّ',
'حُفَّتِ الجَنَّةُ بِالمَكَارِهِ، وَحُفَّتِ النَّارُ بِالشَّهَوَاتِ','مَنْ يَضْمَنْ لِي مَا بَيْنَ لَحْيَيْهِ وَمَا بَيْنَ رِجْلَيْهِ أَضْمَنْ لَهُ الجَنَّةَ',
'وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللهُ لَهُ بِهِ طَرِيقًا إِلَى الجَنَّةِ','مَا بَيْنَ الدَّرَجَتَيْنِ كَمَا بَيْنَ السَّمَاءِ وَالأَرْضِ','فَإِذَا سَأَلْتُمُ اللهَ فَاسْأَلُوهُ الفِرْدَوْسَ'],
keep:['رأيتَه','سمعتَه','وُصف','مَخفيّ','أردتَ','فقِسها','يُتركون','يُساقون','تُعرف','يُدعون','يُدعى','سُئل','يُتعب','مَن','سألتَ','يُقال','بمَن','أُعطي','دعوتَ'],titleKeep:['تُفتح','غِلّ','ومَن']});
/* «تعرّف على السور» (b4) */
hqTashkeel('b4',{all:1,hd:[
'لَا صَلَاةَ لِمَنْ لَمْ يَقْرَأْ بِفَاتِحَةِ الكِتَابِ','هِيَ السَّبْعُ المَثَانِي، وَالقُرْآنُ العَظِيمُ الَّذِي أُوتِيتُهُ',
'قال الله: «قَسَمْتُ الصَّلَاةَ بَيْنِي وَبَيْنَ عَبْدِي نِصْفَيْنِ… فَإِذَا قَالَ: ﴿ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ﴾، قَالَ اللهُ: حَمِدَنِي عَبْدِي',
'لَا تَجْعَلُوا بُيُوتَكُمْ مَقَابِرَ، إِنَّ الشَّيْطَانَ يَنْفِرُ مِنَ البَيْتِ الَّذِي تُقْرَأُ فِيهِ سُورَةُ البَقَرَةِ',
'مَنْ حَفِظَ عَشْرَ آيَاتٍ مِنْ أَوَّلِ سُورَةِ الكَهْفِ عُصِمَ مِنَ الدَّجَّالِ','مَنْ قَرَأَ سُورَةَ الكَهْفِ فِي يَوْمِ الجُمُعَةِ أَضَاءَ لَهُ مِنَ النُّورِ مَا بَيْنَ الجُمُعَتَيْنِ',
'الحَمْدُ لِلَّهِ الَّذِي وَسِعَ سَمْعُهُ الأَصْوَاتَ','سُورَةُ تَبَارَكَ هِيَ المَانِعَةُ مِنْ عَذَابِ القَبْرِ',
'فَإِنَّهُ نَهْرٌ وَعَدَنِيهِ رَبِّي عَزَّ وَجَلَّ، عَلَيْهِ خَيْرٌ كَثِيرٌ','أُنْزِلَتْ عَلَيَّ آنِفًا سُورَةٌ',
'هُوَ حَوْضٌ تَرِدُ عَلَيْهِ أُمَّتِي يَوْمَ القِيَامَةِ، آنِيَتُهُ عَدَدُ النُّجُومِ',
'لِأَنَّهَا صِفَةُ الرَّحْمَنِ، وَأَنَا أُحِبُّ أَنْ أَقْرَأَ بِهَا','أَخْبِرُوهُ أَنَّ اللهَ يُحِبُّهُ','وَالَّذِي نَفْسِي بِيَدِهِ، إِنَّهَا لَتَعْدِلُ ثُلُثَ القُرْآنِ'],
keep:['سُمّيت','يُفتتَحان','تُثنّى','مَن','أُمر','ذُكرت','تُذكر','يُعرف','تُعرف','وُجد','قُرئت','تُقرأ','يُكرم','عُصم','مُلك','مُلكٌ','فنُوديت','فوُهب','وُهبت','أُمرت','تنجُ','يُعطَ','أُعطي','ابتُلوا','يُقهر','يحمِ','وُلد','لُقّبت','تُسمّى','المجادِلة','قرأتَ','خُتمت','أخلصُه','وأصوبُه'],titleKeep:['مثَل']});
/* «ورتِّل» (b11): أمثلة التجويد لا تُمسّ */
hqTashkeel('b11',{all:1,qs:1,hd:[
'يَقْرَأُ مُتَرَسِّلًا، إِذَا مَرَّ بِآيَةٍ فِيهَا تَسْبِيحٌ سَبَّحَ، وَإِذَا مَرَّ بِسُؤَالٍ سَأَلَ، وَإِذَا مَرَّ بِتَعَوُّذٍ تَعَوَّذَ',
'اقْرَأْ عَلَيَّ','إِنِّي أُحِبُّ أَنْ أَسْمَعَهُ مِنْ غَيْرِي','حَسْبُكَ الآنَ',
'إِذَا قَرَأَ ابْنُ آدَمَ السَّجْدَةَ فَسَجَدَ اعْتَزَلَ الشَّيْطَانُ يَبْكِي، يَقُولُ: يَا وَيْلَهُ، أُمِرَ ابْنُ آدَمَ بِالسُّجُودِ فَسَجَدَ فَلَهُ الجَنَّةُ، وَأُمِرْتُ بِالسُّجُودِ فَأَبَيْتُ فَلِيَ النَّارُ',
'فَيَسْجُدُ وَنَسْجُدُ، حَتَّى مَا يَجِدُ أَحَدُنَا مَوْضِعَ جَبْهَتِهِ','كَانَتْ مَدًّا','وَمَا سَمِعْتُ أَحَدًا أَحْسَنَ صَوْتًا مِنْهُ أَوْ قِرَاءَةً','هَذًّا كَهَذِّ الشِّعْرِ'],
keep:['تُنطق','تُقلب','تُدغم','وتُدغم','تُحذف','أُظهرت','يُدغِم','يُظهرها','المُخفاة','تُفخَّم','تُرقَّق','مُفخَّمة','المُظهَرة','والمُظهَرة','المُظهَر','والمُدغم','المُخفى','تُخفى','يُنتبَه','فيُخشى','تُظهَر','يُمدّان','مُدَّ','أطِل','أظهِر','أخفِ','وقِف','قِف','يُسمع','تُقلقَل','أدغِمها','أخفِها','استعِذ','سبِّح','شدِّد','يُقرأ','أُنزل','قرأتَ','قرأتُ','سُئل','يُكملون','المفصَّل','فتُسرع','تُسرع','فالتفتُّ','دُنْيَا','بُنْيَان','صِنْوَان','قِنْوَان']});
/* «نحن نقصُّ عليك» (b12) */
(()=>{const k=['آخرَها','أبَوا','أذِّن','أسِفًا','أطِل','ألقَوا','أوَوا','أُحد','أُحدث','أُحيي','أُخذ','أُرسل','أُرسلت','أُرسلنا','أُسكن','أُعثر','أُعطيها','أُعلن','أُلقي','أُلين','أُمر','أُمرا','أُمرت','أُمروا','أُمَّ','أُنزل','أُهبطوا','أُهلكت','أُهلكوا','أُوتي','أُوحي','ابنَي','اصطُفي','السِّقاية','الغَيرة','الكِبَر','المحرَّم','المَلِك','المُلك','المِنسأة','بابنَي','بالوَرِق','بمَن','بوَرِقهم','بُشّر','بُشّرت','بُعث','بُعثوا','بُنيّ','بِيع','تمنَّوا','تُجب','جُذاذًا','جُرهم','جُعلت','حُرّمت','حُليّهم','حِجج','خُسف','خُيّر','دعَوا','دُبُر','راودتُه','رُدّ','رُفع','زُبَر','سُئل','سُئلت','سُخّر','سُخّرت','سُكنى','شكَوا','شُبّه','صاحبَي','ضُحًى','ضُرب','ظُلّل','عُرضت','عُلّم','غِيض','فأتَوا','فأُمر','فبُهت','فتُقبّل','فخُشي','فرُدّ','فسُئلن','فطُرد','فعلتُه','فكُشف','فمُتّعوا','فُدي','قُتل','قُدَّ','كُشف','لنُسي','ليُريه','ليُشفى','ليُعلم','ملَك','ملَكٌ','ممَّن','مَلِك','مَلِكٌ','مَن','مُكّن','مُلك','مُلكي','مُلكًا','نُبذ','نُجّي','نُكسوا','وأوصَوه','وأُمر','وأُمرا','وأُمروا','وأُميت','وأُنزل','وأُهبطوا','وأُوتي','والقِطر','وبُشّرت','وتُلقيه','وجدتُها','وجِفانًا','وحُرّق','وخُيّر','ودعَوا','وعُلّم','وقُضي','ولَّوا','ومَن','ونُسف','ونُهيا','ويُسأل','وُجدت','وُصف','وُهب','يُبعثون','يُتقبّل','يُجب','يُحسنه','يُخفوا','يُخلق','يُذكر','يُرهق','يُريه','يُسأل','يُسجن','يُسرع','يُسفك','يُشعر','يُصلب','يُعذَّب','يُفسد','يُنظَر','يُنكحه','يُهدم','يُهرعون','آمنتُ','أسلمتُ','أعجزتُ','أعطاكِ','أنزلتَ','توكّلتُ','خفتِ','ربِّ','ظلمتُ','قلتَ','قلتُ','كشفتَ','كنتُ','لكِ','لمَ','متُّ','ممَّ','يبقَ','ينجُ','ادعُ','فأتِ','فاقضِ','أبتِ','وأمّيَ','بالوادِ','عصايَ','نارُ','داودُ','المخاضُ','مريمَ','الشيطانُ','الصيحةُ'];
hqTashkeel('b12',{all:1,keep:k,titleKeep:k,hd:[
'لَا تُقْتَلُ نَفْسٌ ظُلْمًا إِلَّا كَانَ عَلَى ابْنِ آدَمَ الأَوَّلِ كِفْلٌ مِنْ دَمِهَا، لِأَنَّهُ أَوَّلُ مَنْ سَنَّ القَتْلَ',
'حَسْبُنَا اللهُ وَنِعْمَ الوَكِيلُ','حَسْبُنَا اللهُ وَنِعْمَ الوَكِيلُ، قَالَهَا إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ حِينَ أُلْقِيَ فِي النَّارِ',
'فَذَلِكَ سَعْيُ النَّاسِ بَيْنَهُمَا',
'دَعْوَةُ ذِي النُّونِ إِذْ دَعَا وَهُوَ فِي بَطْنِ الحُوتِ… فَإِنَّهُ لَمْ يَدْعُ بِهَا رَجُلٌ مُسْلِمٌ فِي شَيْءٍ قَطُّ إِلَّا اسْتَجَابَ اللهُ لَهُ',
'يَرْحَمُ اللهُ مُوسَى، لَوَدِدْنَا لَوْ صَبَرَ حَتَّى يُقَصَّ عَلَيْنَا مِنْ أَمْرِهِمَا','وَإِنَّ نَبِيَّ اللهِ دَاوُدَ عَلَيْهِ السَّلَامُ كَانَ يَأْكُلُ مِنْ عَمَلِ يَدِهِ',
'أَحَبُّ الصِّيَامِ إِلَى اللهِ صِيَامُ دَاوُدَ: كَانَ يَصُومُ يَوْمًا وَيُفْطِرُ يَوْمًا. وَأَحَبُّ الصَّلَاةِ إِلَى اللهِ صَلَاةُ دَاوُدَ: كَانَ يَنَامُ نِصْفَ اللَّيْلِ وَيَقُومُ ثُلُثَهُ وَيَنَامُ سُدُسَهُ',
'لَا تَفْعَلْ يَرْحَمُكَ اللهُ، هُوَ ابْنُهَا','وَالَّذِي نَفْسِي بِيَدِهِ لَيُوشِكَنَّ أَنْ يَنْزِلَ فِيكُمُ ابْنُ مَرْيَمَ حَكَمًا مُقْسِطًا',
'أَنَا أَوْلَى النَّاسِ بِعِيسَى ابْنِ مَرْيَمَ فِي الدُّنْيَا وَالآخِرَةِ، وَالأَنْبِيَاءُ إِخْوَةٌ لِعَلَّاتٍ، أُمَّهَاتُهُمْ شَتَّى وَدِينُهُمْ وَاحِدٌ',
'فَيَكْسِرَ الصَّلِيبَ، وَيَقْتُلَ الخِنْزِيرَ، وَيَضَعَ الجِزْيَةَ، وَيَفِيضَ المَالُ حَتَّى لَا يَقْبَلَهُ أَحَدٌ',
'الكَرِيمُ ابْنُ الكَرِيمِ ابْنِ الكَرِيمِ ابْنِ الكَرِيمِ: يُوسُفُ بْنُ يَعْقُوبَ بْنِ إِسْحَاقَ بْنِ إِبْرَاهِيمَ','فَإِذَا أَنَا بِابْنَيِ الخَالَةِ: عِيسَى ابْنِ مَرْيَمَ وَيَحْيَى بْنِ زَكَرِيَّا',
'إِنَّهُمْ كَانُوا يُسَمُّونَ بِأَنْبِيَائِهِمْ وَالصَّالِحِينَ قَبْلَهُمْ',
'إِنَّ اللهَ اصْطَفَى كِنَانَةَ مِنْ وَلَدِ إِسْمَاعِيلَ، وَاصْطَفَى قُرَيْشًا مِنْ كِنَانَةَ، وَاصْطَفَى مِنْ قُرَيْشٍ بَنِي هَاشِمٍ، وَاصْطَفَانِي مِنْ بَنِي هَاشِمٍ'],
bw:['رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الخَاسِرِينَ','يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَى إِبْرَاهِيمَ','رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ العَلِيمُ',
'إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللهِ','لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ','رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ','رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
'هَذَا مِنْ فَضْلِ رَبِّي لِيَبْلُوَنِي أَأَشْكُرُ أَمْ أَكْفُرُ','رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا']})})();

;
/* ==== js/feat/149-worlds.js ==== */
/* عالمٌ لكلّ حقيبة من جوّا (القائمة تبقى موحّدة). html[data-wd=<الحقيبة>] و[data-wt=<الباب>] أثناء البطاقات فقط.
   b13 المُضغة: نورٌ يشتدّ مع التقدّم · b9 قِف هنا: الآية أوّلًا · b6 سنّةٌ تعود: سماء اليوم من الفجر إلى النوم
   b3 اقتربت الساعة: ليلٌ ورملٌ يرتفع مع التقدّم
   b4 تعرّف على السور: صفحة مصحف بإطار · b11 ورتِّل: موجة الصوت · b12 نحن نقصُّ: أرض القصّة وأفقها · b10 الاستراحة: زخرفة الفناء */
(()=>{const D=document.documentElement,W={b13:1,b9:1,b6:1,b3:1,b4:1,b11:1,b12:1};/* المنشور الآن: كلّ ما في W. الباقي جاهز وينتظر الموافقة: b12، وb10 في pzlShell أدناه */
const wave=(w,h,y,a,n,ph)=>{let d=`M0 ${h}L0 ${y}`;for(let i=0;i<=40;i++){const x=i/40*w;d+=`L${x.toFixed(1)} ${(y+a*Math.sin(i/40*Math.PI*2*n+ph)+a*.4*Math.sin(i/40*Math.PI*2*n*2.3+ph*1.7)).toFixed(1)}`}return d+`L${w} ${h}Z`};
const S=(vb,inn,cl='',par='xMidYMax slice')=>`<svg class="wsv ${cl}" viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">${inn}</svg>`;
/* أرض القصّة: رمل، أو بحر، أو ليل، أو بستان، بحسب القصّة */
const LAND={q1:'g',q1b:'s',q2:'w',q3:'s',q4:'n',q4b:'n',q5:'s',q6:'s',q7:'n',q8:'g',q8b:'s',q9:'w',q10:'w',q11:'w',q11b:'s',q11c:'n',q11e:'s',q11d:'s',q12:'w',q13:'g',q13b:'g',q14:'g',q14b:'w',q15:'s',q16:'n',q17:'g'};
const DAY=['u1','u2','u3','u4','u5','u6','u7','u8'];
const town=`<path d="M0 120V84h26V70h34v14h22V60h30v24h18V40l7-12 7 12v44h20V66q18-22 36 0v18h24V74h32v10h22V58h28v26h20V72h30v12h34v36z"/>`;
const bg={
 b13:(p)=>`<i class="wlt" style="--p:${p.toFixed(3)}"></i>`,
 b9:()=>'',
 b6:(p,t)=>{const k=Math.max(0,DAY.indexOf(t.id)),a=Math.PI*(.12+.76*k/7),x=50+42*Math.cos(a),y=17-8*Math.sin(a);return `<i class="wsun" style="left:${x.toFixed(1)}%;top:max(${y.toFixed(1)}%,88px)"></i>${k===7||k===0?'<i class="wst"></i>':''}${S('0 0 390 120',town,'wtown')}`},
 b3:p=>{const y=112-84*p;return S('0 0 390 170',`<path class="d1" d="M0 170V${(y+30).toFixed(0)}C70 ${(y+30).toFixed(0)} 130 ${y.toFixed(0)} 205 ${y.toFixed(0)}S330 ${(y+36).toFixed(0)} 390 ${(y+34).toFixed(0)}V170Z"/><path class="d2" d="M0 170V${(y+46).toFixed(0)}C90 ${(y+34).toFixed(0)} 150 ${(y+62).toFixed(0)} 230 ${(y+60).toFixed(0)}S340 ${(y+46).toFixed(0)} 390 ${(y+50).toFixed(0)}V170Z"/>`,'wdune','none')},
 b4:()=>'<i class="wfr"></i>'+['ctr','ctl','cbr','cbl'].map(c=>`<svg class="wcn ${c}" viewBox="0 0 40 40" aria-hidden="true"><path d="M40 0H0v40c0-9 5-14 12-14 0-8 6-14 14-14 0-7 5-12 14-12z"/><circle cx="9" cy="9" r="3"/></svg>`).join(''),
 b11:(p,t,j)=>{let a='',b='';for(let i=0;i<=52;i++){const x=i/52,e=Math.sin(Math.PI*x),h=4+44*e*Math.abs(Math.sin(i*.93+j*1.7)*.62+Math.sin(i*.37+j)*.38),X=(382-x*374).toFixed(1),l=`M${X} ${(60-h/1).toFixed(1)}V${(60+h).toFixed(1)}`;if(x<=p+.02)a+=l;else b+=l}return S('0 0 390 120',`<path class="off" d="${b}"/><path class="on" d="${a}"/>`,'wwv','none')},
 b12:(p,t)=>`<i class="wsun" style="left:${(84-68*p).toFixed(1)}%;--d:${(p*70).toFixed(0)}px"></i>`+S('0 0 390 230',`<path class="l1" d="${wave(390,230,74,20,1.1,.6)}"/><path class="l2" d="${wave(390,230,118,20,1.3,2.6)}"/><path class="l3" d="${wave(390,230,168,15,1.5,4.4)}"/>`,'wland','none')};
const off=()=>{delete D.dataset.wd;delete D.dataset.wt;delete D.dataset.wl};
function dress(id,t){const f=document.getElementById('feed');if(!f)return;const L=[...f.querySelectorAll('.sl')],n=L.length;
 L.forEach((s,j)=>{const b=s.querySelector('.bgx');if(b)b.innerHTML=bg[id](n>1?j/(n-1):0,t,j);
  if(id==='b9'&&s.dataset.i!=='end'){const inn=s.querySelector('.in'),v=inn&&inn.querySelector('.qv');if(!inn||inn.querySelector('.way'))return;const h=document.createElement('div');h.className='way';
   if(v){h.appendChild(v)}else{const nm=t.name;h.innerHTML=/^﴿/.test(nm)?`<p class="qa">${nm}</p>`:`<p>${nm}</p>`}
   inn.prepend(h)}})}
/* «نحن نقصُّ عليك»: القصّة الطويلة تُقسم على بطاقتين بدل تصغير الخطّ. لا تنفصل جملة تنتهي بنقطتين عن آيتها، ولا السطر الصغير عمّا قبله. */
const bare=s=>s.replace(/<[^>]*>/g,'').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g,'').length;
function pages(C){const w=Math.min(innerWidth,520)-52,room=innerHeight-(innerHeight<=720?88:112)-90-150,out=[];
 const H=x=>{const s=typeof x==='string'?x:x.p;if(s)return Math.ceil(bare(s)/(w/9.3))*36+15;if(x.sm)return 24;return Math.ceil(bare(x.q||'')/(w/10.6))*48+68};
 C.forEach(c=>{if(c.t!=='tale'){out.push(c);return}
  const U=[];c.l.forEach((x,k)=>{const p=c.l[k-1],ps=typeof p==='string'?p:p&&p.p;if(k&&(x.sm||(ps&&/[:：]\s*$/.test(ps))))U[U.length-1].push(x);else U.push([x])});
  const h=u=>u.reduce((a,x)=>a+H(x),0),T=U.reduce((a,u)=>a+h(u),0),n=Math.min(U.length,Math.ceil(T/room));
  if(n<2){out.push(c);return}
  const P=[[]];let a=0;U.forEach((u,k)=>{const cur=P[P.length-1],left=U.length-k;if(cur.length&&P.length<n&&(a+h(u)/2>T/n*1||left<=n-P.length)){P.push([]);a=0}P[P.length-1].push(...u);a+=h(u)});
  P.forEach(l=>out.push({...c,l}))});
 return out}
const _r=run;run=function(t,o){const b=o&&o.bi!=null&&BAGS[o.bi],id=b&&W[b.id]&&!o.daily&&!o.rev&&!t.list?b.id:null;if(id==='b12')t={...t,cards:pages(t.cards)};off();
 if(id){D.dataset.wd=id;D.dataset.wt=t.id||'';if(id==='b12')D.dataset.wl=LAND[t.id]||'s'}
 const r=_r.apply(this,arguments);if(id){dress(id,t);try{fitAll()}catch(e){}}return r};
const _b=bag;bag=function(){off();return _b.apply(this,arguments)};
const _h=home;home=function(){off();return _h.apply(this,arguments)};
const B10=0;const _p=pzlShell;pzlShell=function(){off();if(B10)D.dataset.wd='b10';return _p.apply(this,arguments)};
/* أيّ شاشة أخرى لا بطاقات فيها ولا لغز: يُرفع العالم */
const mo=new MutationObserver(()=>{const a=document.getElementById('app');if(D.dataset.wd&&a&&!a.querySelector('#feed')&&!a.querySelector('.pzs'))off()});
const st=()=>{const a=document.getElementById('app');if(a)mo.observe(a,{childList:true})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',st);else st();
})();

;
/* ==== js/feat/151-mudgha-motion.js ==== */
/* «المُضغة» (b13): خيوطُ ضوءٍ رفيعة تخرج من النور ويمرّ فيها بريقٌ هادئ مرّةً واحدة عند فتح البطاقة، ثمّ تسكن. الكلام ثابت. ومن أوقف الحركة في جهازه يرى الخيوط ساكنة. */
(()=>{const D=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)');
/* الخيوط: منحنياتٌ تبدأ عند النور وتنساب إلى الأسفل، متناظرةٌ تقريبًا كعروقٍ دقيقة */
const strands=()=>{let base='',gl='';const T=[[-1,172,300,640],[-1,184,360,760],[-1,193,250,520],[-1,178,430,844],[1,174,320,700],[1,185,280,560],[1,193,390,790],[1,179,450,844]];
 T.forEach(([s,w,m,e],i)=>{const x=195,y=148,d=`M${x} ${y}C${x+s*w*.42} ${y+6+i%4*11} ${x+s*w*(.86+i%3*.06)} ${y+34+i%4*20} ${x+s*w} ${m}S${x+s*(w-7+i%3*7)} ${e-90} ${x+s*(w+3)} ${e}`;
  base+=`<path d="${d}"/>`;gl+=`<path pathLength="100" style="--i:${i}" d="${d}"/>`});
 return `<svg class="wst2" viewBox="0 148 390 696" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="mgF" gradientUnits="userSpaceOnUse" x1="0" y1="140" x2="0" y2="800"><stop offset="0" stop-color="#FFD9BC" stop-opacity=".62"/><stop offset=".45" stop-color="#F3B08F" stop-opacity=".22"/><stop offset="1" stop-color="#F3B08F" stop-opacity="0"/></linearGradient></defs><g class="b">${base}</g><g class="g">${gl}</g></svg>`};
let io=null;
const _r=run;run=function(){if(io){io.disconnect();io=null}const r=_r.apply(this,arguments);
 if(D.dataset.wd==='b13'){const f=document.getElementById('feed');if(!f)return r;
  f.querySelectorAll('.sl .bgx').forEach(b=>b.insertAdjacentHTML('beforeend',strands()));
  if(!still.matches){D.dataset.mg='1';   io=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.6){e.target.classList.add('mgo');o.unobserve(e.target)}}),{root:f,threshold:[.61]});
   f.querySelectorAll('.sl').forEach(s=>io.observe(s))}else delete D.dataset.mg}
 return r};
})();

;
/* ==== js/data/152-mudgha-tashkeel.js ==== */
/* تشكيل «المُضغة» (b13). القاعدة:
   ١) تشكيلٌ كامل: الآيات والأحاديث فقط (HD أدناه).
   ٢) حركةٌ أو حركتان: كلمةٌ قد تُقرأ خطأً (KEEP).
   ٣) بلا حركات، والشدّة تبقى: المواقف والأسئلة والأزرار والعناوين. */
(()=>{const b=BAGS.find(x=>x.id==='b13');if(!b)return;
const H=/[\u064B-\u0650\u0652]/g,bare=s=>s.replace(/[\u064B-\u0652]/g,'');
const HD=['أَلَا وَإِنَّ فِي الجَسَدِ مُضْغَةً، إِذَا صَلَحَتْ صَلَحَ الجَسَدُ كُلُّهُ، وَإِذَا فَسَدَتْ فَسَدَ الجَسَدُ كُلُّهُ، أَلَا وَهِيَ القَلْبُ',
'إِنَّ اللهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',
'فَمَنْ هَمَّ بِحَسَنَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللهُ لَهُ عِنْدَهُ حَسَنَةً كَامِلَةً','وَمَنْ هَمَّ بِسَيِّئَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللهُ لَهُ عِنْدَهُ حَسَنَةً كَامِلَةً',
'وَرَجُلٌ تَصَدَّقَ بِصَدَقَةٍ فَأَخْفَاهَا حَتَّى لَا تَعْلَمَ شِمَالُهُ مَا تُنْفِقُ يَمِينُهُ',
'السَّاعِي عَلَى الأَرْمَلَةِ وَالمِسْكِينِ كَالمُجَاهِدِ فِي سَبِيلِ اللهِ، أَوِ القَائِمِ اللَّيْلَ الصَّائِمِ النَّهَارَ','وَأَنَا وَكَافِلُ اليَتِيمِ فِي الجَنَّةِ هَكَذَا',
'وَاللهِ إِنِّي لَأَسْتَغْفِرُ اللهَ وَأَتُوبُ إِلَيْهِ فِي اليَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً',
'لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ مِنْ أَحَدِكُمْ إِذَا اسْتَيْقَظَ عَلَى بَعِيرِهِ قَدْ أَضَلَّهُ بِأَرْضِ فَلَاةٍ',
'إِنَّ اللهَ عَزَّ وَجَلَّ يَبْسُطُ يَدَهُ بِاللَّيْلِ لِيَتُوبَ مُسِيءُ النَّهَارِ، وَيَبْسُطُ يَدَهُ بِالنَّهَارِ لِيَتُوبَ مُسِيءُ اللَّيْلِ، حَتَّى تَطْلُعَ الشَّمْسُ مِنْ مَغْرِبِهَا',
'فَقَتَلَهُ، فَكَمَّلَ بِهِ مِئَةً','إِنَّمَا الصَّبْرُ عِنْدَ الصَّدْمَةِ الأُولَى',
'مَا يُصِيبُ المُسْلِمَ مِنْ نَصَبٍ وَلَا وَصَبٍ، وَلَا هَمٍّ وَلَا حُزْنٍ… حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللهُ بِهَا مِنْ خَطَايَاهُ',
'عَجَبًا لِأَمْرِ المُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ: إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ فَكَانَ خَيْرًا لَهُ',
'وَمَنْ يَتَصَبَّرْ يُصَبِّرْهُ اللهُ، وَمَا أُعْطِيَ أَحَدٌ عَطَاءً خَيْرًا وَأَوْسَعَ مِنَ الصَّبْرِ',
'أَنْ تَعْبُدَ اللهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ','فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ',
'احْفَظِ اللهَ يَحْفَظْكَ، احْفَظِ اللهَ تَجِدْهُ تُجَاهَكَ','يَا أَبَا بَكْرٍ، مَا ظَنُّكَ بِاثْنَيْنِ اللهُ ثَالِثُهُمَا',
'لَوْ أَنَّكُمْ كُنْتُمْ تَوَكَّلُونَ عَلَى اللهِ حَقَّ تَوَكُّلِهِ، لَرُزِقْتُمْ كَمَا تُرْزَقُ الطَّيْرُ، تَغْدُو خِمَاصًا وَتَرُوحُ بِطَانًا',
'هُمُ الَّذِينَ لَا يَسْتَرْقُونَ، وَلَا يَتَطَيَّرُونَ، وَلَا يَكْتَوُونَ، وَعَلَى رَبِّهِمْ يَتَوَكَّلُونَ',
'قُلْ: آمَنْتُ بِاللهِ، فَاسْتَقِمْ','أَتْقَاهُمْ'];
/* بطاقات الترتيب: كلمات الحديث أو الآية أو الدعاء */
const BW=['إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى','لَا تَقْنَطُوا مِنْ رَحْمَةِ اللهِ إِنَّ اللهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا','إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُمْ بِغَيْرِ حِسَابٍ','اللَّهُمَّ إِنِّي أَسْأَلُكَ الهُدَى وَالتُّقَى وَالعَفَافَ وَالغِنَى'];
const M=new Map(HD.map(h=>[bare(h),h])),MW=new Map(BW.map(h=>[bare(h),h.split(' ')]));
const KEEP={'مضغة':'مُضغة','يكتب':'يُكتب','تكتب':'تُكتب','حسم':'حُسم','وزنت':'وُزنت','سئل':'سُئل','توفي':'تُوفّي','ذكر':0,'ودفن':'ودُفن','أدفن':'أُدفن','يشاكها':'يُشاكها','يعطاه':'يُعطاه','يعمل':0,'خماصا':'خِماصًا','بطانا':'بِطانًا','أطع':'أطِع','وصم':'وصُم','سأقدم':'سأُقدَّم','قلت':'قلتَ','أمرت':'أمرتُ','أدركت':'أدركتُ','وحمدت':'وحمدتُ','صمم':0,'تروى':'تُروى','عيال':0,'قف':'قِف','أذى':'أذًى','عذرتك':'عذرتُكِ','عليك':0,'آمنت':'آمنتُ','كنت':0,'فعلت':0};
/* كلماتٌ يلتبس معناها أو إعرابها بلا حركتها، تبقى كما كُتبت */
const AS=new Set(['مَن','ومَن','قاتلُ','قاتلَ','الموتُ','جبريلُ','النبيَّ','أجيرٌ','الملكَ','ذُكر','ذُكّر','يُقبل','يُعمل','كنتُ','وكنتُ','لصحبتُك']);
const light=(s,tl)=>s.replace(/[\u0621-\u0652]+/g,w=>{if(!tl&&AS.has(w))return w;const k=KEEP[bare(w)];return k||w.replace(H,'')});
const quote=s=>s.replace(/«([^«»]+)»/g,(a,x)=>{const e=(x.match(/[.!؟]$/)||[''])[0],h=M.get(bare(e?x.slice(0,-1):x));return h?'«'+h+e+'»':a});
/* نصٌّ عاديّ: تُفصل عنه الآيات ﴿﴾ والأحاديث المعروفة قبل تخفيف التشكيل */
const txt=(s,hd)=>s.split(/(﴿[^﴾]*﴾)/).map(p=>p[0]==='﴿'?p:hd?quote(p).split(/(«[^»]*»)/).map(x=>x[0]==='«'&&M.has(bare(x.replace(/[«».]/g,'')))?x:light(x)).join(''):light(p)).join('');
b.titles.forEach(t=>{t.name=light(t.name,1);(t.cards||[]).concat(t.more||[]).forEach(c=>{
 ['k','q','h','u'].forEach(f=>{if(typeof c[f]==='string')c[f]=txt(c[f])});
 ['r','x'].forEach(f=>{if(typeof c[f]==='string')c[f]=txt(c[f],1)});
 if(typeof c.s==='string')c.s=light(c.s);
 if(Array.isArray(c.o))c.o=c.o.map(x=>txt(x));
 if(c.p&&Array.isArray(c.p))c.p=c.p.map(p=>p.map(x=>light(x)));
 if(c.m)c.m=c.m.map(m=>[m[0],txt(m[1])]);
 if(c.w&&c.t==='build'){const w=MW.get(c.w.map(bare).join(' '));if(w)c.w=w}
 if(c.l)c.l=c.l.map(l=>{if(typeof l==='string')return txt(l);if(l.p)return{...l,p:txt(l.p)};if(l.sm)return{...l,sm:light(l.sm)};if(l.q)return{...l,q:M.get(bare(l.q))||l.q,s:l.s&&light(l.s)};return l})})});
})();

;
/* ==== js/feat/154-bd-book.js ==== */
/*BD-BOOK*/(function(){
/* «بينَ الدفّتين» (b17): «إعدادات بينَ الدفّتين» خلف أيقونة الحقيبة، وفيها طريقة القراءة: «الكتاب كاملًا» (الأصل) أو «بطاقات».
   الكتاب: نصّ «المفيد في علوم الكتاب المجيد» مع مراجعة وتمرين واختبار لكلّ باب، من books/bayna-daffatayn.enc (مشفَّر بكلمة سرّ «رحلات»، يُنزَّل عند الطلب فقط).
   يُحفظ على الجهاز: hqBdMode، hqBdBook (التقدّم). لا يمسّ البطاقات ولا تقدّمها.
   والقارئ نفسه يعرض كتابًا ثانيًا: «أصلها ثابت» (توحيد ربّ العبيد)، من زرّ [data-asl] في «رحلات». الكتابان في BK، و use() يبدّل بينهما. */
if(typeof BAGS==='undefined'||typeof bag!=='function')return;
const iB=()=>BAGS.findIndex(b=>b.id==='b17');if(iB()<0)return;
const app=document.getElementById('app'),KM='hqBdMode';
/* الأصل: الكتاب كاملًا. البطاقات لمن اختارها من الترس */
const mode=()=>{try{return localStorage.getItem(KM)!=='cards'}catch(e){return true}};
const BK={
 bd:{data:'books/bayna-daffatayn.enc?v=dd42a2fa28',ks:'hqBdBook',N:30,cls:'',t:'بين الدفّتين',sub:'المفيد في علوم الكتاب المجيد',small:'طبعة ٢٠٢٧',gear:1},
 asl:{data:'books/asluha-thabit.enc?v=f311ddee04',ks:'hqAslBook',N:7,cls:' bk-asl',t:'أصلها ثابت',sub:'توحيد ربّ العبيد',tree:1,nh:/^(وفي حديث|وقد نظم|يقول |نشرت|اما المسلم|في كلمه)/}};
for(const k in BK){const o=BK[k];o.S={d:{},last:0};try{o.S=Object.assign(o.S,JSON.parse(localStorage.getItem(o.ks)||'{}'))}catch(e){}}
let B=BK.bd,S=B.S,N=B.N,D=null;const use=k=>{B=BK[k];S=B.S;N=B.N;D=B.D||null};
const save=()=>{try{localStorage.setItem(B.ks,JSON.stringify(S))}catch(e){}};
const ar=x=>String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[c]);
const ay=s=>ar(esc(s)).replace(/﴿(?![٠-٩])[^﴾]*﴾/g,'<span class="bk-ay">$&</span>');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.replace(/[\u064b-\u065f\u0670\u0640\u06d6-\u06ed\u200e\u200f]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const ORD='الأوّل الثاني الثالث الرابع الخامس السادس السابع الثامن التاسع العاشر'.split(' '),ONE='الحادي الثاني الثالث الرابع الخامس السادس السابع الثامن التاسع'.split(' ');
const bab=c=>'الباب '+(c<=10?ORD[c-1]:c<20?ONE[c-11]+' عشر':c===20?'العشرون':c<30?ONE[c-21]+' والعشرون':'الثلاثون');
let cur=0,tab='r',jump=null,ret=0;
const load=()=>{const o=B;return o.P||(o.P=fetch(o.data).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>RIHPASS.dec(t)).then(t=>{o.D=JSON.parse(t);if(B===o)D=o.D}).catch(e=>{o.P=null;throw e}))};
const nam=c=>c?D.l[c].n:'مقدّمة';
const $=s=>app.querySelector(s);

/* ===== الإعدادات ===== */
const GEAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>';
const close=()=>document.querySelectorAll('.bdset').forEach(x=>x.remove());
function openSet(){close();const b=mode(),el=document.createElement('div');el.className='bdset';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','إعدادات بينَ الدفّتين');
 el.innerHTML=`<div class="bdset-c"><div class="bdset-h"><b>إعدادات بينَ الدفّتين</b><button class="bdset-x" data-bdx aria-label="إغلاق">✕</button></div><p class="zdlbl">طريقة القراءة</p><div class="zdseg bdskin" role="group" aria-label="طريقة القراءة"><button data-bdm="" class="${b?'':'on'}" aria-pressed="${!b}"><i class="zsk c1" aria-hidden="true"></i>بطاقات</button><button data-bdm="book" class="${b?'on':''}" aria-pressed="${b}"><i class="zsk c2" aria-hidden="true"></i>الكتاب كاملًا</button></div></div>`;
 document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'))}

/* ===== الغلاف والفهرس: صفحة مستقلّة بشكل الكتاب، لا بشكل الحقيبة ===== */
function font(){if(document.getElementById('bkfont'))return;const l=document.createElement('link');l.id='bkfont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&display=swap';document.head.appendChild(l)}
function home(){font();app.innerHTML=`<section class="bkf${B.cls}"><div class="bkf-bar"><button class="bk-lk" data-bkout aria-label="رجوع">رحلات</button>${B.gear?`<button class="bk-gear" data-bkset aria-label="إعدادات بينَ الدفّتين">${GEAR}</button>`:''}</div><header class="bk-cover">${B.tree?`<svg viewBox="0 0 300 236" aria-hidden="true"></svg>`:''}<h1>${B.t}</h1><h2>${B.sub}</h2><p>حسن علي عبد الرحمن</p><small>${B.small||''}</small></header><div class="bkf-idx"><p class="bk-wait">يُحمَّل الكتاب…</p></div></section>`;
 const w=$('.bkf-idx'),y=ret;ret=0;scrollTo(0,0);if(window.SYSBACK)SYSBACK.sync();
 load().then(()=>{if(!w.isConnected)return;const row=(c,n)=>`<button class="bk-row" data-bk="${c}"><span>${nam(c)}</span><i></i><span>${S.d[c]!=null?'تمّ':n}</span></button>`;
  w.innerHTML=`<input type="search" placeholder="بحث في الكتاب" aria-label="بحث في الكتاب"><div class="bkf-h"></div><nav class="bkf-l" aria-label="فهرس الكتاب">${S.last?`<p class="bk-last"><button class="bk-lk" data-bk="${S.last}">تابع من: ${nam(S.last)}</button></p>`:''}<h2>الفهرس</h2>${row(0,'')}${D.p.map(p=>`<h3>${p.n}</h3>`+p.c.map(c=>typeof c==='string'?`<div class="bk-row bk-off"><span>${c}</span><i></i><span>لاحقًا</span></div>`:row(c,ar(c))).join('')).join('')}</nav><div class="bk-foot"><button class="bk-lk" data-bkmix>اختبار من الكتاب كلّه</button></div>`;
  let tm;w.querySelector('input').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>find(w,e.target.value),200)};
  if(B.tree)tree();if(y)scrollTo(0,y)},()=>{w.innerHTML='<p class="bk-wait">لم يُحمَّل الكتاب. تأكّد من الاتصال، ثم أعد فتح الصفحة.</p>'})}
const _bag=bag;bag=function(i){if(+i===iB()){use('bd');if(mode()){close();home();return}}return _bag.apply(this,arguments)};
function mixed(){const all=[];for(let c=1;c<=N;c++)D.l[c].q.forEach(q=>all.push(q));
 app.innerHTML='<section class="bkf'+B.cls+'"><header class="bkf-top"><div><button class="bk-lk" data-bkx aria-label="رجوع">الفهرس</button><span>'+B.t+'</span></div><h1>اختبار عام</h1></header><div class="bkf-b bk-solo" aria-live="polite"></div></section>';quiz(mix(all).slice(0,10));scrollTo(0,0);if(window.SYSBACK)SYSBACK.sync()}
function find(w,q){const v=norm(q.trim()),on=v.length>1;w.querySelector('.bkf-l').hidden=on;const h=w.querySelector('.bkf-h');if(!on){h.innerHTML='';return}
 const r=D.b.map((x,i)=>[x,i]).filter(([x])=>norm(x[1]).includes(v));
 h.innerHTML=`<p>${r.length?`عدد المواضع: ${ar(r.length)}${r.length>40?'، وهذه الأربعون الأولى':''}`:'لا نتائج.'}</p>`+r.slice(0,40).map(([x,i])=>`<button class="bk-hit" data-bkh="${i}"><small>${nam(x[0])}</small>${ar(esc(x[1].length>170?x[1].slice(0,170)+'…':x[1]))}</button>`).join('')}

/* شجرة الغلاف: ورقة لكلّ باب، تمتلئ حين يتمّ اختباره */
const SV=al=>{let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,tips=[];let d='',rt='';
 const seg=(x,y,a,l,w,dep)=>{const b=(R()-.5)*.5,mx=x+Math.cos(a+b)*l*.55,my=y+Math.sin(a+b)*l*.55,ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;
  d+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`;
  if(dep<3)tips.push([ex,ey,a]);if(!dep)return;const n=dep===4?3:2;for(let i=0;i<n;i++){const s=(i-(n-1)/2)*(dep===4?.72:.78)+(R()-.5)*.25;seg(ex,ey,a+s,l*(.74+R()*.12),w*.62,dep-1)}};
 seg(150,186,-Math.PI/2,52,7,4);
 const root=(x,y,a,l,w,dep)=>{const ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l*.62;rt+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${(x+Math.cos(a)*l*.6).toFixed(1)} ${(y+2).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`;if(dep){root(ex,ey,a-.4,l*.62,w*.55,dep-1);root(ex,ey,a+.45,l*.6,w*.55,dep-1)}};
 [[.25,44],[.95,32],[1.57,34],[2.2,32],[2.89,44]].forEach(([a,l])=>root(150,186,a,l,3.4,2));
 tips.sort((a,b)=>b[1]-a[1]);const st=tips.length/al,pick=[];for(let i=0;i<al;i++)pick.push(tips[Math.floor(i*st)]);
 return n=>`<g fill="none" stroke="currentColor" stroke-linecap="round">${rt}${d}<path d="M30 187H270" stroke-width=".7" stroke-dasharray="1 4"/></g>`+pick.map(([x,y,a],i)=>`<path class="bk-lf${i<n?' on':''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a*57.3).toFixed(0)})" d="M0 0C3-5 9-5 13 0C9 5 3 5 0 0Z"/>`).join('')};
function tree(){const al=D.p.reduce((a,p)=>a+p.c.length,0),n=Object.keys(S.d).length;$('.bk-cover svg').innerHTML=SV(al)(n);$('.bk-cover small').textContent=n?`اكتملت ${ar(n)} من ${ar(al)}`:'مع كلّ باب تتمّه تمتلئ ورقة'}

/* ===== الباب ===== */
function show(c,t){cur=c;tab=t||'r';if(c){S.last=c;save()}const l=D.l[c];
 const T=c?[['r','المتن'],['f','مراجعة'],...(l.g?[['g','تمرين']]:[]),['q','اختبار']]:[];
 app.innerHTML=`<section class="bkf${B.cls}"><header class="bkf-top"><div><button class="bk-lk" data-bkx aria-label="رجوع">الفهرس</button><span>${B.t}</span></div>${c?`<p>${bab(c)}</p>`:''}<h1>${nam(c)}</h1></header>${c?`<div class="bkf-tabs" role="tablist">${T.map(([k,n])=>`<button role="tab" data-bkt="${k}" aria-selected="${k===tab}">${n}</button>`).join('')}</div>`:''}<div class="bkf-b${c?'':' bk-solo'}" aria-live="polite"></div></section>`;
 ({r:read,f:rev,g:l&&l.g&&l.g.k==='order'?order:sort,q:quiz})[tab]();
 if(jump==null)scrollTo(0,0);else{const e=document.getElementById('bk'+jump);jump=null;if(e){e.classList.add('bk-here');e.scrollIntoView({block:'center'})}}
 if(window.SYSBACK)SYSBACK.sync()}
const body=h=>{const b=$('.bkf-b');b.innerHTML=h;return b};
function read(){const c=cur,hs=[];const t=D.b.map((r,i)=>[r,i]).filter(([r])=>r[0]===c).map(([r,i])=>{const p=r[1],h=/[:؟]$/.test(p)&&p.length<75&&!(B.nh&&B.nh.test(norm(p)))&&!/^[-\d]/.test(p)&&!/[﴿«]/.test(p);if(h)hs.push([i,p.replace(/:$/,'')]);
  return h?`<h3 id="bk${i}">${ay(p.replace(/:$/,''))}</h3>`:`<p id="bk${i}"${/^(-|\d+[-.])/.test(p)?' class="bk-li"':''}>${ay(p.replace(/^-\s*/,'– '))}</p>`}).join('');
 body(`<div class="bk-rd">${hs.length>4?`<details class="bk-toc"><summary>عناوين الباب</summary>${hs.map(([i,x])=>`<button data-bkto="${i}">${ar(esc(x))}</button>`).join('')}</details>`:''}${t}<div class="bk-nx">${c?`<button class="bk-lk" data-bk="${c-1}">السابق</button>`:'<span></span>'}${c<N?`<button class="bk-lk" data-bk="${c+1}">${nam(c+1)}</button>`:''}</div></div>`)}
function rev(){body('<p class="bk-key">أسئلة مبسّطة على أهمّ ما في الباب، وليست من نصّ المؤلّف. اضغط على السؤال لترى جوابه.</p>'+D.l[cur].f.map(([a,b])=>`<details class="bk-qa"><summary>${ay(a)}</summary><p><b>الجواب:</b> ${ay(b)}</p></details>`).join(''))}
const again='<button class="bk-btn" data-bkt="g">إعادة</button>';
function sort(){const g=D.l[cur].g,it=mix(g.i);let k=0,m=0;
 const b=body(`<div><h2>${g.t}</h2><div class="bk-now"></div><p class="bk-msg">اختر الخانة المناسبة.</p><div class="bk-bk">${g.b.map((x,i)=>`<div><button data-bkfb="${i}">${ay(x)}</button><ul></ul></div>`).join('')}</div><div class="bk-fin"></div></div>`),q=s=>b.querySelector(s),st=()=>{q('.bk-now').innerHTML=ay(it[k][0])};st();
 b.firstChild.onclick=e=>{const x=e.target.closest('[data-bkfb]');if(!x||k>=it.length)return;if(+x.dataset.bkfb!==it[k][1]){m++;q('.bk-msg').textContent='غير صحيح.';return}
  x.nextElementSibling.insertAdjacentHTML('beforeend',`<li>${ay(it[k][0])}</li>`);k++;q('.bk-msg').textContent=k<it.length?`صحيح. بقي ${ar(it.length-k)}.`:'';if(k<it.length)st();else{q('.bk-now').textContent=m?`انتهى التمرين. عدد الأخطاء: ${ar(m)}`:'انتهى التمرين بلا خطأ';q('.bk-fin').innerHTML=again}}}
function order(){const g=D.l[cur].g;let k=0;
 const b=body(`<div><h2>${g.t}</h2><p class="bk-msg">اختر الأوّل، ثم الذي يليه.</p>${mix(g.i).map(x=>`<button class="bk-opt" data-bkfm="–" data-bkfo="${g.i.indexOf(x)}"><span>${ay(x)}</span></button>`).join('')}<div class="bk-fin"></div></div>`),q=s=>b.querySelector(s);
 b.firstChild.onclick=e=>{const x=e.target.closest('[data-bkfo]');if(!x||x.dataset.bkfok)return;if(+x.dataset.bkfo!==k){q('.bk-msg').textContent='غير صحيح. هناك ما يسبقه.';return}
  k++;x.dataset.bkfok=1;x.dataset.bkfm=ar(k);x.style.fontWeight=700;q('.bk-msg').textContent=k<g.i.length?'صحيح. ما الذي يليه؟':'انتهى الترتيب.';if(k===g.i.length){[...b.querySelectorAll('[data-bkfo]')].sort((a,c)=>a.dataset.bkfo-c.dataset.bkfo).forEach(y=>q('.bk-fin').before(y));q('.bk-fin').innerHTML=again}}}
function quiz(m10){const c=m10?0:cur,qs=m10||D.l[c].q;let k=0,ok=0;
 const draw=()=>{const Q=qs[k],b=body(`<div><p class="bk-n">السؤال ${ar(k+1)} من ${ar(qs.length)}</p><h2>${ay(Q[0])}</h2>${mix([1,2,3]).map((i,m)=>`<button class="bk-opt" data-bkfm="${'أبج'[m]}" data-bkfi="${i}"><span>${ay(Q[i])}</span></button>`).join('')}<div class="bk-msg"></div></div>`);
  b.firstChild.onclick=e=>{const x=e.target.closest('[data-bkfi]');if(!x||x.disabled)return;const r=x.dataset.bkfi==='1';b.querySelectorAll('[data-bkfi]').forEach(y=>{y.disabled=true;if(y.dataset.bkfi==='1')y.classList.add('bk-good')});if(r)ok++;else x.classList.add('bk-bad');
   const m=b.querySelector('.bk-msg');m.innerHTML=`<p><b>${r?'صحيح.':'خطأ.'}</b> ${ay(Q[4])}</p><button class="bk-btn">${k+1<qs.length?'السؤال التالي':'النتيجة'}</button>`;m.querySelector('.bk-btn').onclick=()=>{k++;k<qs.length?draw():end()}}};
 const end=()=>{if(c){S.d[c]=Math.max(S.d[c]||0,ok);save()}body(`<p>النتيجة: <b>${ar(ok)} من ${ar(qs.length)}</b></p>${c&&c<N?`<button class="bk-btn" data-bk="${c+1}">${nam(c+1)}</button>`:''}${c?'<button class="bk-btn" data-bkt="q">إعادة الاختبار</button>':'<button class="bk-btn" data-bkmix>اختبار جديد</button>'}`)};draw()}

/* ===== الربط ===== */
function scan(){const s=$(':scope>.scr.open');if(!s||!s.querySelector(`[data-play^="${iB()}."]`)){if(!s)close();return}
 const h=s.querySelector('.bar .hic');if(h&&!h.classList.contains('bdset-btn')){h.classList.add('bdset-btn');h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-label','إعدادات بينَ الدفّتين');h.insertAdjacentHTML('beforeend','<i class="zkset-g" aria-hidden="true">'+GEAR+'</i>')}}
document.addEventListener('click',e=>{const x=s=>e.target.closest&&e.target.closest(s);let b;const stop=()=>{e.stopPropagation();e.preventDefault()};
 if(x('.hic.bdset-btn')||x('[data-bkset]')){stop();openSet();return}
 if(b=x('[data-bdm]')){stop();try{if(b.dataset.bdm)localStorage.setItem(KM,'book');else localStorage.setItem(KM,'cards')}catch(_){}close();bag(iB());return}
 const p=x('.bdset');if(p&&(x('[data-bdx]')||!x('.bdset-c'))){stop();close();return}
 if(x('[data-bkout]')){stop();if(window.RIHLAT)RIHLAT.open();return}
 if(x('[data-bkmix]')){e.stopPropagation();mixed();return}
 if(x('[data-asl]')){stop();if(window.RIHPASS&&!RIHPASS.open())return;use('asl');home();return}
 if(x('[data-bkx]')){e.stopPropagation();if(B===BK.bd)bag(iB());else home();return}
 /* html[data-bk=…] اسم الحقيبة المفتوحة في تصاميم b1 b2 b3 b8 b14: ليس زرًّا */
 if(b=x('[data-bk]:not(html)')){e.stopPropagation();if(b.closest('.bkf-idx'))ret=scrollY;show(+b.dataset.bk);return}
 if(b=x('[data-bkh]')){e.stopPropagation();jump=+b.dataset.bkh;show(D.b[jump][0]);return}
 if(b=x('[data-bkt]')){e.stopPropagation();show(cur,b.dataset.bkt);return}
 if(b=x('[data-bkto]')){e.stopPropagation();$('.bkf .bk-toc').open=false;document.getElementById('bk'+b.dataset.bkto).scrollIntoView({block:'start'})}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')close();const a=document.activeElement;if((e.key==='Enter'||e.key===' ')&&a&&a.classList&&a.classList.contains('bdset-btn')){e.preventDefault();openSet()}});
new MutationObserver(scan).observe(app,{childList:true});scan();
})();

;
/* ==== js/feat/156-rihlat-pass.js ==== */
/*RIHLAT-PASS*/(function(){
/* «رحلات» مقفلة بكلمة سرّ إلى أن تُراجَع. القفل يُرفع عن الجميع بجعل PASS_ON=false.
   تُفتح مرّة واحدة على كلّ جهاز (hqRihKey2). نصّ كتابي «بينَ الدفّتين» و«أصلُها ثابت» مشفَّر بالكلمة نفسها (AES-GCM)؛ أمّا بطاقات b17 فقفلها في الواجهة فقط. */
const PASS_ON=true,CFG={"s":"8mUsz6j8e6N+L8jI2IqfYw==","n":600000,"t":"UULhVIB9lpAkO91vf8uT9yZHlOPKkmqDWCYTiT7T5xlH8blXfA=="};
const K='hqRihKey2',app=document.getElementById('app');
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const get=()=>{try{return localStorage.getItem(K)||''}catch(e){return ''}};
let mem='';const raw=()=>mem||get(),open=()=>!PASS_ON||!!raw();
const dec=async(s,k)=>{const b=un(s);return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12)))};
async function tryPass(p){const w=p.toLowerCase().replace(/[^a-z0-9\u0621-\u064A]/g,'').replace(/\u0640/g,'');if(!w)return false;
 const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(w),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:un(CFG.s),iterations:CFG.n,hash:'SHA-256'},m,{name:'AES-GCM',length:256},true,['decrypt']);
 try{await dec(CFG.t,k)}catch(e){return false}
 mem=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.exportKey('raw',k))));try{localStorage.setItem(K,mem)}catch(e){}return true}
window.RIHPASS={open,dec:async s=>{const k=await crypto.subtle.importKey('raw',un(raw()),'AES-GCM',false,['decrypt']);return new TextDecoder().decode(await dec(s,k))}};
if(!PASS_ON||typeof BAGS==='undefined'||!window.RIHLAT)return;
const iB=()=>BAGS.findIndex(b=>b.id==='b17');
/* كلّ طريق إلى b17 يمرّ من هنا */
if(typeof bag==='function'){const _b=bag;bag=function(i){if(+i===iB()&&!open()){RIHLAT.open();return}return _b.apply(this,arguments)}}
if(typeof run==='function'){const _r=run;run=function(t,o){if(o&&+o.bi===iB()&&!open()){RIHLAT.open();return}return _r.apply(this,arguments)}}
function gate(){const s=app.querySelector(':scope>.rhs');if(!s||open()||s.querySelector('.rpw'))return;
 const c=s.querySelector('.nbc'),n=s.querySelector('.nbn');if(n)n.remove();if(!c)return;c.querySelectorAll('[data-bag],[data-asl]').forEach(b=>{b.removeAttribute('data-bag');b.removeAttribute('data-asl');b.disabled=true;b.classList.add('rlkd')});
 c.insertAdjacentHTML('afterend',`<form class="rpw" autocomplete="off"><label for="rpwi">«رحلات» قيد المراجعة. اكتب كلمة السرّ لتفتحها.</label><div><input id="rpwi" type="text" dir="auto" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="كلمة السرّ"><button type="submit">فتح</button></div><p role="alert"></p></form>`);
 const f=s.querySelector('.rpw'),m=f.querySelector('p'),b=f.querySelector('button');
 f.onsubmit=async e=>{e.preventDefault();b.disabled=true;m.textContent='';let ok=false,er='كلمة السرّ غير صحيحة.';try{ok=await tryPass(f.querySelector('input').value)}catch(x){er='تعذّر الفتح في هذا المتصفّح.'}b.disabled=false;if(ok)RIHLAT.open();else m.textContent=er}}
new MutationObserver(gate).observe(app,{childList:true});gate();
})();

;
/* ==== js/data/157-rest-extra.js ==== */
/* «استراحة المسافر»: زيادات يدويّة على الألعاب (اختياريّة).
   الألعاب تقرأ محتوى كلّ الحقائب وحدها: حقيبةٌ جديدة فيها بطاقات game أو match أو order أو build أو dua أو zk تدخل الألعاب بلا أيّ تعديل هنا.
   هذا الملفّ لِما تريده في الألعاب ولا بطاقة له في حقيبة. b = رقم الحقيبة التي يُحسب عليها (مثل 'b6').
   ولإبعاد بطاقةٍ أو عنوانٍ أو حقيبةٍ كاملة عن الألعاب: أضف rest:0 إليها في ملفّها. */
const REST_EXTRA={
 belt:[/* {b:'b6',q:'السؤال؟',o:['الجواب','خيار','خيار'],a:0,r:'الدليل أو الشرح',s:'المصدر'} */],
 word:[/* {b:'b6',w:'السواك',q:'التلميح، ومكان الكلمة ـــ',s:'المصدر'} */],
 lamp:[/* {b:'b5',h:'عنوان',x:'نصٌّ كامل من ٧ إلى ٢٢ كلمة',s:'المصدر'} */],
 line:[/* {b:'b12',q:'رتّب…',o:['الأوّل','الثاني','الثالث','الرابع'],s:'المصدر'} */],
 tags:[/* {b:'b2',q:'صِل…',p:[['هذا','بهذا'],['وهذا','بهذا'],['وهذا','بهذا']],s:'المصدر'} */]
};

;
/* ==== js/feat/158-rest.js ==== */
/* «استراحة المسافر» (b10): خمس ألعاب جديدة مكان الألغاز السبعة.
   belt سير الحقائب · word حروف مسافرة · lamp حبل الفوانيس · line خطّ القطار · tags بطاقات الأمتعة
   المحتوى يُجمع من BAGS عند فتح اللعبة (دالّة POOL)، فكلّ حقيبة جديدة تدخل وحدها. الزيادات اليدويّة في js/data/157-rest-extra.js.
   المحفوظ: S.pzl[id]={n مرّات اللعب، st أفضل نجوم}، وS.rst={from الحقيبة المختارة، seen، miss}. الألغاز القديمة باقية في 034-puzzles.js (يستعملها «الطريق»). */
(()=>{
const IX=BAGS.findIndex(b=>b.id==='b10');if(IX<0)return;const B10=BAGS[IX];
const GM=[
 {id:'belt',n:'سير الحقائب',d:'التقط الحقيبة التي تحمل الجواب',N:7},
 {id:'word',n:'حروف مسافرة',d:'صِل الحروف لتكتمل الكلمة',N:4},
 {id:'tags',n:'بطاقات الأمتعة',d:'اربط كلّ حقيبة ببطاقتها',N:3},
 {id:'lamp',n:'حبل الفوانيس',d:'أضئ الدعاء كلمة بعد كلمة',N:3},
 {id:'line',n:'خطّ القطار',d:'رتّب المحطّات… ثم أطلق القطار',N:3}];
B10.items=GM;
const st=()=>S.rst||(S.rst={from:'',seen:{},miss:{}});
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const bare=s=>s.replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g,'').replace(/ٱ/g,'ا');
const isMus=s=>/[ٱࣰࣱࣲۡ]/.test(s);
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const el=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- جمع المحتوى من الحقائب ---------- */
const OKSRC=/البخاري|مسلم|صحيح|صح[ّ]?ح|صحّح|حس[ّ]?ن|متّفق/,BADSRC=/ضعيف|ضعّف|لم أعرف|راوٍ لم|مختلف/;
/* «رحلات» المقفلة بكلمة سرّ لا تظهر أسئلتها هنا حتى تُفتح (156-rihlat-pass.js) */
const shut=id=>id==='b17'&&!!window.RIHPASS&&!RIHPASS.open();
function cards(f){BAGS.forEach(b=>{if(b.rest===0||shut(b.id)||b.kind==='puzzle')return;(b.titles||[]).forEach(t=>{if(t.rest!==0)(t.cards||[]).forEach(c=>{if(c.rest!==0)f(c,b.id)})})})}
const clean=s=>typeof s==='string'&&!/[<>]/.test(s);
function chunks(w){const n=w.length<=7?w.length:Math.min(7,Math.max(5,Math.round(w.length/3))),o=[];for(let k=0;k<n;k++)o.push(w.slice(Math.round(k*w.length/n),Math.round((k+1)*w.length/n)).join(' '));return o}
const okLamp=o=>o.length>=4&&new Set(o).size===o.length&&o.every(x=>x.length<=42);
const POOLS={
 belt(add){cards((c,b)=>{if(c.t==='game'&&!c.tz&&clean(c.q)&&c.q.length<=130&&c.o&&c.o.length>=2&&c.o.every(x=>clean(x)&&x.length<=38))add({b,q:c.q,o:c.o,a:c.a,r:c.r,s:c.s,k:c.q})})},
 word(add){const ok=w=>/^[ء-ي]{3,7}$/.test(w)&&!/^(ال|و|ب)?(الله|لله|محمد)$/.test(w);
  cards((c,b)=>{
   if(c.t==='dua'&&c.g&&OKSRC.test(c.s||'')&&!BADSRC.test(c.s))c.g.forEach(([w,m])=>{const p=bare(w).trim();if(ok(p)&&c.x.includes(w)){const W=c.x.split(/\s+/),i=W.findIndex(x=>x.includes(w));if(i<0)return;const f=W.slice(Math.max(0,i-5),i+5).join(' ');add({b,w:p,v:w,m,q:(i>5?'…':'')+f.replace(w,'ـــ')+(i+5<W.length?'…':''),s:c.s,k:f})}});
   if(c.t==='game'&&!c.tz&&clean(c.q)&&c.o&&c.q.length<=110){const p=bare(c.o[c.a]||'').trim();if(ok(p))add({b,w:p,v:c.o[c.a],q:c.q,s:c.s,r:c.r,k:c.q})}});
  if(typeof WD!=='undefined')WD.forEach(([w,q,s])=>{if(ok(w))add({b:'b6',w,v:w,q,s,k:q})})},
 lamp(add){cards((c,b)=>{
   if((c.t==='dua'||c.t==='zk')&&clean(c.x)&&!/[﴿ٱ]/.test(c.x)&&OKSRC.test(c.s||'')&&!BADSRC.test((c.s||'')+(c.g||''))){const w=c.x.trim().split(/\s+/);if(w.length<7||w.length>22)return;const o=chunks(w);if(okLamp(o))add({b,h:c.h||'أضئ الدعاء بترتيبه',o,x:c.x,s:c.s,k:c.x})}
   if(c.t==='build'&&c.w.length>=4){const o=chunks(c.w);if(okLamp(o))add({b,h:c.q.replace(/:$/,''),o,x:c.w.join(' '),s:c.s,k:c.w.join(' ')})}})},
 line(add){cards((c,b)=>{if(c.t==='order'&&c.o.length>=4&&c.o.length<=6&&c.o.every(clean))add({b,q:c.q.replace(/:$/,''),o:c.o,r:c.r,s:c.s,k:c.q})});
  PATHS.forEach(p=>{const n=Math.min(5,p.s.length);for(let i=0;i+n<=p.s.length;i+=Math.max(1,p.s.length-n)){add({b:'b6',q:p.n+': رتّب السنن',o:p.s.slice(i,i+n).map(x=>x[0]),s:[...new Set(p.s.slice(i,i+n).map(x=>x[1]))].join('، '),k:p.n+i});if(p.s.length===n)break}});
  const su=(BAGS.find(b=>b.id==='b4')||{titles:[]}).titles.filter(t=>t.no);if(su.length>=5)for(let k=0;k<3;k++){const p=shuffle(su).slice(0,5).sort((a,b)=>a.no-b.no);add({b:'b4',q:'رتّب السور كما في المصحف',o:p.map(t=>'سورة '+t.name),s:p.map(t=>t.name+' '+ar(t.no)).join('، '),k:'sura'+k})}},
 tags(add){cards((c,b)=>{if(c.t==='match'&&c.p.length>=3&&new Set(c.p.map(x=>x[1])).size===c.p.length&&c.p.flat().every(x=>clean(x)&&x.length<=62))add({b,q:(c.q||'').replace(/:$/,''),p:c.p.slice(0,5),s:c.s,k:c.q})});
  const pz=BAGS.find(b=>b.kind==='prizes');if(pz&&pz.rest!==0){const L=shuffle(pz.items.filter(x=>x.p.length<=44&&x.d.length<=62));for(let k=0;k<6;k++){const g=new Set(),p=[];L.slice(k*3).concat(L).forEach(x=>{if(p.length<4&&!g.has(x.g)&&!p.some(y=>y[1]===x.p)){g.add(x.g);p.push([x.d,x.p,x.s])}});if(p.length>=3)add({b:pz.id,q:'صِل كلّ عملٍ بجائزته',p,s:[...new Set(p.map(x=>x[2]))].join('، '),k:'pz'+p[0][0]})}}}
};
function pool(id,from){const o=[],k=new Set();const add=x=>{if((!from||x.b===from)&&!k.has(x.k)){k.add(x.k);o.push(x)}};POOLS[id](add);((typeof REST_EXTRA!=='undefined'&&REST_EXTRA[id])||[]).filter(x=>!shut(x.b)).forEach(x=>add({...x,k:x.q||x.x||x.w,...(id==='lamp'?{h:x.h||'رتّب',o:chunks(x.x.trim().split(/\s+/))}:id==='word'?{w:bare(x.w),v:x.w}:{})}));return o}
/* ما أخطأتَ فيه يعود أوّلًا، ثم ما لم تره */
function draw(id,n){const s=st(),P=shuffle(pool(id,s.from)),seen=s.seen[id]||[],miss=s.miss[id]||[],key=x=>x.k.slice(0,60);
 const rank=x=>miss.includes(key(x))?0:seen.includes(key(x))?2+seen.indexOf(key(x))/1e4:1;
 const L=P.map(x=>[rank(x),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),two=L.filter(x=>rank(x)===0).slice(0,2),pick=two.concat(L.filter(x=>!two.includes(x))).slice(0,n);
 s.seen[id]=seen.filter(k=>!pick.some(x=>key(x)===k)).concat(pick.map(key)).slice(-300);save();return shuffle(pick)}
function mark(id,x,ok){const s=st(),k=x.k.slice(0,60),m=(s.miss[id]||[]).filter(y=>y!==k);if(!ok)m.push(k);s.miss[id]=m.slice(-40);save()}
const srcBags=()=>BAGS.filter(b=>b.id!=='b10'&&!shut(b.id)&&GM.some(g=>pool(g.id,b.id).length));

/* ---------- صفحة الاستراحة ---------- */
/* أيقونة كلّ لعبة بخطّ أيقونات الحقائب نفسه */
const ART={
 belt:'<path d="M25 20v-5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5"/><rect x="14" y="20" width="36" height="24" rx="5"/><path d="M23 20v24M41 20v24M8 52h48"/>',
 word:'<circle cx="32" cy="13" r="6"/><circle cx="51" cy="32" r="6"/><circle cx="32" cy="51" r="6"/><circle cx="13" cy="32" r="6"/><path d="M36.500 17.500 46.500 27.500M46.500 36.500 36.500 46.500M27.500 46.500 17.500 36.500"/>',
 tags:'<path d="M12 32 24 18h26a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H24z"/><circle cx="24" cy="32" r="3"/><path d="M34 28h11M34 36h11"/>',
 lamp:'<path d="M32 6v7M24 22c0-5 5-5 8-9 3 4 8 4 8 9zM21 22h22l3 8-5 20H23l-5-20zM18 30h28M32 22v28M26 50l2 6h8l2-6"/>',
 line:'<rect x="18" y="10" width="28" height="34" rx="7"/><path d="M18 28h28M32 14v14M24 52l-5 6M40 52l5 6M22 52h20"/><circle cx="25" cy="36" r="1.500"/><circle cx="39" cy="36" r="1.500"/>'};
/* النجمة المثمّنة */
const cntS=n=>'<span class="rs" aria-label="'+ar(n)+' من ٣ نجوم">'+[1,2,3].map(i=>`<svg viewBox="0 0 24 24" class="${i<=n?'on':''}"><path d="M12 1l3.2 3.2h4.6v4.6L23 12l-3.2 3.2v4.6h-4.6L12 23l-3.2-3.2H4.2v-4.6L1 12l3.2-3.2V4.2h4.6z"/></svg>`).join('')+'</span>';
pzlHome=function(i){stop();stopG();const b=BAGS[i];if(st().from&&(shut(st().from)||!BAGS.some(x=>x.id===st().from)))st().from='';const f=st().from,fb=BAGS.find(x=>x.id===f);
 app.innerHTML=`<section class="scr open pop nbs rh"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button><span class="hic" style="--c:${b.color}"><svg viewBox="0 0 64 64"><use href="#bagL"/></svg></span></div>
 <h2 class="bn">${b.name}</h2><button class="rfrom" data-rfrom><span>الأسئلة من</span> <b>${fb?fb.name:'كلّ الحقائب'}</b><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
 <div class="nbc">${GM.map(g=>{const s=pzlStat(g.id),ok=pool(g.id,st().from).length>0;return `<button class="nbd" data-rg="${g.id}" style="--c:${b.color}" ${ok?'':'disabled'}><span class="ni"><svg viewBox="0 0 64 64" aria-hidden="true">${ART[g.id]}</svg></span><span class="nt"><b>${g.n}</b><span>${ok?g.d:'لا أسئلة لها في هذه الحقيبة'}</span>${s.n&&ok?cntS(s.st||0):''}</span><i aria-hidden="true">‹</i></button>`}).join('')}</div></section>`};
function picker(){const L=srcBags(),f=st().from;const e=document.createElement('div');e.className='rpk';e.innerHTML=`<div role="dialog" aria-modal="true" aria-label="الأسئلة من أيّ حقيبة؟"><h3>الأسئلة من أيّ حقيبة؟</h3><div>${[{id:'',name:'كلّ الحقائب'}].concat(L).map(b=>`<button data-rset="${b.id}" class="${b.id===f?'on':''}">${b.name}</button>`).join('')}</div></div>`;document.body.appendChild(e);const o=el('.on',e);o&&o.focus()}

/* ---------- هيكل اللعبة ---------- */
let R=null,raf=0;
function stopG(){cancelAnimationFrame(raf);raf=0;all('.rpk').forEach(x=>x.remove())}
function start(id){stop();stopG();const g=GM.find(x=>x.id===id),L=draw(id,g.N);if(!L.length)return;R={g,L,i:0,bad:0,log:[]};next()}
function shell(q,body,foot=''){app.innerHTML=`<section class="rg rg-${R.g.id}"><header><button class="x" data-bag="${IX}" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h2>${R.g.n}</h2><i></i><span class="rp" aria-label="${ar(R.i+1)} من ${ar(R.L.length)}">${R.L.map((_,k)=>`<i class="${k<R.i?'on':k===R.i?'me':''}"></i>`).join('')}</span></header>
 <div class="rq">${q}</div><div class="rb">${body}</div>${foot}<div class="rf" hidden></div></section>`;window.scrollTo(0,0)}
function next(){stopG();const x=R.L[R.i];R.err=0;R.done=false;PLAY[R.g.id](x)}
function after(x,ok,head,html,rec){if(R.done)return;R.done=true;mark(R.g.id,x,ok);if(!ok)R.bad++;R.log.push({...rec,s:x.s,ok});
 const f=el('.rf');f.innerHTML=`<h3>${head}</h3>${html}${x.s?`<small>${x.s}</small>`:''}<button class="rgo" data-rnext>${R.i+1<R.L.length?'التالي':'أنهِ الجولة'}</button>`;f.hidden=false;f.classList.toggle('no',!ok);buzz(ok?18:[30,40,30]);const b=el('[data-rnext]');setTimeout(()=>b&&b.isConnected&&b.focus({preventScroll:true}),60)}
function finish(){stopG();const n=R.L.length,s3=R.bad===0?3:R.bad<=n/2?2:1,s=pzlStat(R.g.id);s.n++;s.st=Math.max(s.st||0,s3);dayMark();save();
 app.innerHTML=`<section class="rg rg-${R.g.id} rend"><header><button class="x" data-bag="${IX}" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><h2>${R.g.n}</h2><i></i><span class="rp"></span></header>
 <div class="rwin">${cntS(s3)}<h3>${R.bad===0?'جولة بلا خطأ':`أصبتَ ${ar(n-R.bad)} من ${ar(n)}`}</h3>${R.bad?'<p>ما أخطأتَ فيه يعود إليك في جولة قادمة.</p>':''}</div>
 <ul class="rlog">${R.log.map(l=>`<li class="${l.ok?'':'no'}"><span>${l.t}</span><b class="${isMus(l.a)?'mus':''}">${l.a}</b>${l.s?`<small>${l.s}</small>`:''}</li>`).join('')}</ul>
 <div class="rbt"><button class="rgo" data-rg="${R.g.id}">جولة أخرى</button><button class="rgh" data-bag="${IX}">ألعاب أخرى</button></div></section>`;window.scrollTo(0,0)}

const PLAY={
/* سير الحقائب: ثلاث حقائب واقفة، واحدةٌ منها تحمل الجواب */
belt(x){const O=shuffle(x.o.map((t,k)=>({t,ok:k===x.a})));
 shell(`<p>${x.q}</p>`,`<div class="blt">${O.map((o,k)=>`<button class="bcs" data-k="${k}"><span>${o.t}</span></button>`).join('')}</div>`);
 const cs=all('.blt .bcs');
 cs.forEach((c,k)=>c.onclick=()=>{if(R.done||c.disabled)return;const ok=O[k].ok;
  if(ok)c.classList.add('ok');else{c.classList.add('no');cs[O.findIndex(o=>o.ok)].classList.add('ok')}
  cs.forEach((b,j)=>{b.disabled=true;if(!O[j].ok&&j!==k)b.classList.add('dim')});
  after(x,ok,ok?'هذه هي':'الجواب: '+x.o[x.a],x.r?`<p>${x.r}</p>`:'',{t:x.q,a:x.o[x.a]})})},

/* حروف مسافرة: سحبٌ بين الحروف، أو ضغطها واحدًا واحدًا */
word(x){const W=[...x.w],n=W.length;let L=shuffle(W),tr=0;while(L.join('')===x.w&&tr++<9)L=shuffle(W);
 shell(`<p class="${isMus(x.q)?'mus':''}">${x.q.replace('ـــ','<u></u>')}</p>${x.m?`<p class="mean">معناها: ${x.m}</p>`:''}`,`<div class="wsl">${W.map(()=>'<i></i>').join('')}</div><div class="whl"><svg viewBox="0 0 300 300" aria-hidden="true"><polyline points=""/></svg>${L.map((c,k)=>{const a=-Math.PI/2+k*2*Math.PI/n;return `<button data-k="${k}" style="left:${50+36*Math.cos(a)}%;top:${50+36*Math.sin(a)}%">${c}</button>`}).join('')}</div><button class="rgh" data-h>اكشف حرفًا</button>`);
 const wh=el('.whl'),bt=all('button',wh),pl=el('polyline',wh),sl=all('.wsl i');let sel=[],hold=false,moved=false,hint=0,px=null;
 const ctr=k=>{const a=-Math.PI/2+k*2*Math.PI/n;return[150+108*Math.cos(a),150+108*Math.sin(a)]};
 const paint=()=>{bt.forEach((b,k)=>b.classList.toggle('on',sel.includes(k)));sl.forEach((s,k)=>{s.textContent=sel[k]!=null?L[sel[k]]:k<hint?W[k]:'';s.className=sel[k]!=null?'on':k<hint?'h':''});pl.setAttribute('points',sel.map(ctr).concat(hold&&px&&sel.length?[px]:[]).map(p=>p.join(',')).join(' '))};
 const check=()=>{const g=sel.map(k=>L[k]).join('');if(g===x.w){paint();const ok=R.err<2;wh.classList.add('ok');const u=el('.rq u');if(u)u.outerHTML=`<b>${x.v}</b>`;after(x,ok,`<span class="${isMus(x.v)?'mus':''}">${x.v}</span>`,x.m?`<p>${x.m}</p>`:x.r?`<p>${x.r}</p>`:'',{t:x.m||x.q.replace('ـــ','…'),a:x.v});return}
  R.err++;const q=el('.wsl');q.classList.remove('bad');void q.offsetWidth;q.classList.add('bad');buzz(30);sel=[];setTimeout(()=>!R.done&&paint(),RM?0:260)};
 const push=k=>{const at=sel.indexOf(k);if(at===sel.length-2&&at>=0&&moved)sel.pop();else if(at<0&&sel.length<n){sel.push(k);buzz(6)}else return;paint()};
 const pos=e=>{const r=wh.getBoundingClientRect();return[(e.clientX-r.left)/r.width*300,(e.clientY-r.top)/r.height*300]};
 const hit=p=>L.findIndex((_,k)=>{const c=ctr(k);return Math.hypot(c[0]-p[0],c[1]-p[1])<(n>5?30:36)});
 wh.onpointerdown=e=>{if(R.done)return;const p=pos(e),k=hit(p);if(k<0){sel=[];paint();return}e.preventDefault();try{wh.setPointerCapture(e.pointerId)}catch(_){}hold=true;moved=false;px=p;wh.dataset.d=k;if(sel.length&&sel[sel.length-1]===k){sel.pop();paint();hold=false;return}push(k)};
 wh.onpointermove=e=>{if(!hold||R.done)return;px=pos(e);const k=hit(px);if(k>=0&&k!==sel[sel.length-1]){moved=true;push(k)}paint()};
 const up=()=>{if(!hold)return;hold=false;px=null;if(sel.length===n)return check();if(moved)sel=[];paint()};wh.onpointerup=up;wh.onpointercancel=up;
 bt.forEach((b,k)=>b.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!R.done){e.preventDefault();push(k);if(sel.length===n)check()}});
 el('[data-h]').onclick=()=>{if(R.done||hint>=n-1)return;hint++;R.err+=.5;sel=[];paint();if(hint>=n-1)el('[data-h]').disabled=true};paint()},

/* بطاقات الأمتعة: خيطٌ من كلّ حقيبة إلى بطاقتها */
tags(x){const P=x.p,ri=shuffle(P.map((_,k)=>k)),C=['#6B3350','#C98A1B','#2B4C9B','#14707A','#3B6848'];let got=new Set(),cur=null,drag=null;
 shell(`<p>${x.q}</p>`,`<div class="tgs"><svg aria-hidden="true"></svg><div>${P.map((p,k)=>`<button class="tl0 ${isMus(p[0])?'mus':''}" data-a="${k}"><span>${p[0]}</span></button>`).join('')}</div><div>${ri.map(k=>`<button class="tr0 ${isMus(P[k][1])?'mus':''}" data-z="${k}"><span>${P[k][1]}</span></button>`).join('')}</div></div>`);
 const w=el('.tgs'),sv=el('svg',w),A=k=>el(`[data-a="${k}"]`,w),Z=k=>el(`[data-z="${k}"]`,w);
 const pt=(b,side)=>{const r=b.getBoundingClientRect(),o=w.getBoundingClientRect();return[(side==='a'?r.left:r.right)-o.left,r.top-o.top+r.height/2]};
 const path=(p,q)=>{const m=(p[0]+q[0])/2;return `M${p[0]} ${p[1]}C${m-4} ${p[1]+16} ${m+4} ${q[1]+16} ${q[0]} ${q[1]}`};
 const paint=()=>{sv.innerHTML=[...got].map(k=>`<path d="${path(pt(A(k),'a'),pt(Z(k),'z'))}" stroke="${C[k%5]}"/>`).join('')+(drag?`<path d="${path(drag.p,drag.q)}" stroke="#D79A2B"/>`:'');all('button',w).forEach(b=>b.classList.toggle('on',cur===b))};
 const join=(a,z)=>{if(a===z){got.add(a);[A(a),Z(a)].forEach(b=>{b.classList.add('ok');b.style.setProperty('--c',C[a%5]);b.disabled=true});buzz(14);cur=null;paint();
   if(got.size===P.length){const ok=R.err===0;after(x,ok,ok?'كلّ بطاقة في مكانها':'اكتمل الربط','',{t:x.q,a:P.map(p=>p[0]+' ← '+p[1]).join('<br>')})}}
  else{R.err++;[A(a),Z(z)].forEach(b=>{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')});buzz(30);cur=null;paint()}};
 const sideOf=b=>b.dataset.a!=null?'a':'z',num=b=>+(b.dataset.a!=null?b.dataset.a:b.dataset.z);
 const pair=(b,c)=>sideOf(b)===sideOf(c)?false:(sideOf(b)==='a'?join(num(b),num(c)):join(num(c),num(b)),true);
 const loc=e=>{const o=w.getBoundingClientRect();return[e.clientX-o.left,e.clientY-o.top]};
 w.onpointerdown=e=>{const b=e.target.closest('button');if(!b||b.disabled||R.done)return;try{b.releasePointerCapture&&b.hasPointerCapture&&b.hasPointerCapture(e.pointerId)&&b.releasePointerCapture(e.pointerId)}catch(_){}try{w.setPointerCapture(e.pointerId)}catch(_){}drag={b,p:pt(b,sideOf(b)),q:loc(e),x0:e.clientX,y0:e.clientY,mv:false}};
 w.onpointermove=e=>{if(!drag)return;if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)>12)drag.mv=true;if(drag.mv){drag.q=loc(e);cur=drag.b;paint()}};
 w.onpointerup=e=>{if(!drag)return;const d=drag;drag=null;if(d.mv){const t=document.elementFromPoint(e.clientX,e.clientY),c=t&&t.closest&&t.closest('.tgs button');cur=null;if(!(c&&!c.disabled&&pair(d.b,c)))paint();return}
  tap(d.b)};w.onpointercancel=()=>{drag=null;cur=null;paint()};
 const tap=b=>{if(cur&&cur!==b&&pair(cur,b))return;cur=cur===b?null:b;paint()};
 w.onkeydown=e=>{const b=e.target.closest('button');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();tap(b)}};
 const ro=new ResizeObserver(()=>{if(!w.isConnected)ro.disconnect();else{/* شاشةٌ قصيرة: يبقى التمرير ممكنًا، والربط بالضغط */w.classList.toggle('sc',document.documentElement.scrollHeight>innerHeight+4);paint()}});ro.observe(w)},

/* حبل الفوانيس: كلّ عبارةٍ في مكانها تضيء فانوسًا */
lamp(x){const n=x.o.length;let k=0;
 shell(`<p>${x.h}</p>`,`<div class="lps">${x.o.map((_,j)=>`<div class="lp" data-j="${j}"><span></span></div>`).join('')}</div><div class="ltr">${shuffle(x.o.map((_,j)=>j)).map(j=>`<button data-j="${j}" class="${isMus(x.o[j])?'mus':''}">${x.o[j]}</button>`).join('')}</div>`);
 const lp=all('.lp');lp[0].classList.add('nx');
 all('.ltr button').forEach(b=>b.onclick=()=>{if(R.done)return;const j=+b.dataset.j;
  if(j!==k){R.err++;b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');buzz(30);if(R.err>=2)all('.ltr button').forEach(c=>c.classList.toggle('hint',+c.dataset.j===k));return}
  b.classList.add('gone');b.disabled=true;all('.ltr .hint').forEach(c=>c.classList.remove('hint'));const s=el('span',lp[k]);s.textContent=x.o[k];if(isMus(x.o[k]))s.className='mus';lp[k].classList.remove('nx');lp[k].classList.add('on');buzz(8);k++;
  if(k<n){lp[k].classList.add('nx');return}el('.ltr').remove();el('section.rg').classList.add('lit');const ok=R.err<2;after(x,ok,ok?'أضاء الحبل كلّه':'اكتمل الحبل',`<p class="${isMus(x.x)?'mus':''}">${x.x}</p>`,{t:x.h,a:x.x})})},

/* خطّ القطار: ترتيبٌ بالسحب، ثم يمرّ القطار ويقف عند أوّل محطّة ليست في مكانها */
line(x){const n=x.o.length;let O=shuffle(x.o.map((_,k)=>k)),fix=0,busy=false,t=0;while(O.every((v,k)=>v===k)&&t++<9)O=shuffle(O);
 shell(`<p>${x.q}</p>`,`<div class="lin"><i class="rtrk"></i><i class="rtrn"><svg viewBox="0 0 40 52"><rect x="9" y="3" width="22" height="46" rx="11" fill="#3B6848"/><rect x="13.5" y="9" width="13" height="8" rx="4" fill="#fff"/><path d="M20 23V43" stroke="#fff" stroke-opacity=".45" stroke-width="1.4"/></svg></i><ol></ol></div>`,`<button class="rgo" data-go>أطلق القطار</button>`);
 const ol=el('.lin ol'),tn=el('.rtrn'),go=el('[data-go]');
 const paint=()=>{ol.innerHTML=O.map((v,k)=>`<li data-k="${k}" tabindex="${k<fix?-1:0}" class="${k<fix?'ok':''}"><u></u><span>${x.o[v]}</span>${k<fix?'':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h14M5 15h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'}</li>`).join('')};paint();
 const L=()=>all('li',ol);
 ol.onpointerdown=e=>{const li=e.target.closest('li');if(!li||busy||R.done||+li.dataset.k<fix)return;e.preventDefault();const from=+li.dataset.k,ls=L(),tops=ls.map(l=>l.offsetTop),hs=ls.map(l=>l.offsetHeight),gap=n>1?tops[1]-tops[0]-hs[0]:0,y0=e.clientY;let to=from;li.classList.add('dr');ls.forEach(l=>l.classList.remove('stop'));try{ol.setPointerCapture(e.pointerId)}catch(_){}
  const mv=ev=>{const dy=ev.clientY-y0;li.style.transform=`translateY(${dy}px)`;const c=tops[from]+hs[from]/2+dy;to=fix;for(let k=fix;k<n;k++)if(k!==from&&c>tops[k]+hs[k]/2)to++;ls.forEach((l,k)=>{if(k===from)return;const s=k>from&&k<=to?-1:k<from&&k>=to?1:0;l.style.transform=s?`translateY(${s*(hs[from]+gap)}px)`:''})};
  const up=()=>{ol.removeEventListener('pointermove',mv);ol.removeEventListener('pointerup',up);ol.removeEventListener('pointercancel',up);const v=O.splice(from,1)[0];O.splice(to,0,v);paint();if(to!==from)buzz(8)};
  ol.addEventListener('pointermove',mv);ol.addEventListener('pointerup',up);ol.addEventListener('pointercancel',up)};
 ol.onkeydown=e=>{const li=e.target.closest('li');if(!li||busy||R.done)return;const k=+li.dataset.k,d=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0,j=k+d;if(!d||j<fix||j>=n||k<fix)return;e.preventDefault();[O[k],O[j]]=[O[j],O[k]];paint();L()[j].focus()};
 const wait=ms=>new Promise(r=>setTimeout(r,RM?0:ms));
 go.onclick=async()=>{if(busy||R.done)return;busy=true;go.disabled=true;
  for(let k=fix;k<n;k++){const li=L()[k];if(!li)return;tn.style.transform=`translateY(${li.offsetTop+li.offsetHeight/2-26}px)`;await wait(430);if(!tn.isConnected)return;
   if(O[k]!==k){R.err++;fix=k;paint();const s=L()[k];s.classList.add('stop');buzz([30,40,30]);el('.rq p').innerHTML=k?'توقّف القطار هنا… أعد ترتيب ما بقي':'لم يغادر القطار… ابدأ بمحطّة أخرى';
    if(R.err>=3){O=O.map((_,j)=>j);fix=n;paint();after(x,false,'هذا هو الترتيب',x.r?`<p>${x.r}</p>`:'',{t:x.q,a:x.o.join(' ← ')});go.remove();return}
    busy=false;go.disabled=false;return}
   li.classList.add('ok')}
  fix=n;paint();go.remove();el('.rq p').innerHTML=x.q;const ok=R.err<2;after(x,ok,R.err?'وصل القطار':'وصل من أوّل مرّة',x.r?`<p>${x.r}</p>`:'',{t:x.q,a:x.o.join(' ← ')})}}
};

document.addEventListener('click',e=>{const p=e.target.closest('.rpk');if(p&&e.target===p){p.remove();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.rg)return start(b.dataset.rg);
 if(b.hasAttribute('data-rfrom'))return picker();
 if(b.dataset.rset!==undefined){st().from=b.dataset.rset;save();all('.rpk').forEach(x=>x.remove());return pzlHome(IX)}
 if(b.hasAttribute('data-rnext')){if(!R)return;R.i++;return R.i<R.L.length?next():finish()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')all('.rpk').forEach(x=>x.remove())});
window.REST={pool,GM,start,bags:srcBags};
})();

;
/* ==== js/feat/160-masbaha.js ==== */
/*MASBAHA*/(function(){
/* «المسبحة» داخل «طمأنينة» (b7): كلّ ضغطة تنقل حبّة واحدة على الخيط، والرقم فوقها.
   العدد يختاره المستخدم (٣٣، ٩٩، ١٠٠، رقم من عنده، أو بلا حدّ)، ويمكن إخفاء الرقم.
   المحفوظ في S.msb: n العدد الحاليّ، g الهدف (0 = بلا حدّ)، r الجولات التامّة، b مجموع الحبّات المنقولة (لمكان الحبّات)، h إخفاء الرقم. */
if(typeof BAGS==='undefined'||typeof bag!=='function'||typeof S==='undefined')return;
const i7=()=>BAGS.findIndex(b=>b.id==='b7');if(i7()<0)return;
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),app=document.getElementById('app');
const N=33,OPT=[33,99,100,0];
const M=()=>{const m=S.msb;return m&&typeof m==='object'?m:(S.msb={n:0,g:33,r:0,b:0,h:0})};
let undo=null,raf=0,geo=null,shown=0;
const PEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/></svg>',
 GEAR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>';
const goal=g=>g?`من ${ar(g)}`:'بلا حدّ';
const rounds=r=>r===1?'أتممتَ جولة':r===2?'أتممتَ جولتين':r<11?`أتممتَ ${ar(r)} جولات`:`أتممتَ ${ar(r)} جولة`;

/* المسبحة: خيط مغلق بشكل قطرة، في أسفله المئذنة والشرّابة، وبين الحبّات فراغ واحد تنتقل عبره الحبّة */
const D='M170 372C120 340 28 268 28 158C28 72 92 22 170 22C248 22 312 72 312 158C312 268 220 340 170 372Z';
function svg(){return `<svg viewBox="0 0 340 468" aria-hidden="true"><defs>
 <radialGradient id="msbB" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#F6C684"/><stop offset=".38" stop-color="#CE7A35"/><stop offset="1" stop-color="#7E3718"/></radialGradient>
 <linearGradient id="msbI" x1="0" x2="1"><stop offset="0" stop-color="#7E3718"/><stop offset=".4" stop-color="#E39A50"/><stop offset="1" stop-color="#7E3718"/></linearGradient></defs>
 <path id="msbP" d="${D}" fill="none" stroke="#8A5A44" stroke-width="2"/>
 <g id="msbG"></g>
 <path d="M170 364c-9 0-12 6-11 13l3 25h16l3-25c1-7-2-13-11-13z" fill="url(#msbI)"/><rect x="159" y="402" width="22" height="7" rx="3.5" fill="#5A2C26"/>
 <path d="M161 409h18l5 50h-28z" fill="#A4502C"/><path d="M164 411l-3 47M170 411v47M176 411l3 47" stroke="#7E3718" stroke-width="1.4" fill="none"/></svg>`}
function build(){const P=document.getElementById('msbP'),G=document.getElementById('msbG');if(!P||!G)return;const L=P.getTotalLength(),pad=17,gap=92,sep=9;
 const pitch=(L-pad*2-gap-sep*2)/N,xs=[],sx=[];let x=pad+pitch/2;
 for(let k=0;k<N;k++){if(k===11||k===22){sx.push(x-pitch/2+sep/2);x+=sep}xs.push(x);x+=pitch}
 G.innerHTML=xs.map(()=>`<circle r="${(pitch/2-.25).toFixed(2)}" fill="url(#msbB)"/>`).join('')+sx.map(()=>'<circle r="5" fill="#5A2C26"/>').join('');
 geo={P,xs,sx,gap,el:[...G.children]}}
/* كم حبّة انتقلت من آخر الخيط: ذهابًا في الجولة الأولى، ورجوعًا في التي بعدها، كما تُقلَب المسبحة في اليد */
const moved=b=>{const m=((b%(2*N))+2*N)%(2*N);return m<=N?m:2*N-m};
function draw(c){if(!geo)return;const at=(el,x)=>{const p=geo.P.getPointAtLength(x);el.setAttribute('transform',`translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`)};
 const sl=k=>Math.max(0,Math.min(1,c-(N-1-k)))*geo.gap;/* الفراغ في آخر الخيط، فآخر حبّة تنتقل أوّلًا */
 geo.xs.forEach((x,k)=>at(geo.el[k],x+sl(k)));geo.sx.forEach((x,j)=>at(geo.el[N+j],x+sl(j?22:11)));shown=c}
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(to){cancelAnimationFrame(raf);const a=shown;if(still()||a===to){draw(to);return}const t0=performance.now(),T=Math.abs(to-a)>2?420:190;
 const f=t=>{const p=Math.min(1,(t-t0)/T),e=1-Math.pow(1-p,3);draw(a+(to-a)*e);if(p<1&&geo)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}

function text(){const m=M(),q=s=>document.querySelector('.msb '+s);if(!q('.msb-n'))return;const full=m.g&&m.n>=m.g;
 q('.msb-n').textContent=ar(m.n);q('.msb-of span').textContent=m.h?(m.g?`العدد ${ar(m.g)}`:'بلا حدّ'):goal(m.g);
 q('.msb-st').textContent=full?'اكتمل العدد. اضغط لتبدأ جولة جديدة':m.r?rounds(m.r):!m.n?'اضغط في أيّ مكان لتسبّح':'';
 document.querySelector('.msb').classList.toggle('msb-nohide',!!m.h);
 q('[data-msbu]').disabled=!undo&&!m.n;q('[data-msbr]').disabled=!m.n&&!m.r;
 q('.msb-ring').setAttribute('aria-label',`سبّح. وصلتَ إلى ${ar(m.n)}`)}
const buzz=v=>{try{navigator.vibrate&&navigator.vibrate(v)}catch(e){}};
function tap(){const m=M();undo=null;if(m.g&&m.n>=m.g)m.n=0;m.n++;m.b=(m.b+1)%(2*N);
 if(m.g&&m.n>=m.g){m.r++;buzz([45,60,45])}else buzz(12);save();text();go(moved(m.b))}
function back(){const m=M();if(undo){Object.assign(m,undo);undo=null}else if(m.n){if(m.g&&m.n>=m.g&&m.r)m.r--;m.n--;m.b=(m.b+2*N-1)%(2*N)}save();text();go(moved(m.b))}
function reset(){const m=M();undo={n:m.n,r:m.r,b:m.b};m.n=0;m.r=0;m.b=0;save();text();go(0)}

function open(){try{if(typeof stop==='function')stop()}catch(e){}try{ROAD=null}catch(e){}undo=null;
 app.innerHTML=`<section class="scr open msb"><div class="msb-bar"><button data-msbx aria-label="رجوع إلى طمأنينة">›</button><h2>المسبحة</h2><button data-msbs aria-label="اختيار العدد">${GEAR}</button></div>
 <div class="msb-top"><b class="msb-n" aria-live="off"></b><button class="msb-of" data-msbs><span></span>${PEN}</button><p class="msb-st" role="status"></p></div>
 <button class="msb-ring" data-msbt>${svg()}</button>
 <div class="msb-foot"><button data-msbu>تراجع</button><button data-msbr>من الصفر</button></div></section>`;
 window.scrollTo(0,0);build();text();draw(moved(M().b))}

/* لوحة العدد */
let pick=33;
function sheet(){const m=M();close();pick=m.g;const own=!OPT.includes(m.g),el=document.createElement('div');el.className='msb-sh';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','كم تسبيحة؟');
 el.innerHTML=`<div><h3>كم تسبيحة؟</h3><div class="msb-opt">${OPT.map(g=>`<button data-msbg="${g}" class="${g===m.g?'on':''}">${g?ar(g):'بلا حدّ'}</button>`).join('')}</div>
 <label class="msb-own"><span>رقم آخر</span><input type="text" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="اكتب العدد" value="${own?ar(m.g):''}"></label>
 <button class="msb-sw" role="switch" aria-checked="${!m.h}"><span>إظهار الرقم فوق المسبحة</span><i></i></button><button class="msb-ok">تمّ</button></div>`;
 document.body.appendChild(el);const inp=el.querySelector('input'),sw=el.querySelector('.msb-sw');
 const mark=()=>el.querySelectorAll('[data-msbg]').forEach(b=>b.classList.toggle('on',+b.dataset.msbg===pick&&!inp.value));
 inp.addEventListener('input',()=>{const d=inp.value.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/\D/g,'').replace(/^0+/,'');inp.value=ar(d);pick=d?+d:M().g;mark()});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter')el.querySelector('.msb-ok').click()});
 el.addEventListener('click',e=>{const t=e.target,g=t.closest('[data-msbg]');if(g){inp.value='';pick=+g.dataset.msbg;mark();return}
  if(t.closest('.msb-sw')){sw.setAttribute('aria-checked',sw.getAttribute('aria-checked')!=='true');return}
  if(t.closest('.msb-ok')){const m=M();m.h=sw.getAttribute('aria-checked')==='true'?0:1;if(pick!==m.g){m.g=pick;m.n=0;m.r=0;m.b=0;undo=null}save();close();text();go(moved(m.b));return}
  if(t===el)close()})}
function close(){document.querySelectorAll('.msb-sh').forEach(x=>x.remove())}

document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-msb],[data-msbx],[data-msbs],[data-msbu],[data-msbr]');if(!t)return;e.stopPropagation();e.preventDefault();const d=t.dataset;
 if('msb'in d)open();else if('msbx'in d){cancelAnimationFrame(raf);geo=null;bag(i7());window.scrollTo(0,0)}else if('msbs'in d)sheet();else if('msbu'in d)back();else reset()},true);
/* العدّ عند اللمس نفسه لا بعد رفع الإصبع، ليلحق السريع؛ ومن لوحة المفاتيح بالضغط العادي */
document.addEventListener('pointerdown',e=>{const s=e.target.closest&&e.target.closest('.msb');if(!s||e.button>0||e.target.closest('button:not([data-msbt])'))return;tap()});
document.addEventListener('click',e=>{if(e.detail===0&&e.target.closest&&e.target.closest('[data-msbt]'))tap()});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});

/* صفّ في آخر صفحة «طمأنينة» */
function row(){const sec=document.querySelector('#app>section');if(!sec||sec.classList.contains('home')||sec.querySelector('[data-msb]'))return;if(!sec.querySelector(`.ti[data-play^="${i7()}."]`))return;const ts=sec.querySelectorAll('.ti');
 ts[ts.length-1].insertAdjacentHTML('afterend',`<button class="ti" data-msb><span class="n" style="background:${BAGS[i7()].color}">${ar(ts.length+1)}</span><span><h3>المسبحة</h3><p>سبّح بالعدد الذي تختاره</p></span></button>`)}
new MutationObserver(row).observe(app,{childList:true});row();
window.MASBAHA={open};
})();

;
/* ==== js/feat/162-b12-read.js ==== */
/* «نحن نقصُّ عليك» (b12): لا يُصغَّر الخطّ ليتّسع؛ الأحجام من 161-b12-read.css، والبطاقة الطويلة تنزل لتحت. */
(()=>{if(typeof fitAll!=='function')return;const _f=fitAll;fitAll=function(){const r=_f.apply(this,arguments);
 if(document.documentElement.dataset.wd==='b12')document.querySelectorAll('#feed .sl').forEach(sl=>{const inn=sl.querySelector('.in');if(inn)inn.style.zoom='';sl.querySelectorAll('.tale,.lines,.stx,.gq,.sum').forEach(e=>{e.style.fontSize='';e.style.lineHeight=''})});return r}})();

;
/* ==== js/feat/164-qibla.js ==== */
/*QIBLA*/(function(){
/* «اتجاه القبلة»: بوصلة تُفتح من صفحة «مواقيت الصلاة» (زرّ data-qbl في 087-salat.js).
   الاتجاه = أقصر طريق إلى الكعبة (الدائرة العظمى) من موقع الهاتف. حسّاس الهاتف يقيس الشمال المغناطيسيّ،
   فيُصحَّح إلى الشمال الحقيقيّ بنموذج WMM2025 (NOAA/BGS، ملك عامّ، صالح حتى آخر ٢٠٢٩؛ بعدها يُبدَّل الجدول W).
   الموقع يُحفظ على الجهاز فقط (hqQbl)، ويعمل في أيّ بلد؛ وبلا موقع يُحسب من المدينة المختارة في المواقيت. */
if(!window.hqSalat||!hqSalat.open)return;
const app=document.getElementById('app'),D=Math.PI/180,KEY='hqQbl',KLA=21.422487,KLO=39.826206;
const W='-29351.8/0/12/0,-1410.8/4545.4/9.7/-21.5,-2556.6/0/-11.6/0,2951.1/-3133.6/-5.2/-27.7,1649.3/-815.1/-8/-12.1,1361/0/-1.3/0,-2404.1/-56.6/-4.2/4,1243.8/237.5/0.4/-0.3,453.6/-549.5/-15.6/-4.1,895/0/-1.6/0,799.5/278.6/-2.4/-1.1,55.7/-133.9/-6/4.1,-281.1/212/5.6/1.6,12.1/-375.6/-7/-4.4,-233.2/0/0.6/0,368.9/45.4/1.4/-0.5,187.2/220.2/0/2.2,-138.7/-122.9/0.6/0.4,-142/43/2.2/1.7,20.9/106.1/0.9/1.9,64.4/0/-0.2/0,63.8/-18.4/-0.4/0.3,76.9/16.8/0.9/-1.6,-115.7/48.8/1.2/-0.4,-40.9/-59.8/-0.9/0.9,14.9/10.9/0.3/0.7,-60.7/72.7/0.9/0.9,79.5/0/-0/0,-77/-48.9/-0.1/0.6,-8.8/-14.4/-0.1/0.5,59.3/-1/0.5/-0.8,15.8/23.4/-0.1/0,2.5/-7.4/-0.8/-1,-11.1/-25.1/-0.8/0.6,14.2/-2.3/0.8/-0.2,23.2/0/-0.1/0,10.8/7.1/0.2/-0.2,-17.5/-12.6/0/0.5,2/11.4/0.5/-0.4,-21.7/-9.7/-0.1/0.4,16.9/12.7/0.3/-0.5,15/0.7/0.2/-0.6,-16.8/-5.2/-0/0.3,0.9/3.9/0.2/0.2,4.6/0/-0/0,7.8/-24.8/-0.1/-0.3,3/12.2/0.1/0.3,-0.2/8.3/0.3/-0.3,-2.5/-3.3/-0.3/0.3,-13.1/-5.2/0/0.2,2.4/7.2/0.3/-0.1,8.6/-0.6/-0.1/-0.2,-8.7/0.8/0.1/0.4,-12.9/10/-0.1/0.1,-1.3/0/0.1/0,-6.4/3.3/0/0,0.2/0/0.1/-0,2/2.4/0.1/-0.2,-1/5.3/-0/0.1,-0.6/-9.1/-0.3/-0.1,-0.9/0.4/0/0.1,1.5/-4.2/-0.1/0,0.9/-3.8/-0.1/-0.1,-2.7/0.9/-0/0.2,-3.9/-9.1/-0/-0,2.9/0/0/0,-1.5/0/-0/-0,-2.5/2.9/0/0.1,2.4/-0.6/0/-0,-0.6/0.2/0/0.1,-0.1/0.5/-0.1/-0,-0.6/-0.3/0/-0,-0.1/-1.2/-0/0.1,1.1/-1.7/-0.1/-0,-1/-2.9/-0.1/0,-0.2/-1.8/-0.1/0,2.6/-2.3/-0.1/0,-2/0/0/0,-0.2/-1.3/0/-0,0.3/0.7/-0/0,1.2/1/-0/-0.1,-1.3/-1.4/-0/0.1,0.6/-0/-0/-0,0.6/0.6/0.1/-0,0.5/-0.1/-0/-0,-0.1/0.8/0/0,-0.4/0.1/0/-0,-0.2/-1/-0.1/-0,-1.3/0.1/-0/0,-0.7/0.2/-0.1/-0.1';
const mod=a=>((a%360)+360)%360,diff=a=>mod(a+180)-180;
function qibla(la,lo){const a=la*D,b=KLA*D,d=(KLO-lo)*D;return mod(Math.atan2(Math.sin(d),Math.cos(a)*Math.tan(b)-Math.sin(a)*Math.cos(d))/D)}
/* الانحراف المغناطيسيّ بالدرجات (شرقًا موجب) عند سطح البحر */
function decl(la,lo,when){const now=when||new Date(),T=Math.max(0,Math.min(5,now.getFullYear()+now.getMonth()/12-2025)),A=6378.137,e2=.00669437999014,s=Math.sin(la*D),N=A/Math.sqrt(1-e2*s*s),
 px=N*Math.cos(la*D),pz=N*(1-e2)*s,r=Math.hypot(px,pz),lc=Math.asin(pz/r),ct=Math.sin(lc),st=Math.max(1e-6,Math.cos(lc)),P=[],dP=[];
 for(let n=0;n<=12;n++){P[n]=[];dP[n]=[];for(let m=0;m<=n;m++){
  if(!n){P[0][0]=1;dP[0][0]=0}
  else if(n===m){const k=n===1?1:Math.sqrt(1-1/(2*n));P[n][n]=k*st*P[n-1][n-1];dP[n][n]=k*(st*dP[n-1][n-1]+ct*P[n-1][n-1])}
  else{const k=Math.sqrt(n*n-m*m),j=Math.sqrt((n-1)*(n-1)-m*m),p2=m<=n-2?P[n-2][m]:0,d2=m<=n-2?dP[n-2][m]:0;
   P[n][m]=((2*n-1)*ct*P[n-1][m]-j*p2)/k;dP[n][m]=((2*n-1)*(ct*dP[n-1][m]-st*P[n-1][m])-j*d2)/k}}}
 let X=0,Y=0,Z=0,i=0;const R=W.split(',');
 for(let n=1;n<=12;n++){const q=Math.pow(6371.2/r,n+2);for(let m=0;m<=n;m++){const c=R[i++].split('/').map(Number),g=c[0]+T*c[2],h=c[1]+T*c[3],C=Math.cos(m*lo*D),S=Math.sin(m*lo*D),u=g*C+h*S;
  X+=q*u*dP[n][m];Y+=q*m*(g*S-h*C)*P[n][m]/st;Z-=q*(n+1)*u*P[n][m]}}
 const psi=lc-la*D;return Math.atan2(Y,X*Math.cos(psi)-Z*Math.sin(psi))/D}

const ok=o=>o&&isFinite(o.lat)&&isFinite(o.lng);
function spot(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(ok(o))return{lat:o.lat,lng:o.lng,n:'حسب موقعك المحفوظ',me:1}}catch(e){}
 const m=hqSalat.me();if(ok(m))return{lat:m.lat,lng:m.lng,n:'حسب موقعك المحفوظ',me:1};
 const c=hqSalat.city();return{lat:c.lat,lng:c.lng,n:'حسب مدينة '+c.n.replace(/^بيروت .*/,'بيروت')}}
const DIR=['الشمال','الشمال الشرقيّ','الشرق','الجنوب الشرقيّ','الجنوب','الجنوب الغربيّ','الغرب','الشمال الغربيّ'];

/* حالة الصفحة: Q زاوية القبلة، V الانحراف، H اتجاه الهاتف من الحسّاس، cur الزاوية المرسومة */
let Q=0,V=0,H=null,cur=null,raf=0,on=false,hit=false,flat=true,bad=false,wait=0,abs=false,locMsg='',near=false;
const sec=()=>document.querySelector('#app .qbl');
function dial(){let t='';for(let a=0;a<360;a+=6){const b=a%30===0;t+=`<line class="${b?'qb':'qt'}" x1="150" y1="${b?20:22}" x2="150" y2="${b?34:29}" transform="rotate(${a} 150 150)"/>`}
 const L=[['ش',0],['ق',90],['ج',180],['غ',270]].map(([c,a])=>`<g transform="rotate(${a} 150 150)"><text data-a="${a}" class="${a?'':'qn'}" x="150" y="102" text-anchor="middle">${c}</text></g>`).join('');
 return `<svg class="qdial" viewBox="0 0 300 316" aria-hidden="true"><g transform="translate(0 16)"><path class="qtop" d="M150 6L139-13h22z"/><circle class="qface" cx="150" cy="150" r="138"/>
 <g class="qrot">${t}${L}<g class="qk"><path class="qarm" d="M150 74L163 152a13 13 0 0 1-26 0z"/>
 <g class="qkb" transform="translate(150 47)"><circle class="qkc" r="29"/><rect x="-15" y="-15" width="30" height="31" rx="2.5" fill="#26221f"/><rect x="-15" y="-8" width="30" height="5.5" fill="#e2b64c"/><path d="M4 16V3.5h7V16z" fill="#e2b64c"/></g></g></g>
 <circle class="qc" cx="150" cy="150" r="6"/></g></svg>`}
function open(){OFFs();const s=spot();Q=qibla(s.lat,s.lng);V=decl(s.lat,s.lng);near=false;
 app.innerHTML=`<section class="scr open pop slp qbl"><div class="bar"><button class="x" data-qblx aria-label="رجوع">›</button></div>
 <h2 class="qh">اتجاه القبلة</h2><p class="qst" role="status"></p>${dial()}<p class="qdeg"></p>
 <button class="qgo" data-qblgo hidden>شغّل البوصلة</button><p class="qtip"></p>
 <div class="qloc"><span></span><button data-qblgps></button></div><p class="qlm" role="status"></p>
 <p class="qnote">للدقّة: ضع هاتفك مستويًا بعيدًا عن المعدن والمغناطيس (وغطاء الهاتف المغناطيسيّ)، وحرّكه مرّات على شكل الرقم 8. وإن كنت قرب مسجد فمحرابه أدقّ.</p></section>`;
 window.scrollTo(0,0);H=null;cur=null;hit=false;bad=false;flat=true;abs=false;locMsg='';text();rot(0);start();
 try{navigator.permissions&&navigator.permissions.query({name:'geolocation'}).then(p=>{if(p.state==='granted'&&sec())gps(true)}).catch(()=>{})}catch(e){}}

function rot(h){const s=sec();if(!s)return;s.querySelector('.qrot').setAttribute('transform',`rotate(${(-h).toFixed(2)} 150 150)`);s.querySelector('.qk').setAttribute('transform',`rotate(${Q.toFixed(2)} 150 150)`);
 s.querySelector('.qkb').setAttribute('transform',`translate(150 47) rotate(${(h-Q).toFixed(2)})`);
 s.querySelectorAll('.qrot text').forEach(e=>{e.style.display=Math.abs(diff(+e.dataset.a-Q))<14?'none':''})}/* الحرف الذي يمرّ السهم فوقه يُخفى */
function text(){const s=sec();if(!s)return;const q=x=>s.querySelector(x),p=spot(),set=(x,v)=>{const e=q(x);if(e.textContent!==v)e.textContent=v};let st;
 if(H===null)st=wait?'جارٍ تشغيل البوصلة…':'القبلة نحو '+DIR[Math.round(Q/45)%8];
 else if(!flat)st='اجعل هاتفك مستويًا';
 else{const d=diff(Q-cur),a=Math.round(Math.abs(d));st=hit?'أنت باتجاه القبلة':a>=170?'استدر إلى الخلف':d>0?`استدر يمينًا ${a}°`:`استدر يسارًا ${a}°`}
 set('.qst',st);s.classList.toggle('hit',hit&&H!==null&&flat);
 set('.qdeg',`زاوية القبلة ${Math.round(Q)%360}° من الشمال`);
 set('.qtip',H!==null?(bad?'قراءة البوصلة ضعيفة الآن. حرّك هاتفك على شكل الرقم 8.':''):wait?'':q('.qgo').hidden?'لم تصل قراءة من بوصلة هذا الجهاز. السهم مرسوم كأنّ أعلى الشاشة هو الشمال.':'اضغط الزرّ واسمح باستعمال الحركة والاتجاه.');
 set('.qloc span',p.n);set('[data-qblgps]',near?'جارٍ تحديد موقعك…':p.me?'حدّث موقعي':'حدّد موقعي');set('.qlm',locMsg||(p.me?'':'إن كنت في مكان آخر فحدّد موقعك لتصحّ القبلة.'))}
function frame(){raf=0;if(!sec()){OFFs();return}if(H===null)return;
 if(cur===null)cur=H;const d=diff(H-cur);cur=mod(cur+d*(Math.abs(d)>40?.3:.16));
 const o=Math.abs(diff(Q-cur)),was=hit;hit=flat&&o<=(hit?6:4);if(hit&&!was)try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}
 rot(cur);text();if(Math.abs(diff(H-cur))>.08)raf=requestAnimationFrame(frame)}

const turn=()=>{const o=screen.orientation;return o&&isFinite(o.angle)?o.angle:+window.orientation||0};
/* آيفون يعطي webkitCompassHeading؛ وأندرويد يعطي alpha مطلقًا (عكس عقارب الساعة). القراءة النسبيّة (absolute=false) لا تدلّ على الشمال فتُهمَل */
function read(e){if(!sec()){OFFs();return}let h=null;
 if(typeof e.webkitCompassHeading==='number'&&isFinite(e.webkitCompassHeading)){if(e.webkitCompassHeading<0)return;h=e.webkitCompassHeading;const a=e.webkitCompassAccuracy;bad=typeof a==='number'&&(a<0||a>25)}
 else if(e.alpha!==null&&isFinite(e.alpha)&&(e.type==='deviceorientationabsolute'||e.absolute===true)){if(e.type==='deviceorientationabsolute')abs=true;else if(abs)return;h=360-e.alpha}
 if(h===null)return;
 const b=Math.abs(e.beta||0),g=Math.abs(e.gamma||0);flat=b<(flat?65:55)&&g<(flat?55:45);
 H=mod(h+turn()+V);if(wait){clearTimeout(wait);wait=0}sec().querySelector('.qgo').hidden=true;if(!raf)raf=requestAnimationFrame(frame)}
function listen(){if(on)return;on=true;addEventListener('deviceorientationabsolute',read);addEventListener('deviceorientation',read)}
function OFFs(){on=false;removeEventListener('deviceorientationabsolute',read);removeEventListener('deviceorientation',read);cancelAnimationFrame(raf);raf=0;clearTimeout(wait);wait=0}
/* آيفون يطلب الإذن، ولا يُقبل الطلب إلّا من ضغطة: ضغطةُ فتح الصفحة تكفي، وإلّا بقي زرّ «شغّل البوصلة» */
function start(){const s=sec(),go=s.querySelector('.qgo'),E=window.DeviceOrientationEvent;go.hidden=true;
 const arm=()=>{if(sec()!==s)return;listen();clearTimeout(wait);wait=setTimeout(()=>{wait=0;text()},3000);text()};
 if(E&&typeof E.requestPermission==='function')E.requestPermission().then(r=>{if(sec()!==s)return;if(r==='granted')arm();else{go.hidden=false;text();s.querySelector('.qtip').textContent='لم يُسمح باستعمال البوصلة. أغلق التطبيق وافتحه من جديد، ثم اسمح بالحركة والاتجاه.'}}).catch(()=>{if(sec()===s){go.hidden=false;text()}});
 else arm()}
function gps(quiet){if(near)return;const s=sec();if(!navigator.geolocation){locMsg='تحديد الموقع غير متاح على هذا الجهاز.';return text()}near=true;if(!quiet)locMsg='';text();
 navigator.geolocation.getCurrentPosition(p=>{near=false;const o={lat:p.coords.latitude,lng:p.coords.longitude,t:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
  if(sec()!==s)return;Q=qibla(o.lat,o.lng);V=decl(o.lat,o.lng);if(!quiet)locMsg='حُفظ موقعك على هذا الجهاز.';if(H===null)rot(0);else if(!raf)raf=requestAnimationFrame(frame);text()},
  ()=>{near=false;if(sec()!==s)return;if(!quiet)locMsg='تعذّر تحديد موقعك. شغّل الموقع واسمح به، ثم حاول مرّة أخرى.';text()},{enableHighAccuracy:false,timeout:15000,maximumAge:quiet?600000:0})}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-qbl],[data-qblx],[data-qblgo],[data-qblgps]');if(!t)return;e.stopPropagation();e.preventDefault();const d=t.dataset;
 if('qbl'in d)open();else if('qblx'in d){OFFs();hqSalat.open()}else if('qblgo'in d)start();else gps();
 setTimeout(()=>window.SYSBACK&&SYSBACK.sync(),60)},true);
window.QIBLA={open,qibla,decl};
})();

;
