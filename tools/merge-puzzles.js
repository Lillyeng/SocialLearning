const {Chess}=require('chess.js');const fs=require('fs');
const J=f=>JSON.parse(fs.readFileSync(f,'utf8')||'[]');
const hand=[["6k1/5ppp/8/8/8/8/5PPP/R5K1",0],["7k/8/6K1/8/8/8/1Q6/8",0],["6rk/6pp/8/6N1/8/8/8/6K1",1],["k7/8/1K6/8/8/8/8/7R",0],["r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR",2],["6k1/5ppp/8/8/8/8/5PPP/4Q1K1",0],["7k/R7/8/8/8/8/8/1R4K1",0]];
const sets=[J('u1.json'),J('u2.json').concat(J('u2b.json')),J('u3.json'),J('u4.json'),J('u5.json')];
const mates=c=>c.moves({verbose:true}).filter(m=>{c.move(m);const x=c.isCheckmate();c.undo();return x}).map(m=>m.from+m.to);
for(const [f,u] of hand){const c=new Chess(f+' w - - 0 1');sets[u].unshift({f,s:mates(c)})}
let bad=0;
sets.forEach((set,u)=>{const seen=new Set();sets[u]=set.filter(p=>{if(seen.has(p.f))return false;seen.add(p.f);
  const c=new Chess(p.f+' w - - 0 1');
  if(!p.r){const m=mates(c);if(!m.length||!p.s.every(x=>m.includes(x))){bad++;return false}return true}
  c.move({from:p.s[0].slice(0,2),to:p.s[0].slice(2)});c.move({from:p.r.slice(0,2),to:p.r.slice(2)});
  const m=mates(c);if(!p.s2.every(x=>m.includes(x))||!m.length){bad++;return false}return true})});
console.error('sizes',sets.map(s=>s.length),'bad',bad);
fs.writeFileSync('puz.json',JSON.stringify(sets));
