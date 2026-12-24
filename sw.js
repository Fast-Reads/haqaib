const V='haqaib-v153';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/logo.svg','./css/001-tokens.css?v=3d443718ba','./js/feat/002-theme-engine.js?v=f78df6b32b','./css/003-hqbg.css?v=b7e1358c8e','./dist/head1.css?v=f2a175563d','./js/feat/011-suwar.js?v=fb80697451','./dist/head2.css?v=8ecec0b0d3','./dist/body.css?v=f6590a5000','./dist/app1.js?v=a89f64d15e','./dist/app2.js?v=c6fed5fe5a','./dist/app3.js?v=b030ab19ed','./dist/app4.js?v=60ff8f53f4'];
// خطوط Google في مخزن ثابت لا يُمسح مع كلّ نسخة
const F='haqaib-fonts';
const NAV=['./','./index.html'];
// التثبيت: الملفّ الذي لم يتغيّر (الرابط نفسه ببصمته) يُنسخ من المخزن القديم بدل تنزيله من جديد
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>fetch('./index.html',{cache:'no-cache'}).then(res=>{if(!res.ok)throw new Error('index');return Promise.all(NAV.map(u=>c.put(u,res.clone())))}).then(()=>Promise.all(CORE.filter(u=>!NAV.includes(u)).map(u=>(/\?v=/.test(u)?caches.match(u):Promise.resolve()).then(m=>m?c.put(u,m):fetch(u,{cache:'no-cache'}).then(res=>{if(!res.ok)throw new Error(u);return c.put(u,res)})))))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==F).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll({type:'window'})).then(cs=>cs.forEach(c=>c.postMessage({t:'hq-v',v:V}))))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // الصفحة: من المخزن فورًا (تفتح بلا انتظار للشبكة)؛ النسخة الجديدة تنزل في الخلفية مع sw.js وتظهر وحدها
 if(r.mode==='navigate'&&u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname)&&(r.cache==='no-cache'||r.cache==='reload')){
  // تحديث الصفحة باليد (refresh): من الشبكة أوّلًا لتظهر آخر نسخة، ومن المخزن بلا إنترنت
  e.respondWith(fetch(r.url,{cache:'no-store'}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put('./index.html',c))}return res}).catch(()=>caches.match('./index.html')));return}
 if(r.mode==='navigate'&&u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname)){e.respondWith(caches.open(V).then(c=>c.match('./index.html')).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put('./index.html',c))}return res})).catch(()=>caches.match('./index.html')));return}
 if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('./index.html')));return}
 // الخطوط: من المخزن أوّلًا
 if(/fonts\.(googleapis|gstatic)\.com/.test(u.host)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(F).then(x=>x.put(r,c))}return res})));return}
 // ملفات التطبيق: من المخزن أوّلًا (روابطها فيها بصمة المحتوى)
 if(u.origin===location.origin){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&(/[?&]v=/.test(u.search)||u.pathname.includes('/icons/'))){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))}
});
