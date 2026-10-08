---
name: Motion lifecycle coordination
description: Browser lifecycle pitfalls when decorating immediate Wouter navigation with native snapshots
---

Handle a native view transition's ready rejection as well as its finished promise, separately from genuine destination-update failures.

**Why:** Skipping a transition or resizing during it can reject ready even when navigation succeeds. An unhandled rejection triggers the development error overlay and blocks otherwise working controls.

**How to apply:** When changing native transition coordination, exercise rapid navigation and viewport changes and assert no browser errors.

Decoration mounted synchronously during a link click must not interpret that same bubbling click as a new interruption.

**Why:** Wouter may update a reused case-study root before its initiating click finishes bubbling. The incoming-only/reduced-motion fallback would otherwise cancel its own entrance immediately.

**How to apply:** Distinguish the input that initiated navigation from subsequent input, and test successive case studies with native transitions unavailable.

Do not let queued animation-end events from a prior route clear a reused element's new entrance.

**Why:** React retains headings between case-study destinations, while CSS animation events can arrive after the replacement effect has started.

**How to apply:** Cleanup must belong to the current effect, and rapid navigation tests should check the destination's decoration as well as its URL.
