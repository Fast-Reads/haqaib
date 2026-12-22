if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{}));
/* SW-UPDATE: الصفحة تفتح من المخزن فورًا، والنسخة الجديدة تنزل في الخلفية.
   حين تجهز: إن كان المستخدم ما زال في الرئيسيّة ولم يلمس شيئًا بعد، نعيد الفتح بالنسخة الجديدة؛ وإلّا تظهر في الفتح التالي. */
(()=>{let touched=false;const t=()=>{touched=true};addEventListener('pointerdown',t,{capture:true,once:true});addEventListener('keydown',t,{capture:true,once:true});
 navigator.serviceWorker.addEventListener('message',e=>{const d=e.data;if(!d||d.t!=='hq-v')return;const me=document.querySelector('meta[name="hq-v"]');
  if(!me||'haqaib-v'+me.content===d.v||touched||document.visibilityState!=='visible')return;
  if(document.querySelector('#app .scr.home')&&!document.querySelector('body>section[role=dialog]'))location.reload()})})()}
