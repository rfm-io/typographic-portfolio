# Typographic Portfolio

Static React portfolio (Vite + React 19 + Tailwind v4 + wouter + framer-motion). Originally scaffolded in Replit; now a pure static site hosted on Cloudflare Workers (static assets).

## Commands
- `nvm use` — Node 22 (wrangler needs >= 22)
- `npm run dev` — Vite dev server on http://127.0.0.1:5173
- `npm run build` — outputs to `dist/public`
- `npm run check` — TypeScript
- `npm run test:e2e` — Playwright (starts dev server itself)
- `npm run deploy` — build + `wrangler deploy`

## Layout
- `client/` — the app (Vite root). Pages in `client/src/pages`, content in `client/src/data/portfolio-projects.ts`.
- `wrangler.jsonc` — Cloudflare config; SPA fallback so deep links like `/project/:id` work.
- `server/`, `shared/`, `drizzle.config.ts` — unused Replit template leftovers (no backend is deployed).
- `.agents/` — Replit agent skills/notes; reference only.
