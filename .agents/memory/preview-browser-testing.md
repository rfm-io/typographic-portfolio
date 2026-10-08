---
name: Preview browser testing
description: Distinguish application failures from scripts injected into Replit previews.
---

Storage-denial browser tests must distinguish application session storage from the preview's unrelated local-storage access.

**Why:** The Replit development banner can throw an uncaught error when local storage is denied, even while the portfolio handles its own session-storage failures correctly. This can make a working navigation flow appear to fail.

**How to apply:** Scope simulated storage failures to the storage the feature actually uses; retain page-error assertions rather than ignoring arbitrary browser errors. If testing total storage denial, inspect error stacks and distinguish injected development scripts from application code.
