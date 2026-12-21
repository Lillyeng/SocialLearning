const {Chess}=require('chess.js');const fs=require('fs');
const sets=JSON.parse(fs.readFileSync('puz.json','utf8'));
for(const set of sets)for(const p of set){
  const b=new Chess(p.f+' b - - 0 1');p.e=b.moves({verbose:true}).filter(m=>m.piece==='k').length;
  const w=new Chess(p.f+' w - - 0 1');p.k=w.moves().filter(m=>/[+#]/.test(m)).length;
}
fs.writeFileSync('puz2.json',JSON.stringify(sets));
console.log(sets.map(s=>s.map(p=>p.e+'/'+p.k).slice(0,8).join(' ')).join('\n'));
