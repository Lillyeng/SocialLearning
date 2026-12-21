const TR={
 italian:{name:"Italian",c:"#1593e0",cd:"#0b6fb0",kind:"ty",ask:"How would you say",units:ITALIAN,intro:"Learn Italian by thinking, not memorizing.",introSub:"Each lesson gives you one idea. Then you build sentences with it. Take your time: finding the answer is the learning."},
 theory:{name:"Music theory",c:"#1593e0",cd:"#0b6fb0",kind:"ty",ask:"Think it through",notes:true,units:THEORY,intro:"Understand how music fits together.",introSub:"Start from seven letters and a piano keyboard. Each step builds on the last, so you work answers out instead of memorizing them."},
 read:{name:"Reading music",c:"#1593e0",cd:"#0b6fb0",kind:"rm",units:READ,intro:"Read notes by finding them, not by rote.",introSub:"Learn one landmark on each staff, then count from it. Soon the counting gets fast enough to feel like reading."},
 chess:{name:"Chess",c:"#1593e0",cd:"#0b6fb0",kind:"ch",units:CHESS,intro:"See checkmates by asking the right questions.",introSub:"Before every move: where can the king go? Which checks do I have? The puzzles train the questions, not just the answers."},
 math:{name:"Mental math",c:"#1593e0",cd:"#0b6fb0",kind:"ma",intro:"Do math in your head by thinking in pieces.",introSub:"Each unit teaches one move: split, round, double, find 10%. Then you use it until it's yours.",units:[
  {t:"Split and add",d:"Add the tens, then the ones.",m:0,idea:["Break numbers into tens and ones",["To add 47 + 38, don't stack them. Add the tens first: 47 + 30 = 77. Then the ones: 77 + 8 = 85.","To subtract, do the same: 82 − 37 is 82 − 30 = 52, then 52 − 7 = 45."]],tip:"Split the second number into tens and ones. Do the tens first."},
  {t:"Times tables by building",d:"Use a fact you know to find one you don't.",m:1,idea:["Build from what you know",["Don't remember 7 × 8? Start from one you do: 7 × 7 = 49, plus one more 7 is 56.","Or double: 4 × 8 is 2 × 8 doubled: 16, then 32."]],tip:"Pick a nearby fact you're sure of, then add or take away one more group."},
  {t:"Round and adjust",d:"Make the numbers friendly, then fix it.",m:2,idea:["Round to a friendly number, then adjust",["To add 398, add 400 and take 2 back. To do 47 × 6, split it: 40 × 6 = 240 and 7 × 6 = 42, so 282."]],tip:"Round one number to something easy, then correct for what you added or took."},
  {t:"Division as multiplication",d:"Ask: what times this makes that?",m:3,idea:["Turn division around",["84 ÷ 7 asks: <b>7 times what is 84?</b> 7 × 10 = 70, and 14 more is 7 × 2. So 12."]],tip:"Ask: the divisor times what gives this number? Start with 10 times and build."},
  {t:"Percentages from 10%",d:"Find 10% and build from there.",m:4,idea:["Everything starts at 10%",["10% is easy: drop a zero. 10% of 240 is 24.","Then build: 5% is half of that, 20% is double, 25% is a quarter, 75% is three quarters, 15% is 10% + 5%."]],tip:"Find 10% first (drop a zero), then halve, double or add to get there."},
  {t:"Fractions of numbers",d:"Divide by the bottom, times the top.",m:5,idea:["Bottom divides, top multiplies",["3/4 of 48: one quarter is 48 ÷ 4 = 12, and three of them is 36."]],tip:"Find one part first: divide by the bottom number. Then multiply by the top."},
  {t:"Squares and bigger products",d:"Split one side of the multiplication.",m:6,idea:["Split one number, multiply both parts",["24 × 11 = 24 × 10 + 24 = 264.","23² is 23 × 23 = 23 × 20 + 23 × 3 = 460 + 69 = 529."]],tip:"Split one of the numbers into tens and ones, multiply each part, then add."},
  {t:"Two steps",d:"Hold one result while you work out the next.",m:7,idea:["Say the first answer to yourself",["For 15% of 240, plus 37: first find 15% (24 + 12 = 36). Hold onto 36. Then add 37."]],tip:"Do the first step and say its answer to yourself before starting the second."}]},
 /* old:1 = earlier drill style, hidden from the tabs (see chrome() in ui/routing.js) */
 spanish:{name:"Spanish",c:"#1593e0",cd:"#0b6fb0",lang:"spanish",units:lu("Spanish"),old:1},
 french:{name:"French",c:"#1593e0",cd:"#0b6fb0",lang:"french",units:lu("French"),old:1},
 german:{name:"German",c:"#1593e0",cd:"#0b6fb0",lang:"german",units:lu("German"),old:1}};

const kindOf=(T,u)=>u.k||T.kind;
const nLessons=(T,u)=>u.ls?u.ls.length:3;

