/* Continue to the app: leave a pass word on the clipboard so the Shortcut lets the app open once */
document.addEventListener("click",e=>{if(e.target.closest("[data-unlock]")){try{navigator.clipboard?.writeText("social-learning-unlock").catch(()=>{})}catch(x){}}},true);
/* ================= Boot ================= */
readHash();
addEventListener("hashchange",()=>{readHash();app?go():home()});
function go(){const T=TR[track],P=tp(track),n=T.units.length;start(Math.min(P.u,n-1),P.u>=n,true,P.l)}
app?go():home();
