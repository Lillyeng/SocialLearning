/* Continue to the app: leave a pass word on the clipboard so the Shortcut lets the app open once */
document.addEventListener("click",e=>{if(e.target.closest("[data-unlock]")){try{navigator.clipboard?.writeText("social-learning-unlock").catch(()=>{})}catch(x){}}},true);
/* ================= Boot ================= */
/* A first visit with no hash (nothing saved yet) opens the setup landing; so does #start. */
const firstVisit=!location.hash&&(()=>{try{return !localStorage.getItem("gate_track")&&!localStorage.getItem("gate_state")}catch(e){return false}})();
readHash();
const route=()=>location.hash.toLowerCase()==="#start"?landing():app?go():home();
addEventListener("hashchange",()=>{readHash();route()});
function go(){const T=TR[track],P=tp(track),n=T.units.length;start(Math.min(P.u,n-1),P.u>=n,true,P.l)}
firstVisit?landing():route();
