/* ================= Routing ================= */
let app=null,track="italian",view="home";
function readHash(){const p=location.hash.slice(1).toLowerCase().split("-");app=p.find(x=>APPS[x])||null;
  let t=p.find(x=>TR[x]||x==="music");if(t==="music")t="read";
  let saved=null;try{saved=localStorage.getItem("gate_track")}catch(e){}if(saved==="music")saved="read";
  track=t||(TR[saved]?saved:"italian");try{localStorage.setItem("gate_track",track)}catch(e){}}
function setHash(){const h=(app?app+"-":"")+track;if(location.hash.slice(1)!==h)history.replaceState(null,"","#"+h);readHash();home()}
function chrome(){
  const live=S.last===day()||S.last===yday(),T=TR[track];
  $("streak").textContent=live?S.streak:0;$("xp").textContent=S.xp;
  $("brand").href="#"+track;
  $("title").textContent=app?"Before "+APPS[app][0]:"Social Learning";
  /* Old drill tracks (old:1) are hidden from the tabs, but their links (#spanish, #instagram-french…) and saved progress still work; their tab shows only while one is open. */
  const ks=Object.keys(TR).filter(k=>!TR[k].old||k===track);
  $("tabs").innerHTML=ks.map((k,i)=>(i>0&&TR[k].old&&!TR[ks[i-1]].old?'<span class="sep"></span>':"")+`<button data-t="${k}" class="${k===track?"sel":""}">${TR[k].name}</button>`).join("");
  $("tabs").style.display=view==="home"?"":"none";
  document.documentElement.style.setProperty("--tc",T.c);document.documentElement.style.setProperty("--tcd",T.cd);
}
$("tabs").addEventListener("click",e=>{const t=e.target.closest("button")?.dataset.t;if(t){track=t;setHash()}});
/* The logo and title go home: the learning path for the current skill, leaving any lesson, puzzle or setup page. */
$("brand").addEventListener("click",e=>{e.preventDefault();app=null;history.pushState(null,"","#"+track);readHash();home();scrollTo(0,0)});

