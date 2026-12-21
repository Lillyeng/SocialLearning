/* ---- Chess, by asking questions first ---- */
const PN={k:"king",q:"queen",r:"rook",b:"bishop",n:"knight",p:"pawn"};
KINDS.ch={
 make(u,T,li,quick){const set=PUZ[u.set],key="c"+u.set,seen=(S.seen[key]??=[]);let pool=set.map((_,i)=>i).filter(i=>!seen.includes(i));const n=quick?1:3;
  if(pool.length<n){S.seen[key]=[];pool=set.map((_,i)=>i)}
  const items=shuffle(pool).slice(0,n).map(i=>({i,set:u.set,two:u.set>=3}));
  if(quick)return items;const [h,b]=u.idea;return [li===0?C(h,b):Object.assign(C(h,[b[0]]),{rem:1})].concat(items)},
 render(it,qa){
  const pz=PUZ[it.set][it.i];if(!S.seen["c"+it.set].includes(it.i))S.seen["c"+it.set].push(it.i);
  const rows=pz.f.split("/").map(r=>r.replace(/\d/g,d=>".".repeat(+d)).split(""));
  const two=!!pz.r;let phase="ask",stage=0,sel=null,last=[],wrongs=0,lock=false;
  const sq=(r,c)=>"abcdefgh"[c]+(8-r),rc=s=>[8-+s[1],"abcdefgh".indexOf(s[0])];
  const mv=(a,b)=>{const[fr,fc]=rc(a),[tr,tc]=rc(b);rows[tr][tc]=rows[fr][fc];rows[fr][fc]=".";last=[a,b]};
  const sols=()=>stage===0?pz.s:pz.s2;
  const qText=two?["How many checks does White have right now?",pz.k,"List every white move that attacks the black king: each queen, rook, bishop, knight and pawn. Count the ones that give check."]
                  :["How many squares can the black king move to right now?",pz.e,"Look at each square touching the king. Is it blocked by a black piece, or attacked by a white one? Count the rest."];
  qa.innerHTML=`<p class="kind">${two?"Mate in two":"Mate in one"}</p><p class="sub" id="cs">White to move. First, a question.</p><div class="cg-wrap board" id="board"></div><div class="cq" id="cq"><p>${qText[0]}</p><div class="choices nums" id="ch">${[0,1,2,3,4,5,6,7,8,9].slice(0,two?10:6).map(n=>`<button data-n="${n}">${n}${(!two&&n===5)||(two&&n===9)?"+":""}</button>`).join("")}</div></div>`;
  const draw=()=>{$("board").innerHTML=rows.map((row,r)=>row.map((p,c)=>{const n=sq(r,c),lt=(r+c)%2===0;
    const pc=p==="."?"":`<piece class="${PN[p.toLowerCase()]} ${p===p.toUpperCase()?"white":"black"}"></piece>`;
    const s=sols()[0],g=phase==="move"&&wrongs>=2&&n===s.slice(0,2),t=phase==="move"&&wrongs>=3&&n===s.slice(2);
    return `<button class="sq ${lt?"l":"d"} ${sel===n?"sel":""} ${last.includes(n)?"mv":""} ${g?"glow":""} ${t?"tgt":""}" data-r="${r}" data-c="${c}" aria-label="${n}${p==="."?"":" "+(p===p.toUpperCase()?"white ":"black ")+PN[p.toLowerCase()]}">${pc}${c===0?`<span class="r">${8-r}</span>`:""}${r===7?`<span class="f">${"abcdefgh"[c]}</span>`:""}</button>`}).join("")).join("")};
  draw();
  const toMove=(msg)=>{phase="move";$("cq").remove();$("cs").textContent=msg;footReset();$("chk").textContent="Find the move on the board";};
  let chosen=null;
  $("ch").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!checking())return;$("ch").querySelectorAll("button").forEach(x=>x.classList.remove("chosen"));b.classList.add("chosen");chosen=+b.dataset.n;
   ready(()=>{const want=Math.min(qText[1],two?9:5);
    if(chosen===want){const f=$("foot");f.className="foot good";$("fb").innerHTML=IC.check+"Right.";$("fb").hidden=false;$("fd").textContent=two?(qText[1]?`${qText[1]} check${qText[1]>1?"s":""}. Now: which first move leaves Black no escape next turn? It might not be a check.`:"No checks at all, so the first move has to be quiet."):(qText[1]?`${qText[1]} escape square${qText[1]>1?"s":""}. Your mating move must cover ${qText[1]>1?"them all":"it"}, and give check.`:"No escape squares at all. So any check that can't be blocked or captured is mate.");$("fd").hidden=false;
      $("chk").textContent="Find the mate";onCheck=()=>toMove(two?"Find White's first move.":"Find the checkmate.")}
    else if(L.tries<1)hint(esc(qText[2]),()=>$("ch").querySelectorAll("button").forEach(x=>x.classList.remove("chosen")));
    else{L.hints++;const f=$("foot");f.className="foot bad";$("fb").textContent=`It's ${qText[1]}.`;$("fb").hidden=false;$("fd").textContent=qText[2];$("fd").hidden=false;$("chk").textContent="Continue";onCheck=()=>toMove(two?"Find White's first move.":"Find the checkmate.")}})});
  const wrongMsg=()=>{wrongs++;L.hints++;
    const m=[two&&stage===0?"That doesn't force mate. After it, can the king still slip away? Which square is the problem?":"That's not mate. After that move, could the king escape, block, or capture?",
             two&&stage===0?"Think about the escape square that ruins your checks. Which piece can take it away? I've highlighted it.":"The highlighted piece gives the mate. Where can it check the king and cover the escape squares?",
             "The dot shows where it goes. Look at why: which squares does it cover?"][Math.min(wrongs-1,2)];
    $("cs").textContent=m;if(wrongs>=4)L.miss++};
  $("board").addEventListener("click",e=>{const b=e.target.closest(".sq");if(!b||lock||phase!=="move")return;const r=+b.dataset.r,c=+b.dataset.c,n=sq(r,c),p=rows[r][c];
   if(p!=="."&&p===p.toUpperCase()){sel=sel===n?null:n;return draw()}
   if(!sel)return;
   if(sols().includes(sel+n)){mv(sel,n);sel=null;wrongs=0;
     if(two&&stage===0){stage=1;lock=true;draw();$("cs").textContent="Good. Now watch Black's reply…";
       setTimeout(()=>{mv(pz.r.slice(0,2),pz.r.slice(2));lock=false;draw();$("cs").textContent="Black has replied. Where can the king go now? Deliver mate."},700)}
     else{lock=true;draw();$("cs").textContent="Checkmate.";correct(two?"Notice how the first move took away the king's room.":"Check, and nowhere to go.")}}
   else{sel=null;draw();const bd=$("board");bd.classList.remove("shake");void bd.offsetWidth;bd.classList.add("shake");wrongMsg();draw()}
  });
 }};

