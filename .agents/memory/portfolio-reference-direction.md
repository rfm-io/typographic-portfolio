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

Use a restrained blur-to-focus and grouped stagger for the first visit only, not as a recurring route or mobile-tab transition. Keep the navigation and dividers immediately clear.

**Why (first-visit entrance):** The user still found independent reveals rushed and approved an overlapping sequence. The initial subtle blur/stagger also felt too fast; they supplied https://www.ericsin.com/ as the motion/interactions reference.

**How to apply (first-visit entrance):** Use Eric Sin's more pronounced blur-to-focus and deliberate biography-before-work cadence as the motion reference, not as a layout or content reference. Animate only initially visible content, never wait for all images to load, and let reading or interaction end the decorative sequence. Returning to work should not replay it.

For mobile section switching, animate only the incoming pane and hide the outgoing pane immediately.

**Why (pane transitions):** Crossfading two full-height panes while both remain in the page layout can temporarily stack screens and shift the scroll position.

**How to apply (pane transitions):** Keep section visibility changes immediate; use a brief entry-only effect rather than delaying removal for an exit animation.