# Social Learning: notes for Claude Code

Read this first. It explains what the app is, how it is built, the decisions behind it, and what's unfinished.

## What it is

A learning app that sits in front of social media. When the user opens Instagram, an iPhone Shortcuts
automation opens this page instead, which shows **one quick puzzle**. After solving it, the user can
continue to Instagram or go to their **learning path** (a Duolingo-style map of units and lessons) to
study properly. Full lessons only happen on the path, never at the gate.

Tracks: **Italian, Music theory, Reading music, Chess, Mental math** (the main five, all built on the
Thinking Method), plus older drill-style **Spanish, French, German** behind a divider.

## The guiding principle: the Thinking Method

The whole product follows Language Transfer's Thinking Method (languagetransfer.org; the free guide
"The Thinking Method Guide" PDF is linked from their site). In practice, every lesson must:

- **Introduce one idea at a time** with an idea card (`C(...)` in the data), building on what the learner
  already knows (for example, English cognates).
- **Ask the learner to construct answers**, not recall or recognize them. Prefer typed answers or real
  actions (tap the key on a piano, find the mate on the board) over multiple choice.
- **Guide the thinking on mistakes.** A first wrong answer gets a hint aimed at the step that went wrong
  (targeted hints match common wrong answers with a regex). Only a second miss reveals the answer with
  an explanation, and that prompt comes back later in the same lesson (masked repetition).
- **Never shame.** Feedback copy is calm: "Think again", "Here's how it goes", "You thought your way through."

The Italian course follows the order of Language Transfer's *Introduction to Italian*, tracks 2–21 (the
transcribed part), unit by unit. **All wording is our own.** Do not copy their scripts or transcripts
into the app; use them only for sequence and approach. The music theory course is meant to follow their
*Introduction to Music* course as well, but no transcript or outline exists online. The owner will
describe its structure. Until then, the current theory course is our own sequence.

## Files

```
src/index.html            Page shell: head, markup, and /*@include <path>*/ lines for every module.
src/styles/*.css          base, header, path (home), landing, lesson, boards (chess/staff), result.
src/js/data/              setup (PUZ slot, APPS, C/T builders), italian, theory, chess, read,
                          drill-languages, tracks (TR registry).
src/js/engine/            state (S, save, db sync, helpers like $ and esc), lesson (start/next/idea/
                          correct/hint/reveal/finish).
src/js/ui/                routing (hash, tabs), icons (IC), home (the path view), landing (#start setup).
src/js/kinds/             typed, reading, play (piano/violin), chess, math, drills (old language tracks).
src/js/boot.js            Clipboard unlock handler and startup.
src/thumbnail.html        Design of the 1200×630 link-preview image. `npm run thumbnail` renders it
                          (headless Edge/Chrome) to src/thumb.png; the build copies that to dist/.
data/puzzles.json         Verified chess puzzles: 5 sets (units), 183 total.
tools/build.js            Inlines every module into the shell, fills /*PUZZLES*/ from puzzles.json,
                          writes dist/index.html. No dependencies.
tools/generate-puzzles.js Random-position generator; verifies unique mate-in-1 / mate-in-2 with chess.js.
tools/merge-puzzles.js    Merges generated sets + hand-made puzzles, re-verifies every solution.
tools/add-thinking-counts.js  Adds e (king escape squares) and k (checks available) to each puzzle.
tests/verify-math.js      Checks 4,000 generated math problems and their worked solutions.
tests/test_ui.py          Headless Chromium: walks every Italian/theory prompt (hint → reveal → accept),
                          checks every gate link, checks the piano play step.
dist/index.html           The built page, published in two places:
                          1. GitHub Pages, https://lillyeng.github.io/SocialLearning/ (the main link):
                             .github/workflows/pages.yml rebuilds and deploys on every push to main.
                             Open Graph tags in src/index.html give it its link preview (absolute URLs).
                          2. The Claude artifact (claude.ai/artifact/Ps67wtaXiHdJBYy5qc4Mbg): publish
                             dist/index.html + dist/thumb.png as files. <link rel="artifact-thumbnail">
                             is its preview; signed-in viewers' progress syncs via its database.
                          Outside Claude, window.claude is absent and progress lives in localStorage only.
docs/                     Setup guide, course notes, roadmap.
```

Build and test: `npm install && npm run build && npm run test:math && npm run test:ui`
(test_ui needs `pip install playwright && playwright install chromium`, and network access for the two CDN libraries).

## How the modules fit together

- The modules are **not** ES modules: there are no imports or exports. The build pastes them, in the
  order the shell lists them, into one `<script>{ … }</script>` block, so they all share one scope,
  as if they were one file. A module may use anything an earlier module declares at the top level.
  Top-level code in a module must not reach for a `const`/`let` from a later module. Function
  bodies can, as long as they run after load. Keep the order: data, state, UI, engine, kinds, boot.
