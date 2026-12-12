# Design system

Direction (from the unslop pass on the HTML prototype): a print-shop poster wall.
Colour lives in the portfolio images; the chrome around them stays quiet.

## Tokens (`src/index.css` `@theme`)

- **Warm paper ramp:** `bg` #f7f4ee · `card` #fdfbf7 · `raised` #efe9df
- **Text:** `ink` #1f1b16 (primary) · `ink-2` #5e554a (secondary) · `ink-3` #6f675a (muted/meta)
- **Lines:** `line` #e6e0d3 · `line-strong` #cfc8b8 (hairlines, no heavy borders outside print frames)
- **Accent (one):** ember `accent` #b23a12 — primary buttons, active selection, the name sticker, links that act. `accent-hover` #9a3210, `accent-light` #ff8a66 (on dark surfaces only)
- **Dark surface:** `dark` #12110f with `dark-text` #efe9de / `dark-text-2` #aaa398 (contact + footer)
- **Type:** Bricolage Grotesque (`font-display`, 500–600, sentence case — hierarchy by size, not weight) + Public Sans (`font-body`)
- **Radii:** `rounded-tag` 8px · `rounded-control` 10px · `rounded-card` 16px · `rounded-panel` 20px (nested: inner = outer − padding)
- **Icons:** lucide-react, 18px, stroke 1.5, secondary text colour

## Logo

Crop-mark monogram (`src/components/Logo.tsx`, favicon in `public/favicon.svg`):
NT in ink inside four ember print crop-mark corners, paired with the name wordmark.
Same print-shop language as the signature detail below.

## Signature detail

Printed-sheet frames: 2px ink border, white padding, slight rotation, captioned
(`HeroSection` print stack, About portrait). Used only where real printed work appears.

## Rules worth keeping

- Sentence case everywhere; no uppercase tracked labels, no gradient text/glows.
- Hover = colour/border step; press = tiny scale-down. One easing curve.
- Numbers/stats use tabular figures. No unverified claims — placeholders are marked TODO in `portfolioData.ts`.
