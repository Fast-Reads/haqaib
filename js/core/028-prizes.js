

const hiN=t=>t.replace(/[٠-٩][٠-٩٬]*/g,m=>`<b>${m}</b>`);
function hijri(){try{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric'}).formatToParts(new Date());
 return{d:+f.find(p=>p.type==='day').value,m:+f.find(p=>p.type==='month').value}}catch(e){return null}}
function hijriName(){try{return new Intl.DateTimeFormat('ar-u-ca-islamic-umalqura-nu-arab',{day:'numeric',month:'long'}).format(new Date())}catch(e){return''}}
function todayPrizes(b){const P=t=>b.items.findIndex(x=>x.p===t),out=[],add=(t,why)=>{const k=P(t);if(k>=0&&!out.some(o=>o.k===k))out.push({k,why})};
 const h=hijri(),wd=new Date().getDay();
 if(h&&h.m===12&&h.d<=9)add('تكفير سنتين','يوم عرفة قريب');
 if(h&&h.m===12&&h.d<=10)add('أحبُّ العمل إلى الله','عشر ذي الحجّة');
 if(h&&h.m===1&&h.d<=10)add('تكفير سنة','عاشوراء قريب');
 if(h&&h.m===10)add('كأنّك صُمتَ الدهر','شهر شوّال');
 if(h&&h.m===9)add('أجر حجّة','رمضان');
 if(h&&h.d>=11&&h.d<=15)add('صيام الدهر كلّه','الأيّام البيض');
 if(wd===5){add('أجر سنة صيامًا وقيامًا… عن كلّ خطوة','اليوم الجمعة');add('مغفرة ١٠ أيّام','اليوم الجمعة');add('كأنّك قدّمت بَدَنةً لله','اليوم الجمعة')}
 add('١٠٠٠ حسنة كلّ يوم','كلّ يوم');add('غفران خطاياك بعد كلّ صلاة','بعد كلّ صلاة');add('تُحطّ خطاياك… ولو كانت مثل زَبَد البحر','كلّ يوم');
 return out.slice(0,6)}
/* (أُزيلت نسخة قديمة مكرّرة من prizes؛ المعتمدة في 047-prizes-2.js) */
/* (أُزيلت نسخة قديمة مكرّرة من pzOpts؛ المعتمدة في 047-prizes-2.js) */
/* (أُزيلت نسخة قديمة مكرّرة من prize؛ المعتمدة في 047-prizes-2.js) */
/* (أُزيلت نسخة قديمة مكرّرة من pzReveal؛ المعتمدة في 047-prizes-2.js) */
function pzGuess(btn){const[i,k]=btn.dataset.pzg.split('.').map(Number),x=BAGS[i].items[k],ok=btn.dataset.ok==='1';
 document.querySelectorAll('[data-pzg]').forEach(b=>{b.disabled=true;if(b.dataset.ok==='1')b.classList.add('ok');else if(b!==btn)b.classList.add('dim')});
 if(!ok)btn.classList.add('bad');
 if(ok){S.pz[x.p]=2;save()}
 setTimeout(()=>pzReveal(i,k,ok),ok?500:900)}
function wrapLines(x,t,max){const w=t.split(' '),L=[];let cur='';for(const v of w){const tt=cur?cur+' '+v:v;if(x.measureText(tt).width>max&&cur){L.push(cur);cur=v}else cur=tt}if(cur)L.push(cur);return L}
async function drawPrize(x){
 try{await Promise.all([document.fonts.load('700 100px Amiri'),document.fonts.load('400 40px Amiri'),document.fonts.load('500 30px "Noto Naskh Arabic"')])}catch(e){}
 const W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
 let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#241a0b');g.addColorStop(1,'#0c0905');c.fillStyle=g;c.fillRect(0,0,W,H);
 g=c.createRadialGradient(W/2,0,0,W/2,0,900);g.addColorStop(0,'rgba(233,196,106,.32)');g.addColorStop(1,'rgba(233,196,106,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.strokeStyle='rgba(233,196,106,.07)';c.lineWidth=1.2;for(let yy=0;yy<H;yy+=132)for(let xx=0;xx<W;xx+=132){c.save();c.translate(xx,yy);c.scale(1.5,1.5);c.stroke(STAR);c.restore()}c.restore();
 c.strokeStyle='rgba(233,196,106,.55)';c.lineWidth=3;c.beginPath();c.roundRect(40,40,W-80,H-80,36);c.stroke();
 c.strokeStyle='rgba(233,196,106,.22)';c.lineWidth=1.5;c.beginPath();c.roundRect(58,58,W-116,H-116,26);c.stroke();
 c.direction='rtl';c.textAlign='center';c.textBaseline='middle';const cx=W/2;
 const line=(y,w)=>{const lg=c.createLinearGradient(cx-w,0,cx+w,0);lg.addColorStop(0,'rgba(233,196,106,0)');lg.addColorStop(.5,'rgba(233,196,106,.85)');lg.addColorStop(1,'rgba(233,196,106,0)');c.fillStyle=lg;c.fillRect(cx-w,y,w*2,2)};
 c.fillStyle='rgba(233,196,106,.85)';c.font='500 32px "Noto Naskh Arabic"';c.fillText('الجائزة',cx,135);
 let y=300;c.fillStyle='#e9c46a';let fs=96;c.font=`700 ${fs}px Amiri`;let L=wrapLines(c,x.p,880);
 while(L.length>3&&fs>60){fs-=8;c.font=`700 ${fs}px Amiri`;L=wrapLines(c,x.p,880)}
 L.forEach((l,j)=>c.fillText(l,cx,y+j*fs*1.35));y+=L.length*fs*1.35+20;
 line(y,110);y+=70;
 c.fillStyle='rgba(233,196,106,.85)';c.font='500 30px "Noto Naskh Arabic"';c.fillText('العمل',cx,y);y+=70;
 c.fillStyle='#fbf6ea';c.font='700 52px Amiri';L=wrapLines(c,x.d,880);L.forEach((l,j)=>c.fillText(l,cx,y+j*74));y+=L.length*74+30;
 let hs=40;c.font=`400 ${hs}px Amiri`;L=wrapLines(c,x.t,860);const room=H-170-y-60;
 while(L.length*hs*1.6>room&&hs>26){hs-=2;c.font=`400 ${hs}px Amiri`;L=wrapLines(c,x.t,860)}
 c.fillStyle='rgba(251,246,234,.82)';L.forEach((l,j)=>c.fillText(l,cx,y+j*hs*1.6));y+=L.length*hs*1.6+24;
 c.fillStyle='rgba(251,246,234,.55)';c.font='500 28px "Noto Naskh Arabic"';c.fillText(x.s,cx,y);
 c.fillStyle='rgba(233,196,106,.6)';c.font='700 34px Amiri';c.fillText('حقائب المسافر · جوائز معدودة',cx,H-110);
 return await new Promise(r=>cv.toBlob(r,'image/png'))}
async function pzSave(btn){const[i,k]=btn.dataset.pzsave.split('.').map(Number),x=BAGS[i].items[k];
 const b=await drawPrize(x);const dl=DL===undefined?await DLp:DL;
 const fallback=()=>{btn.hidden=true;document.getElementById('pzh').hidden=false;const im=document.getElementById('pzimg');im.innerHTML='';const img=new Image();img.src=URL.createObjectURL(b);img.alt=x.p;im.appendChild(img)};
 if(!dl)return fallback();
 try{await dl.save({filename:'جائزة.png',data:b});toast('تمّ')}catch(e){const c=e&&e.code;if(c==='declined'||c==='rate_limited')return;fallback()}}