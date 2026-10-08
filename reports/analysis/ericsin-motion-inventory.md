# Motion inventory: ericsin.com

Reference: https://www.ericsin.com/

## Scope and evidence

Reviewed with the installed Motion skill's local guidance, without Motion+. Evidence includes the public live site's CSS and JavaScript, browser checks of the homepage, About, Archives, menu, and case-study behavior, a mobile viewport, reduced-motion mode, and content definitions for all 13 case studies. This inventories interface motion, not every animation inside project videos. Mobile checks used browser emulation, not physical devices. No chat or contact requests were submitted. This is a snapshot of the reference, not a claim about what is implemented in this portfolio; live assets and behavior can change.

## 1. Homepage entrance / hero

The homepage has no separate cinematic hero. Its introduction and project grid form an overlapping blur-to-focus entrance.

Shared effect:
- Opacity 0 → 1.
- Blur 8px → 0.
- Duration 700ms.
- Easing cubic-bezier(.22, 1, .36, 1): quick start with gradual settle.
- No sliding or scaling in this entrance.

| Element | Trigger | Delay |
| --- | --- | ---: |
| Desktop navigation | Navigation mounts | 50ms |
| Main biography | Homepage mounts | 100ms |
| Supporting biography | Homepage mounts | 125ms |
| Social links as a group | Homepage mounts | 150ms |
| Mobile category tabs, where displayed | Homepage mounts | 200ms |
| First project row | Cards mount | 250ms |
| Second project row | Cards mount | 310ms |
| Third project row | Cards mount | 370ms |
| Fourth project row | Cards mount | 430ms |
| Local time, location, version and copyright group | Homepage mounts | 300ms |

These overlap: biography does not finish before projects begin. Project data arrives asynchronously, so card delays run from card mounting, not necessarily the initial page request.

The entrance is mount-driven and can replay when returning from another route; it is not session-wide first-visit-only choreography. Completed card animations have their animation classes removed and do not replay just because the visitor scrolls.

## 2. Homepage scrolling and filtering

### Additional cards

| Behavior | Trigger | Result |
| --- | --- | --- |
| More cards mount | Sentinel approaches within 600px of the viewport | Initially 8 cards, then batches of 4 |
| Cards reveal | Approximately 10% intersects the viewport | Opacity 0 → 1, upward movement 10px → 0, blur 6px → 0, duration 650ms |

Reveal uses cubic-bezier(.22, 1, .36, 1), occurs once per observed element, then observation stops. This is scroll-triggered, not scroll-scrubbed: scrolling starts an animation but does not drive each frame.

### All / Brand / Product filtering

The grid briefly dims toward 30% opacity. Opacity transitions take 150ms; the temporary dim state is removed after 200ms. Filtered content changes without animated masonry rearrangement. There is no sliding tab underline or spring-based reordering in the current navigation.

## 3. Hover and pointer motion

### View Details cursor label

Hovering project cards or archive items activates a floating label. It fades in/out over 150ms and follows the pointer through a requestAnimationFrame loop, moving 10% of the remaining distance toward the pointer each frame. This is a smoothed trailing follower, not a fixed-duration tween. The loop stops when hover ends.

| Element | Feedback |
| --- | --- |
| Social links | Color transition, 150ms |
| Category navigation | Opacity transition, 150ms |
| Menu button | Opacity transition, 150ms |
| Case-study Index navigation | Opacity transition, 150ms |
| Netflix biography chip | Background transition, 150ms |
| Chat suggestions and related controls | Background/opacity transitions, typically 150ms |

Project cards themselves do not use hover zoom, tilt, or lift; most hover feedback comes from the pointer label.

## 4. Page transitions

The active transition is a fade-out followed by route replacement, not a shared-image morph.

1. Visitor selects an internal route.
2. Existing content fades toward opacity 0 over 280ms with ease.
3. After 280ms, route content is replaced.
4. Scroll resets to top.
5. The new page runs its element entrance effects.

