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
