// Renders src/thumbnail.html to src/thumb.png (1200×630), the page's link-preview image.
// Uses a locally installed Edge or Chrome in headless mode; needs network for the Google Fonts.
// Usage: node tools/thumbnail.js        (or: npm run thumbnail)
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const root = path.join(__dirname, "..");
const out = path.join(root, "src/thumb.png");
const page = "file:///" + path.join(root, "src/thumbnail.html").replace(/\\/g, "/").replace(/ /g, "%20");
const candidates = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].filter(Boolean);
const browser = candidates.find(p => fs.existsSync(p));
if (!browser) throw new Error("No Edge or Chrome found. Set BROWSER to its path.");
if (fs.existsSync(out)) fs.unlinkSync(out);
execFileSync(browser, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
  "--window-size=1200,630", "--virtual-time-budget=5000", `--screenshot=${out}`, page,
], { stdio: "ignore" });
if (!fs.existsSync(out)) throw new Error("The browser did not write " + out);
const png = fs.readFileSync(out);
const w = png.readUInt32BE(16), h = png.readUInt32BE(20);
if (w !== 1200 || h !== 630) throw new Error(`Expected 1200×630, got ${w}×${h}`);
if (png.length > 1024 * 1024) throw new Error("Thumbnail is over 1 MB");
console.log(`Wrote src/thumb.png (${w}×${h}, ${Math.round(png.length / 1024)} KB)`);
