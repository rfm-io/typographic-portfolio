## Motion inventory: ericsin.com

I used the installed **Motion skill’s guidance**, inspected the live site’s CSS and JavaScript, and checked the homepage, About, Archives, menu, and case-study behavior in a browser—including a mobile viewport and reduced-motion mode. I also checked the content definitions for all 13 case studies.

**No Motion+ used. No changes made to your portfolio.**

This inventories the site’s interface motion. It doesn’t break down every animation *inside* its project videos, and mobile checks were browser emulation, not physical-device testing.

## 1. Homepage entrance / “hero”

The homepage doesn’t have a separate cinematic hero. Its introduction and project grid form an **overlapping blur-to-focus entrance**.

The shared effect is:

- Opacity: **0 → 1**
- Blur: **8px → 0**
- Duration: **700ms**
- Easing: `cubic-bezier(.22, 1, .36, 1)`—a quick start with a gradual settle
- No sliding or scaling in this entrance

| Element | Trigger | Delay |
|---|---|---:|
| Desktop navigation | Navigation mounts | 50ms |
| Main biography | Homepage mounts | 100ms |
| Supporting biography | Homepage mounts | 125ms |
| Social links, as a group | Homepage mounts | 150ms |
| Mobile category tabs, where displayed | Homepage mounts | 200ms |
| First project row | Cards mount | 250ms |
| Second project row | Cards mount | 310ms |
| Third project row | Cards mount | 370ms |
| Fourth project row | Cards mount | 430ms |
| Local time, location, version and copyright group | Homepage mounts | 300ms |

**Important:** these overlap. The biography does not finish before the projects begin.

Project data arrives asynchronously, so card delays run from when those cards mount—not necessarily from the initial page request.

### Does it replay?

Yes, the homepage entrance is tied to mounting. Returning from another route can replay it; this is **not a session-wide, first-visit-only intro**.

Completed card animations have their animation classes removed, so they do not repeatedly animate just because you scroll around.

---

## 2. Homepage scrolling and filtering

### Additional project cards

There are two separate mechanisms:

| Behavior | When it happens | Motion |
|---|---|---|
| More cards are mounted | A sentinel approaches within **600px** of the viewport | Initially 8 cards, then batches of 4 |
| Newly encountered cards reveal | Approximately **10%** of the card intersects the viewport | Opacity 0 → 1, **10px upward movement**, blur **6px → 0**, over **650ms** |

The scroll reveal happens once per observed element, then observation stops.

This is **scroll-triggered**, not scroll-scrubbed: scrolling starts an animation, but doesn’t control its frame-by-frame progress.

### All / Brand / Product filtering

- The grid briefly dims toward **30% opacity**.
- Opacity transitions take **150ms**.
- The temporary dimmed state is removed after **200ms**.
- The filtered content changes without an animated masonry rearrangement.

There is **no sliding tab underline or spring-based card reordering** in the current navigation.

---

## 3. Hover and pointer motion

### “View Details” cursor label

Hovering project cards or archive items activates a floating label.

- Label fades in/out over **150ms**.
- It follows the pointer using a `requestAnimationFrame` loop.
- Each frame moves it **10% of the remaining distance** toward the pointer.
- The result is a trailing, smoothed cursor follower—not a fixed-duration tween.
- The loop stops when the hover state ends.

### Other hover feedback

| Element | Feedback |
|---|---|
| Social links | Color transition, **150ms** |
| Category navigation | Opacity transition, **150ms** |
| Menu button | Opacity transition, **150ms** |
| Case-study “Index” navigation link | Opacity transition, **150ms** |
| Netflix chip in the biography | Background transition, **150ms** |
| Chat suggestions and related controls | Small background/opacity transitions, typically **150ms** |

**Project cards themselves do not use the usual hover zoom, tilt, or lift.** Most hover feedback comes from the cursor label.

---

## 4. Page transitions

The active route transition is a **fade-out followed by a route replacement**, not a shared-image morph.

### Sequence

1. You click an internal route.
2. The existing page content fades toward opacity 0 over **280ms**, using `ease`.
3. After **280ms**, the route content is replaced.
4. Scroll position resets to the top.
5. The new page runs its own element entrance effects.

The route-content wrapper is keyed by pathname, so I would **not describe this as a guaranteed symmetrical 280ms fade-out / 280ms fade-in**. Much of the incoming presentation comes from the new page’s own reveals.

### What stays in place?

The navigation sits outside the fading page-content wrapper. It remains mounted during internal navigation.

### Background changes

There are **600ms background-color transitions** on the document/body/app styling. However, the current case-study callback inspected resets the theme rather than applying the supplied project theme.

So: **the transition styling exists, but don’t assume every case study currently produces its own animated background-color change.**

### Not active

