(()=>{const ev=(p,t)=>{try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:p,title:t,event:true})}catch(e){}};
 // فتحٌ من الأيقونة بعد التثبيت
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)addEventListener('load',()=>setTimeout(()=>ev('app-open','فتح من التطبيق المثبّت'),1500));
 addEventListener('appinstalled',()=>ev('installed','تثبيت التطبيق'));
 // أيّ الحقائب تُفتح أكثر (بلا أيّ بيانات شخصيّة)
 addEventListener('load',()=>{if(typeof window.bag==='function'){const o=window.bag;window.bag=function(i){try{const b=BAGS[i];if(b)ev('bag-'+b.id,'حقيبة: '+b.name)}catch(e){}return o.apply(this,arguments)}}});
})();