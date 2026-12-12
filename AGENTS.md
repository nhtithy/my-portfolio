# AGENTS.md

Single-page static portfolio (Naznin Hasan Tithy) — React 19 + Vite 8 + TypeScript + Tailwind CSS v4. No router, backend, tests, or CI.

## Commands

No lockfile is committed — use plain `npm install` (no `--frozen-lockfile`).

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server on port **3000**, host `0.0.0.0` |
| `npm run lint` | **Typecheck only** (`tsc --noEmit`) — there is no ESLint |
| `npm run build` | `vite build` only — does **not** typecheck, so run `lint` first |
| `npm run preview` | Preview the production build |
| `npm run clean` | Removes `dist` and a (nonexistent) `server.js` |

Verify changes with `npm run lint && npm run build` (both pass on a clean checkout after `npm install`).

## Where things live

- **Almost all content is data, not components:** `src/data/portfolioData.ts` — projects, services, skills, workflow, nav items, filters, social links, `CONTACT_EMAIL`, hero/about images. Edit copy/projects there instead of hunting through components.
- `src/App.tsx` is the only composition root: it orders the sections and holds the single piece of shared state, `selectedProject`, passed to `PortfolioSection` and `ProjectModal`. Everything else is presentational.
- `index.html` owns SEO/social meta, title, Google Fonts (Plus Jakarta Sans, Space Grotesk, Space Mono), and the Material Symbols stylesheet.
- `design/Naznin_Hasan_Tithy___Portfolio.html` is the original design mock (CDN Tailwind, not built). Treat it as reference only — implement changes in `src/`, never edit `design/`.

## Gotchas an agent would miss

- **Tailwind v4 is CSS-first:** theme tokens are defined in the `@theme` block in `src/index.css` — warm paper ramp (`bg`, `card`, `raised`, `ink`, `ink-2`, `ink-3`, `line`, `line-strong`), one ember accent (`accent`/`accent-hover`/`accent-light`), dark surface tokens (`dark`, `dark-text`, `dark-text-2`), fonts `font-display` (Bricolage Grotesque) / `font-body` (Public Sans), radii `rounded-tag`/`rounded-control`/`rounded-card`/`rounded-panel`. There is no `tailwind.config.js` — don't create one, and don't expect v3 syntax. Colour belongs in the portfolio images, not the chrome (unslop direction, see `DESIGN.md`).
- **Icons are lucide-react** (18px, stroke 1.5). Service icon names in the data file (e.g. `icon: 'layout-grid'`) are keys into the map in `ServicesSection.tsx` — adding a service means adding its lucide import there too.
- **Unused AI Studio template deps:** `@google/genai`, `express`, `dotenv`, `motion`, `tsx` are not imported anywhere; there is no server or API. `.env.example` (`GEMINI_API_KEY`, `APP_URL`) and `metadata.json` are AI Studio leftovers — the app runs locally with no env vars.
- **Always render images through `SafeImage`** (`src/components/SafeImage.tsx`), not raw `<img>`: it sets `referrerPolicy="no-referrer"` (required for the `lh3.googleusercontent.com` hotlinks) and shows a styled fallback on error. New images should go in `public/assets/aistudio/` and be referenced as `/assets/aistudio/<file>` instead of adding more fragile hotlinks. Set `imageFit: 'contain'` for posters/flyers so they aren't cropped (`'cover'` is the default).
- **Portfolio filters match exactly:** a project appears under a filter only if its `category === filter.id` **or** its `tags` include `filter.id` (`PORTFOLIO_FILTERS` in the data file). Keep the strings in sync.
- **Path alias `@` points at the repo root**, not `src/` (in both `vite.config.ts` and `tsconfig.json`), so `@/src/...` would be needed. Existing code uses relative imports — keep doing that.
- **Don't "clean up" `vite.config.ts`:** the `copy-unbundled-src-assets` plugin copies `src/assets/` into `dist/src/assets/` so root-relative `/src/assets/...` URLs resolve in production, and the `DISABLE_HMR` block (AI Studio) controls HMR/file-watching. (Known cosmetic warning: the config uses `__dirname`.)
- **Contact is a mailto CTA, not a form:** `ContactSection` has no backend or form — just email/résumé buttons and social text links. `SOCIAL_LINKS` are still placeholder root domains (`behance.net/`, etc.) — no real profile URLs exist in the source CVs yet.
- **Résumé PDF is generated, not hand-made:** `public/resume.pdf` comes from `cv/Naznin_Hasan_Tithy_CV.yaml` via RenderCV (`rendercv render cv/Naznin_Hasan_Tithy_CV.yaml -pdf ../public/resume.pdf`, theme `moderncv`). Edit the YAML and re-render; never edit the PDF. `STATS` and `JOURNEY_ENTRIES` in `portfolioData.ts` now hold real values from the CV docx files (Nimbus Project, GPAs, third-year Honours) — keep them in sync with the YAML.
