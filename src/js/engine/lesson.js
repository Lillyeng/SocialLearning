/* ================= Lesson engine ================= */
let L=null;
function start(ui,review,quick=false,li=0){
  const T=TR[track];if(review){ui=rnd(T.units.length);li=rnd(nLessons(T,T.units[ui]))}
  const unit=T.units[ui],kind=kindOf(T,unit),K=KINDS[kind];li=Math.min(li,nLessons(T,unit)-1);
  let items=K.make(unit,T,li,quick,ui);
  const graded=items.filter(x=>!x.idea).length;
  L={ui,li,unit,K,kind,queue:items,need:items.length,graded,done:0,miss:0,hints:0,review,quick};
  view="lesson";chrome();
  $("view").innerHTML=`<div class="lesson"><div class="lhead"><button class="x" id="quit" aria-label="Quit lesson">${IC.x}</button><div class="lbar"><i id="lb"></i></div></div><div id="qa"></div></div><div class="foot" id="foot"><div class="in2"><p class="fb" id="fb" hidden></p><p class="fd" id="fd" hidden></p><button class="check" id="chk" disabled>Check</button></div></div>`;
  $("quit").addEventListener("click",home);
  next();scrollTo(0,0);
}
let onCheck=null;
const bar=()=>{const b=$("lb");if(b)b.style.width=(L.done/L.need*100)+"%"};
function footReset(){const f=$("foot");f.className="foot";$("fb").hidden=$("fd").hidden=true;const c=$("chk");c.textContent="Check";c.disabled=true;onCheck=null}
$("view").addEventListener("click",e=>{if(e.target.id==="chk"&&onCheck)onCheck()});
function ready(fn){const c=$("chk");if(!c)return;c.disabled=!fn;onCheck=fn}
const checking=()=>$("chk")&&$("chk").textContent==="Check";
function next(){
  bar();
  if(!L.queue.length)return finish();
  footReset();L.item=L.queue.shift();L.tries=0;const qa=$("qa");qa.innerHTML="";scrollTo(0,0);
  if(L.item.idea)return idea(L.item,qa);
  L.K.render(L.item,qa,L.unit);
}
/* An idea card: one thought, then "Got it" */
function idea(it,qa){
  qa.innerHTML=`<article class="idea ${it.rem?"rem":""}"><span class="lab">${IC.bulb}${it.rem?"Remember":"New idea"}</span><h2>${it.h}</h2>${it.b.map(p=>`<p>${p}</p>`).join("")}
   ${it.ex?`<div class="ex">${it.ex.map(e=>{const [a,b]=e.split(">");return `<div><span>${mk(a)}</span><span>→</span><span>${mk(b)}</span></div>`}).join("")}</div>`:""}
   ${it.kbd?piano(it.kbd):""}</article>${it.rem?"":`<p class="think">Take your time. You'll use this right away.</p>`}`;
  const f=$("foot");f.className="foot idea-foot";const c=$("chk");c.textContent=it.rem?"Continue":"Got it";c.disabled=false;
  onCheck=()=>{L.done++;next()};
}
const mk=s=>esc(s).replace(/\[([^\]]*)\]/g,"<mark>$1</mark>");
/* Piano keyboard, C to B, with keys lit up */
const FLAT={Db:"C#",Eb:"D#",Gb:"F#",Ab:"G#",Bb:"A#"};
function piano(hl){
  const on=new Set(hl.map(n=>FLAT[n]||n)),W="CDEFGAB",B={1:"C#",2:"D#",4:"F#",5:"G#",6:"A#"},w=44,h=132;
  let s=`<svg class="piano" viewBox="0 0 ${w*7+2} ${h+2}" role="img" aria-label="Piano keys${hl.length?": "+hl.join(", ")+" highlighted":""}">`;
  [...W].forEach((n,i)=>{const lit=on.has(n);s+=`<rect x="${i*w+1}" y="1" width="${w}" height="${h}" rx="5" fill="${lit?"var(--tc)":"#fff"}" stroke="#2a2d33" stroke-width="1.5"/><text x="${i*w+1+w/2}" y="${h-12}" text-anchor="middle" font-size="15" font-weight="800" fill="${lit?"#fff":"#2a2d33"}" font-family="Plus Jakarta Sans,sans-serif">${n}</text>`});
  for(const k in B){const x=k*w+1-14,lit=on.has(B[k]);s+=`<rect x="${x}" y="1" width="28" height="${h*.6}" rx="4" fill="${lit?"var(--tc)":"#1d1f24"}" stroke="#1d1f24"/>${lit?`<text x="${x+14}" y="${h*.6-10}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Plus Jakarta Sans,sans-serif">${B[k].replace("#","♯")}</text>`:""}`}
  return s+"</svg>";
}
/* Feedback: right, a hint to think again, or the answer after thinking */
function correct(note){
  L.done++;bar();const f=$("foot"),c=$("chk");f.className="foot good";
  $("fb").innerHTML=IC.check+(L.tries?pick(["There it is.","You found it.","That's it."]):pick(["Nice!","Correct!","Exactly.","You got it!"]));$("fb").hidden=false;
  if(note){$("fd").innerHTML=note;$("fd").hidden=false}
  if(L.K.weak)L.K.weak(L.item,true);
  c.textContent="Continue";c.disabled=false;onCheck=next;c.focus();
}
function hint(text,retry){
  L.hints++;L.tries++;const f=$("foot"),c=$("chk");f.className="foot hint";
  $("fb").innerHTML=IC.think+pick(["Think again","Not quite. Think it through","Look again"]);$("fb").hidden=false;
  $("fd").innerHTML=text;$("fd").hidden=false;
  c.textContent="Try again";c.disabled=false;onCheck=()=>{footReset();retry()};c.focus();
}
function reveal(text,requeue=true){
  L.miss++;if(requeue)L.queue.push(Object.assign({},L.item,{again:1}));
  const f=$("foot"),c=$("chk");f.className="foot bad";
  $("fb").innerHTML=pick(["Here's how it goes","Let's see it"]);$("fb").hidden=false;$("fd").innerHTML=text;$("fd").hidden=false;
  if(L.K.weak)L.K.weak(L.item,false);
  c.textContent="Continue";c.disabled=false;onCheck=next;c.focus();
}
/* old-style answer for drill tracks */
function answer(ok,shown,retry=true){if(ok)correct();else{L.tries=9;reveal(esc(shown||""),retry)}}

