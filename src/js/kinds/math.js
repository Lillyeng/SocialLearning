/* ---- Drill tracks (earlier style) ---- */
const MA=[
 ()=>{const nz=n=>n%10?n:n+3,a=nz(rnd(70)+20),b=nz(rnd(70)+12),t=b-b%10,o=b%10;if(Math.random()<.5)return[`${a} + ${b}`,a+b,`${a} + ${t} = ${a+t}, then + ${o} = ${a+b}.`];const x=Math.max(a,b),y=Math.min(a,b),yt=y-y%10;return[`${x} − ${y}`,x-y,`${x} − ${yt} = ${x-yt}, then − ${y%10} = ${x-y}.`]},
 ()=>{const a=rnd(8)+4,b=rnd(8)+4;return[`${a} × ${b}`,a*b,`${a} × ${b-1} = ${a*(b-1)}, plus one more ${a} = ${a*b}.`]},
 ()=>{const t=rnd(3);if(t<2){const a=rnd(700)+150,r=pick([98,99,198,199,298,397]);return t?[`${a} + ${r}`,a+r,`${a} + ${Math.ceil(r/100)*100} = ${a+Math.ceil(r/100)*100}, then take ${Math.ceil(r/100)*100-r} back: ${a+r}.`]:[`${a+r} − ${r}`,a,`${a+r} − ${Math.ceil(r/100)*100} = ${a+r-Math.ceil(r/100)*100}, then add ${Math.ceil(r/100)*100-r} back: ${a}.`]}
   const x=rnd(80)+12,y=rnd(7)+3,xt=x-x%10;return[`${x} × ${y}`,x*y,`${xt} × ${y} = ${xt*y}, and ${x%10} × ${y} = ${x%10*y}. Together ${x*y}.`]},
 ()=>{const b=rnd(10)+3,q=rnd(13)+3;return[`${b*q} ÷ ${b}`,q,`${b} × ${q} = ${b*q}, so the answer is ${q}.`]},
 ()=>{const p=pick([10,20,25,50,75,5,15]),x=(rnd(24)+2)*20,ten=x/10,ans=x*p/100,w={10:`10% is ${ten}.`,20:`10% is ${ten}, doubled is ${ans}.`,25:`25% is a quarter: ${x} ÷ 4 = ${ans}.`,50:`50% is half: ${ans}.`,75:`A quarter is ${x/4}, three of them is ${ans}.`,5:`10% is ${ten}, half of that is ${ans}.`,15:`10% is ${ten}, 5% is ${ten/2}, together ${ans}.`};return[`${p}% of ${x}`,ans,w[p]]},
 ()=>{const d=pick([2,3,4,5,8]),n=rnd(d-1)+1,k=rnd(14)+2;return[`${n}/${d} of ${d*k}`,n*k,`One part: ${d*k} ÷ ${d} = ${k}. ${n} part${n>1?"s":""}: ${n*k}.`]},
 ()=>{if(Math.random()<.4){const a=rnd(14)+12,at=a-a%10;return[`${a}²`,a*a,`${a} × ${at} = ${a*at}, and ${a} × ${a%10} = ${a*(a%10)}. Together ${a*a}.`]}const a=rnd(9)+12,b=pick([11,12,15,21]),bt=b-b%10;return[`${a} × ${b}`,a*b,`${a} × ${bt} = ${a*bt}, and ${a} × ${b%10} = ${a*(b%10)}. Together ${a*b}.`]},
 ()=>{if(Math.random()<.5){const p=pick([10,15,20,25,50]),x=(rnd(20)+2)*20,y=rnd(60)+11,f=x*p/100;return[`${p}% of ${x}, plus ${y}`,f+y,`First: ${p}% of ${x} is ${f}. Then ${f} + ${y} = ${f+y}.`]}const a=rnd(8)+4,b=rnd(8)+6,c=rnd(Math.min(40,a*b-10))+5;return[`${a} × ${b} − ${c}`,a*b-c,`First: ${a} × ${b} = ${a*b}. Then ${a*b} − ${c} = ${a*b-c}.`]}];
KINDS.ma={
 make(u,T,li,quick){const items=Array.from({length:quick?1:5},()=>MA[u.m]());if(quick||!u.idea)return items;const [h,b]=u.idea;return [li===0?C(h,b):Object.assign(C(h,[b[0]]),{rem:1})].concat(items)},
 render(it,qa,u){
  qa.innerHTML=`<p class="kind">Solve it in your head</p><p class="sub">${u.idea?esc(u.t)+". ":""}No calculator.</p><div class="prompt"><div class="word">${esc(it[0])}</div></div><form id="mf"><input class="in" id="ma" inputmode="numeric" autocomplete="off" placeholder="Your answer" aria-label="Your answer"></form>`;
  const inp=$("ma");inp.focus();
  const upd=()=>ready(inp.value.trim()?go:null);
  inp.addEventListener("input",upd);
  const go=()=>{inp.disabled=true;if(+inp.value.trim()===it[1])return correct(L.tries&&it[2]?esc(it[2]):"");
    if(L.tries<1&&!it.again&&u.tip)return hint(esc(u.tip),()=>{inp.disabled=false;inp.select();inp.focus();upd()});
    L.tries=9;reveal(`<b>${esc(it[0])} = ${it[1]}</b>`+(it[2]?`<br>${esc(it[2])}`:""))};
  $("mf").addEventListener("submit",e=>{e.preventDefault();if(inp.value.trim()&&checking())go()});
 }};
