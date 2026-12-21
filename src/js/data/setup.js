/* ================= Course data ================= */
const PUZ=/*PUZZLES*/;
/* The shared iPhone shortcut (Shortcuts → Share → Copy iCloud Link). Empty until set. */
/* The public site (GitHub Pages). Shown in instructions, e.g. for Android. */
const SITE="https://lillyeng.github.io/SocialLearning/";
const SHORTCUT="https://www.icloud.com/shortcuts/6e3b9530e2c848b6ba194f313c74b8c9";
const APPS={instagram:["Instagram","https://www.instagram.com/"],tiktok:["TikTok","https://www.tiktok.com/"],x:["X","https://x.com/"],facebook:["Facebook","https://www.facebook.com/"],snapchat:["Snapchat","https://www.snapchat.com/"],reddit:["Reddit","https://www.reddit.com/"],youtube:["YouTube","https://m.youtube.com/"]};

/* Step builders. C = an idea card, T = a prompt to think through.
   C(title, paragraphs, examples "left[mark]>right[mark]", piano keys to light)
   T(prompt, accepted answers, hint if stuck, [[pattern in a wrong answer, hint for that mistake]], note shown after) */
const C=(h,b,ex,kbd)=>({idea:1,h,b,ex,kbd});
const T=(p,a,h,x,n)=>({p,a:[].concat(a),h,x:x||[],n});
const NON=["^e non|^è non","Where does non go? Before the verb. Think: not it-is possible."];