- To add a module, create the file and add its `/*@include path*/` line, alone on its own line, to
  `src/index.html`. The build fails if an include is missing, repeated, or not on its own line.
- Shared mutable state (`S`, `L`, `app`, `track`, `view`, `onCheck`) is reassigned across files.
  This is why the build uses plain concatenation rather than a bundler. Moving to real ES modules
  would mean putting that state on one shared object first.

## Architecture

- **Data first, then engine, then kinds.** Search for these markers:
  - `const ITALIAN=[`, `const THEORY=[`: authored courses. `C(title, paragraphs, examples, pianoKeys)`
    makes an idea card; `T(prompt, answers, hint, [[regex, targetedHint]], note)` makes a prompt.
    Examples use `left[mark]>right[mark]` to highlight the changing part.
  - `const CHESS=[`, `const READ=[`: generated tracks; each unit has an `idea` card.
  - `const TR={`: track registry (name, color, kind, units, intro text). `old:1` marks drill tracks.
  - `KINDS.ty` (typed prompts), `KINDS.rm` (reading music), `KINDS.ch` (chess), `KINDS.ma` (math),
    `KINDS.lw1…lrd` (old language drills). Each kind has `make(unit, track, lessonIndex, quick)` and `render(item, el, unit)`.
  - Engine: `start()`, `next()`, `idea()`, `correct()`, `hint()`, `reveal()`, `finish()`.
- **Landing (`#start`)**: pick a task, add the shortcut, set the automation, then "I'm set up" goes to
  `#instagram-<track>`. Shown at `#start`, and on a first visit (no hash, nothing in localStorage).
  Returning visitors with no hash get their learning path as before.
- **Routing is by URL hash only**: `#<app>-<track>`, e.g. `#instagram-chess`. A hash with an app name
  means gate mode: one question, then "Continue to Instagram" / "Go to my learning path".
  `#instagram` alone uses the track the person last picked (saved in localStorage `gate_track`).
  The hosting platform passes only plain `#name` hashes: no query strings, no `#/path`.
- **State** `S` (XP, streak, per-track progress `{u, l}`, weak words, seen puzzles, instrument) saves to
  localStorage `gate_state` and, when hosted as a Claude artifact and the viewer is signed in, to the
  artifact database at `data/users/<id>/state` via `window.claude.use("db")`. Outside Claude, the
  `window.claude` calls quietly do nothing and localStorage is used.
- **Loop breaker for Shortcuts:** tapping "Continue to Instagram" copies `social-learning-unlock` to the
  clipboard (`[data-unlock]` handler). The Shortcut checks the clipboard; if the word is there it clears
  it and lets Instagram open, otherwise it opens the gate. See docs/shortcut-setup.md.
- **Libraries:** VexFlow 4.2.3 (Bravura build, lazy-loaded only for reading music) for engraved
  notation; chessground 9.1.1's cburnett CSS for chess piece images. No other dependencies.
- **Design:** blue gradient `#4fd0ff → #1593e0` (owner's choice, matches the Windows logo blue), soft grey
  background `#f2f4f7`, white cards, Plus Jakarta Sans + Fraunces (idea-card titles). Dark mode supported.
  Green = correct, amber = think again, red = revealed, gold = completed.

## Constraints to keep

- Must stay a single self-contained HTML page that works on a phone in Safari, and as a Claude artifact
  (CSP: scripts/styles only from cdnjs, cdn.jsdelivr.net/npm, unpkg; no remote images; fetch to other
  hosts blocked; no alert/confirm/prompt; localStorage may throw, so keep it wrapped in try/catch).
- Don't break existing saved state: keep the `gate_state` key and its shape, or migrate it.
- Keep `#instagram-<track>` links working; people have them in their Shortcuts.
- Every authored answer must be right. The owner decided (Dec 2026) to launch the Italian without a
  native-speaker review, so check new Italian content carefully yourself.

## Known rough edges worth cleaning up

- The JS is split into modules, but each is still dense, minified-style code sharing one scope.
  Next steps: readable formatting, and real ES modules once shared state lives on one object.
- Old drill tracks (Spanish/French/German) are hidden from the tabs for launch (old links still work).
  They use a separate code path (`answer()`, `langItems`) that predates the Thinking Method engine.
  Either rebuild them in the new style or remove them.
- `KINDS.ch` and `KINDS.rm` manage their own feedback states inline; they could share the engine's
  hint/reveal helpers more cleanly.
- Accessibility: piano keys and fingerboard dots are SVG with data attributes; they need real buttons
  or ARIA roles and keyboard support.
