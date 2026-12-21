// Generates verified checkmate puzzles. Usage: node gen.js <unit> <count> <seconds>
const {Chess}=require('chess.js');
const [unit,count,secs]=process.argv.slice(2).map(Number);
const F='abcdefgh';
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const sqn=(f,r)=>F[f]+(r+1);

function build(){
  const b={};const occ=s=>b[s];
  const put=(p,f,r)=>{if(f<0||f>7||r<0||r>7)return false;const s=sqn(f,r);if(occ(s))return false;if('pP'.includes(p)&&(r===0||r===7))return false;b[s]=p;return true};
  // black king near its back rank
  const kf=rnd(8),kr=7-(Math.random()<.75?0:1);
  put('k',kf,kr);
  // black pawn shield
  const shield=unit===1||unit===4?rnd(4):1+rnd(3);
  for(let i=0;i<shield;i++){const df=pick([-1,0,1]);put('p',kf+df,kr-1-(Math.random()<.25?1:0))}
  // extra black pieces
  const bx=unit===3?1+rnd(2):unit===5?1+rnd(2):unit===2?rnd(2):rnd(1);
  for(let i=0;i<bx;i++){let t=0;while(t++<20&&!put(pick('rnbpq'.split('').concat(['p','n','b'])),rnd(8),3+rnd(5)));}
  // white king far-ish
  let t=0;while(t++<50){const f=rnd(8),r=rnd(4);if(Math.abs(f-kf)>1||Math.abs(r-kr)>1){if(put('K',f,r))break}}
  // white attackers
  let w=[];
  if(unit===1)w=[pick(['Q','R','R','Q'])].concat(Math.random()<.4?[pick(['R','B','N'])]:[]);
  else if(unit===2)w=[pick(['N','B','N']),pick(['Q','R','B','N','P'])];
  else if(unit===3)w=[pick(['Q','R']),pick(['R','B','N']),pick(['B','N','P']),pick(['P','N','B'])];
  else if(unit===4)w=[pick(['Q','R']),pick(['R','N','B','Q'])];
  else w=[pick(['Q','R']),pick(['R','B','N']),pick(['N','B']),pick(['P','P','B'])];
  for(const p of w){let t=0;while(t++<30&&!put(p,rnd(8),p==='P'?1+rnd(6):rnd(8)));}
  // white pawns for realism
  const wp=unit===1||unit===4?rnd(3):1+rnd(3);
  for(let i=0;i<wp;i++){let t=0;while(t++<10&&!put('P',rnd(8),1+rnd(2)));}
  let fen='';for(let r=7;r>=0;r--){let e=0;for(let f=0;f<8;f++){const p=b[sqn(f,r)];if(p){if(e){fen+=e;e=0}fen+=p}else e++}if(e)fen+=e;if(r)fen+='/'}
  return fen;
}
function legal(fen){
  try{const c=new Chess(fen+' b - - 0 1');if(c.isCheck())return null;const w=new Chess(fen+' w - - 0 1');if(w.isCheck()||w.isGameOver())return null;return w}catch(e){return null}
}
const plain=m=>!m.promotion&&!m.flags.includes('k')&&!m.flags.includes('q')&&!m.flags.includes('e');
function mates(c){const out=[];for(const m of c.moves({verbose:true})){c.move(m);if(c.isCheckmate())out.push(m);c.undo()}return out}
function hasMate(c){for(const m of c.moves({verbose:true})){c.move(m);const x=c.isCheckmate();c.undo();if(x)return true}return false}

const seen=new Set(),res=[];const end=Date.now()+secs*1000;
while(res.length<count&&Date.now()<end){
  const fen=build();if(seen.has(fen))continue;seen.add(fen);
  const c=legal(fen);if(!c)continue;
  if(unit<=3){
    const m=mates(c);if(m.length!==1||!plain(m[0]))continue;
    if(unit===2&&!'nb'.includes(m[0].piece))continue;
    if(unit===1&&!'qr'.includes(m[0].piece))continue;
    // avoid captures of the queen giving trivial look? keep
    res.push({f:fen,s:[m[0].from+m[0].to]});
  }else{
    if(hasMate(c))continue;
    const wins=[];let rep=null,sol2=null;
    for(const m1 of c.moves({verbose:true})){
      c.move(m1);
      if(c.isGameOver()){c.undo();continue}
      let ok=true,worst=null;
      for(const r of c.moves({verbose:true})){
        c.move(r);const ms=mates(c);c.undo();
        if(!ms.length){ok=false;break}
        if(!worst||ms.length<worst.ms.length)worst={r,ms};
      }
      c.undo();
      if(ok){wins.push(m1);if(wins.length>1)break;rep=worst}
    }
    if(wins.length!==1||!plain(wins[0])||!plain(rep.r)||!rep.ms.every(plain))continue;
    if(wins[0].captured==='q')continue;
    res.push({f:fen,s:[wins[0].from+wins[0].to],r:rep.r.from+rep.r.to,s2:rep.ms.map(m=>m.from+m.to)});
  }
}
console.log(JSON.stringify(res));
console.error(`unit ${unit}: ${res.length} puzzles from ${seen.size} positions`);
