
srsReg();if(S.daily!==today())startDaily();else home();
/*NEWDAY*/(()=>{const chk=()=>{if(document.visibilityState==='hidden')return;if(S.daily!==today()&&document.querySelector('#app .scr.home'))startDaily()};document.addEventListener('visibilitychange',chk);addEventListener('focus',chk);addEventListener('pageshow',chk)})();
