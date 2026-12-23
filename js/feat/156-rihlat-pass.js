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
