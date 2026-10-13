---
name: Motion lifecycle coordination
description: Why route transitions are incoming-only, and lifecycle pitfalls for immediate Wouter decoration
---

Keep route presentation incoming-only rather than snapshotting independently positioned outgoing content.

**Why:** Slow-motion review revealed old sidebar text, CV text, and thumbnail snapshots overlaid on unrelated destination headings and imagery. A fully opaque new title still looked broken because source snapshots painted above it. Native capture also deferred the otherwise synchronous route commit.

**How to apply:** Do not restore per-element outgoing snapshots for ordinary route polish. Keep the live destination legible immediately and focus only its content; verify rapid navigation and resizing without leftover overlays.

Decoration mounted synchronously during a link click must not interpret that same bubbling click as a new interruption.

**Why:** Wouter may update a reused case-study root before its initiating click finishes bubbling. The incoming-only/reduced-motion fallback would otherwise cancel its own entrance immediately.

**How to apply:** Distinguish the input that initiated navigation from subsequent input, and test successive case studies with native transitions unavailable.

Do not let queued animation-end events from a prior route clear a reused element's new entrance.

**Why:** React retains headings between case-study destinations, while CSS animation events can arrive after the replacement effect has started.

**How to apply:** Cleanup must belong to the current effect, and rapid navigation tests should check the destination's decoration as well as its URL.
