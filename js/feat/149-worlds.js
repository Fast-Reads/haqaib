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
