/* ================= Course data ================= */
const PUZ=/*PUZZLES*/;
/* The shared iPhone shortcut (Shortcuts → Share → Copy iCloud Link). Empty until set. */
const SHORTCUT="https://www.icloud.com/shortcuts/26ef1e8bf3d647758801890dce9f0cec";
const APPS={instagram:["Instagram","https://www.instagram.com/"],tiktok:["TikTok","https://www.tiktok.com/"],x:["X","https://x.com/"],facebook:["Facebook","https://www.facebook.com/"],snapchat:["Snapchat","https://www.snapchat.com/"],reddit:["Reddit","https://www.reddit.com/"],youtube:["YouTube","https://m.youtube.com/"]};

/* Step builders. C = an idea card, T = a prompt to think through.
   C(title, paragraphs, examples "left[mark]>right[mark]", piano keys to light)
   T(prompt, accepted answers, hint if stuck, [[pattern in a wrong answer, hint for that mistake]], note shown after) */
const C=(h,b,ex,kbd)=>({idea:1,h,b,ex,kbd});
const T=(p,a,h,x,n)=>({p,a:[].concat(a),h,x:x||[],n});
const NON=["^e non|^è non","Where does non go? Before the verb. Think: not it-is possible."];

