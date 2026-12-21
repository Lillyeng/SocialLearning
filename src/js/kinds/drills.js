const lnorm=s=>s.toLowerCase().replace(/[¿¡?!.,;:]/g,"").replace(/’/g,"'").replace(/\s+/g," ").trim();
const lbare=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss");
const noArt=s=>s.replace(/^(el|la|los|las|le|les|l'|der|die|das|un|una|une)\s*/,"");
const wk=t=>S.weak[t]??={};
function langItems(T,u,quick){
  const D=LANG[T.lang],W=wk(T.lang),k=u.k,N=quick?1:5;
  const weak=Object.keys(W).filter(x=>W[x]>0&&x.startsWith(k==="lph"?"p:":"v:")).slice(0,quick?0:2);
  const fromKey=x=>{const [t,f]=[x[0],x.slice(2)];const src=t==="p"?D.p:D.v;return src.find(e=>e[0]===f)};
  if(k==="lw1"||k==="lw2"){const pool=k==="lw1"?D.v.slice(0,20):D.v.slice(20);
    const it=shuffle(pool.slice()).slice(0,N-weak.length).map(e=>({t:k==="lw1"?"fe":"ef",e,src:"v"}));
    return shuffle(it.concat(weak.map(x=>({t:"fe",e:fromKey(x),src:"v"})).filter(x=>x.e)))}
  if(k==="lph")return shuffle(D.p.slice()).slice(0,N).map(e=>({t:pick(["fe","ef"]),e,src:"p"}));
  if(k==="lty"){const it=shuffle(D.v.slice()).slice(0,N-weak.length).map(e=>({t:"ty",e,src:"v"}));return it.concat(weak.map(x=>({t:"ty",e:fromKey(x),src:"v"})).filter(x=>x.e))}
  if(k==="lsb")return shuffle(D.s.slice()).slice(0,quick?1:4).map(e=>({t:"sb",e}));
  const ps=shuffle([0,1,2]).slice(0,quick?1:2),qs=ps.flatMap(i=>RQ[i].map(q=>({t:"rd",p:D.r[i],q})));return quick?qs.slice(0,1):qs;
}
KINDS.lw1=KINDS.lw2=KINDS.lph=KINDS.lty=KINDS.lsb=KINDS.lrd={
 make(u,T,li,quick){return langItems(T,u,quick)},
 weak(it,ok){if(!it.e||!it.src)return;const W=wk(TR[track].lang),key=it.src+":"+it.e[0];if(ok){if(W[key]){W[key]--;if(W[key]<=0)delete W[key]}}else W[key]=(W[key]||0)+2},
 render(it,qa){
  const D=LANG[TR[track].lang];
  const pickUI=(opts,a,shown)=>$("ch").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!checking())return;$("ch").querySelectorAll("button").forEach(x=>x.classList.remove("chosen"));b.classList.add("chosen");const c=opts[+b.dataset.i];ready(()=>answer(c===a,shown))});
  if(it.t==="fe"||it.t==="ef"){
   const fe=it.t==="fe",src=it.src==="p"?D.p:D.v,a=fe?it.e[1]:it.e[0];
   const opts=shuffle([a,...shuffle(src.filter(x=>x!==it.e)).slice(0,3).map(x=>fe?x[1]:x[0])]);
   qa.innerHTML=`<p class="kind">${fe?"What does this mean?":"How do you say this in "+D.name+"?"}</p><p class="sub">${fe?D.name+" → English":"English → "+D.name}</p><div class="prompt"><div class="word">${esc(fe?it.e[0]:it.e[1])}</div></div><div class="choices two" id="ch">${opts.map((o,i)=>`<button data-i="${i}">${esc(o)}</button>`).join("")}</div>`;
   pickUI(opts,a,`${it.e[0]} = ${it.e[1]}`);
  }else if(it.t==="ty"){
   qa.innerHTML=`<p class="kind">Type this in ${D.name}</p><p class="sub">The article (like el, le or der) is optional.</p><div class="prompt"><div class="word">${esc(it.e[1])}</div></div><form id="tf"><input class="in" id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type in ${D.name}" aria-label="Your answer"></form>`;
   const inp=$("ti");inp.focus();
   const go=()=>{inp.disabled=true;const v=noArt(lnorm(inp.value)),g=noArt(lnorm(it.e[0]));
     if(v===g)answer(true);
     else if(lbare(v)===lbare(g)){correct("Watch the accents: "+esc(it.e[0]))}
     else answer(false,"Correct answer: "+it.e[0])};
   inp.addEventListener("input",()=>ready(inp.value.trim()?go:null));
   $("tf").addEventListener("submit",e=>{e.preventDefault();if(inp.value.trim()&&checking())go()});
  }else if(it.t==="sb"){
   const words=it.e[0].split(" "),others=[...new Set(D.s.filter(x=>x!==it.e).flatMap(x=>x[0].split(" ")))].filter(w=>!words.includes(w));
   const bank=shuffle(words.concat(shuffle(others).slice(0,3)));const chosen=[];
   qa.innerHTML=`<p class="kind">Write this in ${D.name}</p><div class="prompt"><div class="word">${esc(it.e[1])}</div></div><div class="answer" id="ans" aria-label="Your sentence"></div><div class="bank" id="bank">${bank.map((w,i)=>`<button class="tile" data-i="${i}">${esc(w)}</button>`).join("")}</div>`;
   const paint=()=>{$("ans").innerHTML=chosen.map((i,k)=>`<button class="tile" data-k="${k}">${esc(bank[i])}</button>`).join("");
     $("bank").querySelectorAll(".tile").forEach(t=>t.classList.toggle("used",chosen.includes(+t.dataset.i)));
     ready(chosen.length?()=>answer(chosen.map(i=>bank[i]).join(" ")===it.e[0],"Correct answer: "+it.e[0]):null)};
   $("bank").addEventListener("click",e=>{const t=e.target.closest(".tile");if(!t||!checking())return;const i=+t.dataset.i;if(!chosen.includes(i)){chosen.push(i);paint()}});
   $("ans").addEventListener("click",e=>{const t=e.target.closest(".tile");if(!t||!checking())return;chosen.splice(+t.dataset.k,1);paint()});
  }else{
   const [q,...o]=it.q,opts=shuffle(o.slice());
   qa.innerHTML=`<p class="kind">Read and answer</p><div class="passage" lang="${{spanish:"es",french:"fr",german:"de"}[TR[track].lang]}">${esc(it.p)}</div><p class="q2">${esc(q)}</p><div class="choices two" id="ch">${opts.map((x,i)=>`<button data-i="${i}">${esc(x)}</button>`).join("")}</div>`;
   pickUI(opts,o[0],"Correct answer: "+o[0]);
  }
 }};

