/* ================= Landing (#start) ================= */
/* First-time setup: pick a task, add the shortcut, make it run when Instagram opens,
   then go straight to a puzzle in that task. Shown at #start, and on a first visit with no hash. */
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
function landing(){view="start";chrome();
  const main=Object.keys(TR).filter(k=>!TR[k].old);
  if(!main.includes(track))track=main[0];
  $("view").innerHTML=`<section class="hero"><div class="hero-in">
   <div class="hero-txt">
    <div class="hero-brand"><span class="hero-logo"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1593e0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg></span>Social Learning</div>
    <h2>One quick puzzle before Instagram.</h2>
    <p>Work it out, then scroll, or keep going on your learning path.</p>
    <div class="hero-chips">${main.map(k=>`<span>${TR[k].name}</span>`).join("")}</div>
   </div>
   <figure class="demo" aria-label="Example: an Italian puzzle before Instagram, answered correctly">
    <div class="demo-top">Before Instagram</div>
    <div class="demo-q"><small>How would you say</small><b>It's not possible.</b><div class="demo-in">non è possibile</div></div>
    <div class="demo-ok"><strong>${IC.check}You thought your way through.</strong><div class="demo-btn">Continue to Instagram</div></div>
   </figure>
  </div></section>
  <div class="wrap land">
   <h2 class="lh">Finally use social media for good!</h2>
   <p class="lsub">Before you start doom scrolling, solve a quick puzzle to unlock your feed.</p>
   ${isIOS()?"":`<p class="note">The shortcut is for iPhone: open this page there to set it up. On Android, see <b>Stuck?</b> at the bottom. Or <a href="#${track}">try the lessons here</a>.</p>`}
   <ol class="lsteps">
    <li><h3>Pick your task</h3>
     <div class="tasks" id="tasks">${main.map(k=>`<button data-t="${k}" class="${k===track?"sel":""}" aria-pressed="${k===track}"><b>${TR[k].name}</b><span>${TR[k].intro}</span></button>`).join("")}</div>
     <p class="hint2">You can change this any time.</p></li>
    <li><h3>Add the shortcut</h3>
     ${SHORTCUT?`<a class="cta sc" href="${SHORTCUT}" target="_blank" rel="noopener">Get the Instagram shortcut</a><p>Then tap <b>Add Shortcut</b> and come back here.</p>`:`<p class="soon">The shortcut link is coming soon.</p>`}</li>
    <li><h3>Run it when Instagram opens</h3>
     <p>In the Shortcuts app:</p>
     <ol class="taps">
      <li><b>Automation</b> → <b>+</b> → <b>App</b> → choose <b>Instagram</b></li>
      <li>Tick <b>Is Opened</b> and <b>Run Immediately</b> → <b>Next</b></li>
      <li><b>New Blank Automation</b> → <b>Add Action</b> → search <b>Run Shortcut</b></li>
      <li>Tap the blue <b>Shortcut</b> word → <b>Social Learning – Instagram</b> → <b>Done</b></li>
     </ol></li>
   </ol>
   <a class="cta" id="first" href="#instagram-${track}">I'm set up. Show me a ${esc(TR[track].name)} puzzle</a>
   <p class="skip"><a href="#${track}">Skip setup and browse the lessons</a></p>
   <details class="tips"><summary>Stuck?</summary>
    <p>No search bar? Tap <b>Add Action</b> (or <b>+</b>). The search box is at the top of the panel that slides up.</p>
    <p>If it asks <b>Allow Paste?</b> the first time, tap <b>Allow Paste</b>. That's how the shortcut knows you've done your puzzle.</p>
    <p>Android: use a free app like MacroDroid. Trigger: Application Launched → Instagram. Action: Open Website → <code>${SITE}#instagram</code>.</p></details>
  </div>`;
  $("tasks").addEventListener("click",e=>{const k=e.target.closest("button")?.dataset.t;if(!k)return;
    track=k;try{localStorage.setItem("gate_track",k)}catch(x){}
    const y=scrollY;landing();scrollTo(0,y)});
  scrollTo(0,0);
}

