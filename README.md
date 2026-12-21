# Social Learning

Open Instagram, solve one quick puzzle first. Learn properly on your own time.

Social Learning puts a single puzzle (Italian, music theory, reading music, chess or mental math)
between you and social media. After it, you choose: continue to the app, or go to your learning
path and do a real lesson. Every lesson follows the Thinking Method: one idea at a time, answers you
work out rather than memorize, and hints that guide your thinking when you're stuck.

- **Live site:** https://lillyeng.github.io/SocialLearning/ (also on Claude: https://claude.ai/artifact/Ps67wtaXiHdJBYy5qc4Mbg)
- **New users:** send the site link; a first visit opens setup (also at `#start`).
- **Gate link:** add `#instagram-<track>` to the page link, e.g. `#instagram-italian`
  (tracks: `italian`, `theory`, `read`, `chess`, `math`). `#instagram` alone uses the last track picked.
- **iPhone setup:** see [docs/shortcut-setup.md](docs/shortcut-setup.md).

## Develop

```
npm install            # chess.js, only needed for puzzle generation
npm run build          # writes dist/index.html
npm run test:math      # verifies 4,000 math problems
npm run test:ui        # needs: pip install playwright && playwright install chromium
```

Open `dist/index.html` in a browser to try it. See [CLAUDE.md](CLAUDE.md) for architecture and
decisions, and [docs/roadmap.md](docs/roadmap.md) for what's next.
