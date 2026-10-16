---
name: Portfolio reference direction
description: Design intent behind the portfolio's Cargo-inspired dark direction and cross-page layout.
---

Use the linked Cargo demo as inspiration for a dark, restrained editorial treatment and a balanced three-column home layout, not as content to copy. Keep the portfolio's own project stories and imagery. Inset the column header rules so they stop short of the vertical dividers rather than forming intersections. Keep horizontal inner spacing consistent across headers, content, and footers rather than mixing insets.

Case-study sidebars and breadcrumbs show the project title without generic “Case study” labels.

**Why (case-study labels):** The user requested removing both the numbered sidebar label and the breadcrumb prefix across case studies.

**How to apply (case-study labels):** Keep the project name and Portfolio link; don't reintroduce a generic case-study prefix on desktop or mobile.

Keep case-study Previous/Next navigation after the story on mobile only; omit it from the desktop details rail. Omit unavailable directions at the first and last project.

**Why:** The user explicitly chose both the reference's dark styling and layout details after seeing that the current site already shared its basic structure. They disliked the far-left column shifting width between home and case studies, supplied a screenshot illustrating separated rules, and later called out the visual shift from mixed 16px and 32px inner spacing. Saved revisions also repeatedly reintroduced old light case-study styling while the shared palette stayed dark.

**How to apply:** When changing visual styles or column proportions, preserve the dark direction and verify that the left divider aligns across home and case-study routes at the same viewport. Keep a visible gap between horizontal header rules and column edges; align header text, work imagery, details, and footer to one inner gutter. After any visual edit or saved revision, run the case-study browser checks for both desktop and mobile; a clean build alone will not catch the light-on-light regression.

**Why (navigation placement):** The user asked to remove the desktop details-rail controls while keeping the separate mobile controls after the story.

**How to apply (navigation):** Keep Previous on the left and Next on the right on mobile; verify neither appears in the desktop details rail.

Keep motion understated and preserve the dark editorial design. Prefer scoped CSS for simple hover and entrance effects rather than changing animation dependencies just to add polish. Respect reduced-motion preferences.

Interaction polish should preserve the existing layout rather than redesigning it.

**Why (layout scope):** The user said, "I'm happy with the layout of the site and everything," and requested improvements to interactions, scrolling, and loading states.

**Why (motion):** The user asked to install and use the Motion AI Kit for restrained portfolio motion without unnecessary dependency changes, and declined switching to Design mode for that request.

**How to apply (motion):** Use the installed Motion guidance for animation work; reserve a library change for interactions that actually need it.

Portfolio motion is viewport-led, not route-entry-led. Content already visible on first load, route arrival, or mobile-tab selection should appear in place; reserve entrance motion for content below the viewport until it is approached.

**Why:** The user said visible content should appear immediately while below-fold content should have motion, then rejected blur and text-settle page transitions.

**How to apply:** Keep route and tab changes immediate. Reuse the existing viewport-triggered text and image reveals only for offscreen content; preserve keyboard access, reduced-motion behavior, and restored reading positions.

Below-fold text and images may use the existing scroll reveal; image reveal is a crop and slight scale settle, never a separate opacity fade.

**Why:** The user wants offscreen content to have motion but found image loading and transition flashes jarring.

**How to apply:** Classify targets after layout and position restoration. Visible content skips the reveal; offscreen content reveals on approach. Keep loading containers transparent and never hide already-decoded pixels.

Mobile section changes are immediate. When a selected pane becomes visible, only content within it that remains below the viewport may animate later as it enters view.

**Why:** The user wants in-view content to load directly and offscreen content to reveal as it is encountered.

**How to apply:** Do not add a pane entrance or exit fade. Preserve the active section indicator and its scroll position.

The dedicated About page and its navigation are removed for now; do not restore them unless the user asks.

**Why (page scope):** The user decided the About page is unnecessary for now.

**How to apply (page scope):** Keep Home and case-study navigation free of About links. Redirect old direct `/about` visits to Home so stale previews and bookmarks still show the portfolio.

Homepage thumbnail hover must preserve its resting image appearance; the pointer cursor and “View Details” follower are the intended clickability cues.

**Why (thumbnail feedback):** The user explicitly removed the hover-driven image opacity change because the existing cursor and label already provide enough feedback, and requested a light label with dark text.

**How to apply (thumbnail feedback):** Do not reintroduce hover changes to thumbnail opacity, brightness, filters, scale, or position. Keep image readiness, route presentation, and story-media reveals as separate behaviors.

Loading image containers should stay transparent, without an opacity fade when decoding completes.

**Why (loading backgrounds):** The user found colored blocks and late image fades jarring, especially during route changes.

**How to apply (loading backgrounds):** Reserve space without a contrasting background. Show decoded pixels as soon as available; offscreen media may still use its viewport-triggered crop and scale reveal.

Each homepage project teaser is one link spanning its thumbnail, title, and summary. Keep the link's accessible name concise, expose the summary as its description, and keep the custom pointer follower on the thumbnail only.

**Why:** The user chose to make the entire project teaser clickable after reviewing the interaction trade-offs.

**How to apply:** Avoid nested links, preserve the no-underline color hover and visible keyboard focus, and do not let the pointer follower obscure the summary text.

Text links should share a color-only hover, without hover underlines, and a slightly slower but brief transition.

**Why (link consistency):** The user preferred no underline and asked to make the color transition more considered without taking too long.

**How to apply (link consistency):** Keep this consistent across home, About, case-study navigation, and footer links. Preserve visible keyboard focus, prompt press feedback, unchanged image thumbnails, and the active mobile section indicator.