The wrapper is keyed by pathname; this is not a guaranteed symmetric 280ms fade-out / 280ms fade-in. Much of incoming presentation comes from the new page's reveals. Navigation sits outside the fading wrapper and remains mounted.

Document/body/app styling includes 600ms background-color transitions. However, the case-study callback inspected resets the theme rather than applying the supplied project theme: do not assume every case study produces its own animated background change.

Native View Transition fade definitions exist in CSS, but the active route flow inspected does not call startViewTransition. No card-thumbnail-to-hero shared-element transition was verified.

## 5. Case-study heroes

### Images

Hero images use loading=eager, high fetch priority and asynchronous decoding. They are not wrapped in the body-media clip reveal and do not use its scale-down entrance. They are intended to appear promptly rather than wait for a decorative scroll reveal.

### Videos

The shared hero renderer supports autoplay, muted playback, looping, inline playback, preload=auto, and a poster when a matching fallback exists. Playback still depends on browser policy and readiness.

### Text

The visible desktop role/scope/industry rail uses the 700ms blur-to-focus effect with a 100ms delay. Older breadcrumb/headline entrance definitions remain, but the current reference design hides that header; do not count those as visible motion.

## 6. Case-study body reveals

All 13 case studies use a shared renderer. Sections are observed with an 8% intersection threshold and rootMargin=-80px 0px, then activated once. The inset makes the trigger region smaller than the viewport.

### Overview and text sections

- Opacity 0 → 1.
- Vertical position 10px → 0.
- Blur 6px → 0.
- Duration 650ms.
- Easing cubic-bezier(.22, 1, .36, 1).

### Body images and videos

| Effect | Change | Duration |
| --- | --- | ---: |
| Bottom-to-top clip reveal | Visible region opens from bottom edge to full media | 900ms |
| Scale-down settle | Media scale 1.06 → 1 | 900ms |

Both use cubic-bezier(.76, 0, .24, 1). They run together: the image is uncovered while its contents settle.

### Two-column blocks

Media uses clip + scale. Associated text uses upward blur/fade extended to 900ms. Multiple assets generally reveal together; no separate per-image stagger was found inside those blocks.

### Before/after comparison

The You.com case study at https://www.ericsin.com/work/You includes a range-controlled comparison. Moving the range changes the dividing handle and image split directly. This is user-controlled movement, not autonomous entrance motion. Its caption uses the case-study text reveal.

## 7. How and when images load

Loading and animation are separate systems.

| Image type | Loading | Reveal |
| --- | --- | --- |
| Homepage thumbnails | Native lazy loading, async decoding | Card entrance or scroll reveal |
| Case-study hero | Eager, high priority, async decoding | No clip reveal |
| Case-study body | Native lazy loading, async decoding | Viewport-triggered clip + scale |
| About portrait | Default browser loading | Wrapper blur-to-focus |
| Archive thumbnail | Native lazy loading, async decoding; dimensions when available | Staggered blur/fade |
| Expanded archive image | Normal loading when overlay mounts | Overlay/artwork opacity transitions |
| Before/after image | Ordinary image in comparison component | Direct manipulation of split |

The browser chooses native lazy-image fetch timing using proximity and heuristics; it can fetch before visibility. This is independent of the JavaScript reveal threshold.

No load-gated reveal was found in the shared media renderer. Section visibility starts its reveal, not image load/decode completion. On slow connections the section can reveal while its image downloads, with the image appearing after part or all of the effect. The blur is a presentation effect, not a low-resolution placeholder sharpening into a full-resolution image.

No shared image skeleton, progress indicator, or blurred thumbnail placeholder was found. Case studies fetch layout and asset lists before rendering content; while pending, the renderer returns no content rather than a loading skeleton.

## 8. Video motion and loading

### Homepage

Video thumbnails request autoplay, loop, mute and inline playback, and use a corresponding .jpg poster URL. Their renderer has no explicit visibility-based play/pause controller.

### Case studies

