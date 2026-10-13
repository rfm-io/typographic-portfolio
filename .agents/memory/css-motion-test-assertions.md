---
name: CSS motion test assertions
description: How to assert CSS transition outcomes reliably in browser tests
---

When validating a CSS transition, wait for the intended computed-style endpoint instead of asserting it immediately after the triggering input.

**Why:** A computed-style read right after `pointerdown` or hover can capture an in-flight interpolated value rather than the final press or hover state, making otherwise-correct motion tests flaky or misleading.

**How to apply:** Use Playwright polling for transition endpoints. Assert transition properties and durations separately from the animated property's final value.
