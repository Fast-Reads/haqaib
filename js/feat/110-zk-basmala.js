/*ZK-BASMALA*/(function(){
/* طمأنينة: البسملة على سطر لحالها، ونصّ الذكر مضبوط من الجهتين */
const B='بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';
const RX=/(<div class="zx[^"]*"[^>]*>)([\s\S]*?)<\/div>/;
const BS=/^\s*(بسم الله الرحمن الرحيم:?|بِسۡمِ\s+\S+\s+\S+\s+\S+(?:\s*﴿١﴾)?)\s*/;
const _h=zkHTML;
zkHTML=function(c,i){const h=_h.apply(this,arguments);try{return h.replace(RX,(m,d,x)=>d+'<div class="zxi">'+x.replace(BS,(q,b)=>'<span class="zbs">'+(/^بسم /.test(b)?B:b)+'</span>')+'</div></div>')}catch(e){return h}};
})();