Body videos request autoplay, mute, looping, inline playback and metadata preload. A matching still image is used as poster where available. They share the 900ms clip + scale reveal. Offscreen case-study videos were observed paused despite autoplay configuration; requested autoplay is not guaranteed immediate playback in every browser.

### Archives

Videos up to 2MB enable autoplay and preload=auto. Larger videos disable autoplay and use preload=metadata. Opening a video in the archive overlay enables autoplay and native controls.

## 9. About page

The visible About layout reuses the 700ms blur-to-focus effect.

| Element | Delay |
| --- | ---: |
| About eyebrow | 50ms |
| Portrait | 100ms |
| Biography paragraphs | 100ms, 150ms, 200ms |
| Education / years / skills | 50ms, 100ms, 150ms |
| Career timeline | Starts at 250ms, adds 60ms per row |

These are mount-time animations, not per-element viewport reveals. Lower content can finish before the visitor scrolls to it. The mobile viewport checked uses the same basic approach. Older expandable experience-card styles exist but are not the current visible interaction.

## 10. Archives and lightbox

### Grid

Each archive item uses the 700ms blur/fade. Delay starts at 250ms, adding 60ms per row and approximately 39ms for adjacent columns. This is a mount-time grid stagger, not individual scroll-triggered entrances.

### Open

Overlay opacity fades in over 350ms. Backdrop blur is fixed at 40px; blur itself does not animate. Artwork fades in over 200ms after a 200ms delay. Background scrolling is locked with its position preserved.

### Close and navigation

Closing reverses opacity and waits 350ms before removal, restoring the underlying scroll position. Left/right keyboard navigation replaces artwork; no separate directional slide between items was found.

## 11. Menu / search / chat

Current Menu opens a command/search dialog, not the older sliding dropdown.

Overlay and dialog each enter through a 180ms opacity fade with ease. Background backdrop blur is fixed at 8px. No matching custom exit animation was found. Keyboard selection can scroll the selected result into view. Search/chat mode changes have no verified slide or spring morph.

Source inspection shows chat responses displayed incrementally at approximately one character every 12ms, with 420ms pauses between response chunks. New conversation turns can trigger smooth scrolling; opening chat uses an immediate scroll adjustment. These response behaviors were source-verified, not exercised against the backend; no message or contact form was submitted.

## 12. Demo and legacy motion

These are not normal page behavior.

### Toast demo

https://www.ericsin.com/toast-demo

- Front toast: opacity fade + 6px rise, 250ms.
- Background stack card: 4px rise + scale 0.98 → 1, 250ms.
- Hover background/shadow transitions: 200ms.
- Previous/next glyph opacity crossfade: 150ms.

### Archived prompt demo

https://www.ericsin.com/prompt-demo

- Floating entrance: fade + 8px rise, scale 0.98 → 1, 260ms.
- Docked entrance: fade + 16px horizontal movement, 260ms.
- Size, radius and shadow: typically 260ms.
- Morphing position/size: 240ms.
- Closing morph: 275ms with delayed opacity.
- Inner content: opacity + 4px blur-to-focus, 200ms after 80ms delay.
- Message entrance: fade + 4px rise, 200ms.
- Resizing disables transitions while active.

The bundle retains older menu-icon rotation, clipped dropdown reveal and expanding circular chat-button hover fill. Those are not the current main-site menu interaction.

## Review findings

### Strengths

- Consistent language: blur/fade for introduction; clip/scale for project storytelling.
- Small movement distances keep the interface restrained.
- Navigation remains available through route transitions.
- Image loading does not block the entire entrance sequence.

### Do not copy unchanged

1. Reduced-motion support is incomplete: case-study rise/clip/scale still ran with reduced motion enabled, while homepage blur entrances were disabled.
2. Reveals are not synchronized with media readiness: slow images can miss their reveal.
3. About and Archives animate offscreen content on mount, before it may be read.
4. Internal navigation waits 280ms before replacement, adding a fixed delay.
5. Blur and clip-path cost more rendering work than opacity/transforms alone. Actual-phone checks are needed; this review was not a performance benchmark.

