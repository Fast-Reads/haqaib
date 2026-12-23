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
