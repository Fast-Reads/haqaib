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