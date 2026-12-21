// Generates 4,000 mental-math problems from the page's MA generators and checks
// that every answer and every worked solution is correct, whole and non-negative.
// Reads the generators from src/js/kinds/math.js.
// Usage: node tests/verify-math.js
const fs = require("fs");
const path = require("path");
const src = fs.readFileSync(path.join(__dirname, "../src/js/kinds/math.js"), "utf8");
const a = src.indexOf("const MA=["), b = src.indexOf("KINDS.ma={");
const rnd = n => Math.floor(Math.random() * n), pick = arr => arr[rnd(arr.length)];
const MA = eval(src.slice(a, b).replace("const MA=", "(") .replace(/;\s*$/, ")"));
let bad = 0;
for (let u = 0; u < MA.length; u++) for (let i = 0; i < 500; i++) {
  const [q, ans, how] = MA[u]();
  const e = q.replace(/−/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/(\d+)²/, "$1*$1")
    .replace(/(\d+)% of (\d+), plus (\d+)/, "($2*$1/100)+$3").replace(/(\d+)% of (\d+)/, "$2*$1/100")
    .replace(/(\d+)\/(\d+) of (\d+)/, "$3/$2*$1");
  const v = eval(e), last = +how.match(/(-?[\d.]+)\.?$/)[1];
  if (v !== ans || last !== ans || !Number.isInteger(ans) || ans < 0) { bad++; if (bad < 10) console.log(u, q, ans, v, how); }
}
console.log(bad ? `FAIL: ${bad} bad problems` : "OK: 4,000 problems verified");
process.exit(bad ? 1 : 0);
