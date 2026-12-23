/* ================= Landing (#start) ================= */
/* First-time setup: pick a task, add the shortcut, make it run when Instagram opens,
   then go straight to a puzzle in that task. Shown at #start, and on a first visit with no hash. */
function landing(){view="start";chrome();
  const main=Object.keys(TR).filter(k=>!TR[k].old);
  if(!main.includes(track))track=main[0];
  $("view").innerHTML=`<section class="hero"><div class="hero-in">
   <div class="hero-txt">
    <h2>One quick puzzle before Instagram.</h2>
    <p>Solve the puzzle to unlock the scroll — or keep learning and scroll later.</p>
   </div>
   <figure class="demo" aria-label="Example: an Italian puzzle before Instagram, answered correctly">
    <div class="demo-top">Before Instagram</div>
    <div class="demo-q"><small>How would you say</small><b>It's not possible.</b><div class="demo-in">non è possibile</div></div>
    <div class="demo-ok"><strong>${IC.check}You thought your way through.</strong><div class="demo-btn">Continue to Instagram</div></div>
   </figure>
  </div></section>
  <div class="wrap land">
   <ol class="lsteps">
    <li><h3>Pick your task</h3>
     <div class="tasks" id="tasks">${main.map(k=>`<button data-t="${k}" class="${k===track?"sel":""}" aria-pressed="${k===track}"><i class="dot"></i><span><b>${TR[k].name}</b><span>${TR[k].intro}</span></span></button>`).join("")}</div>
     <p class="hint2">You can change this any time.</p></li>
    <li><h3>Add the shortcut</h3>
     ${SHORTCUT?`<a class="cta sc" href="${SHORTCUT}" target="_blank" rel="noopener">Get the Instagram shortcut</a><p>Then tap <b>Add Shortcut</b> and come back here.</p>`:`<p class="soon">The shortcut link is coming soon.</p>`}</li>
    <li><h3>Run it when Instagram opens</h3>
     <p>In the Shortcuts app:</p>
     <ol class="taps">
      <li><b>Automation</b> <i class="ar">→</i> <b>+</b> <i class="ar">→</i> <b>App</b> <i class="ar">→</i> choose <b>Instagram</b></li>
      <li>Tick <b>Is Opened</b> and <b>Run Immediately</b> <i class="ar">→</i> <b>Next</b></li>
      <li><b>New Blank Automation</b> <i class="ar">→</i> <b>Add Action</b> <i class="ar">→</i> search <b>Run Shortcut</b></li>
      <li>Tap the blue <b>Shortcut</b> word <i class="ar">→</i> <b>Social Learning – Instagram</b> <i class="ar">→</i> <b>Done</b></li>
      <li>Open Instagram once and tap <b>Allow Always</b> each time iOS asks. It only asks the first time.</li>
     </ol></li>
   </ol>
   <a class="cta go" id="first" href="#instagram-${track}">I'm set up. Show me ${/^[aeiou]/i.test(TR[track].name)?"an":"a"} ${esc(TR[track].name)} puzzle</a>
   <p class="skip"><a href="#${track}">Skip setup and browse the lessons</a></p>
   <details class="tips"><summary>Stuck?</summary>
    <p>No search bar? Tap <b>Add Action</b> (or <b>+</b>). The search box is at the top of the panel that slides up.</p>
    <p>Tapped <b>Allow Once</b> by mistake? It will ask again next time. Tap <b>Allow Always</b> and it stops for good.</p>
    <p>Android: use a free app like MacroDroid. Trigger: Application Launched → Instagram. Action: Open Website → <code>${SITE}#instagram</code>.</p></details>
  </div>`;
  $("tasks").addEventListener("click",e=>{const k=e.target.closest("button")?.dataset.t;if(!k)return;
    track=k;try{localStorage.setItem("gate_track",k)}catch(x){}
    const y=scrollY;landing();scrollTo(0,y)});
  scrollTo(0,0);
}

