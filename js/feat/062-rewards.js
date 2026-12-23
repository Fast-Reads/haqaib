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