---
name: Preview browser testing
description: Distinguish application failures from scripts injected into Replit previews.
---

Storage-denial browser tests must distinguish application session storage from the preview's unrelated local-storage access.

**Why:** The Replit development banner can throw an uncaught error when local storage is denied, even while the portfolio handles its own session-storage failures correctly. This can make a working navigation flow appear to fail.

**How to apply:** Scope simulated storage failures to the storage the feature actually uses; retain page-error assertions rather than ignoring arbitrary browser errors. If testing total storage denial, inspect error stacks and distinguish injected development scripts from application code.

Pointer-lifecycle checks should move the mouse to a visible thumbnail coordinate after scrolling settles, rather than relying on locator auto-scrolling.

**Why:** Playwright's hover action can scroll a partially visible thumbnail and deliver the scroll event after pointer movement. A follower that correctly hides on scroll then disappears, even though the hover action succeeded.

**How to apply:** Separate intentional scrolling from mouse movement in edge and resize tests. Keep coordinates clear of sticky headers and navigation; use actual rendered bounds to select visible points.

Do not infer the visibility or contrast of a native `outline: auto` focus ring from computed outline color alone.

**Why:** Chromium reported a near-black computed outline on this dark portfolio but painted a clearly visible light native ring. Treating the computed value as the rendered ring would invent an accessibility failure.

**How to apply:** Inspect keyboard-focused browser screenshots before replacing native focus indicators. Measure explicit custom rings separately.

The workspace may have Playwright installed without its matching downloaded browser, even when a managed Chromium is available.

**Why:** The default Playwright cache was empty while `/repl/tools/bin/chromium` worked for browser checks.

**How to apply:** Before installing browsers, check for an existing system-managed Chromium and pass its path as `executablePath` for one-off verification.
