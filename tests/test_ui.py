"""End-to-end checks in headless Chromium (pip install playwright && playwright install chromium).

1. Every Italian and music-theory prompt: a wrong answer must give a hint, a second
   wrong answer must reveal the answer, and typing the revealed answer when the
   prompt comes back must be accepted.
2. Every track's gate link (#instagram-<track>) opens exactly one question.
3. Reading music: the piano play step accepts the right key.

Usage: npm run build && python3 tests/test_ui.py
"""
import json, re, pathlib, sys
from playwright.sync_api import sync_playwright

URL = (pathlib.Path(__file__).parent.parent / "dist" / "index.html").resolve().as_uri()
BASE = {"v": 1, "xp": 0, "streak": 0, "last": "", "dd": "", "dxp": 0, "skips": 0, "weak": {}, "seen": {}, "updated": 1}

def state(pg, tr, **extra):
    pg.goto(URL + "#x")
    pg.evaluate("s=>localStorage.setItem('gate_state',s)", json.dumps({**BASE, "tr": tr, **extra}))

def lesson_counts(pg, track):
    pg.goto(URL + "#" + track); pg.reload(); pg.wait_for_timeout(100)
    return pg.evaluate("""()=>{const n={};document.querySelectorAll('.node').forEach(b=>{n[b.dataset.u]=Math.max(n[b.dataset.u]||0,+b.dataset.l+1)});return n}""")

def walk_typed(pg, track, fails):
    state(pg, {track: {"u": 99, "l": 0}})
    counts = lesson_counts(pg, track); prompts = 0
    for u, n in counts.items():
        for l in range(n):
            pg.goto(URL + "#" + track); pg.reload(); pg.wait_for_timeout(60)
            pg.locator(f'.node[data-u="{u}"][data-l="{l}"]').click()
            known = {}
            for _ in range(120):
                if pg.locator(".result").count(): break
                if pg.locator(".idea").count(): pg.click("#chk"); continue
                q = pg.inner_text(".prompt .word")
                if q in known:
                    pg.fill("#ti", known[q]); pg.click("#chk")
                    if "good" not in pg.get_attribute("#foot", "class"): fails.append((track, u, l, q, known[q]))
                    pg.click("#chk"); continue
                prompts += 1
                pg.fill("#ti", "zzq"); pg.click("#chk")
                if "hint" not in pg.get_attribute("#foot", "class"): fails.append((track, u, l, q, "no hint"))
                pg.click("#chk"); pg.fill("#ti", "zzq"); pg.click("#chk")
                m = re.search(r"<b>(.*?)</b>", pg.inner_html("#fd"))
                known[q] = (m.group(1) if m else "").replace("&amp;", "&").replace("&#39;", "'")
                pg.click("#chk")
            if not pg.locator(".result").count(): fails.append((track, u, l, "lesson did not finish"))
    return prompts

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 400, "height": 860})
    errors = []; pg.on("pageerror", lambda e: errors.append(str(e)))
    fails = []
    for t in ["italian", "theory"]:
        print(t, walk_typed(pg, t, fails), "prompts")
    for t in ["italian", "theory", "read", "chess", "math", "spanish"]:
        state(pg, {})
        pg.goto(URL + f"#instagram-{t}"); pg.reload(); pg.wait_for_timeout(500)
        if not pg.locator("#qa").count() or pg.locator(".idea").count(): fails.append((t, "gate did not open one question"))
    # piano play step
    state(pg, {"read": {"u": 6, "l": 2}}, inst="piano")
    pg.goto(URL + "#read"); pg.reload(); pg.wait_for_timeout(100)
    pg.locator('.node[data-u="1"][data-l="0"]').click(); pg.click("#chk"); pg.wait_for_timeout(800)
    for k in range(7):
        pg.locator("#ch button").nth(k).click(); pg.click("#chk")
        cls = pg.get_attribute("#foot", "class")
        if "good" in cls: break
        pg.click("#chk"); pg.wait_for_timeout(300)
        if "bad" in cls: break
    if "Play" in pg.inner_text("#chk"):
        pg.click("#chk"); keys = pg.locator("#play [data-m]")
        keys.nth(0).click(); keys.nth(1).click()
        m = pg.evaluate("[...document.querySelectorAll('#play [data-m]')].find(e=>e.getAttribute('fill')==='var(--tc)')?.dataset.m")
        if "good" not in pg.get_attribute("#foot", "class") and m: pg.locator(f'#play [data-m="{m}"]').first.click()
        if "good" not in pg.get_attribute("#foot", "class"): fails.append(("read", "piano play step"))
    b.close()
    for f in fails[:40]: print("FAIL", f)
    for e in errors[:20]: print("PAGE ERROR", e)
    print("OK" if not fails and not errors else f"{len(fails)} failures, {len(errors)} page errors")
    sys.exit(1 if fails or errors else 0)
