# MNTN Design System & Parallax Specification

## Colors (`src/styles/tokens.css`)
- Page background (`--color-background`): `#0b1d26`
- Body outer backdrop (`--color-body-backdrop`): `rgba(3, 18, 26, 0.8)`
- Primary text (`--color-text`): `#ffffff`
- Warm gold accent (`--color-accent`): `#fbd784`
- Oversized section numbers: `#ffffff` at `opacity: 0.1` (composited over `#0b1d26` yields `#24343c`)

## Typography (`src/styles/fonts.css`)
- Display (`--font-display`): `'Serif Display'` (`ChronicleDisplay-Semi` 600; H1 `75px / 120%` with `text-transform: capitalize`, H2 `64px / 110%`)
- Body / UI (`--font-body`): `'Sans Serif'` (`Gilroy-Medium` 500 at `16px / 32px`, `Gilroy-Bold` 700 for nav/links/numbers/footer headings, `Gilroy-ExtraBold` 800 for `14px` eyebrows with `6px` tracking)

## Parallax Engine (`src/animations/heroParallax.ts`)
Extracted directly from `Webflow.require('ix2').init(...)` in `research/reference/js/webflow.js` and verified at `scrollY = 0..3000`:
- Scroll window: `0%` to `20%` of `document.documentElement.scrollHeight - window.innerHeight` (`0px` to `707.2px` at `1440x900`).
- `.hg` (Sky): `translate3d(0, 0%, 0)` -> `translate3d(0, -60%, 0)` (`-680.85px` at 1440px).
- `.mg` (Mountains): `translate3d(0, 0%, 0)` -> `translate3d(0, -30%, 0)` (`-320.22px` at 1440px).
- `.vg` (Foreground + Hiker): `translate3d(0, 0%, 0)` -> `translate3d(0, -10%, 0)` (`-157.8px` at 1440px).
- `.content-wrapper.hero`: `translate3d(0, 0%, 0)` -> `translate3d(0, -60%, 0)`, `opacity: 1 -> 0`.
- `prefers-reduced-motion: reduce`: disables transforms and keeps hero content at `opacity: 1`.
