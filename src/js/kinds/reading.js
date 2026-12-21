/* ---- Reading music, by counting from a landmark ---- */
let vexP=null;
const loadVex=()=>vexP??=new Promise((ok,no)=>{if(window.Vex)return ok();const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/vexflow@4.2.3/build/cjs/vexflow-bravura.js";s.onload=ok;s.onerror=()=>{vexP=null;no()};document.head.appendChild(s)});
const LET="CDEFGAB";
const noteOf=(clef,s)=>{const idx=(clef==="bass"?18:30)+s;return {l:LET[idx%7],o:Math.floor(idx/7)}};
function staff(box,clef,ns){
  const VF=Vex.Flow,w=Math.min(box.clientWidth||340,400);box.innerHTML="";
  const r=new VF.Renderer(box,VF.Renderer.Backends.SVG),z=1.5;r.resize(w,196);const ctx=r.getContext();ctx.scale(z,z);ctx.setFillStyle("#16181d");ctx.setStrokeStyle("#16181d");
  const sw=w/z-20,st=new VF.Stave(10,6,sw,{space_above_staff_ln:3.5});st.addClef(clef);st.setContext(ctx).draw();
  const sn=ns.map(n=>{const x=new VF.StaveNote({clef,keys:[n.l.toLowerCase()+(n.a||"")+"/"+n.o],duration:"w"});if(n.a)x.addModifier(new VF.Accidental(n.a),0);if(n.ghost)x.setStyle({fillStyle:"#9aa0ab",strokeStyle:"#9aa0ab"});return x});
  const t=sn.length===1?[new VF.GhostNote({duration:"w"}),sn[0],new VF.GhostNote({duration:"w"})]:sn;
  const voice=new VF.Voice({num_beats:4*t.length,beat_value:4}).setMode(VF.Voice.Mode.SOFT);voice.addTickables(t);
  new VF.Formatter().joinVoices([voice]).format([voice],st.getNoteEndX()-st.getNoteStartX()-30);voice.draw(ctx,st);
}
const RM=[
 ()=>({c:"treble",s:pick([1,2,3,2])}),
 ()=>({c:"treble",s:pick([0,2,4,6,8])}),
 ()=>({c:"treble",s:pick([-1,1,3,5,7,9])}),
 ()=>({c:"treble",s:rnd(11)-1}),
 ()=>({c:"bass",s:rnd(11)-1}),
 ()=>({c:pick(["treble","bass"]),s:pick([-4,-3,-2,10,11,12])}),
 ()=>{const c=pick(["treble","treble","bass"]),s=rnd(9),l=noteOf(c,s).l,ok=["#","b"].filter(a=>!(a==="#"&&"EB".includes(l))&&!(a==="b"&&"CF".includes(l)));return{c,s,a:pick(ok)}}];
KINDS.rm={
 make(u,T,li,quick){const items=Array.from({length:quick?1:5},()=>RM[u.m]());
  if(quick)return items;const [h,b]=u.idea;return [li===0?C(h,b):Object.assign(C(h,[b[0]]),{rem:1})].concat(items)},
 render(it,qa){
  const anc=it.c==="bass"?6:2,ancL=it.c==="bass"?"F":"G",n=noteOf(it.c,it.s),sym=it.a==="#"?"♯":it.a==="b"?"♭":"",ans=n.l+sym,d=it.s-anc;
  const path=[];for(let i=1;i<=Math.abs(d);i++)path.push(noteOf(it.c,anc+Math.sign(d)*i).l);
  const count=d===0?`It's right on the ${ancL} line.`:`From ${ancL}, ${Math.abs(d)} step${Math.abs(d)>1?"s":""} ${d>0?"up":"down"}: ${ancL} → ${path.join(" → ")}.`;
  const opts=it.a?(()=>{const s=new Set([ans,n.l,n.l+(it.a==="#"?"♭":"♯")]);const nb=LET[(LET.indexOf(n.l)+(Math.random()<.5?1:6))%7];s.add(nb+sym);return shuffle([...s].slice(0,4))})():LET.split("");
  qa.innerHTML=`<p class="kind">Name this note</p><p class="sub">${it.c==="bass"?"Bass clef: the dots mark F":"Treble clef: the curl marks G"}</p><div class="staff" id="stf"><p class="sub" style="text-align:center;margin:60px 0">Loading notation…</p></div><div class="choices ${opts.length===4?"two":""}" id="ch">${opts.map((o,i)=>`<button data-i="${i}">${esc(o)}</button>`).join("")}</div>`;
  const draw=(ghost)=>loadVex().then(()=>{if(L&&L.item===it&&$("stf"))staff($("stf"),it.c,ghost&&d!==0?[{...noteOf(it.c,anc),ghost:1},{...n,a:it.a}]:[{...n,a:it.a}])}).catch(()=>{if($("stf"))$("stf").innerHTML=`<p class="sub" style="text-align:center;margin:40px 12px">The notation couldn't load. Check your connection.</p>`});
  draw(false);
  let chosen=null;
  $("ch").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!checking())return;$("ch").querySelectorAll("button").forEach(x=>x.classList.remove("chosen"));b.classList.add("chosen");chosen=opts[+b.dataset.i];
   ready(()=>{if(chosen===ans)return playStep(it,n,ans,L.tries?count:"");
     if(it.a&&chosen[0]===n.l&&L.tries<1)return hint(`The letter is right. Now look at the sign in front of the note: ${it.a==="#"?"a ♯ raises it":"a ♭ lowers it"}.`,()=>{});
     if(L.tries<1&&!it.again){draw(true);return hint(`Find ${ancL} first: ${it.c==="bass"?"the line between the two dots":"the line the clef curls around"}. I've shown it in grey. Now count the steps from there: line, space, line…`,()=>{$("ch").querySelectorAll("button").forEach(x=>x.classList.remove("chosen"))})}
     reveal(`<b>${esc(ans)}</b>. ${esc(count)}${it.a?` Then the ${sym} sign.`:""}`)})});
 }};


