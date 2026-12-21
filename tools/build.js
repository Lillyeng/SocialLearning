// Builds dist/index.html, one self-contained page, from the modules in src/.
//   1. src/index.html is the page shell. Each line of the form /*@include <path>*/ is replaced by
//      the file at src/<path>, in order (CSS inside <style>, JS inside the one <script> block).
//   2. data/puzzles.json fills the /*PUZZLES*/ slot (in src/js/data/setup.js).
//   3. src/thumb.png is copied to dist/thumb.png (the link-preview image).
// All JS modules share one block scope, in the order listed in the shell, exactly as if they
// were one file: later modules may use anything an earlier one declared.
// Usage: node tools/build.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const src = path.join(root, "src");

const shell = fs.readFileSync(path.join(src, "index.html"), "utf8");
const seen = new Set();
let page = shell.replace(/^\/\*@include ([^*\s]+)\*\/\r?\n/gm, (_, file) => {
  const full = path.join(src, file);
  if (!full.startsWith(src + path.sep)) throw new Error(`Include outside src/: ${file}`);
  if (!fs.existsSync(full)) throw new Error(`Missing module: src/${file}`);
  if (seen.has(file)) throw new Error(`Module included twice: src/${file}`);
  seen.add(file);
  let body = fs.readFileSync(full, "utf8");
  if (!body.endsWith("\n")) body += "\n";
  return body;
});
if (page.includes("/*@include")) throw new Error("An /*@include*/ marker must sit alone on its own line");

const puz = fs.readFileSync(path.join(root, "data/puzzles.json"), "utf8").trim();
if (page.split("/*PUZZLES*/").length !== 2) throw new Error("Expected exactly one /*PUZZLES*/ slot");
page = page.replace("/*PUZZLES*/", () => puz);

fs.mkdirSync(path.join(root, "dist"), { recursive: true });
fs.writeFileSync(path.join(root, "dist/index.html"), page);
// The link-preview image (see src/thumbnail.html, npm run thumbnail). Publish it beside index.html.
fs.copyFileSync(path.join(src, "thumb.png"), path.join(root, "dist/thumb.png"));
console.log(`Built dist/index.html from ${seen.size} modules`);