function finish(){
  const T=TR[track],P=tp(track),units=T.units;
  const allow=L.quick?(L.kind==="ch"?2:1):L.kind==="ch"?4:Math.max(2,Math.round(L.graded*.34)),pass=L.miss<=allow,perfect=L.miss===0&&L.hints===0;
  let gained=L.quick?(pass?10:5):pass?(perfect?15:10):5,unitDone=false;
  if(pass&&!L.quick&&!L.review&&L.ui===P.u&&L.li===P.l){P.l++;if(P.l>=nLessons(T,units[P.u])){P.u++;P.l=0;unitDone=true}}
  const today=day();
  if(S.last!==today){S.streak=S.last===yday()?S.streak+1:1;S.last=today}
  if(S.dd!==today){S.dd=today;S.dxp=0}
  S.xp+=gained;S.dxp+=gained;save();
  view="result";chrome();
  const cu=units[Math.min(P.u,units.length-1)];
  if(L.quick&&app){
    $("view").innerHTML=`<div class="result"><div class="badge" style="${pass?"":"background:var(--grad);box-shadow:0 6px 0 var(--tcd)"}">${pass?IC.check:IC.star}</div>
     <h2>${pass?"Task complete!":"Done. Good thinking."}</h2><p>+${gained} XP. Your ${T.name} path is on Unit ${Math.min(P.u,units.length-1)+1}: ${cu.t}.</p>
     <a class="cta" href="${APPS[app][1]}" target="_blank" rel="noopener" data-unlock>Continue to ${APPS[app][0]}</a>
     <button class="btn2" id="path">Go to my learning path</button>
     <button class="btn2" id="skip">I'm good, close ${APPS[app][0]}</button></div>`;
    $("path").addEventListener("click",()=>{S.skips++;save();home()});
    $("skip").addEventListener("click",skipped);
    return scrollTo(0,0);
  }
  const acc=L.graded?Math.round(Math.max(0,L.graded-L.miss)/L.graded*100):100,nu=units[P.u];
  const msg=unitDone?(nu?`Unit complete. Next up: ${nu.t}.`:`You finished the whole ${T.name} path.`):pass?(perfect?"Every answer found on the first try.":L.hints?"You thought your way through. That's how it sticks.":"Lesson complete."):"This lesson will come up again. Working it out a second time is how it sticks.";
  $("view").innerHTML=`<div class="result"><div class="badge" style="${pass?"":"background:var(--grad);box-shadow:0 6px 0 var(--tcd)"}">${pass?IC.trophy:IC.star}</div>
   <h2>${unitDone?"Unit complete!":pass?"Lesson complete!":"Good effort"}</h2><p>${msg}</p>
   <div class="tiles"><div><b>+${gained}</b><span>XP</span></div><div><b>${acc}%</b><span>Found</span></div><div><b>${S.streak}</b><span>Day streak</span></div></div>
   <button class="cta" id="more">Next lesson</button><button class="btn2" id="back">Back to path</button>
   ${app?`<a class="btn2" href="${APPS[app][1]}" target="_blank" rel="noopener" data-unlock>Continue to ${APPS[app][0]}</a>`:""}</div>`;
  $("more").addEventListener("click",()=>{const Q=tp(track);start(Math.min(Q.u,units.length-1),Q.u>=units.length,false,Q.l)});
  $("back").addEventListener("click",home);
  scrollTo(0,0);
}
function skipped(){S.skips++;save();$("view").innerHTML=`<div class="result"><div class="badge">${IC.check}</div><h2>That's a win.</h2><p>You chose not to open ${APPS[app][0]}. You've done that ${S.skips} time${S.skips===1?"":"s"} now.</p><button class="btn2" id="back2">Go to my learning path</button></div>`;$("back2").addEventListener("click",home)}