The defining combination is overlapping blur-to-focus entrances, a 280ms outgoing page fade, 900ms scroll-triggered media unmasking with a 6% scale settle, and a trailing View Details pointer label.

## Adoption decisions for this portfolio

The user approved incorporating sections 1–7 where the current site has matching content. Sections 8–12 remain a reference for later features. This section is an adaptation plan, not additional observations about ericsin.com.

- Preserve the current dark editorial layout, columns, gutters, dividers, text, rail/footer placement and mobile INFO/WORK/CV model.
- Reuse the existing first-visit and route-transition foundation. Keep first-visit choreography session-only, immediately clear navigation, visible-target selection and interruption handling; do not import mount-time replay or offscreen waits from the reference.
- Add one-time section/text reveals and 900ms clip/scale body-media reveals where actual content exists. Preserve hero eager/high-priority loading with no scroll clipping.
- Add the trailing View Details label only on genuine fine-pointer hover; keep ordinary links, keyboard focus and touch behavior intact.
- Keep current mobile pane entry-only feedback. Category filtering, batch/infinite loading and before/after comparison have no current UI counterpart and are deferred until those features are explicitly built; do not fabricate them merely to reproduce motion.
- Preserve decode-aware loading, stable media geometry and image-error handling; add explicit async decoding. Do not reproduce images missing their reveal on slow connections or a blank pending page.
- Coordinate intro, route, section, media and decode effects so the same properties do not receive stacked animations. No artificial navigation delay or new dependency; no Motion+.
- Fully support reduced motion, keyboard browsing, hidden panes, restored positions, missing APIs, delayed/failed images and rapid navigation. Later sections describe future options, not approved new features or TODO promises.

## Verified adoption in the current portfolio

The inventory above is preserved reference evidence. The following describes this portfolio's implementation and adaptations; it does not change the observations about ericsin.com. The adoption bullets above record the approved direction, while this mapping records the delivered behavior.

| Section | Implemented / adapted here | Deferred or deliberately not copied |
| --- | --- | --- |
| 1 — Introduction | Reused the session-only 700ms opacity/8px-focus sequence with .22/1/.36/1 easing and overlapping 50/100/250/310ms groups. Only initially visible identity, biography, CV and work content is claimed. Navigation, rules and the fixed mobile bar remain clear. Interruption retains the existing short settlement policy. | No replay on route returns, session reloads or pane changes. No animation of reference-only social controls. The existing local-time display is unchanged rather than importing reference footer choreography. |
| 2 — Homepage scroll | Project-summary title and copy reveal independently once: opacity, 10px rise and 6px focus, 650ms, approximately 10% visibility. Divider geometry is outside those targets. INFO/WORK/CV retains the incoming-only 220ms opacity feedback. | No categories, grid dimming, artificial batches or infinite loading. Thumbnails do not receive story-media clipping. |
| 3 — Pointer feedback | Actual homepage image links show an aria-hidden, noninteractive View Details label with 150ms visibility fade and a 10%-remaining-distance-per-frame follower. Tracking stops on leave, reading scroll, blur, focus/keyboard input, navigation, unmount, resizing and preference changes. Position is clamped inside the viewport. Card zoom was removed; static grayscale/brightness, restrained opacity, focus outlines and 120ms press/100ms release remain. | No native cursor replacement, keyboard-focus follower, coarse/touch follower or reduced-motion follower. Arrows retain short 180ms feedback. |
| 4 — Routes | Reused native outgoing content snapshots at 280ms with bounded 700ms incoming visible-target focus; native snapshots are noninteractive and stationary rails, rules and mobile controls are excluded. Wouter navigation, latest-destination cancellation, keyboard immediacy, native fallback and saved window/rail positions remain. Visible story text can join the existing route owner. The old whole-story entrance was removed. | No 280ms navigation timeout, second wrapper, second live tree, shared-image morph, root crossfade or global blur. Direct visits have no manufactured outgoing snapshot. |
| 5 — Heroes | Lead homepage image and project heroes remain eager/high priority, asynchronously decoded and dimensionally stable. Existing intro/route focus remains independent of image readiness. Heroes have no scroll clip/scale. | No videos or second hero entrance; no image-readiness navigation barrier. |
| 6 — Body storytelling | Sony text sections and text on the existing draft pages reveal once at approximately 8% visibility with an 80px inset: opacity, 10px rise, 6px focus, 650ms. Sony's actual inline image and its already-existing additional images use simultaneous bottom-up clipping and 1.06→1 scale over 900ms with .76/0/.24/1 easing. Tall targets use the available viewport budget; short viewports reduce the inset when necessary. | Draft image-placeholder boxes are not treated as media. No added imagery, comparison component, new content schema or invented multi-column text/media block. The reference's 900ms associated-text budget remains inapplicable until that matching block exists. |
| 7 — Loading | Shared decoding owns image readiness; eager/high and lazy/auto priorities and stable geometry are retained, with explicit decoding=async. Below-fold body media waits for both encounter and readiness before unmasking. Its readiness opacity does not add a second tween beneath clip/scale; slow loads affect only their own static surface. Failed media is immediately unmasked with the accessible error fallback. | No whole-page wait, shimmer, artificial timeout, new skeleton or layout shift. Late hero/thumbnail decoding never restarts intro/route focus. |
| 8–12 | All original evidence, timing tables, limitations and known defects remain available above as future reference. | Video behaviors, Archives/lightbox, search/chat, toast/prompt demos and legacy menus were not built in this motion change. A dedicated About page, if added separately, is outside this adoption mapping. |

