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