The stylesheet contains native View Transition fade definitions, but the active route flow inspected does not call `startViewTransition`.

There is no verified card-thumbnail-to-case-study-hero shared-element transition.

---

## 5. Case-study heroes

This is an important distinction from the images further down the page.

### Hero images

- Requested with **`loading="eager"`**
- Marked **high fetch priority**
- Use **asynchronous decoding**
- Are **not wrapped in the clip-reveal effect**
- Do not get the body-image scale-down animation

The hero is therefore intended to appear promptly, rather than waiting for a decorative scroll reveal.

### Hero videos

The shared renderer supports:

- Autoplay
- Muted playback
- Looping
- Inline playback
- **`preload="auto"`** for hero media
- A poster image where a matching fallback exists

Actual playback remains subject to browser policy and media readiness.

### Case-study text entrance

The visible desktop role/scope/industry rail uses the **700ms blur-to-focus** entrance with a **100ms delay**.

Older breadcrumb/headline entrance definitions remain in the code, but the current design hides that header. They should not be counted as visible hero motion.

---

## 6. Case-study body reveals

All 13 case studies use a shared block renderer.

Their sections are observed with:

- **8% intersection threshold**
- **`rootMargin: "-80px 0px"`**
- One-time activation per section

That inset means the trigger region is smaller than the viewport.

### Text and overview sections

- Opacity **0 → 1**
- Vertical position **10px → 0**
- Blur **6px → 0**
- Duration **650ms**
- Easing `cubic-bezier(.22, 1, .36, 1)`

### Images and videos below the hero

These use two simultaneous effects:

| Effect | What changes | Duration |
|---|---|---:|
| **Bottom-to-top clip reveal** | Visible region opens from the bottom edge to the full image | 900ms |
| **Scale-down settle** | Media scales **1.06 → 1** | 900ms |

Both use `cubic-bezier(.76, 0, .24, 1)`.

This produces the effect of an image being uncovered while its contents settle slightly into place.

### Two-column blocks

- Media uses the same clip + scale combination.
- Associated text uses the upward blur/fade entrance, extended to **900ms**.
- Multiple assets in a block generally reveal together; I did not find a separate per-image stagger within those blocks.

### Before/after comparison

