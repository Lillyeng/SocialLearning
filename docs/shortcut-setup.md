# iPhone setup: put Social Learning in front of Instagram

## For you (the owner): build the shareable shortcut once

1. Shortcuts app → **Shortcuts** tab → **+** → name it **Social Learning – Instagram**.
2. Add these actions (Add Action / + → search box at the top of the panel):

```
Get Clipboard
If  Clipboard  contains  social-learning-unlock
     Text: done
     Copy Text to Clipboard     (must copy the Text "done", not the Clipboard, or it never clears)
Otherwise
     Open URLs: https://lillyeng.github.io/SocialLearning/#instagram
End If
```

3. Done → press and hold the shortcut → **Share** → **Copy iCloud Link**.
4. Put that link in the page: set `const SHORTCUT="…"` in `src/js/data/setup.js`, rebuild, publish.
   The page's setup section then shows a "Get the Instagram shortcut" button.

## For friends: two steps

1. On the page, pick a skill, then tap **Get the Instagram shortcut** → **Add Shortcut**.
2. Shortcuts → **Automation** → **+** → **App** → **Instagram** → tick **Is Opened** → **Run Immediately**
   → **Next** → **New Blank Automation** → **Add Action** → **Run Shortcut** → choose
   **Social Learning – Instagram** → **Done**.

## Why the clipboard step

Tapping "Continue to Instagram" opens Instagram, which would trigger the automation again and loop.
The page copies `social-learning-unlock` to the clipboard when that button is tapped; the shortcut sees
it, clears it, and lets Instagram open once. The next fresh open shows a puzzle again.

## Tips learned the hard way

- **Older iOS:** no search bar on the automation screen. Tap **Add Action** (or **+**); the search box is
  at the top of the panel that slides up.
- **Paste from Other Apps** (Settings → Apps → Shortcuts) only exists on newer iOS. On older versions, skip
  it; if an "Allow Paste?" prompt appears, tap **Allow Paste**.
- If the page shows the learning path instead of a puzzle, the link is missing its `#instagram…` ending.
- **Alternative without the clipboard:** a 10-minute timer that saves the time to a file (`gate.txt`)
  and only opens the gate if more than 10 minutes have passed. More steps, and it can be skipped by
  closing the puzzle, but it doesn't depend on the clipboard.
- **Android:** MacroDroid (free). Trigger: Application Launched → Instagram. Action: Open Website → page link + `#instagram`.
