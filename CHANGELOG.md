# Changelog

## 0.2.0

Tokens for the store and grading redesign (Phase B1). Colour from Ade's decision of 15 December 2026 (R2, the warm KULT v2 base the brand hub chose on 8 December 2026); type, sizes and motion from the store and grading direction approved the same day. The shared shell ships with grading R5 on Tuesday 19 January 2027. Products on v0.1.4 keep it until they move their pin.

- One token source, `src/tokens.ts`, written out three ways by the build: `tokens.css`, a Tailwind 4 theme (`theme.css`, an `@theme inline` block) and a Nuxt UI 4 theme (`nuxt-ui.css` plus `nuxtUiAppConfig` for `app.config.ts`), the staff look for back offices (SB-4). A test fails if a committed file differs from the source.
- New colour tokens: paper, card, bone, ink, ink-quiet, action, action-press, signal, line, field-border, good, wait. New type, size and motion tokens, and the reduced-motion values, are listed in the README.
- Retired colours (in `RETIRED_COLOURS`, written here without # so the kit's own sweep passes): the reds `EE2F42`, `C81E2F`, `C81E30`, `B0182A`, `A81828`, `9E1624` and the greys `6E6E76`, `999999`. `tests/retired-colours.test.ts` sweeps every tracked file, `dist/` included. `scripts/check-retired-colours.mjs` is the same check as one file for product repos to copy, and is attached to the release with `theme.css` and `nuxt-ui.css`.
- `contrastPairs` lists every text, icon and border pair of the direction doc; the tests hold text to 4.5:1 and icons and borders to 3:1.
- Values the direction doc did not give, settled by the main session on 15 December 2026 and marked "decided by" in `tokens.css`: spacing 4 to 64 px (Q-HK-2), layers 10 to 50 (Q-HK-3), the reveal curve (Q-HK-4), the kit's own action red and warm neutral 50 to 950 scales, used by Nuxt UI for primary and neutral (Q-HK-5), ink for errors and failed states in Nuxt UI (Q-HK-6), white cards on paper pages with a 4 px radius in back offices (Q-HK-7), and component classes moving in the shell build (Q-HK-10).
- Pressed action red `#A11A2A` (Q-HK-1): Ade, 15 December 2026, shell board approval. The desktop type scale (Q-HK-8): 40/46 display to 13/18 caption, weights 600, 400 and 500, from the approved 1440 boards (main session, 15 December 2026). No value in v0.2 is PROVISIONAL.
- Footer strip bone band (Q-HK-9): Ade, 15 December 2026, "Bone, store and grading". `band="bone"` on the strip (`band` option in `renderFooterStripHTML` and the React `FooterStrip`), or `data-k-strip-band="bone"` on any ancestor, puts the strip on bone `#EDE9DE` with ink `#151716` text (14.9:1, so body sizes would pass there). Store and grading use it; signal red stays the default for every other product.
- Kultura Grading joins the ecosystem list (`ecosystem.json`, key `grading`) right after Kultura Store, linking to `https://grade.kioskultura.com` for now (Ade, 15 December 2026, board Q5). The link moves to `https://kioskultura.com/grading` when grading's pages move there.

- Development only: `pnpm.overrides` lift cross-spawn to 7.1.2 and ws to 8.23.2, which clears the critical and high audit advisories (cross-spawn command and argument injection on Windows, ws memory exhaustion) that failed CI. Neither ships in the package.

What changes for current users when they move their pin from v0.1.4:

- Every v0.1 token name and product preset is kept, but the colour names now carry v0.2 values: `--k-red-500` is signal red `#ED3341`, `--k-red-700` action red `#C21F32`, `--k-red-800` action-press `#A11A2A`, `--k-ink` `#151716`, `--k-paper` `#F7F4F0` (no longer white: use `--k-card` for white), `--k-surface` bone `#EDE9DE`, `--k-line` `#D6D1C4`, `--k-muted` quiet ink `#5F5E5A`, `--k-amber-text` wait `#9A5B00`, `--k-green` good `#1F7A4D`. The same holds for the JS `tokens` object, the Tailwind 3 preset and the vendored `kultura-house-kit.css`.
- The kultura, kult and kios presets set `--k-accent` to signal red; red buttons fill with action red. The footer strip band is signal red unless a product opts in to the bone band. The strip lists nine products, with Kultura Grading after Kultura Store; products on v0.1.4 keep the eight-product list until they upgrade. FanCon, FloorPass, Gelar and FanGir presets are unchanged.
- `--k-amber-text` follows R2 to wait `#9A5B00`. The AAA warning text `#6B4500` from UD-03 (GL-FINAL-07, open PR #27) is kept under its own name, `--k-warning-text-aaa`, because Gelar and Loyalty use it (7.8:1 on amber tint, 7.7:1 on paper). Products that want AAA warning text use that token.
- `legacyColourMap` now maps every retired colour to its v0.2 token name.
- TypeScript: `tokens` is now `Record<TokenName, string>`; its values are no longer literal types.
- Nuxt UI back offices are light only: set `ui: { colorMode: false }` in `nuxt.config.ts`.
- The Tailwind 3 preset (`@kultura/house-kit/tailwind`) still works and gains the v0.2 colours. Tailwind 4 users import `theme.css` instead.
- Not changed in this release: the type classes (`.k-display` to `.k-label`), button heights, the card viewer's default tilt of 8 degrees (the doc says 6, now `--k-tilt-max`) and the v0.1 motion tokens. They move with the shared shell (Q-HK-10).

## 0.1.4

- House rule, in the README "Do not" list: no arrow glyphs on any Kultura site; a link that leaves a site says where it goes in words (Ade, D10, 19 November 2026, FanCon web decisions of that date). A chevron used as an arrow counts; a small triangle, which marks a control that opens or sorts, does not.
- No file in the kit carried an arrow glyph, so the footer strip, the examples and `dist/` are unchanged from 0.1.3. `tests/no-arrows.test.ts` now sweeps every tracked text file, `dist/` included, and fails if one comes back as a character, an entity, an escape, or a class, id or icon component named after an arrow. It cannot see an arrow drawn as an unnamed SVG path or inside an image.
- README: FanCon is off the kit's type and buttons (Ade, 19 November 2026). It uses only the footer strip and the motion and performance rules, as FanHub does. The `fancon` preset stays for now; its removal is planned for a January 2027 release, after fancon.id's redesign is live.
- Products pick the rule up at their next kit update. kultura.co.id removes the arrow from the FanCon 26 link in its top bar with its release of Tuesday 5 January 2027.

## 0.1.3

- Footer strip: the FanCon link goes to `https://fancon.id`, FanCon's domain from 9 November 2026 (FanCon web decisions 9 Nov 2026, #2). `fancon.co.id` keeps a permanent redirect to it. Merge only once `fancon.id` answers.

## 0.1.2

- Lighthouse check: the Vercel bypass secret is no longer sent as a header. Lighthouse added that header to every request, so the secret reached third-party hosts such as image CDNs. Before each run the script now opens Vercel's bypass link on the preview host in a throwaway tab, which sets a cookie for that host only, then measures the clean URL. Error text has the secret redacted. The workflow passes it as `LH_VERCEL_BYPASS`.
- Footer strip: the store link reads "Kultura Store", the current name ("Kios Kultura" is retired). The link is unchanged.
- README and workflow header: callers pin the kit workflow to a commit, pass only the bypass secret, and measure `/en` and `/id`.

## 0.1.1

- Red buttons fill with red-700 at every size; red-500 with white text was 4.1:1. The accent variant takes each preset's text-safe pair at every size.
- Footer strip: links and the entity line are 19 px bold, so all its white-on-red-500 text is large (AA at 3:1).
- Footer strip: `--k-strip-max` and `--k-strip-pad` let a site match its own container.
- Lighthouse workflow checks out the v0.1.1 script by default.

## 0.1.0

First release.

- Tokens (`tokens.css`) with the v0.1 values and product accent presets: kultura, kult, kios, fancon, floorpass, gelar, fangir. FanHub sets none.
- `base.css`: type scale, buttons (3 sizes, 5 variants, pill and console), focus ring, motion rules, footer strip, card viewer.
- `footer.css` and `motion.css` for products that keep their own tokens.
- `<k-card-viewer>` (card and slab, pointer and phone tilt, holo and foil sheen, flip) and `<k-footer-strip>` custom elements.
- React wrappers: `CardViewer`, `FooterStrip`, `Button`. Tailwind preset. `ecosystem.json`.
- Lighthouse mobile check script and reusable workflow.
- Vendored `kultura-house-kit.css` and `kultura-house-kit.js` attached to the release.
- Server rendering: `renderCardViewerHTML()` and `renderCardViewerInner()`; the React `CardViewer` server-renders the stage and registers after hydration, and the element adopts server markup in place.
- The footer strip font follows `--k-font` when the page sets it (framework font loaders), else Outfit.
- The Lighthouse check fails a page that redirected to another origin (a protected preview) instead of scoring the sign-in page.
