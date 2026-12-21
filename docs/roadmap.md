# Roadmap and open items

## Waiting on the owner
- **Shortcut iCloud link:** done (Dec 2026). To replace it, re-share the shortcut (links are snapshots) and update `SHORTCUT` in `src/js/data/setup.js`.
- **Music theory structure:** the owner loved Language Transfer's *Introduction to Music* and wants our
  theory course to follow its order. No transcript or outline exists online, so the owner will
  describe it. Then rebuild `THEORY` in that order (own wording, same idea-card/prompt format).

## Content
- **Italian native-speaker review:** skipped for launch (owner's call, Dec 2026). Worth doing if users report errors.
- **Italian, next units:** Language Transfer's transcribed tracks end at 21 with no past tense. Continue
  in the Thinking Method style once the owner decides the direction.
- **Audio:** Language Transfer is audio-first; our Italian has no pronunciation or listening. Biggest gap.
- **Chess:** only checkmates (mate in 1 and 2). Add tactics (forks, pins, skewers), endgames. 183
  puzzles will repeat after a few weeks of daily use; generate more (tools/generate-puzzles.js).
- **Reading music:** no rhythm yet. Violin play step covers first position only.
- **Spanish/French/German:** hidden from the tabs for launch; links still work. Old drill style, small (40 words, 14 phrases, 10 sentences, 3 passages each).
  Rebuild with the Thinking Method or remove.
- **Written reading comprehension** (the owner's earlier idea, for later levels).

## Product
- **One-tap setup (native app):** apps like Brick use the phone's Screen Time system through a native app,
  so no Shortcuts are needed. For us that means an iOS app using Apple's Screen Time APIs (Family
  Controls / ManagedSettings / DeviceActivity, which need Apple's entitlement approval, a paid
  developer account and App Store review) and an Android app (detect the app launch and show the
  puzzle over it). The web page's courses and engine could be reused inside a web view.
- **Per-app shortcuts:** the shared shortcut is Instagram-only; add TikTok/X/YouTube versions.

## Code
See "Known rough edges" in CLAUDE.md.
