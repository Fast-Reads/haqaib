/*THEME-ENGINE*/(function(){
/* ألوان التطبيق: كلّ مستخدم يختار ألوانه، وتُحفظ على جهازه.
   الألوان الأصلية في #hqtok كما هي. أيّ لوحة أخرى تُشتقّ من ثلاثة ألوان: الخلفية p، الكتابة i، المميّز a.
   ويُضمن وضوح النصّ: الكتابة على الخلفية ٧:١ على الأقلّ، والمميّز ٤٫٥:١. */
const KEY='hqColors';
const LIST=[
 {id:'asl',n:'الأصلي',p:'#f5efe3',i:'#2a241c',a:'#8b5e3c'},
 /* «زاهي»: ألوانٌ مسطّحة مرحة (سماويّ وبرتقاليّ وأصفر وكحليّ) وتصميمٌ أبسط، بطاقاتٌ بيضاء بلا زخرفة */
 {id:'zahi',n:'زاهي',p:'#e4f5f9',i:'#2f3b47',a:'#e8572e',flat:1,ov:{fffaf2:'#ffffff',fbf7ee:'#ffffff',f6ecdb:'#f2fafc',e2d8c4:'#cde9f0',e8dfcd:'#d6eef4',d6cab2:'#b9e0ea',efe7d6:'#e9f6fa',f1e6cf:'#fde9e1'}},
 /* «رسوم»: خلفيةٌ بيضاء، وخطوطٌ سوداء، وظلالٌ ملوّنة مزاحة */
 {id:'rusum',n:'رسوم',p:'#ffffff',i:'#1d1d1f',a:'#c43a5e',mf:1,ov:{fffaf2:'#ffffff',fbf7ee:'#ffffff',f6ecdb:'#fafafa',e2d8c4:'#1d1d1f',e8dfcd:'#d9d9d9',d6cab2:'#bdbdbd',efe7d6:'#f5f5f5',f1e6cf:'#fde3e6'}},
 /* «شرائط»: خلفيةٌ فحميّة، وشرائطُ بيضاء مائلة، ومرجانيّ */
 {id:'sharait',n:'شرائط',p:'#2e2f31',i:'#f4f1ea',a:'#ff7d62',st:1,ov:{fffaf2:'#3a3b3e',fbf7ee:'#3a3b3e',f6ecdb:'#353638',e2d8c4:'#55575b',e8dfcd:'#4a4c50',d6cab2:'#606266',efe7d6:'#38393c',f1e6cf:'#4a3330'}}];
/* token: [rule, t]  pi=p→i  ap=a→p  aw=a→white */
const R={'8a5a2b':['ap',0],'16262a':['pi',1.007],'4a3f30':['pi',0.869],'6b5e4a':['pi',0.72],'3a2e22':['pi',0.947],'5a3b1a':['pi',0.885],'7a6a55':['pi',0.657],'f6ecdb':['pi',0.016],fbf7ee:['pi',-.041],fffaf2:['pi',-.059],efe7d6:['ap',.934],f1e6cf:['ap',.916],e8dfcd:['ap',.877],e2d8c4:['ap',.825],d6cab2:['ap',.72],cfc5b2:['ap',.696],cdbb9c:['ap',.607],c9b99c:['ap',.595],c9b38f:['ap',.545],b9a687:['ap',.463],b79a73:['ap',.375],a89b84:['pi',.423],'9a8b70':['pi',.505],'8a7d68':['pi',.568],'8a7c66':['pi',.573],'7a6e5c':['pi',.639],'6f6352':['pi',.692],'6b5f4d':['pi',.714],'5a4f40':['pi',.79],'3a3228':['pi',.931],'1c1609':['pi',1.078],f3e3b5:['ap',.84],d9825b:['aw',.3],c9973f:['aw',.2]};
const rgb=h=>{h=h.replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255]};
const hex=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(x,y,t)=>x.map((v,k)=>v+t*(y[k]-v));
const lum=c=>{const f=v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const cr=(x,y)=>{const a=lum(x),b=lum(y);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
const ok=h=>typeof h==='string'&&/^#[0-9a-f]{6}$/i.test(h);
/* يقرّب اللون من الأسود أو الأبيض حتّى يبلغ الوضوح المطلوب */
function push(c,bg,need){const to=lum(bg)>.18?[0,0,0]:[255,255,255];let t=0,x=c;while(cr(x,bg)<need&&t<1){t+=.04;x=mix(c,to,t)}return x}
function fix(o){const p=rgb(o.p);let i=rgb(o.i),a=rgb(o.a),f=0;
 if(cr(i,p)<7){i=push(i,p,7);f|=1}
 if(cr(a,p)<4.5){a=push(a,p,4.5);f|=2}
 return{p,i,a,f}}
function vars(o){const{p,i,a}=fix(o),W=[255,255,255],out={};
 out['f5efe3']=hex(p);out['2a241c']=hex(i);out['8b5e3c']=hex(a);
 const P0=rgb('#f5efe3');for(const k in R){const[r,t]=R[k];let c=r==='pi'?mix(p,i,t):r==='ap'?mix(a,p,t):mix(a,W,t);if(r==='pi'&&t>.3){const need=Math.min(7,cr(rgb('#'+k),P0));if(cr(c,p)<need)c=push(c,p,need)}out[k]=hex(c)}
 if(o.ov)for(const k in o.ov)out[k]=o.ov[k];
 const tri=h=>rgb(h).join(',');
 let css=':root{'+Object.keys(out).map(k=>`--k-${k}:${out[k]}`).join(';')+`;--k-acr:${tri(out['8b5e3c'])};--k-inkr:${tri(out['2a241c'])};--k-paperr:${tri(out['f5efe3'])};--k-d9825br:${tri(out['d9825b'])}`;
 const dark=lum(p)<.18;css+='}';if(dark)css+=':root:root{color-scheme:only dark}';
 return{css,dark,paper:out['f5efe3'],out}}
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&LIST.some(x=>x.id===o.id))return o}catch(e){}return{id:'zahi'}}
function base(o){return o.id==='own'?o:LIST.find(x=>x.id===o.id)||LIST[0]}
function flat(on,mf,st){const d=document.documentElement;if(st)d.dataset.hqst='';else delete d.dataset.hqst;if(mf)d.dataset.hqmf='';else delete d.dataset.hqmf;if(on){d.dataset.hqfl='';}else delete d.dataset.hqfl}
function apply(o){let el=document.getElementById('hqth');
 flat(!!base(o).flat,!!base(o).mf,!!base(o).st);
 if(!el){el=document.createElement('style');el.id='hqth';(document.head||document.documentElement).appendChild(el)}
 const m=document.querySelector('meta[name="theme-color"]');
 if(o.id==='asl'){el.textContent='';if(m)m.content='#f5efe3';return 0}
 const v=vars(base(o));el.textContent=v.css;if(m)m.content=v.paper;return fix(base(o)).f}
let cur=load();apply(cur);
/* الخلفيات: تُرسم خلف الشاشات بلونَي اللوحة نفسها، فتناسب كلّ الألوان */
const BK='hqBg',BGS=[{id:'none',n:'سادة'},{id:'geo',n:'زخرفة'},{id:'paper',n:'ورق'},{id:'grad',n:'نور'},{id:'dots',n:'نقاط'}];
let bgc='none';try{localStorage.removeItem(BK)}catch(e){}
function applyBg(){const d=document.documentElement;if(bgc==='none')delete d.dataset.hqbg;else d.dataset.hqbg=bgc}
applyBg();
window.HQT={LIST,get:()=>cur,base,fixed:o=>fix(base(o||cur)).f,
 set(o){cur=o;try{if(o.id==='asl')localStorage.removeItem(KEY);else localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}return apply(o)},
 cr:(x,y)=>cr(rgb(x),rgb(y)),vars:o=>vars(base(o)),
 BGS,bg:()=>bgc,setBg(id){bgc=BGS.some(x=>x.id===id)?id:'none';try{if(bgc==='none')localStorage.removeItem(BK);else localStorage.setItem(BK,bgc)}catch(e){}applyBg()}};
})();
