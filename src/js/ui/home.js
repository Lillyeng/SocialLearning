/* ================= Home / path ================= */
const OFF=[0,56,-56,0];
function home(){view="home";chrome();const T=TR[track],P=tp(track),units=T.units,dg=S.dd===day()?S.dxp:0;
  const mastered=P.u>=units.length,last=units.length-1;
  const nodes=(ui)=>Array.from({length:nLessons(T,units[ui])},(_,li)=>{
    const done=ui<P.u||(ui===P.u&&li<P.l),cur=ui===P.u&&li===P.l,lock=!done&&!cur;
    return `<button class="node ${done?"done":lock?"lock":"cur"}" data-u="${ui}" data-l="${li}" style="transform:translateX(${OFF[li%4]}px)" aria-label="Unit ${ui+1} lesson ${li+1}${done?", done":lock?", locked":""}" ${lock?"disabled":""}>${cur?'<span class="pop">Start</span>':""}${done?IC.check:lock?IC.lock:IC.star}</button>`}).join("");
  $("view").innerHTML=`<div class="wrap">
   ${T.intro?`<p class="intro">${T.intro}<small>${T.introSub}</small></p>`:""}
   <div class="goal"><b>Daily goal</b><small>${dg>=30?"Done for today. Nice.":`${dg} of 30 XP today`}</small><div class="meter"><i style="width:${Math.min(100,dg/30*100)}%"></i></div></div>
   ${mastered?`<div class="mastered">You've finished every unit in ${T.name}. Lessons now mix review from the whole path.</div>`:""}
   ${track==="read"?`<div class="instr"><b>Play notes on</b><div class="pick" id="inst">${["piano","violin"].map(k=>`<button data-i="${k}" class="${(S.inst||"piano")===k?"sel":""}">${k==="piano"?"Piano":"Violin"}</button>`).join("")}</div></div>`:""}
   <button class="cta" id="go">${mastered?"Practice":"Start lesson"} · Unit ${Math.min(P.u,last)+1}</button>
   ${units.map((u,i)=>`<section class="unit ${i>P.u?"locked":""}"><div class="uh"><small>Unit ${i+1}</small><h3>${u.t}</h3><p>${u.d}</p></div><div class="nodes">${nodes(i)}</div></section>`).join("")}
   <section class="setup" id="setup"><h3>Put it in front of Instagram</h3><p>Every time you open Instagram, you'll get one quick puzzle first. It takes about a minute to set up on an iPhone.</p><a class="setlink" href="#start">Set it up step by step →</a>
   <ol class="steps3">
    <li><b>Pick what you're learning.</b> Tap a skill at the top of this page. Right now it's <b>${esc(T.name)}</b>. Your puzzles come from whichever skill you picked last.</li>
    <li><b>Add the shortcut.</b> ${SHORTCUT?`<a class="cta sc" href="${SHORTCUT}" target="_blank" rel="noopener">Get the Instagram shortcut</a>Then tap <b>Add Shortcut</b>.`:`<span class="soon">The shortcut link is coming soon.</span>`}</li>
    <li><b>Make it run when Instagram opens.</b> In the Shortcuts app: <b>Automation</b> → <b>+</b> → <b>App</b> → choose <b>Instagram</b> → tick <b>Is Opened</b> → <b>Run Immediately</b> → <b>Next</b> → <b>New Blank Automation</b> → <b>Add Action</b> → search <b>Run Shortcut</b> → tap the blue <b>Shortcut</b> word → choose <b>Social Learning – Instagram</b> → <b>Done</b>.</li>
   </ol>
   <details class="tips"><summary>Stuck? Tips for older iPhones</summary>
    <p>No search bar? Tap <b>Add Action</b> (or <b>+</b>) under the actions. The search box is at the top of the panel that slides up.</p>
    <p>If it asks <b>Allow Paste?</b> the first time, tap <b>Allow Paste</b>. That's how the shortcut knows you've already done your puzzle.</p>
    <p>Android: use a free app like MacroDroid. Trigger: Application Launched → Instagram. Action: Open Website → <code>${SITE}#instagram</code>.</p></details>
   <details class="tips"><summary>Other apps (TikTok, X, YouTube…)</summary>
    <p>Pick the app, and use this ending on the page's link in an Open URLs action:</p>
    <div class="pick" id="apps">${Object.entries(APPS).map(([k,v])=>`<button data-k="${k}" class="${k===app?"sel":""}">${v[0]}</button>`).join("")}</div>
    <div class="linkbox"><code>#${(app?app+"-":"")+track}</code></div></details>
   <p class="sync">${synced?"Progress is saved to your Claude account.":"Progress is saved in this browser. Sign in to Claude to keep it across devices."} You've closed an app instead ${S.skips} time${S.skips===1?"":"s"}.</p></section></div>`;
  $("go").addEventListener("click",()=>start(Math.min(P.u,last),mastered,false,P.l));
  $("view").querySelectorAll(".node:not(.lock)").forEach(b=>b.addEventListener("click",()=>start(+b.dataset.u,false,false,+b.dataset.l)));
  $("apps").addEventListener("click",e=>{const k=e.target.closest("button")?.dataset.k;if(k){app=app===k?null:k;setHash()}});
  $("inst")?.addEventListener("click",e=>{const k=e.target.closest("button")?.dataset.i;if(k){S.inst=k;save();home()}});
  scrollTo(0,0);
}