### Accessibility and ownership

- Initially visible, already-passed, restored, fragment-targeted and focused content is not hidden. Hidden/mobile panes are classified only when they have layout; existing saved scroll positions are restored before selecting entrances.
- Text is classified in layout effects; image classification follows the parent restoration so restored body media cannot acquire a competing entrance. One-time observers stop after encounter or skip, with remaining event subscriptions removed at completion/unmount.
- Scroll presentation owns the text section or media wrapper. Existing intro/route presentation owns only initially visible focus targets. Readiness alone owns the image frame's opacity. Clip/scale never moves text/layout boxes or stationary rules.
- Reduced motion immediately removes blur, translation, clipping, scale, follower and stagger. Existing unstaggered 120ms opacity feedback remains where applicable. Mid-effect preference changes settle temporary effects; focus, fragments, keyboard reading and rapid scroll jumps make text available promptly.
- Missing IntersectionObserver leaves content visible; missing native view transitions keeps immediate navigation and the existing destination focus fallback. Observers, frames, animation attributes and snapshot styles are cleaned up; no permanent will-change promotion was added.

### Verification and limits

- Run `npm run check` and `npm run test:e2e -- --workers=4`.
- Browser regression coverage includes session intro/reload, rapid routes with and without native snapshots, restored window/rail positions, mobile pane switches at 1x/0.25x, hover lifecycle, once-only text/media encounters, adaptive tall-image triggers, cold/cached/delayed/failed images, focus/fragments and mid-effect reduced-motion changes.
- `tests/portfolio-reference-motion.spec.ts` records desktop (1280px) and mobile (390px) body-media playback at 1x and 0.25x, saving video and start/middle/end captures under ignored `test-results/`. On a fresh environment run `npx playwright install ffmpeg` to obtain Playwright's recording binary; this does not change application dependencies.
- Visual capture review found stable media boxes, column/divider alignment, fixed mobile controls and readable surrounding text during unmasking, without a compounded story-root entrance. Captured browser checks are Chromium desktop and mobile/touch emulation, not Safari, physical-phone approval or a frame-performance benchmark.
- Reference defects above remain reference defects: delayed navigation, incomplete reduced-motion support and load-independent media reveals were deliberately not copied.
