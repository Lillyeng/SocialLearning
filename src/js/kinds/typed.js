/* ================= Kinds ================= */
const KINDS={};

/* ---- Typed thinking prompts (Italian, music theory) ---- */
const norm=s=>s.toLowerCase().replace(/’/g,"'").replace(/\be'(?=\s|$)/g,"è").replace(/[¿¡?!.,;:"]/g," ").replace(/\s+/g," ").trim();
const bare=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const noPro=s=>(" "+s+" ").replace(/ (io|tu|lui|lei) /g," ").trim();
const notes=s=>{s=s.replace(/♯/g,"#").replace(/♭/g,"b").toLowerCase().replace(/\s*sharp/g,"#").replace(/\s*flat/g,"b").replace(/[,\-]/g," ").trim();
  const out=[];for(const ch of s.split(/\s+/)){const re=/([a-g])(#|b(?![#]))?/g;let m,used="";while((m=re.exec(ch))){out.push(m[1].toUpperCase()+(m[2]||""));used+=m[0]}if(used.length!==ch.length)return null}return out.join(" ")};
KINDS.ty={
 make(u,T,li,quick,ui){
  if(!quick){const steps=u.ls[li].slice();if(li>0){const first=u.ls[li].find(s=>s.idea);if(!first||u.ls[li].indexOf(first)>0){const prev=u.ls[0][0];steps.unshift(Object.assign({},prev,{rem:1,b:[prev.b[0]]}))}}return steps.map(s=>Object.assign({},s))}
  const P=tp(track),pool=[];T.units.forEach((un,i)=>un.ls.forEach((ls,j)=>{if(i<P.u||(i===P.u&&j<P.l))ls.forEach(s=>{if(!s.idea)pool.push(s)})}));
  if(pool.length)return [Object.assign({},pick(pool))];
  /* nothing learned yet: one question from the current lesson, with its idea as a one-line cue */
  const cur=T.units[Math.min(P.u,T.units.length-1)].ls[P.l]||T.units[0].ls[0];let cue="";
  for(const s of cur){if(s.idea)cue=s.b[0];else return [Object.assign({},s,{cue})]}return []},
 render(it,qa){
  const T=TR[track],isNote=T.notes&&it.a.every(a=>notes(a)!==null&&/^[A-G]/.test(a));
  qa.innerHTML=`<div class="prompt"><small>${esc(T.ask)}${T.notes?"":"…"}</small><div class="word">${esc(it.p)}</div></div>${it.cue?`<p class="sub" style="margin:12px 2px 0">Tip: ${it.cue}</p>`:""}
   <form id="tf" autocomplete="off"><input class="in" id="ti" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${T.notes?(isNote?"Type the note, like F# or Bb":"Type your answer"):"Type it in Italian"}" aria-label="Your answer" lang="${T.notes?"en":"it"}"></form>
   ${isNote?`<div class="keys" id="keys">${"ABCDEFG".split("").map(n=>`<button type="button" data-k="${n}">${n}</button>`).join("")}<button type="button" data-k="#">♯</button><button type="button" data-k="b">♭</button><button type="button" class="w2" data-k=" ">space</button><button type="button" class="w2" data-k="del" aria-label="Delete">⌫</button></div>`:""}`;
  const inp=$("ti");inp.focus();
  const upd=()=>ready(inp.value.trim()?go:null);
  inp.addEventListener("input",upd);
  $("keys")?.addEventListener("click",e=>{const k=e.target.closest("button")?.dataset.k;if(!k||!checking())return;inp.value=k==="del"?inp.value.slice(0,-1):inp.value+k;upd()});
  $("tf").addEventListener("submit",e=>{e.preventDefault();if(inp.value.trim()&&checking())go()});
  const shownA=it.a[0];
  const go=()=>{
   const raw=inp.value;let ok=false,note=it.n||"";
   if(isNote){const v=notes(raw);ok=v!==null&&it.a.some(a=>notes(a)===v);
     if(!ok&&v!==null){const w=v.toLowerCase();for(const [re,h] of it.x)if(new RegExp(re).test(w))return wrong(h)}}
   else{const v=noPro(norm(raw)),as=it.a.map(a=>noPro(norm(a)));
     if(as.includes(v))ok=true;
     else if(as.map(bare).includes(bare(v))){ok=true;note=`Watch the accent: <b>${esc(shownA)}</b>.`+(/è/.test(shownA)&&!/è/.test(v)?" È with an accent means 'is'. Without it, e means 'and'.":"")+(it.n?" "+it.n:"")}
     else{for(const [re,h] of it.x)if(new RegExp(re).test(bare(v)))return wrong(h)}}
   if(ok){inp.disabled=true;return correct(note)}
   wrong(it.h||"Take it one piece at a time. Which part are you unsure of?");
  };
  const wrong=h=>{inp.disabled=true;
   if(L.tries<1&&!it.again){$("tf").classList.remove("shake");void $("tf").offsetWidth;$("tf").classList.add("shake");hint(esc(h).replace(/&lt;(\/?[bi])&gt;/g,"<$1>"),()=>{inp.disabled=false;inp.focus();inp.select();upd()})}
   else reveal(`<b>${esc(shownA)}</b>`+(it.h?`<br>${esc(it.h)}`:"")+"<br><span style='opacity:.8'>It'll come back later in this lesson. Find it again then, don't recall it.</span>")};
 }};

