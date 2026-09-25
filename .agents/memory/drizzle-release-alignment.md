---
name: Drizzle release alignment
description: Compatibility constraint for secure Drizzle upgrades and schema validation.
---

Keep Drizzle Kit and Drizzle ORM on matching release channels. Until `drizzle-zod` accepts the matching ORM prerelease, define the small insert validator directly with Zod rather than mixing stable and prerelease Drizzle packages.

**Why:** Stable Drizzle Kit retained an abandoned loader pinned to a vulnerable esbuild release, while the secure Kit release candidate failed at startup with stable ORM because it expected a newer internal export. npm also correctly rejected stable `drizzle-zod` against the prerelease ORM.

**How to apply:** Upgrade Kit and ORM together, verify the CLI starts, then run type-check and production build. Before reintroducing `drizzle-zod`, confirm its peer range explicitly accepts the selected ORM release.