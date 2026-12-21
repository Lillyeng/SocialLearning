/* ---- Play the note you just named: piano or violin ---- */
const PCL={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midiOf=(l,o,a)=>12*(o+1)+PCL[l]+(a==="#"?1:a==="b"?-1:0);
const NMS=["C","C♯","D","E♭","E","F","F♯","G","A♭","A","B♭","B"];
const VS=[["G",55],["D",62],["A",69],["E",76]];
function pianoSvg(lo,mark,hit){
  const w=30,h=124,white=[],black=[];let x=0;
  for(let o=lo;o<=lo+1;o++)for(const l of "CDEFGAB"){const m=midiOf(l,o);white.push(`<rect data-m="${m}" x="${x+1}" y="1" width="${w}" height="${h}" rx="4" fill="${m===mark?"var(--tc)":m===hit?"#ffe3a3":"#fff"}" stroke="#2a2d33" stroke-width="1.4"/>`+(l==="C"?`<text x="${x+1+w/2}" y="${h-10}" text-anchor="middle" font-size="12" font-weight="800" fill="${m===mark?"#fff":m===60?"var(--tc)":"#6a6f7a"}" pointer-events="none" font-family="Plus Jakarta Sans,sans-serif">${m===60?"C·mid":"C"}</text>`:""));
    if("CDFGA".includes(l)){const bm=m+1;black.push(`<rect data-m="${bm}" x="${x+1+w-9}" y="1" width="18" height="${h*.6}" rx="3" fill="${bm===mark?"var(--tc)":bm===hit?"#c98b00":"#1d1f24"}" stroke="#1d1f24"/>`)}x+=w}
  return `<svg viewBox="0 0 ${x+2} ${h+2}" role="group" aria-label="Piano keyboard. Tap the key.">${white.join("")}${black.join("")}</svg>`;
}
function violinSvg(mark,hit){
  const xs=[48,108,168,228],y=k=>k===0?26:40+k*25,W=276,H=y(7)+20;
  let s=`<svg class="vio" viewBox="0 0 ${W} ${H}" role="group" aria-label="Violin fingerboard, first position. Tap where you'd play the note."><rect x="22" y="40" width="232" height="${H-44}" rx="10" fill="#2b211c"/><rect x="22" y="36" width="232" height="6" rx="2" fill="#e8dcc8"/>`;
  [[2,"1"],[3,"low 2"],[4,"2"],[5,"3"],[7,"4"]].forEach(([k,t])=>{s+=`<line x1="22" x2="254" y1="${y(k)}" y2="${y(k)}" stroke="#e8dcc8" stroke-opacity="${t==="low 2"?.25:.55}" stroke-width="2" ${t==="low 2"?'stroke-dasharray="5 5"':""}/><text x="16" y="${y(k)+4}" text-anchor="end" font-size="11" font-weight="700" fill="var(--mute)" font-family="Plus Jakarta Sans,sans-serif">${t}</text>`});
  VS.forEach(([n,open],i)=>{s+=`<text x="${xs[i]}" y="14" text-anchor="middle" font-size="13" font-weight="800" fill="var(--ink)" font-family="Plus Jakarta Sans,sans-serif">${n}</text><line x1="${xs[i]}" x2="${xs[i]}" y1="40" y2="${H-4}" stroke="#d9d4cc" stroke-width="${2.6-i*.4}"/>`;
    for(let k=0;k<=7;k++){const m=open+k,on=m===mark,ht=m===hit;s+=`<circle data-m="${m}" cx="${xs[i]}" cy="${y(k)}" r="11" fill="${on?"var(--tc)":ht?"#f2a516":k===0?"transparent":"#ffffff22"}" stroke="${on?"#fff":k===0?"var(--mute)":"#ffffff55"}" stroke-width="1.5"/>`}});
  return s+"</svg>";
}
function playStep(it,n,ans,countNote){
  const inst=S.inst||"piano",m=midiOf(n.l,n.o,it.a);
  if(inst==="violin"&&(it.c==="bass"||m<55||m>83))return correct(countNote?esc(countNote):"");
  const f=$("foot"),c=$("chk");f.className="foot good";$("fb").innerHTML=IC.check+`Yes, it's ${esc(ans)}.`;$("fb").hidden=false;
  $("fd").textContent=countNote?countNote+" ":"";$("fd").textContent+=`Now find it on the ${inst}.`;$("fd").hidden=false;
  c.textContent=`Play it on the ${inst}`;c.disabled=false;
  onCheck=()=>{footReset();$("chk").textContent=inst==="piano"?"Tap the key":"Tap where you'd play it";
   const ch=$("ch");const box=document.createElement("div");box.className="play";box.id="play";ch.replaceWith(box);
   $("qa").querySelector(".sub").textContent=inst==="piano"?`Find ${ans} on the keyboard.`+(lo<=4&&lo>=3?" Middle C is marked.":""):`Find ${ans} on the fingerboard (first position).`;
   const lo=m>=60?(m<=83?4:5):(m>=48?3:2);let wrong=0,show=null;
   const draw=(hit)=>{box.innerHTML=inst==="piano"?pianoSvg(lo,show,hit):violinSvg(show,hit)};draw(null);
   let solved=false;
   box.addEventListener("click",e=>{const el=e.target.closest("[data-m]");if(!el||solved)return;const t=+el.dataset.m;
     if(t===m){solved=true;show=m;draw(null);return correct(inst==="piano"?`${esc(ans)} — ${m===60?"middle C itself":m<60?"below middle C":"above middle C"}.`:`${esc(ans)}: ${VS.filter(v=>m-v[1]>=0&&m-v[1]<=7).map(v=>m-v[1]===0?`open ${v[0]} string`:`${v[0]} string`).join(" or ")}.`)}
     wrong++;L.hints++;if(wrong>=3)L.miss++;draw(t);
     const same=(t-m)%12===0,tip=same?(inst==="piano"?`Right letter, wrong octave. The treble clef's G line is the G just above middle C. The bass clef's F line is the F just below it.`:`Right letter, wrong place. On the violin, lower notes sit on the left strings.`)
       :`That's ${NMS[t%12]}. You're looking for ${ans}, which is ${m>t?"higher":"lower"}.`;
     if(wrong>=2){show=m;draw(t)}
     const fd=$("fd");fd.textContent=tip+(wrong>=2?" It's lit up now.":"");fd.hidden=false;$("foot").className="foot hint";$("fb").innerHTML=IC.think+"Look again";$("fb").hidden=false});
  };
}
