---
name: Browser motion verification limits
description: Distinguish browser-host failures, emulation, and physical-device motion sign-off
---

Do not treat a WebKit controller launch/version response as successful browser verification; require page creation and rendering before running motion checks.

**Why:** In this environment, Nix-packaged WebKit alternatives could start but failed to create a WPE EGL display when opening a page. A downloaded matching build also required system libraries not supplied by its download.

**How to apply:** Classify failures before page rendering as host setup failures, not application regressions. Keep WebKit launch settings separate from Chromium-specific executable paths and arguments. Use a supported host and matching browser dependencies for WebKit checks.

Physical-device motion sign-off requires actual hardware observations; coarse-pointer emulation and desktop WebKit cannot substitute.

**Why:** The requested verification explicitly includes physical iOS/Android phones. Emulation cannot establish compositor smoothness, physical press behavior, or live OS preference changes on those devices.

**How to apply:** Report emulated tests separately and keep physical verification pending until a device session or verifiable device evidence is available.
