# AGENTS.md

## Commands (source of truth: `package.json`)
- `npm run dev` — start Vite dev server.
- `npm run build` — typecheck (`tsc -b`) then production build.
- `npm run lint` — run `oxlint`.
- `npm run preview` — preview the production build.

## Project facts
- **Frontend-only** restaurant site for "Munay Sazón" (Cusqueña food). Spanish content. No backend.
- Stack: Vite + React 19 + TypeScript (`strict`-style linting via `tsconfig.app.json`), Tailwind CSS v4 via `@tailwindcss/vite` (theme tokens in `src/index.css` `@theme`), `react-router-dom` v7, `framer-motion`, `react-hook-form` + `zod`, `react-helmet-async`.
- Routes (defined in `src/App.tsx`): `/` (Home), `/menu`, `/nosotros`, `/contacto`, `*` (404). Pages are lazy-loaded.
- Contact/reservation form (`src/components/forms/ContactForm.tsx`) is demo-only: validates with zod, saves submissions to `localStorage` key `munay-contact`, and offers WhatsApp confirmation (`wa.me` link built from `site.phoneClean`).

## Structure / conventions
- `src/data/site.ts` — single source for restaurant name, contact details, hours, socials, nav items, map embed. Update here, not in components.
- `src/data/dishes.ts` — menu data (categories, tags, prices, Unsplash image URLs). Home "destacados" are dishes with `featured: true`.
- `src/components/` grouped by area: `layout/` (Navbar/Footer/PageShell/ScrollToTop), `ui/` (Button/Container/SectionTitle/Badge), `home/`, `menu/`, `forms/`.
- Styling: Tailwind utility classes + theme tokens (`terracota`, `ocre`, `andino`, `crema`, `carbon`, `hueso`; `font-display` = Cormorant Garamond, `font-body` = Inter). Prefer existing tokens over ad-hoc colors.
- Images are external Unsplash URLs (no local image assets). Keep new image URLs centralized in `src/data/`.
- No test framework is configured. No CI. `node_modules/` is gitignored (no git repo initialized in this workspace).