The [You.com case study](https://www.ericsin.com/work/You) includes a draggable comparison.

- A range control moves the dividing handle.
- The image split follows the control value directly.
- This is **user-controlled movement**, not an autonomous entrance animation.
- Its caption uses the case-study text reveal.

---

## 7. How and when images load

**Image loading and image animation are separate systems on this site.**

| Image type | Loading behavior | Visual reveal |
|---|---|---|
| Homepage project thumbnails | Native lazy loading, async decoding | Card entrance or scroll reveal |
| Case-study hero | Eager loading, high priority, async decoding | No clip reveal |
| Case-study body images | Native lazy loading, async decoding | Viewport-triggered clip + scale |
| About portrait | Default browser loading | Portrait wrapper blurs into focus |
| Archive thumbnails | Native lazy loading, async decoding; dimensions supplied when available | Staggered blur/fade |
| Expanded archive image | Normal image loading when the overlay mounts | Overlay/artwork opacity transitions |
| Before/after images | Ordinary images in the comparison component | Direct manipulation of the split |

### What “lazy” means here

The browser chooses when to fetch lazy images based on proximity and its own heuristics. It can request an image **before it becomes visible**.

That fetch threshold is not the same as the JavaScript reveal threshold.

### Does the reveal wait until the image loads?

**No load-gated reveal was found in the shared image renderer.**

The reveal starts because the section enters the viewport—not because the image fires `load` or finishes decoding.

Consequently, on a slow connection:

1. A section can start revealing.
2. Its image may still be downloading.
3. The image can appear after some or all of the reveal has finished.

The blur you see is a **presentation effect**, not a low-resolution placeholder sharpening into a full-resolution image.

### Loading states

I did not find a shared skeleton, progress indicator, or blurred thumbnail placeholder for these images.

Case studies also fetch their layout and asset list before rendering their content. While that data is pending, the renderer returns no page content rather than displaying a loading skeleton.

---

## 8. Video motion and loading

### Homepage thumbnails

Video thumbnails are configured to:

- Autoplay
- Loop
- Stay muted
- Play inline
- Use a corresponding `.jpg` poster URL

There is no explicit visibility-based play/pause controller in that card renderer.

### Case-study body videos

- Autoplay, muted, looping, inline
- **Metadata preload** for non-hero video
- Matching still image used as a poster when available
- Same **900ms clip + scale reveal** as body images

I observed offscreen case-study videos paused in the browser despite their autoplay configuration. The code’s request to autoplay is not a guarantee that every browser plays every video immediately.

### Archive videos

There is a size-based rule:

- **Up to 2MB:** autoplay enabled; preload set to `auto`
- **Above 2MB:** autoplay disabled; preload set to `metadata`
- Opening one in the archive overlay enables autoplay and native playback controls

---

## 9. About page

The current visible About layout reuses the **700ms blur-to-focus** effect.

| Element | Delay |
|---|---:|
| “About” eyebrow | 50ms |
| Portrait | 100ms |
| Biography paragraphs | 100ms, 150ms, 200ms |
| Education / years active / skills | 50ms, 100ms, 150ms |
| Career timeline | Starts at 250ms, increments by 60ms per row |

These are **mount-time animations**, not individual viewport-triggered reveals. Lower content may finish its entrance before you scroll to it.

The active layout uses the same basic approach in the mobile viewport checked.

There are older expandable experience-card styles in the bundle, but they are not the visible interaction in the current About layout.

---

## 10. Archives and lightbox

### Archive grid entrance

- Each item uses the **700ms blur/fade**.
- Delay starts at **250ms**.
- Each row adds **60ms**.
- Adjacent columns have approximately **39ms** additional offset.

This is a mount-time stagger across the archive grid, not a scroll-triggered sequence for every item.

### Opening an item

- Background overlay fades in over **350ms**.
- Background has a **40px backdrop blur**.
- Artwork fades in over **200ms**, after a **200ms delay**.
- Page scrolling is locked, preserving the previous scroll position.

The blur itself is fixed; the overlay’s opacity animates.

### Closing / changing items

- Closing reverses the opacity state.
- Overlay removal waits **350ms**.
- The underlying scroll position is restored.
- Left/right keyboard navigation replaces the artwork; I did not find a separate directional slide transition between items.

---

## 11. Menu / search / chat

The current **Menu** opens a command/search dialog—not the older sliding dropdown.

### Dialog entrance

- Overlay: **180ms opacity fade**
- Dialog: **180ms opacity fade**
- Easing: `ease`
- Background backdrop blur: **8px**, fixed rather than animated

I did not find a matching custom exit animation in its current styling.

### Search interactions

- Keyboard selection can scroll the selected result into view.
- Switching between search and chat changes the content without a verified slide or spring morph.

### Chat response presentation

Source inspection shows:

- Responses are displayed incrementally, approximately **one character every 12ms**.
- Multiple response chunks have a **420ms pause** between them.
- New conversation turns can trigger smooth scrolling.
- Opening chat uses an immediate scroll adjustment.

I did not submit a chat message or contact form, so this response behavior is **source-verified, not exercised against the live backend**.

---

## 12. Demo and legacy motion—not normal page behavior

These exist, but should not be confused with the main portfolio.

### [Toast demo](https://www.ericsin.com/toast-demo)

- Front toast: opacity fade + **6px rise**, **250ms**
- Background stack card: **4px rise** + scale **0.98 → 1**, **250ms**
- Hover: background/shadow transitions, **200ms**
- Previous/next glyphs: opacity crossfade, **150ms**

### [Archived prompt demo](https://www.ericsin.com/prompt-demo)

Contains the older floating/docked panel system:

- Floating entrance: fade + **8px rise**, scale **0.98 → 1**, **260ms**
- Docked entrance: fade + **16px horizontal movement**, **260ms**
- Size, radius and shadow transitions: typically **260ms**
- Morphing position/size transitions: **240ms**
- Closing morph: **275ms**, with delayed opacity change
- Inner content: opacity + **4px blur-to-focus**, **200ms**, after **80ms**
- Message entrance: fade + **4px rise**, **200ms**
- Resizing disables transitions while active

The bundle also retains an older menu-icon rotation, clipped dropdown reveal, and expanding circular chat-button hover fill. Those are not the menu interaction currently visible on the main site.

---

## Review findings

### What works well
- A consistent motion language: **blur/fade for introduction, clip/scale for project storytelling**.
- Small movement distances keep the interface restrained.
- Navigation remains available during route transitions.
- Image loading does not block the entire entrance sequence.

### What I would not copy unchanged
1. **Reduced-motion handling is incomplete.** I verified that case-study rise, clip and scale animations still run with reduced motion enabled, even though the homepage blur entrances are disabled.
2. **Reveals aren’t synchronized with media readiness.** Slow images can miss their own reveal.
3. **About and Archives animate offscreen content on mount.** Those animations can finish before the visitor reaches the content.
4. **Every internal navigation waits 280ms before replacing the page.** That adds a fixed delay to navigation.
5. **Blur and clip-path are more rendering-intensive than opacity and transforms alone.** Their smoothness should be checked on actual phones; this review was not a performance benchmark.

**The defining combination is: overlapping blur-to-focus entrances, a 280ms outgoing page fade, scroll-triggered 900ms image unmasking with a 6% scale settle, and a trailing “View Details” pointer label.**