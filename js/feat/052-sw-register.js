if('serviceWorker' in navigator){let REG=null;
addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{REG=r}).catch(()=>{}));
/* SW-UPDATE: الصفحة تفتح من المخزن فورًا، والنسخة الجديدة تنزل في الخلفية.
   حين تجهز: إن كان المستخدم ما زال في الرئيسيّة ولم يلمس شيئًا بعد، نعيد الفتح بالنسخة الجديدة؛
   وإلّا يظهر في الرئيسيّة زرّ صغير «نسخةٌ أحدث جاهزة» يحدّث بلمسة. */
/* عند الرجوع إلى التطبيق من الخلفية (الهاتف لا يعيد فتحه): نفحص إن كانت هناك نسخة أحدث */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&REG)REG.update().catch(()=>{})});
(()=>{let touched=false,ready=false;const t=()=>{touched=true};addEventListener('pointerdown',t,{capture:true,once:true});addEventListener('keydown',t,{capture:true,once:true});
 const st=document.createElement('style');st.textContent='#hqupd{position:fixed;z-index:9998;left:50%;transform:translateX(-50%);bottom:calc(18px + env(safe-area-inset-bottom));max-width:calc(100% - 32px);white-space:nowrap;background:#fffaf2;color:var(--ink,#2a241c);border:1px solid rgba(139,94,60,.35);border-radius:14px;padding:10px 18px;font:500 15px "Noto Naskh Arabic",serif;box-shadow:0 6px 24px rgba(60,40,20,.14)}';document.head.appendChild(st);
 const home=()=>!!document.querySelector('#app .scr.home')&&!document.querySelector('body>section[role=dialog]');
 const sync=()=>{const b=document.getElementById('hqupd');if(ready&&home()){if(!b){const x=document.createElement('button');x.id='hqupd';x.type='button';x.textContent='نسخةٌ أحدث جاهزة · اضغط للتحديث';x.onclick=()=>location.reload();document.body.appendChild(x)}}else if(b)b.remove()};
 navigator.serviceWorker.addEventListener('message',e=>{const d=e.data;if(!d||d.t!=='hq-v')return;const me=document.querySelector('meta[name="hq-v"]');
  if(!me||'haqaib-v'+me.content===d.v)return;
  if(!touched&&document.visibilityState==='visible'&&home()){location.reload();return}
  ready=true;sync();const a=document.getElementById('app');if(a)new MutationObserver(sync).observe(a,{childList:true,subtree:true})})})()}
