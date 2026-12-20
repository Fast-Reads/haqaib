/*DUA-TASH*/(function(){
const H=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function wrapG(x,g){if(!g||!g.length)return x;const parts=x.split(/([\s،؛]+)/),done={};
 g.forEach(e=>{for(let k=0;k<parts.length;k++){if(!done[k]&&parts[k]===e[0]){parts[k]=`<span class="gw" role="button" tabindex="0" data-dm="${H(e[1])}">${e[0]}</span>`;done[k]=1;break}}});
 return parts.join('')}
window.duaHTML=function(c,i){const n=c.x.replace(/[\u064B-\u0652\u0670]/g,'').length,f=n<60?36:n<120?30:n<220?25:n<340?21.5:n<470?19.5:18;
 return `<span class="kind">دعاء</span>${c.from?`<span class="frm">${c.from}</span>`:''}<p class="dux" style="font-size:${f}px"><span class="duw">«${wrapG(c.x,c.g)}»</span></p><p class="dus">${c.s}</p><button class="ghost dush" data-dush="${i}">شارك الدعاء ↗</button>`};
window.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('.gw[data-dm]');if(!g)return;e.stopImmediatePropagation();e.stopPropagation();e.preventDefault();
 gwPop(g.textContent,g.dataset.dm,'معنى الكلمة')},true);
window.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest&&e.target.closest('.gw[data-dm]');if(!g)return;e.preventDefault();gwPop(g.textContent,g.dataset.dm,'معنى الكلمة')},true);
})();