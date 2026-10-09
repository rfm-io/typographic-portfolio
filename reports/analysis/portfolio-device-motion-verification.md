# Portfolio motion: browser and device verification

## Status

Closed with limited verification scope. **Desktop Safari has a user-reported visual pass; physical-phone testing is deferred at the user's request.** Automated WebKit verification remains blocked by the browser host setup described below. This is not full Safari lifecycle or physical-device performance sign-off.
The automated verification below ran on 2026-10-08. No production CSS, motion lifecycle code, layout, or durations were changed as part of this verification work.

Inspected:
- `client/src/index.css`
- `client/src/lib/portfolio-motion.ts`
- `client/src/hooks/use-portfolio-route.tsx`

## Completed checks

Command:

```sh
npx playwright test tests/portfolio-device-motion.spec.ts tests/portfolio-motion.spec.ts tests/portfolio-animations.spec.ts --project=chromium --project=chromium-touch --workers=2
npm run check
```

27 selected tests passed; TypeScript passed. The mobile preview rendered without browser errors.

Coverage includes:
- Fine-pointer image opacity and arrow hover; coarse-pointer absence of hover feedback, including after taps and panel switches.
- Separate 120ms press and 100ms release durations, including reduced motion. Held `:active` inspection uses mouse input with coarse-pointer media queries; it does not measure a physical finger press.
- Real Chromium native outgoing snapshots, preference-driven skip, removed pseudo-element animations, and cleanup of retained source-node transition names.
- Explicitly unsupported native transitions: immediate navigation with incoming-only decoration and no snapshot.
- Reduced-motion changes during intro, route entrance, settlement, hover, and viewport effects, without replay when the preference changes back.
- Existing rapid-navigation and mobile-panel interruption tests.

`playwright.config.ts` now separates Chromium launch options from WebKit and adds desktop WebKit, iPhone-emulated WebKit, and Pixel-emulated Chromium projects. `tests/portfolio-device-motion.spec.ts` provides shared pointer/lifecycle checks. Emulated projects are not real devices.

## User-reported desktop Safari check

The user reported **“Smooth, with no visible issues”** in Safari **Version 26.4 (21624.1.16.11.4)** on a Mac after receiving the checklist for hover, rapid project navigation, and reduced-motion navigation.

No recording or additional observations were provided. This is a user-reported visual result, not an agent-observed recording or automated Safari pass. It does not establish frame-level performance, internal native snapshot cleanup, the unsupported fallback, or an in-flight OS preference change. The user subsequently elected to skip physical iOS/Android testing for now.

## Automated WebKit blocker

`npx playwright install webkit` downloaded the matching WebKit build. Browser launch reports missing system libraries. The existing Nix-packaged WebKit alternatives launch their controller but cannot create a WPE EGL display when opening a page. Software-rendering environment flags did not resolve this.

These are browser-host failures before application rendering, not evidence of an application regression. No automated WebKit test is claimed as passed; the separate desktop Safari result above is user-reported.

On a supported host with the matching Playwright browser dependencies installed:

```sh
npx playwright install webkit
npx playwright test --project=webkit --project=webkit-touch --workers=2
```

For a compatible custom browser wrapper, set `PLAYWRIGHT_WEBKIT_EXECUTABLE_PATH`. Keep the browser and installed Playwright versions aligned. A browser controller starting or reporting a version is not sufficient: it must be able to open and render a page.

## Deferred physical-device verification

No physical iOS or Android device, remote device session, or device recording is available in this environment. These checks are deferred, not passed. If resumed, obtain device access before physical-device sign-off. Record device model, OS/browser versions, motion setting, observations, and recordings at normal speed and 0.25x.

1. On iOS Safari and Android Chrome, tap INFO/CV/WORK repeatedly during fades. Controls should remain immediate; panels must not overlap or accumulate layers.
2. Tap and hold a button and a link, then release or cancel by moving away. Check the asymmetric press/release feedback and absence of persistent hover highlights or cursor labels. Check again with reduced motion enabled.
3. Navigate from the portfolio to a case study while text and images are visible. Quickly navigate again during the transition. The newest destination must win; no outgoing snapshot, blur, or blocked input should remain.
4. On desktop Safari with a fine pointer, enter/leave/re-enter cards and arrows while hover is active. Opacity should reverse from its current frame; arrows move only 2px. Verify reduced motion stops movement and hides the cursor label.
5. Exercise the incoming-only fallback on a browser without native view transitions, or disable the API using browser developer tools before loading the application. Navigation must stay immediate without an outgoing snapshot.
6. Change the OS motion preference during active intro, route entrance, image reveal, and native snapshot effects, where the device exposes a live preference change. Verify blur/translation and snapshots clear. Re-enable motion: completed entrances must not replay. If opening OS settings suspends the browser, record that limitation rather than claiming an in-flight preference check.
7. Inspect native snapshot cleanup and console errors through Safari Web Inspector or Android remote debugging. Confirm source `view-transition-name` styles and transition pseudo-element animations are gone after completion/interruption.

Report dropped frames, flicker, sticky hover, delayed taps, or leftover layers. Do not infer performance from emulation or Linux WebKit. Mobile screen-reader semantics and first-case-study return coverage are separate work and are intentionally excluded here.
