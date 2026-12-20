
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.nx!=null){const s=b.closest('.sl'),n=s&&s.nextElementSibling;if(n)n.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(b.dataset.rdgo!==undefined)return roadGo(+b.dataset.rdgo);
 if(b.hasAttribute('data-road'))return road();
 if(b.hasAttribute('data-pzsh'))return shareTxt(PZ.share);
 if(b.dataset.wk)return wdKey(b.dataset.wk);
 if(b.hasAttribute('data-wdel'))return wdDel();
 if(b.hasAttribute('data-wgo'))return wdGo();
 if(b.hasAttribute('data-whint'))return wdHint();
 if(b.dataset.cn!==undefined&&b.classList.contains('cn'))return cnTap(+b.dataset.cn);
 if(b.hasAttribute('data-cnsh'))return cnShuffle();
 if(b.hasAttribute('data-cngo'))return cnGo();
 if(b.dataset.tl!==undefined)return tlTap(+b.dataset.tl);
 if(b.dataset.pzl){const[x,y]=b.dataset.pzl.split('.').map(Number);return pzlOpen(x,y)}
 if(b.dataset.gsk!==undefined)return gsPick(+b.dataset.gsk);
 if(b.dataset.gss!==undefined)return gsSlot(+b.dataset.gss);
 if(b.hasAttribute('data-gsgo'))return gsGo();
 if(b.dataset.sz!==undefined)return slzTap(+b.dataset.sz);
 if(b.hasAttribute('data-slpk'))return slzPeek(b);
 if(b.dataset.mc!==undefined)return mmTap(+b.dataset.mc);
 if(b.dataset.pt!==undefined)return phTap(+b.dataset.pt,b);
 if(b.dataset.slk)return slToggle(b.dataset.slk);
 if(b.dataset.slt){b.closest('.slr').classList.toggle('ev');return}
 if(b.dataset.slg!==undefined)return slGroup(+b.dataset.slg);
 if(b.dataset.cn!==undefined)return chatNext(+b.dataset.cn);
 if(b.hasAttribute('data-about'))return about();if(b.hasAttribute('data-trip'))return trip();if(b.hasAttribute('data-tripsh'))return tripShare();if(b.hasAttribute('data-learn'))return learn();if(b.dataset.pzf){const bi=BAGS.findIndex(x=>x.id==='b2');return pzPick(b.dataset.pzf,bi)}if(b.dataset.pzg){const bi=BAGS.findIndex(x=>x.id==='b2');return pzGrp(b.dataset.pzg,bi)}if(b.hasAttribute('data-rsq')){const c=document.querySelector('.tprc');c.hidden=false;b.hidden=true;c.scrollIntoView({behavior:'smooth',block:'center'});return}if(b.hasAttribute('data-rsno')){document.querySelector('.tprc').hidden=true;document.querySelector('[data-rsq]').hidden=false;return}if(b.hasAttribute('data-rsgo')){const k={showRv:S.showRv,showHf:S.showHf};S={};Object.keys(k).forEach(x=>{if(k[x]!=null)S[x]=k[x]});save();try{location.reload()}catch(e){}return}
 if(b.hasAttribute('data-absh'))return aboutShare();
 if(b.hasAttribute('data-review'))return startReview();
 if(b.dataset.flip)return flipShow(+b.dataset.flip);
 if(b.dataset.flr){const[x,y]=b.dataset.flr.split('|');return flipRate(+x,+y)}
 if(b.dataset.nmgo)return numGo(+b.dataset.nmgo);
 if(b.dataset.bw){const[x,y]=b.dataset.bw.split('|');return buildTap(+x,+y,b)}
 if(b.dataset.dush)return duaShare(+b.dataset.dush);
 if(b.dataset.sumsh)return sumShare(+b.dataset.sumsh);
 if(b.dataset.sb){const[x,y]=b.dataset.sb.split('|');return sortTap(+x,+y)}
 if(b.dataset.ml){const[x,y]=b.dataset.ml.split('|');return matchTap(+x,'l',+y)}
 if(b.dataset.mr){const[x,y]=b.dataset.mr.split('|');return matchTap(+x,'r',+y)}
 if(b.dataset.sp){const[x,y]=b.dataset.sp.split('|');return spotTap(+x,+y)}
 if(b.dataset.ca!==undefined)return chalAccept(+b.dataset.ca);
 if(b.dataset.cy){const[x,y]=b.dataset.cy.split('|');return chkAns(+x,+y)}
 if(b.dataset.sc){const[x,y]=b.dataset.sc.split('|');return stGo(+x,y)}
 if(b.dataset.sr!==undefined){const c=G.t.cards[+b.dataset.sr];return stGo(+b.dataset.sr,c.start)}
 if(b.dataset.zj!==undefined){feed&&feed.scrollTo({top:+b.dataset.zj*feed.clientHeight,behavior:'smooth'});return}
 if(b.hasAttribute('data-znx')){b.classList.add('open');return}
 if(b.hasAttribute('data-zw')){b.classList.remove('h');b.classList.add('rv');return}
 if(b.dataset.zc!==undefined)return zkTap(+b.dataset.zc);
 if(b.dataset.zr!==undefined){document.querySelectorAll(`.sl[data-i="${b.dataset.zr}"] .zw.h`).forEach(w=>{w.classList.remove('h');w.classList.add('rv')});b.remove();return}
 if(b.hasAttribute('data-home'))return home();
 if(b.dataset.rand!==undefined)return randPick(+b.dataset.rand);
 if(b.dataset.bag!==undefined)return bag(+b.dataset.bag);
 if(b.dataset.tb){const[x,y]=b.dataset.tb.split('.').map(Number);return tbTap(x,y)}
 if(b.dataset.tbr){const[x,y]=b.dataset.tbr.split('.').map(Number);S.tb=S.tb||{};S.tb[BAGS[x].items[y].p]={d:today(),st:0,c:0};save();return tbDraw(x,y)}
 if(b.dataset.pzg){if(!b.disabled)pzGuess(b);return}
 if(b.dataset.pzsave){return pzSave(b)}
 if(b.dataset.pz){const[x,y]=b.dataset.pz.split('.').map(Number);return prize(x,y)}
 if(b.dataset.pzgo){const[x,y]=b.dataset.pzgo.split('.').map(Number);return prize(x,y)}
 if(b.dataset.pzclose!==undefined){document.getElementById('ov').hidden=true;return prizes(+b.dataset.pzclose)}
 if(b.dataset.play){const[x,y]=b.dataset.play.split('.').map(Number);return play(x,y)}
 if(b.dataset.oc!==undefined)return orderTap(b);
 if(b.dataset.lvsave!==undefined)return lvSave(b.dataset.lvsave,b);
 if(b.dataset.o!==undefined)return answer(b);
 if(b.dataset.m!==undefined)return pickMission(b);
 if(b.dataset.share!==undefined)return share(+b.dataset.share);
 if(b.id==='tsh'){const c=G&&G.t&&G.t.cards[+G.cur];if(c&&c.l)share(+G.cur);return}
 if(b.hasAttribute('data-daily'))return startDaily();
 if(b.dataset.mix){const[x,y]=b.dataset.mix.split('.').map(Number);return mixToggle(x,y)}
 if(b.dataset.mixall!==undefined)return mixAll(+b.dataset.mixall);
 if(b.dataset.mixgo!==undefined){if(!b.disabled)mixGo(+b.dataset.mixgo);return}
 if(b.hasAttribute('data-nxt'))return play(G.bi,G.ti+1);
 if(b.hasAttribute('data-again'))return G.mix?mixGo(G.bi):play(G.bi,G.ti);
});