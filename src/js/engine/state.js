/* ================= State ================= */
const $=id=>document.getElementById(id);
const rnd=n=>Math.floor(Math.random()*n);
const pick=a=>a[rnd(a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const day=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const yday=()=>{const d=new Date();d.setDate(d.getDate()-1);return day(d)};
const fresh=()=>({v:1,xp:0,streak:0,last:"",dd:"",dxp:0,skips:0,tr:{},weak:{},seen:{},updated:0});
let S=fresh();
try{const o=JSON.parse(localStorage.getItem("gate_state")||"null");if(o&&o.v===1)S=o}catch(e){}
if(S.tr.music&&!S.tr.read){S.tr.read={u:0,l:0}}
const tp=t=>S.tr[t]??={u:0,l:0};
let docRef=null,saving=Promise.resolve(),synced=false;
function save(){S.updated=Date.now();try{localStorage.setItem("gate_state",JSON.stringify(S))}catch(e){}
  if(docRef){const copy=JSON.parse(JSON.stringify(S));saving=saving.then(()=>docRef.set(copy)).catch(()=>{})}}
(async()=>{try{
  const c=window.claude;if(!c?.use)return;
  const [d,u]=await Promise.all([c.use("db"),c.use("user")]);if(!d||!u)return;
  const id=await u.id();if(!id)return;
  docRef=d.doc("data/users/"+id+"/state");
  const snap=await docRef.get();
  if(snap.exists){const r=snap.data();if(r&&r.v===1&&(r.updated||0)>(S.updated||0)){S=JSON.parse(JSON.stringify(r));try{localStorage.setItem("gate_state",JSON.stringify(S))}catch(e){}}}
  else if(!snap.metadata?.fromCache&&S.updated)save();
  synced=true;if(view==="home")home();else chrome();
}catch(e){}})();

