---
name: Pointer follower timing
description: Keep elapsed-time pointer smoothing and deterministic refresh-rate tests on the same clock.
---

Initialize elapsed-time follower tracking from the pointer event's high-resolution timestamp, which shares the animation-frame timestamp clock. In deterministic browser tests, give synthetic pointer events and manually stepped frames a common timestamp baseline.

**Why:** Mixing a manually controlled frame clock with `performance.now()` introduces unrelated browser/tool-call delay into the first step, making equal-duration rate comparisons flaky and potentially testing the harness latency rather than the easing.

**How to apply:** When changing follower tracking or its tests, keep the initial event time and subsequent animation-frame timestamps in one clock domain. Scripted 60/120 Hz comparison validates the timing calculation, not physical-device smoothness.
