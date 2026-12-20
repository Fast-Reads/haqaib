/*THEME-UI*/(function(){
/* صفحة «ألوان التطبيق»: زرّ صغير في الرئيسية يفتحها. لوحات جاهزة، وخلفيات، أو ألوانك أنت. */
if(typeof home!=='function'||!window.HQT)return;
const T=HQT;
const css=`.home{position:relative}
.hqcb{position:absolute;top:max(14px,env(safe-area-inset-top));inset-inline-end:14px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--k-e2d8c4);color:var(--ac);background:var(--k-fbf7ee);z-index:2}
.hqcb svg{width:22px;height:22px}
.hqc{gap:0}.hqc .bn{margin:6px 0 2px}
.hqs{color:var(--k-7a6e5c);font-size:15px;margin:0 0 16px}
.hqlv{position:relative;overflow:hidden;border-radius:24px;border:1px solid var(--k-e2d8c4);background:var(--k-f5efe3);padding:18px 16px 16px;margin-bottom:6px;box-shadow:0 10px 26px rgba(var(--k-inkr),.10)}
.hqlv>*{position:relative}
.hqlv .t{font:700 26px/1.2 "Amiri",serif;color:var(--k-2a241c);text-align:center;margin:2px 0 2px}
.hqlv .st{font-size:13px;color:var(--k-7a6e5c);text-align:center;margin:0 0 12px}
.hqlv .rw{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}
.hqlv .cd{background:var(--k-fffaf2);border:1px solid var(--k-e2d8c4);border-radius:14px;padding:10px 12px;font:700 15px "Amiri",serif;color:var(--k-2a241c)}
.hqlv .cd i{display:block;height:4px;border-radius:4px;background:var(--k-e2d8c4);margin-top:8px;overflow:hidden}
.hqlv .cd i:after{content:'';display:block;height:100%;width:40%;background:var(--ac)}
.hqlv .zd{display:flex;justify-content:space-between;align-items:center;background:var(--k-2a241c);color:var(--k-f5efe3);border-radius:14px;padding:12px 14px;font:700 17px "Amiri",serif}
.hqlv .zd b{width:28px;height:28px;border-radius:50%;background:var(--k-f5efe3)}
.hqlv .bt{display:inline-block;background:var(--ac);color:var(--k-fffaf2);border-radius:999px;padding:5px 18px;font-size:14px;margin:12px auto 0}
.hqlv .ce{text-align:center}
.hqh{display:flex;align-items:baseline;justify-content:space-between;font:700 20px/1.3 "Amiri",serif;margin:24px 0 10px;color:var(--k-2a241c)}
.hqh small{font:500 13px "Noto Naskh Arabic",serif;color:var(--k-7a6e5c)}
.hqg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.hqo{position:relative;display:flex;flex-direction:column;align-items:stretch;gap:6px;padding:6px 6px 8px;border-radius:16px;border:1.5px solid var(--k-e2d8c4);background:var(--k-fbf7ee);font-size:14px;color:var(--k-2a241c);text-align:center}
.hqo.on{border-color:var(--ac);box-shadow:0 0 0 3px rgba(var(--acr),.22)}
.hqo.on:after{content:'✓';position:absolute;top:-8px;inset-inline-start:-6px;width:22px;height:22px;border-radius:50%;background:var(--ac);color:var(--k-fffaf2);font:700 13px/22px sans-serif;text-align:center}
.hqm{display:flex;flex-direction:column;gap:4px;aspect-ratio:3/4;border-radius:11px;padding:7px 6px;background:var(--mp);border:1px solid rgba(var(--k-inkr),.12);overflow:hidden}
.hqm i{display:block;border-radius:3px}
.hqm .a{height:6px;width:70%;margin:2px auto 0;background:var(--mi)}
.hqm .b{height:3px;width:45%;margin:0 auto 3px;background:var(--mu)}
.hqm .c{display:grid;grid-template-columns:1fr 1fr;gap:3px}
.hqm .c i{height:14px;border-radius:4px;background:var(--mc);border:1px solid var(--mr)}
.hqm .d{height:12px;border-radius:4px;background:var(--mi)}
.hqm .e{height:5px;width:40%;border-radius:9px;background:var(--ma);margin:auto auto 0}
.hqbt{position:relative;aspect-ratio:1;border-radius:11px;background:var(--k-f5efe3);border:1px solid var(--k-e2d8c4);overflow:hidden}
.hqbt .hqbgl{position:absolute;inset:0}
.hqbt b{position:absolute;inset:auto 18% 22%;height:8px;border-radius:4px;background:var(--k-2a241c);opacity:.75}
.hqbt b:before{content:'';position:absolute;bottom:14px;inset-inline:15%;height:5px;border-radius:3px;background:var(--k-7a6e5c);opacity:.7}
.hqown{margin-top:24px;border-top:1px solid var(--k-e2d8c4)}
.hqown summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:14px 2px;font:700 18px "Amiri",serif;color:var(--k-2a241c)}
.hqown summary::-webkit-details-marker{display:none}
.hqown summary:after{content:'‹';color:var(--ac);font-size:22px;transition:transform .2s}
.hqown[open] summary:after{transform:rotate(-90deg)}
.hqr{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 4px;border-bottom:1px solid var(--k-e2d8c4);font-size:16px;color:var(--k-2a241c)}
.hqr input{width:56px;height:40px;border:1px solid var(--k-e2d8c4);border-radius:12px;background:none;padding:2px;cursor:pointer}
.hqn{color:var(--k-7a6e5c);font-size:14px;margin:10px 0 0}
/* ===== تصميم «زاهي» ===== */
html[data-hqfl]{--fs:#74cfdd;--fo:#f0643a;--fy:#f6c454;--fn:#36424e;--fsl:#e4f5f9}
html[data-hqfl] .home{padding-top:0!important}
html[data-hqfl] .home:before{content:'';position:absolute;top:0;inset-inline:-18px;height:256px;background:var(--fs);border-radius:0 0 34px 34px;z-index:0}
html[data-hqfl] .home>*{position:relative;z-index:1}
html[data-hqfl] .home{overflow-x:hidden}
html[data-hqfl] .home .hd::before,html[data-hqfl] .home .hd::after{content:'';position:absolute;pointer-events:none;z-index:-1}
html[data-hqfl] .home .hd::before{width:150px;height:130px;top:-30px;inset-inline-start:-46px;background:rgba(255,255,255,.2);border-radius:58% 42% 63% 37%/48% 61% 39% 52%;animation:zblob 13s ease-in-out infinite alternate}
html[data-hqfl] .home .hd::after{width:64px;height:64px;top:74px;inset-inline-end:-6px;border:3px dashed rgba(255,255,255,.55);border-radius:50%;animation:zspin 22s linear infinite}
html[data-hqfl] .home .hd{position:relative}
html[data-hqfl] .home .hd h1{animation:zpopin .7s cubic-bezier(.2,.8,.3,1.3) both}
html[data-hqfl] .home .hd .tag,html[data-hqfl] .home .hd p{animation:zup .6s .15s both}
html[data-hqfl] .home .bags>.bagc{animation:zup .55s cubic-bezier(.2,.8,.3,1.2) both;transition:transform .18s cubic-bezier(.3,1.6,.5,1)}
html[data-hqfl] .home .bags>.bagc:nth-child(2){animation-delay:.06s}
html[data-hqfl] .home .bags>.bagc:nth-child(3){animation-delay:.12s}
html[data-hqfl] .home .bags>.bagc:nth-child(4){animation-delay:.18s}
html[data-hqfl] .home .bags>.bagc:nth-child(5){animation-delay:.24s}
html[data-hqfl] .home .bags>.bagc:nth-child(6){animation-delay:.3s}
html[data-hqfl] .home .bags>.bagc:nth-child(n+7){animation-delay:.36s}
html[data-hqfl] .home .bagc .ic{--r:-4deg;animation:zfloat 3.6s ease-in-out infinite alternate}
html[data-hqfl] .home .bags>.bagc:nth-child(even) .ic{--r:3deg;animation-duration:4.2s;animation-delay:-1.3s}
html[data-hqfl] .home .bags>.bagc:nth-child(3n) .ic{animation-duration:3.1s;animation-delay:-.7s}
html[data-hqfl] .home .bags>.bagc:active{transform:scale(.94) rotate(-1deg)!important}
@keyframes zfloat{from{transform:translateY(0) rotate(var(--r))}to{transform:translateY(-4px) rotate(calc(var(--r) * -1))}}
@keyframes zspin{to{transform:rotate(360deg)}}
@keyframes zpopin{from{opacity:0;transform:scale(.8) rotate(-3deg)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){html[data-hqfl] .home .hd::before,html[data-hqfl] .home .hd::after,html[data-hqfl] .home .hd h1,html[data-hqfl] .home .hd .tag,html[data-hqfl] .home .hd p,html[data-hqfl] .home .bags>.bagc,html[data-hqfl] .home .bagc .ic{animation:none!important}}
html[data-hqfl] .home .hd{padding-top:max(26px,env(safe-area-inset-top))}
html[data-hqfl] .home .hd h1{color:#fff!important;text-shadow:0 2px 0 rgba(47,59,71,.18)}
html[data-hqfl] .home .orn2{display:none!important}
html[data-hqfl] .home .tag{color:var(--fn)!important;font-weight:600!important}
html[data-hqfl] .home .hlk{color:var(--fn)!important;border-bottom-color:rgba(54,66,78,.35)!important;font-weight:700!important}
html[data-hqfl] .hqcb{background:#fff!important;border:0!important;color:var(--fo)!important;box-shadow:0 3px 0 rgba(54,66,78,.12)}
html[data-hqfl] .rdb,html[data-hqfl] .rwh{background:#fff!important;border:0!important;border-radius:18px!important;box-shadow:0 4px 0 rgba(54,66,78,.08)!important}
html[data-hqfl] .rwh.lib .rwi{background:var(--fo)!important;color:#fff!important}
html[data-hqfl] .rdb .rwi{background:var(--fs)!important;color:#fff!important}
html[data-hqfl] .rwbar{background:#e8f3f6!important}
html[data-hqfl] .rwbar i{background:var(--fy)!important}
html[data-hqfl] .dly{background:var(--fn)!important;color:#fff!important;border-radius:18px!important;box-shadow:0 4px 0 rgba(54,66,78,.18)!important}
html[data-hqfl] .dly .dp{background:var(--fo)!important;color:#fff!important}
html[data-hqfl] .bagc{background:#fff!important;border:0!important;border-radius:20px!important;box-shadow:0 4px 0 rgba(54,66,78,.07)!important;gap:8px!important}
html[data-hqfl] .bagc .ic{display:grid!important;place-items:center;width:52px;height:52px;border-radius:16px;background:var(--q,var(--fo))!important;color:#fff!important}
html[data-hqfl] .bagc .ic svg{width:30px;height:30px;color:#fff!important;stroke:#fff}
/* لمسة رسّام في «زاهي»: خطٌّ مرسومٌ باليد حول كلّ حقيبة، وخربشاتٌ صغيرة بلونها */
html[data-hqfl] .bagc{position:relative!important;overflow:visible!important}
html[data-hqfl] .bagc::before{display:block!important;content:''!important;position:absolute!important;inset:4px -3px -3px 4px!important;width:auto!important;height:auto!important;margin:0!important;background:none!important;-webkit-mask:none!important;mask:none!important;border:1.6px solid var(--fn);border-radius:24px 17px 26px 15px;opacity:.3;transform:rotate(-1.3deg);pointer-events:none}
html[data-hqfl] .bags>.bagc:nth-child(even)::before{transform:rotate(1.1deg);border-radius:16px 26px 15px 25px;inset:-3px 4px 4px -3px!important}
html[data-hqfl] .bags>.bagc:nth-child(3n)::before{transform:rotate(-.6deg);border-radius:20px 24px 16px 22px}
html[data-hqfl] .bagc::after{content:'';position:absolute;inset:0;pointer-events:none;background:var(--q,var(--fo));opacity:.75;
 -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E") top 8px left 9px/22px 22px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M15.5 15.6c.9-.9-.3-2.3-1.5-1.8-1.9.8-1.4 3.6.6 4 2.7.6 4.6-2.3 3.6-4.7-1.3-3.2-5.6-3.6-7.9-1.4-2.9 2.8-1.9 7.8 1.8 9.1 4.2 1.5 8.7-1.4 9.3-5.7'/%3E%3C/svg%3E") bottom 9px right 9px/22px 22px no-repeat;
 mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E") top 8px left 9px/22px 22px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M15.5 15.6c.9-.9-.3-2.3-1.5-1.8-1.9.8-1.4 3.6.6 4 2.7.6 4.6-2.3 3.6-4.7-1.3-3.2-5.6-3.6-7.9-1.4-2.9 2.8-1.9 7.8 1.8 9.1 4.2 1.5 8.7-1.4 9.3-5.7'/%3E%3C/svg%3E") bottom 9px right 9px/22px 22px no-repeat}
html[data-hqfl] .bags>.bagc:nth-child(even)::after{
 -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='5' cy='6' r='2'/%3E%3Ccircle cx='14' cy='3.5' r='1.4'/%3E%3Ccircle cx='22' cy='8' r='2.4'/%3E%3Ccircle cx='9' cy='15' r='1.2'/%3E%3C/svg%3E") top 9px right 10px/24px 24px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E") bottom 10px left 12px/40px 8px no-repeat;
 mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='5' cy='6' r='2'/%3E%3Ccircle cx='14' cy='3.5' r='1.4'/%3E%3Ccircle cx='22' cy='8' r='2.4'/%3E%3Ccircle cx='9' cy='15' r='1.2'/%3E%3C/svg%3E") top 9px right 10px/24px 24px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E") bottom 10px left 12px/40px 8px no-repeat}
html[data-hqfl] .bags>.bagc:nth-child(4n+3)::after{
 -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E") top 12px left 12px/38px 8px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E") bottom 8px right 9px/22px 22px no-repeat;
 mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E") top 12px left 12px/38px 8px no-repeat,url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E") bottom 8px right 9px/22px 22px no-repeat}
/* لمسة الرسّام داخل البطاقات في «زاهي»: خربشاتٌ خفيفة في الزوايا، بعيدًا عن النصّ */
html[data-hqfl]{--dsp:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M15 3.5l.6 7M6 8.5l4.6 4.4M24.5 8l-4.4 4.6M3.5 18.5l6-.6'/%3E%3C/svg%3E");--dspi:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M15.5 15.6c.9-.9-.3-2.3-1.5-1.8-1.9.8-1.4 3.6.6 4 2.7.6 4.6-2.3 3.6-4.7-1.3-3.2-5.6-3.6-7.9-1.4-2.9 2.8-1.9 7.8 1.8 9.1 4.2 1.5 8.7-1.4 9.3-5.7'/%3E%3C/svg%3E");--ddt:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3E%3Ccircle cx='5' cy='6' r='2'/%3E%3Ccircle cx='14' cy='3.5' r='1.4'/%3E%3Ccircle cx='22' cy='8' r='2.4'/%3E%3Ccircle cx='9' cy='15' r='1.2'/%3E%3C/svg%3E");--dsq:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 12' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M2 7c4-4.5 7-4.5 10 0s6.5 4.4 10 0 6.6-4.6 10-.2 6.4 4.5 10 .1 6.5-4.4 10 0'/%3E%3C/svg%3E")}
html[data-hqfl] .sl .bgx::after,html[data-hqfl] body>section[role=dialog]::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:0;background:var(--dq,#74cfdd);opacity:.55;
 -webkit-mask:var(--dsp) top 92px left 16px/26px 26px no-repeat,var(--dspi) bottom 92px right 18px/28px 28px no-repeat,var(--dsq) bottom 70px left 22px/52px 10px no-repeat,var(--ddt) top 98px right 20px/28px 28px no-repeat;
 mask:var(--dsp) top 92px left 16px/26px 26px no-repeat,var(--dspi) bottom 92px right 18px/28px 28px no-repeat,var(--dsq) bottom 70px left 22px/52px 10px no-repeat,var(--ddt) top 98px right 20px/28px 28px no-repeat}
html[data-hqfl] .sl:nth-child(3n+2) .bgx::after{--dq:#f0643a;-webkit-mask:var(--ddt) top 96px left 18px/28px 28px no-repeat,var(--dsq) top 104px right 22px/48px 10px no-repeat,var(--dsp) bottom 84px left 20px/26px 26px no-repeat,var(--dspi) bottom 90px right 22px/26px 26px no-repeat;mask:var(--ddt) top 96px left 18px/28px 28px no-repeat,var(--dsq) top 104px right 22px/48px 10px no-repeat,var(--dsp) bottom 84px left 20px/26px 26px no-repeat,var(--dspi) bottom 90px right 22px/26px 26px no-repeat}
html[data-hqfl] .sl:nth-child(3n) .bgx::after{--dq:#f6c454}
html[data-hqfl] .sl .bgx::after{display:block!important}
/* «زاهي»: كلّ بطاقة بلونٍ هادئ مختلف، وفي خلفيّتها بقعةٌ ملوّنة تتحرّك ببطء */
html[data-hqfl] .sl{--zb:#bfe8f1;--zk:#2fb3c9;background:var(--zb)!important}
html[data-hqfl] .sl:nth-child(5n+2){--zb:#ffd2bf;--zk:#f0643a}
html[data-hqfl] .sl:nth-child(5n+3){--zb:#ffe49a;--zk:#f0a92a}
html[data-hqfl] .sl:nth-child(5n+4){--zb:#d2dcea;--zk:#4f6378}
html[data-hqfl] .sl:nth-child(5n){--zb:#c3ecd5;--zk:#3fae74}
html[data-hqfl] .sl .bgx::before{display:block!important;content:'';position:absolute;pointer-events:none;z-index:0;width:340px;height:300px;top:-110px;inset-inline-end:-120px;background:var(--zk);opacity:.3;border-radius:58% 42% 63% 37%/47% 58% 42% 53%;animation:zblob 14s ease-in-out infinite alternate}
html[data-hqfl] .sl:nth-child(even) .bgx::before{top:auto;bottom:-130px;inset-inline-end:auto;inset-inline-start:-130px;width:320px;height:320px;border-radius:41% 59% 38% 62%/60% 37% 63% 40%;animation-duration:17s}
html[data-hqfl] .sl:nth-child(3n) .bgx::before{width:240px;height:220px;opacity:.34;animation-duration:11s}
@keyframes zblob{0%{transform:translate(0,0) rotate(0deg) scale(1)}50%{transform:translate(-18px,14px) rotate(14deg) scale(1.06)}100%{transform:translate(10px,-8px) rotate(-10deg) scale(.96)}}
html[data-hqfl] .sl.zin .in>*{animation:zup .6s cubic-bezier(.2,.8,.2,1) both}
html[data-hqfl] .sl.zin .in>*:nth-child(2){animation-delay:.08s}
html[data-hqfl] .sl.zin .in>*:nth-child(3){animation-delay:.16s}
html[data-hqfl] .sl.zin .in>*:nth-child(4){animation-delay:.24s}
html[data-hqfl] .sl.zin .in>*:nth-child(n+5){animation-delay:.32s}
@keyframes zup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}

/* «زاهي» في بقيّة التطبيق: صفحات الحقائب وقوائمها وقصص السيرة */
html[data-hqfl] .scr.open,html[data-hqfl] body>section[role=dialog]{background-image:radial-gradient(240px 210px at 104% -4%,rgba(240,100,58,.16),transparent 70%),radial-gradient(300px 260px at -6% 104%,rgba(116,207,221,.30),transparent 70%),radial-gradient(160px 150px at 0% 38%,rgba(246,196,84,.18),transparent 70%)!important;background-attachment:fixed}
html[data-hqfl] .scr.open.pop .ti,html[data-hqfl] .scr.open.pop .mkban{animation:zup .5s cubic-bezier(.2,.8,.2,1) both}
html[data-hqfl] .scr.open.pop .ti:nth-of-type(2),html[data-hqfl] .scr.open.pop .sbst:nth-child(2) .mkban{animation-delay:.05s}
html[data-hqfl] .scr.open.pop .ti:nth-of-type(3),html[data-hqfl] .scr.open.pop .sbst:nth-child(3) .mkban{animation-delay:.1s}
html[data-hqfl] .scr.open.pop .ti:nth-of-type(4),html[data-hqfl] .scr.open.pop .sbst:nth-child(4) .mkban{animation-delay:.15s}
html[data-hqfl] .scr.open.pop .ti:nth-of-type(n+5),html[data-hqfl] .scr.open.pop .sbst:nth-child(n+5) .mkban{animation-delay:.2s}
/* قوائم «زاهي» بروح الرئيسيّة: بطاقاتٌ بيضاء مستديرة، وعلامةٌ ملوّنة مائلة يتغيّر لونها */
html[data-hqfl] .scr.open{--z1:#74cfdd;--z2:#f0643a;--z3:#f6c454;--z4:#36424e;--z5:#5fbf8f}
html[data-hqfl] .scr.open .ti:not(.pk),html[data-hqfl] .mkban,html[data-hqfl] .hfsu,html[data-hqfl] .nbd{background:#fff!important;border:0!important;border-radius:20px!important;box-shadow:0 4px 0 rgba(54,66,78,.07)!important}
html[data-hqfl] .scr.open .ti:not(.pk){margin:0 0 10px!important;padding:14px!important}
html[data-hqfl] .scr.open .ti:not(.pk){--zq:var(--z1)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n+2),html[data-hqfl] .sbst:nth-child(5n+2),html[data-hqfl] .nbd:nth-child(2){--zq:var(--z2)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n+3),html[data-hqfl] .sbst:nth-child(5n+3){--zq:var(--z3)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n+4),html[data-hqfl] .sbst:nth-child(5n+4){--zq:var(--z4)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n),html[data-hqfl] .sbst:nth-child(5n){--zq:var(--z5)}
html[data-hqfl] .scr.open .ti:not(.pk) .n,html[data-hqfl] .sbn,html[data-hqfl] .nbd .ni{background:var(--zq,var(--z1))!important;border:0!important;border-radius:15px!important;color:#fff!important;transform:rotate(-5deg)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(even) .n,html[data-hqfl] .sbst:nth-child(even) .sbn{transform:rotate(4deg)}
html[data-hqfl] .scr.open .ti:not(.pk):nth-of-type(5n+3) .n,html[data-hqfl] .sbst:nth-child(5n+3) .sbn{color:#36424e!important}
html[data-hqfl] .nbd .ni svg{stroke:#fff!important;color:#fff!important}
html[data-hqfl] .nbd{--c:var(--zq,#74cfdd)!important}
html[data-hqfl] .nbd::before{background:color-mix(in srgb,var(--zq,#74cfdd) 16%,transparent)!important}
html[data-hqfl] .nbd::after{border-color:color-mix(in srgb,var(--zq,#74cfdd) 45%,transparent)!important}
html[data-hqfl] .nbd small{color:#e8572e!important}
html[data-hqfl] .scr.open.nbs{position:relative;background:var(--fsl)!important}
html[data-hqfl] .scr.open.nbs::before{content:'';position:absolute;top:0;inset-inline:0;height:250px;background:var(--fs);border-radius:0 0 34px 34px;z-index:0;pointer-events:none}
html[data-hqfl] .scr.open.nbs>*{position:relative;z-index:1}
html[data-hqfl] .nbs .bn,html[data-hqfl] .nbs .sub{color:#fff!important}
html[data-hqfl] .nbs .bn{font-size:38px!important}
html[data-hqfl] .nbs .nbc{gap:16px!important;margin-top:28px!important}
html[data-hqfl] .nbs .nbd{--zq:var(--fs);background:#fff!important;border-radius:20px!important;box-shadow:0 4px 0 rgba(54,66,78,.07)!important;overflow:visible!important;animation:zup .6s cubic-bezier(.2,.8,.3,1.2) both}
html[data-hqfl] .nbs .nbd:nth-child(2){--zq:var(--fo);animation-delay:.07s}
html[data-hqfl] .nbs .nbd:nth-child(3){--zq:var(--fn);animation-delay:.14s}
html[data-hqfl] .nbs .nbd:nth-child(4){--zq:var(--fy);animation-delay:.21s}
html[data-hqfl] .nbs .nbd::before{content:''!important;position:absolute!important;inset:4px -3px -3px 4px!important;width:auto!important;height:auto!important;background:none!important;border:1.6px solid var(--fn)!important;border-radius:24px 17px 26px 15px!important;opacity:.3;transform:rotate(-1.3deg);pointer-events:none}
html[data-hqfl] .nbs .nbd:nth-child(even)::before{transform:rotate(1.1deg);border-radius:16px 26px 15px 25px!important;inset:-3px 4px 4px -3px!important}
html[data-hqfl] .nbs .nbd::after{border:2px dashed var(--zq)!important;opacity:.45;bottom:-14px!important;width:44px!important;height:44px!important}
html[data-hqfl] .nbs .nbd .ni{background:var(--zq)!important;border-radius:14px 18px 15px 19px!important;transform:rotate(-4deg)}
html[data-hqfl] .nbs .nbd:nth-child(even) .ni{transform:rotate(3deg)}
html[data-hqfl] .nbs .nbd .ni svg{stroke:#fff!important}
html[data-hqfl] .nbs .nbd:nth-child(4) .ni svg{stroke:var(--fn)!important}
html[data-hqfl] .nbs .nbd b{color:var(--fn)!important}
html[data-hqfl] .nbs .nbd small{color:var(--fo)!important}
html[data-hqfl] .nbs .nbd i{color:var(--zq)!important}
html[data-hqfl] .nbs .nbd:active{transform:scale(.98)}
html[data-hqfl] .scr.open .ti.lk .n{background:#e4eef1!important;color:#36424e!important}
html[data-hqfl] .scr.open .ti.lvt.lk{opacity:.6}
html[data-hqfl] .scr.open .ti.lk .n svg{fill:none!important;stroke:#36424e!important;stroke-width:1.8;width:22px;height:22px}
html[data-hqfl] .scr.open .ti.lvt.cu{box-shadow:0 0 0 3px color-mix(in srgb,var(--zq) 35%,transparent),0 4px 0 rgba(54,66,78,.07)!important}
html[data-hqfl] .hfsu{padding:18px 14px 8px!important}
html[data-hqfl] .hfsu .hfsn{color:#36424e!important}
html[data-hqfl] .hfsu .ti.hfti{background:#f2fafc!important;box-shadow:none!important;border-radius:16px!important}
html[data-hqfl] .hfsu .ti.hfti.hfon{background:#fdeee7!important}
html[data-hqfl] .hfsu:nth-of-type(even){--z1:#f0643a;--z2:#74cfdd}
html[data-hqfl] .scr.open .ti:not(.pk):active,html[data-hqfl] .mkban:active,html[data-hqfl] .nbd:active{transform:scale(.98)}
html[data-hqfl] body>section[role=dialog]{transition:background-color .5s ease}
html[data-hqfl] body>section[role=dialog][data-zc="1"]{background-color:#ffd2bf!important}
html[data-hqfl] body>section[role=dialog][data-zc="2"]{background-color:#ffe49a!important}
html[data-hqfl] body>section[role=dialog][data-zc="3"]{background-color:#c3ecd5!important}
html[data-hqfl] body>section[role=dialog][data-zc="4"]{background-color:#d2dcea!important}
html[data-hqfl] .zpop{animation:zup .55s cubic-bezier(.2,.8,.2,1) both}
@media (prefers-reduced-motion:reduce){html[data-hqfl] .sl .bgx::before,html[data-hqfl] .sl.zin .in>*,html[data-hqfl] .scr.open.pop .ti,html[data-hqfl] .scr.open.pop .mkban,html[data-hqfl] .zpop{animation:none!important}}html[data-hqfl] body>section[role=dialog]{isolation:isolate}
html[data-hqfl] body>section[role=dialog]::after{position:fixed;z-index:-1}
html[data-hqfl] .bagc .ic{transform:rotate(-4deg);border-radius:14px 18px 15px 19px!important}
html[data-hqfl] .bags>.bagc:nth-child(even) .ic{transform:rotate(3deg)}
html[data-hqfl],html[data-hqfl] body{overflow-x:clip}
html[data-hqfl] .bags>.bagc:nth-child(4n+2){--q:var(--fs)}
html[data-hqfl] .bags>.bagc:nth-child(4n+3){--q:var(--fy)}
html[data-hqfl] .bags>.bagc:nth-child(4n+4){--q:var(--fn)}
html[data-hqfl] .bagc .bn{color:var(--fn)!important;font-size:19px!important}
html[data-hqfl] .pri,html[data-hqfl] button.pri{background:var(--fo)!important;color:#fff!important;border:0!important;border-radius:999px!important;font-weight:700!important;box-shadow:0 3px 0 rgba(160,50,20,.25)}
html[data-hqfl] .bar .x,html[data-hqfl] .x{background:#fff!important;border:0!important;box-shadow:0 2px 0 rgba(54,66,78,.1)}
html[data-hqfl] .plnx{background:#fff!important;border:0!important;color:var(--fo)!important;box-shadow:0 3px 0 rgba(54,66,78,.1)!important}
html[data-hqfl] .plq{background:#fff!important;border:0!important;box-shadow:0 3px 0 rgba(54,66,78,.07)}
html[data-hqfl] .plk{background:var(--fy)!important;color:var(--fn)!important}
/* ===== تصميم «رسوم»: خطوطٌ سوداء مرسومة، وظلالٌ ملوّنة مزاحة (وردي وسماوي وأصفر)، وأشكالٌ هندسيّة صغيرة ===== */
html[data-hqmf]{--mk:#1d1d1f;--mp:#f4878f;--ms:#5fc4dc;--my:#f7c548}
html[data-hqmf],html[data-hqmf] body{overflow-x:clip}
html[data-hqmf] .home{position:relative}
html[data-hqmf] .home:before{content:'';position:absolute;top:0;bottom:0;inset-inline:-18px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='390' height='560' viewBox='0 0 390 560' fill='none' stroke='%231d1d1f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%0A%3Cpath d='M30 52l18-30 18 30z' fill='%235fc4dc' stroke='none' transform='translate%285 4%29'/%3E%3Cpath d='M30 52l18-30 18 30z'/%3E%0A%3Cpath d='M338 70h10v-12h8v12h10v8h-10v12h-8v-12h-10z' fill='%23f7c548'/%3E%0A%3Ccircle cx='352' cy='176' r='15' fill='%23f4878f' stroke='none'/%3E%3Ccircle cx='346' cy='170' r='15'/%3E%0A%3Cpath d='M14 150l8-8 8 8 8-8 8 8'/%3E%0A%3Cpath d='M8 300h14v-12h14v-12h14' /%3E%3Cpath d='M12 304h14v-12h14v-12h14' stroke='%23f4878f' stroke-width='5' opacity='.9'/%3E%0A%3Cg fill='%231d1d1f' stroke='none'%3E%3Ccircle cx='352' cy='300' r='2'/%3E%3Ccircle cx='364' cy='300' r='2'/%3E%3Ccircle cx='376' cy='300' r='2'/%3E%3Ccircle cx='352' cy='312' r='2'/%3E%3Ccircle cx='364' cy='312' r='2'/%3E%3Ccircle cx='376' cy='312' r='2'/%3E%3C/g%3E%0A%3Cpath d='M16 430c6-6 12-6 18 0s12 6 18 0' stroke='%235fc4dc' stroke-width='3'/%3E%3Cpath d='M16 442c6-6 12-6 18 0s12 6 18 0'/%3E%0A%3Cpath d='M340 420l14 14m0-14l-14 14' stroke-width='3'/%3E%0A%3Cpath d='M24 520a14 14 0 0 1 28 0' /%3E%3Cpath d='M30 520a8 8 0 0 1 16 0' stroke='%23f7c548' stroke-width='4'/%3E%0A%3Crect x='340' y='500' width='22' height='22' fill='%235fc4dc' stroke='none' transform='translate%285 5%29'/%3E%3Crect x='340' y='500' width='22' height='22'/%3E%0A%3C/svg%3E") top center/390px 560px repeat-y;z-index:0;pointer-events:none}
html[data-hqmf] .home>*{position:relative;z-index:1}
html[data-hqmf] .home .orn2{display:none!important}
html[data-hqmf] .home .hd h1{display:inline-block;color:var(--mk)!important;background:linear-gradient(transparent 58%,var(--my) 58%,var(--my) 86%,transparent 86%);padding:0 8px}
html[data-hqmf] .home .tag{color:var(--mk)!important}
html[data-hqmf] .home .hlk{color:var(--mk)!important;border-bottom:2px solid var(--mp)!important;font-weight:700!important}
html[data-hqmf] .hqcb{background:#fff!important;border:2px solid var(--mk)!important;color:var(--mk)!important;box-shadow:3px 3px 0 var(--my)}
html[data-hqmf] .rwh,html[data-hqmf] .rdb{background:#fff!important;border:2px solid var(--mk)!important;border-radius:14px!important;box-shadow:5px 5px 0 var(--ms)!important}
html[data-hqmf] .rdb{box-shadow:5px 5px 0 var(--mp)!important}
html[data-hqmf] .rwbar{background:#fff!important;border:1.5px solid var(--mk);height:7px!important}
html[data-hqmf] .rwbar i{background:var(--my)!important;border-radius:0!important}
html[data-hqmf] .dly{background:var(--mk)!important;color:#fff!important;border:2px solid var(--mk)!important;border-radius:14px!important;box-shadow:6px 6px 0 var(--mp)!important}
html[data-hqmf] .dly .dp{background:var(--my)!important;color:var(--mk)!important;border:2px solid #fff}
html[data-hqmf] .bags{gap:18px!important}
html[data-hqmf] .bagc{position:relative!important;background:#fff!important;border:2px solid var(--mk)!important;border-radius:16px!important;box-shadow:6px 6px 0 var(--q,var(--mp))!important}
html[data-hqmf] .bags>.bagc:nth-child(3n+2){--q:var(--ms)}
html[data-hqmf] .bags>.bagc:nth-child(3n){--q:var(--my)}
html[data-hqmf] .bagc::before{display:none!important}
html[data-hqmf] .bagc .ic{display:grid!important;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--q,var(--mp))!important;border:2px solid var(--mk);color:var(--mk)!important;transform:translate(-3px,-3px)}
html[data-hqmf] .bagc .ic svg{width:28px;height:28px;color:var(--mk)!important}
html[data-hqmf] .bagc .bn{color:var(--mk)!important}
html[data-hqmf] .bagc::after{content:'';position:absolute;top:10px;left:10px;width:20px;height:20px;background:var(--mk);opacity:.85;pointer-events:none;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linejoin='round'%3E%3Cpath d='M4 25L15 5l11 20z'/%3E%3Cpath d='M10 25l5-9 5 9'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30' fill='none' stroke='black' stroke-width='2.2' stroke-linejoin='round'%3E%3Cpath d='M4 25L15 5l11 20z'/%3E%3Cpath d='M10 25l5-9 5 9'/%3E%3C/svg%3E") center/contain no-repeat}
html[data-hqmf] .bags>.bagc:nth-child(3n+2)::after{width:30px;height:9px;top:14px;-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 12' fill='none' stroke='black' stroke-width='2.2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M2 10l6-8 6 8 6-8 6 8 6-8 6 8'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 12' fill='none' stroke='black' stroke-width='2.2' stroke-linejoin='round' stroke-linecap='round'%3E%3Cpath d='M2 10l6-8 6 8 6-8 6 8 6-8 6 8'/%3E%3C/svg%3E")}
html[data-hqmf] .bags>.bagc:nth-child(3n)::after{width:18px;height:18px;-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M12 3v18M3 12h18'/%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M12 3v18M3 12h18'/%3E%3C/svg%3E")}
html[data-hqmf] .bags>.bagc:nth-child(4n)::after{width:24px;height:16px;-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'%3E%3Cg%3E%3Ccircle cx='4' cy='4' r='2'/%3E%3Ccircle cx='15' cy='4' r='2'/%3E%3Ccircle cx='26' cy='4' r='2'/%3E%3Ccircle cx='4' cy='15' r='2'/%3E%3Ccircle cx='15' cy='15' r='2'/%3E%3Ccircle cx='26' cy='15' r='2'/%3E%3C/g%3E%3C/svg%3E");mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'%3E%3Cg%3E%3Ccircle cx='4' cy='4' r='2'/%3E%3Ccircle cx='15' cy='4' r='2'/%3E%3Ccircle cx='26' cy='4' r='2'/%3E%3Ccircle cx='4' cy='15' r='2'/%3E%3Ccircle cx='15' cy='15' r='2'/%3E%3Ccircle cx='26' cy='15' r='2'/%3E%3C/g%3E%3C/svg%3E")}
html[data-hqmf] .pri,html[data-hqmf] button.pri{background:var(--mk)!important;color:#fff!important;border:0!important;border-radius:12px!important;box-shadow:4px 4px 0 var(--my)!important}
html[data-hqmf] .bar .x,html[data-hqmf] .x{background:#fff!important;border:2px solid var(--mk)!important}
html[data-hqmf] .plnx{background:#fff!important;border:2px solid var(--mk)!important;color:var(--mk)!important;box-shadow:3px 3px 0 var(--my)!important}
html[data-hqmf] .plq{background:#fff!important;border:2px solid var(--mk)!important;box-shadow:5px 5px 0 var(--ms)}
html[data-hqmf] .plq.ad{box-shadow:5px 5px 0 var(--mp)}
html[data-hqmf] .plk{background:var(--my)!important;color:var(--mk)!important}
.hqm.mf{background:#fff;position:relative}
.hqm.mf .a{background:#f7c548;height:9px;width:62%}
.hqm.mf .c i{background:#fff;border:1.5px solid #1d1d1f;height:20px;border-radius:5px;box-shadow:3px 3px 0 var(--q)}
.hqm.mf .c i:nth-child(1){--q:#f4878f}.hqm.mf .c i:nth-child(2){--q:#5fc4dc}
.hqm.mf .d{background:#1d1d1f;height:14px;flex:none;box-shadow:3px 3px 0 #f4878f}
.hqm.mf .e{background:#1d1d1f;height:7px}
.hqm.mf .g1{position:absolute;top:3px;left:4px;width:0;height:0;border:5px solid transparent;border-bottom:8px solid #5fc4dc;border-top:0}
.hqm.mf .g2{position:absolute;bottom:22%;right:4px;width:8px;height:8px;border-radius:50%;background:#f4878f}
/* ===== تصميم «شرائط»: خلفيةٌ فحميّة، وشرائطُ بيضاء عريضة مائلة، ولونٌ مرجانيّ كالكرسيّ الأحمر، ولمسةٌ ذهبيّة وخضراء ===== */
html[data-hqst]{--sb:#2e2f31;--sc:#ef5a43;--sg:#c9a24a;--sv:#5f8f3e;--sw:#f4f1ea}
html[data-hqst],html[data-hqst] body{overflow-x:clip}
html[data-hqst] .home{position:relative}
html[data-hqst] .home:before{content:'';position:absolute;top:0;inset-inline:-18px;height:250px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='390' height='250' viewBox='0 0 390 250' fill='none' stroke-linecap='round'%3E%3Cpath d='M-24 74L118-24' stroke='%23f4f1ea' stroke-width='16'/%3E%3Cpath d='M-12 126L196-14' stroke='%23f4f1ea' stroke-width='3'/%3E%3Cpath d='M246-12L404 98' stroke='%23ef5a43' stroke-width='4'/%3E%3Cpath d='M322-14L404 46' stroke='%23f4f1ea' stroke-width='24'/%3E%3Cpath d='M374 70L350 262' stroke='%23f4f1ea' stroke-width='2.5'/%3E%3Cpath d='M-14 196L44 258' stroke='%23f4f1ea' stroke-width='10'/%3E%3Cpath d='M18 156L52 132' stroke='%23c9a24a' stroke-width='6'/%3E%3Cpath d='M300 258L404 186' stroke='%23f4f1ea' stroke-width='3'/%3E%3Cpath d='M150 24L180 8' stroke='%23f4f1ea' stroke-width='5'/%3E%3Cpath d='M206 -6L232 30' stroke='%23f4f1ea' stroke-width='1.8'/%3E%3Cpath d='M392 232L364 262' stroke='%23f4f1ea' stroke-width='7'/%3E%3C/svg%3E") top center/390px 250px no-repeat;z-index:0;pointer-events:none}
html[data-hqst] .home>*{position:relative;z-index:1}
html[data-hqst] .home .orn2{display:none!important}
html[data-hqst] .home .hd h1{color:var(--sw)!important}

html[data-hqst] .home .hlk{background:none!important;padding:2px 2px 4px!important}
html[data-hqst] .home .tag{color:#d9d4ca!important}
html[data-hqst] .home .hlk{color:#e6e1d7!important;border-bottom:1.5px solid var(--sc)!important}
html[data-hqst] .hqcb{background:var(--sc)!important;border:0!important;color:#fff!important}
html[data-hqst] .rwh,html[data-hqst] .rdb{background:#3a3b3e!important;border:0!important;border:1.5px solid #55575b!important;border-radius:6px!important}
html[data-hqst] .rdb{border-color:var(--sg)!important}
html[data-hqst] .rwbar{background:#55575b!important}
html[data-hqst] .rwbar i{background:var(--sc)!important}
html[data-hqst] .dly{background:var(--sc)!important;color:#fff!important;border:0!important;border-radius:6px!important}
html[data-hqst] .dly .dp{background:var(--sb)!important;color:#fff!important}
html[data-hqst] .bagc{position:relative!important;overflow:hidden!important;background:#3a3b3e!important;border:0!important;border-radius:6px!important;box-shadow:none!important}



html[data-hqst] .bagc::before,html[data-hqst] .bagc::after{display:block!important;content:''!important;position:absolute!important;margin:0!important;-webkit-mask:none!important;mask:none!important;pointer-events:none;z-index:0;border-radius:3px;background:var(--sw)!important;width:var(--w,8px)!important;height:var(--h,120px)!important;top:var(--t,-30px)!important;bottom:auto!important;inset-inline:var(--s,auto) var(--e,14px)!important;transform:rotate(var(--r,28deg));opacity:var(--o,.85);box-shadow:none!important;border:0!important}html[data-hqst] .bagc::after{--w:var(--w2,0px);--h:var(--h2,60px);--t:var(--t2,auto);--s:var(--s2,auto);--e:var(--e2,auto);--r:var(--r2,0deg);--o:var(--o2,.85)}html[data-hqst] .bagc::after{top:var(--t2,auto)!important;bottom:var(--b2,auto)!important}html[data-hqst] .bags>.bagc:nth-child(6n+1){--w:14px;--h:96px;--t:-34px;--e:10px;--r:34deg;--w2:3px;--h2:70px;--t2:auto;--b2:-18px;--s2:22px;--r2:-52deg}html[data-hqst] .bags>.bagc:nth-child(6n+2){--w:3px;--h:150px;--t:-20px;--e:auto;--s:20px;--r:-18deg;--o:.7;--w2:20px;--h2:44px;--b2:-14px;--e2:-6px;--r2:62deg;--o2:.9}html[data-hqst] .bags>.bagc:nth-child(6n+3){--w:6px;--h:60px;--t:-12px;--e:34px;--r:72deg;--w2:2px;--h2:110px;--b2:-30px;--s2:8px;--r2:24deg;--o2:.6}html[data-hqst] .bags>.bagc:nth-child(6n+4){--w:24px;--h:72px;--t:-38px;--e:auto;--s:-8px;--r:-38deg}html[data-hqst] .bags>.bagc:nth-child(6n+5){--w:2px;--h:96px;--t:-24px;--e:16px;--r:12deg;--o:.65;--w2:9px;--h2:84px;--b2:-40px;--s2:-4px;--r2:-66deg}html[data-hqst] .bags>.bagc:nth-child(6n){--w:11px;--h:54px;--t:auto;--e:auto;--s:12px;--r:58deg;--w2:4px;--h2:58px;--t2:-20px;--e2:22px;--r2:-30deg;--o2:.75}html[data-hqst] .bags>.bagc:nth-child(6n)::before{top:auto!important;bottom:-22px!important}html[data-hqst] .bags>.bagc:nth-child(4n+2)::after{background:var(--sc)!important}html[data-hqst] .bags>.bagc:nth-child(5n+4)::before{background:var(--sg)!important}html[data-hqst] .bagc>*{position:relative;z-index:1}
html[data-hqst] .bagc .ic{display:grid!important;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--q,var(--sc))!important;color:#fff!important}
html[data-hqst] .bags>.bagc:nth-child(5n+3){--q:var(--sg)}
html[data-hqst] .bags>.bagc:nth-child(7n+5){--q:var(--sv)}
html[data-hqst] .bagc .ic svg{width:28px;height:28px;color:#fff!important}
html[data-hqst] .bagc .bn{color:var(--sw)!important}

html[data-hqst] .pri,html[data-hqst] button.pri{background:var(--sc)!important;color:#fff!important;border:0!important;border-radius:6px!important}
html[data-hqst] .plnx{background:#3a3b3e!important;border:2px solid var(--sc)!important;color:#fff!important}
html[data-hqst] .plq{background:#3a3b3e!important;border:1.5px solid var(--sc)!important}
html[data-hqst] .plk{background:var(--sc)!important;color:#fff!important}
.hqm.st{background:#2e2f31;position:relative;overflow:hidden}
.hqm.st .l1,.hqm.st .l2{position:absolute;width:5px;height:70%;background:#f4f1ea;top:-8%;left:30%;transform:rotate(30deg)}
.hqm.st .l2{left:70%;transform:rotate(-26deg)}
.hqm.st>i:not(.l1):not(.l2),.hqm.st>span{position:relative}
.hqm.st .a{background:#f4f1ea;height:7px;width:55%}
.hqm.st .c i{background:#3a3b3e;border:1px solid #6a6c70;height:20px;border-radius:3px}
.hqm.st .d{background:#ef5a43;height:14px;flex:none}
.hqm.st .e{background:#ef5a43;height:7px}
.hqg2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:6px}
.hqo2{position:relative;display:flex;flex-direction:column;gap:8px;padding:10px 10px 14px;border-radius:20px;border:1.5px solid var(--k-e2d8c4);background:var(--k-fbf7ee);color:var(--k-2a241c);text-align:center}
.hqo2 .hqm{aspect-ratio:3/4.4;padding:10px 9px;gap:6px}
.hqo2 .nm{font:700 19px "Amiri",serif}
.hqo2 small{font-size:13px;line-height:1.6;color:var(--k-7a6e5c)}
.hqo2.on{border-color:var(--ac);box-shadow:0 0 0 3px rgba(var(--acr),.22)}
.hqo2.on:after{content:'✓';position:absolute;top:-9px;inset-inline-start:-7px;width:24px;height:24px;border-radius:50%;background:var(--ac);color:#fff;font:700 13px/24px sans-serif;text-align:center}
.hqm.fl{background:#e4f5f9}
.hqm.fl .fhb{display:flex;align-items:center;justify-content:center;margin:-10px -9px 2px;height:30%;flex:none;background:#74cfdd;border-radius:0 0 12px 12px}
.hqm.fl .fhb .a{background:#fff;width:60%;height:7px;margin:0}
.hqm.fl .c i{background:#fff;border:0;height:22px;border-radius:6px;position:relative}
.hqm.fl .c i:after{content:'';position:absolute;top:5px;left:50%;width:10px;height:10px;margin-left:-5px;border-radius:3px;background:var(--q)}
.hqm.fl .o{--q:#f0643a}.hqm.fl .s{--q:#5ec6d8}.hqm.fl .y{--q:#f6c454}
.hqm.fl .d{background:#36424e;height:14px;flex:none}
.hqm.fl .e{background:#f0643a;height:7px}
.hqrst{margin:22px auto 0;color:var(--ac);font-size:15px;border-bottom:1px solid rgba(var(--acr),.3);padding:4px 2px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1-1.6-1-2.7 0-1 .8-1.6 1.9-1.6h2.1a3.7 3.7 0 0 0 3.7-3.8C20.5 6.8 16.7 3.5 12 3.5z"/><circle cx="7.6" cy="11.5" r="1.1"/><circle cx="10" cy="7.6" r="1.1"/><circle cx="14.6" cy="7.6" r="1.1"/></svg>';
const H0=home;
home=function(){const r=H0.apply(this,arguments);const h=document.querySelector('#app .home');
 if(h&&!h.querySelector('.hqcb'))h.insertAdjacentHTML('afterbegin',`<button class="hqcb" data-colors aria-label="ألوان التطبيق">${ICON}</button>`);return r};
window.home=home;
/* بطاقة اللوحة: صورة مصغّرة للرئيسيّة بألوانها */
function mini(x){const o=T.vars(x).out;
 return `<span class="hqm" aria-hidden="true" style="--mp:${o['f5efe3']};--mi:${o['2a241c']};--ma:${o['8b5e3c']};--mc:${o['fffaf2']};--mr:${o['e2d8c4']};--mu:${o['7a6e5c']}"><i class="a"></i><i class="b"></i><span class="c"><i></i><i></i></span><i class="d"></i><span class="c"><i></i><i></i></span><i class="e"></i></span>`}
function own(){const c=T.get();return c.id==='own'?c:T.base(c)}
const ownCard=c=>`<button class="hqo on" data-thm="own" role="radio" aria-checked="true">${mini(c)}<span>ألواني</span></button>`;
function page(keep){try{stop()}catch(e){}try{setAc(null)}catch(e){}
 const c=T.get(),y=scrollY;
 const desc={asl:'ألوان الورق والحبر كما بدأ التطبيق.',zahi:'سماويّ وبرتقاليّ وأصفر، بتصميمٍ أبسط وبطاقاتٍ بيضاء.',rusum:'خطوطٌ سوداء مرسومة، وأشكالٌ ملوّنة بالوردي والسماوي والأصفر.',sharait:'خلفيةٌ فحميّة، وشرائطُ بيضاء مائلة، ولونٌ مرجانيّ.'};
 document.getElementById('app').innerHTML=`<section class="scr open pop hqc"><div class="bar"><button class="x" data-home aria-label="رجوع">›</button></div>
 <h2 class="bn">ألوان التطبيق</h2><p class="hqs">اختر شكل التطبيق. يُحفظ اختيارك على هذا الجهاز.</p>
 <div class="hqg2" role="radiogroup" aria-label="شكل التطبيق">${T.LIST.map(x=>`<button class="hqo2${c.id===x.id?' on':''}" data-thm="${x.id}" role="radio" aria-checked="${c.id===x.id}">${x.flat?flatMini():x.mf?mfMini():x.st?stMini():mini(x)}<span class="nm">${x.n}</span><small>${desc[x.id]||''}</small></button>`).join('')}</div></section>`;
 scrollTo(0,keep?y:0)}
function stMini(){return `<span class="hqm st" aria-hidden="true"><i class="l1"></i><i class="l2"></i><i class="a"></i><span class="c"><i></i><i></i></span><i class="d"></i><span class="c"><i></i><i></i></span><span class="c"><i></i><i></i></span><i class="e"></i></span>`}
function mfMini(){return `<span class="hqm mf" aria-hidden="true"><i class="g1"></i><i class="g2"></i><i class="a"></i><span class="c"><i></i><i></i></span><i class="d"></i><span class="c"><i></i><i></i></span><span class="c"><i></i><i></i></span><i class="e"></i></span>`}
function flatMini(){return `<span class="hqm fl" aria-hidden="true"><span class="fhb"><i class="a"></i></span><span class="c"><i class="o"></i><i class="s"></i></span><i class="d"></i><span class="c"><i class="y"></i><i class="o"></i></span><span class="c"><i class="s"></i><i class="y"></i></span><i class="e"></i></span>`}
window.COLORS={page};
document.addEventListener('click',e=>{
 if(e.target.closest('[data-colors]')){page();return}
 if(e.target.closest('[data-hqreset]')){T.set({id:'asl'});T.setBg('none');page(1);return}
 const g=e.target.closest('[data-hqbgsel]');if(g){T.setBg(g.dataset.hqbgsel);page(1);return}
 const b=e.target.closest('[data-thm]');if(!b)return;
 const id=b.dataset.thm;if(id==='own')return;
 T.set({id});page(1)});
document.addEventListener('input',e=>{const k=e.target.closest&&e.target.closest('[data-hqk]');if(!k)return;
 const v={};document.querySelectorAll('[data-hqk]').forEach(x=>v[x.dataset.hqk]=x.value);
 const o={id:'own',p:v.p,i:v.i,a:v.a};T.set(o);
 /* تحديثٌ في مكانه، كي لا تُغلق نافذة اختيار اللون */
 const g=document.querySelector('.hqc .hqg');if(!g)return;
 g.querySelectorAll('.hqo').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-checked','false')});
 let m=g.querySelector('[data-thm="own"]');
 if(!m){g.insertAdjacentHTML('beforeend',ownCard(o));}else{m.outerHTML=ownCard(o)}
 const f=T.fixed(),n=document.querySelectorAll('.hqc .hqn');if(n[0])n[0].hidden=!(f&1);if(n[1])n[1].hidden=!(f&2);
 const h=document.querySelector('.hqc .hqh small');if(h)h.textContent='ألواني';
 const sec=document.querySelector('.hqc');if(sec&&!sec.querySelector('.hqrst'))sec.insertAdjacentHTML('beforeend','<button class="hqrst" data-hqreset>رجوع إلى المظهر الأصلي</button>')});
if(document.querySelector('#app .home'))home();
})();
