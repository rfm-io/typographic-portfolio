---
name: Portfolio reference direction
description: Design intent behind the portfolio's Cargo-inspired dark direction and cross-page layout.
---

Use the linked Cargo demo as inspiration for a dark, restrained editorial treatment and a balanced three-column home layout, not as content to copy. Keep the portfolio's own project stories and imagery. Inset the column header rules so they stop short of the vertical dividers rather than forming intersections. Keep horizontal inner spacing consistent across headers, content, and footers rather than mixing insets.

Keep case-study Previous/Next navigation at the bottom of the details rail on desktop, but after the story on mobile. Omit unavailable directions entirely at the first and last project. Keep its type size, divider spacing, and row height aligned with the copyright footer; Previous stays left and Next stays right even when alone.

**Why:** The user explicitly chose both the reference's dark styling and layout details after seeing that the current site already shared its basic structure. They disliked the far-left column shifting width between home and case studies, supplied a screenshot illustrating separated rules, and later called out the visual shift from mixed 16px and 32px inner spacing. Saved revisions also repeatedly reintroduced old light case-study styling while the shared palette stayed dark.

**How to apply:** When changing visual styles or column proportions, preserve the dark direction and verify that the left divider aligns across home and case-study routes at the same viewport. Keep a visible gap between horizontal header rules and column edges; align header text, work imagery, details, and footer to one inner gutter. After any visual edit or saved revision, run the case-study browser checks for both desktop and mobile; a clean build alone will not catch the light-on-light regression.

**Why (navigation placement):** The user asked for project navigation in the left detail column's footer and later for both footer controls to match in size and divider placement. On mobile that column stacks before the story, so keeping navigation after the story preserves reading order.

**How to apply (navigation):** When adding projects or changing responsive layout, verify the rail control remains reachable without scrolling through a long detail list on desktop, while mobile readers encounter it only after the story.

Keep motion understated and preserve the dark editorial design. Prefer scoped CSS for simple hover and entrance effects rather than changing animation dependencies just to add polish. Respect reduced-motion preferences.

Interaction polish should preserve the existing layout rather than redesigning it.

**Why (layout scope):** The user said, "I'm happy with the layout of the site and everything," and requested improvements to interactions, scrolling, and loading states.

**Why (motion):** The user asked to install and use the Motion AI Kit for restrained portfolio motion without unnecessary dependency changes, and declined switching to Design mode for that request.

**How to apply (motion):** Use the installed Motion guidance for animation work; reserve a library change for interactions that actually need it.

Presentation reveals should feel deliberate without making controls or navigation slower.

**Why (pacing):** The user found the existing content reveals too quick and requested a modest pacing adjustment, not a new animation system.

**How to apply (pacing):** Tune presentation timing independently of interaction feedback; preserve reveal triggers and short, movement-free reduced-motion behavior.

Use the biography-before-work grouped introduction for the first visit only, never replaying it on routes or mobile tabs. A separate bounded Eric Sin-inspired route fade-and-focus is approved. Keep navigation and dividers immediately clear.

**Why (first-visit entrance):** The user still found independent reveals rushed and approved an overlapping sequence. The initial subtle blur/stagger also felt too fast; they supplied https://www.ericsin.com/ as the motion/interactions reference.

**How to apply (first-visit entrance):** Use Eric Sin's more pronounced blur-to-focus and deliberate biography-before-work cadence as the motion reference, not as a layout or content reference. Animate only initially visible content, never wait for all images to load, and let reading or interaction end the decorative sequence. Returning to work should not replay it.

Route changes may use a separate quiet departure and incoming focus, not the biography-first sequence. Mobile tabs remain incoming-only short fades.

**Why (route presentation):** The user subsequently requested page transitions modeled on https://www.ericsin.com/ while preserving the existing layout and prompt controls.

**How to apply (route presentation):** Treat route presentation as a separate ownership path, replacing whole-story entrance rather than stacking it. Restore browsing positions before choosing visible targets; decoding remains the sole image-opacity owner.

Only real case-study body media gets the bottom-up mask and subtle zoom-out. Homepage project summaries use one-time text reveals; thumbnails keep local readiness feedback without scroll clipping.

**Why (scroll imagery):** The user approved adopting reference sections 1–7 only where actual portfolio content matches. The integration contract supersedes the earlier "most of the placeholder" trigger and limits body-media treatment to real story images, not homepage thumbnails or placeholder boxes.

**How to apply (scroll imagery):** Match the reference's coupled bottom-up mask and restrained zoom-out, gated by encounter and decoding. Use the story's 8% visibility with an 80px inset and the homepage's 10% text trigger, adapting the visibility budget for tall targets and short viewports. Keep presentation, image readiness and pointer feedback separate; never hide restored reading content or add absent UI merely to copy the reference. Reduced motion keeps content immediately available.

For mobile section switching, animate only the incoming pane and hide the outgoing pane immediately.

**Why (pane transitions):** Crossfading two full-height panes while both remain in the page layout can temporarily stack screens and shift the scroll position.

**How to apply (pane transitions):** Keep section visibility changes immediate; use a brief entry-only effect rather than delaying removal for an exit animation.

The dedicated About page may use Eric Sin's About composition as a structural reference, while retaining the portfolio's dark mono treatment and 25% profile rail.

**Why (About structure):** The user requested a dedicated About page inspired by that reference, without copying its identity, factual claims, or light theme. This is a scoped exception to using Eric only as a motion reference.

**How to apply (About structure):** Preserve portrait/profile beside biography/experience on desktop and portrait → biography → profile → experience on mobile. Treat placeholder biography and CV claims as unverified, not as facts to reuse.

Homepage thumbnail hover must preserve its resting image appearance; the pointer cursor and “View Details” follower are the intended clickability cues.

**Why (thumbnail feedback):** The user explicitly removed the hover-driven image opacity change because the existing cursor and label already provide enough feedback, and requested a light label with dark text.

**How to apply (thumbnail feedback):** Do not reintroduce hover changes to thumbnail opacity, brightness, filters, scale, or position. Keep image readiness, route presentation, and story-media reveals as separate behaviors.

Text links should share a color-only hover, without hover underlines, and a slightly slower but brief transition.

**Why (link consistency):** The user preferred no underline and asked to make the color transition more considered without taking too long.

**How to apply (link consistency):** Keep this consistent across home, About, case-study navigation, and footer links. Preserve visible keyboard focus, prompt press feedback, unchanged image thumbnails, and the active mobile section indicator.