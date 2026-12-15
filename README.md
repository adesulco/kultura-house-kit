# @kultura/house-kit

One small shared package that gives every Kultura Digital site the same colours, type, buttons, footer, motion rules, performance check and one card/slab viewer. It replaces nothing on its own; each product adopts it in its own PR.

Plan of record: `04_Digital/00_Strategy/Kultura_Digital_Web_Design_Benchmark_v2_2026-10-31.md` (sections 5 and 7, decisions DS-1, DS-2, DS-4, DS-5).

## Install

```json
"@kultura/house-kit": "github:adesulco/kultura-house-kit#v0.2.0"
```

`dist/` is committed, so installing from the tag needs no build step. The repository is public (decided 31 Oct 2026), so CI and Vercel install it with no token.

Repos that cannot install from GitHub (the grade.kioskultura.com family on GitLab) vendor `kultura-house-kit.css` and `kultura-house-kit.js` from the GitHub release. See `docs/adoption-kioskultura.md`.

## Exports

| Import | What it is |
|---|---|
| `@kultura/house-kit/tokens.css` | CSS custom properties only, plus the reduced-motion values and the product presets |
| `@kultura/house-kit/theme.css` | Tailwind 4 theme: tokens.css plus an `@theme inline` block (`bg-k-paper`, `text-k-ink`, `text-k-display`, `rounded-k-pill`, `ease-k-standard`). Import after `tailwindcss` |
| `@kultura/house-kit/nuxt-ui.css` | Nuxt UI 4 theme, the staff look for back offices (SB-4): tokens.css plus Nuxt UI's `--ui-*` variables set to the kit. Import after `@nuxt/ui`, with `nuxtUiAppConfig` in `app.config.ts` |
| `@kultura/house-kit/base.css` | tokens + type scale + buttons + focus + motion + footer strip + card viewer |
| `@kultura/house-kit/footer.css` | footer strip and motion rules only, self-scoped, no global tokens (FanHub, DS-2; FanCon from 19 November 2026) |
| `@kultura/house-kit/motion.css` | `.k-reveal` and `.k-lift` only |
| `@kultura/house-kit/tailwind` | Tailwind 3 preset mapping the same tokens (`theme.extend`); `presets: [require("@kultura/house-kit/tailwind")]` or the default import. Kept for v0.1 users; Tailwind 4 uses `theme.css` |
| `@kultura/house-kit/elements` | registers `<k-card-viewer>` and `<k-footer-strip>`, starts `.k-reveal` on import (plain HTML). React apps: `CardViewer` registers after hydration; for `.k-reveal` without it, call `defineElements()` from `/react` in a client effect |
| `@kultura/house-kit/react` | `<CardViewer>`, `<FooterStrip>`, `<Button>` |
| `@kultura/house-kit/ecosystem.json` | the footer links, one source |
| `@kultura/house-kit` | tokens and presets as JS, `contrastPairs`, `RETIRED_COLOURS` and `findRetiredColours()`, `nuxtUiAppConfig`, contrast helpers, `buttonClass()`, footer and card viewer renderers |
| `@kultura/house-kit/check-retired-colours.mjs` | the retired-colour check as one file, for product repos to copy in (also attached to each release) |

## Set the product

Put the product key on `<html>`. It sets `--k-accent` and `--k-on-accent`.

```html
<html lang="id" data-k-product="kultura">
```

| Product | `--k-accent` | `--k-on-accent` | Notes |
|---|---|---|---|
| `kultura`, `kult`, `kios` (default) | `#ED3341` | `#FFFFFF` | Signal red: band fills and type 24 px and up. Buttons and white text below large size sit on action red `#C21F32` |
| `fancon` | `#EFFF42` | `#0A0A0A` | FanCon lime, used on ink surfaces |
| `floorpass` | `#C74416` | `#FFFFFF` | 4.9:1. `#E8632B` is retired (3.4:1) |
| `gelar` | `#141414` | `#FFF4E1` | |
| `fangir` | `#002366` | `#FFFFFF` | |
| `fanhub` | not set | | FanHub keeps its own tokens (DS-2) |

A unit test computes WCAG contrast for every preset and fails under 4.5:1.

**FanCon.** By Ade's decision of 19 November 2026, FanCon is off the kit's type and buttons: fancon.id has its own type and buttons. From the kit FanCon uses only the footer strip and the motion and performance rules, as FanHub does. It imports `footer.css` (and `motion.css` if it wants `.k-reveal` and `.k-lift`) and runs the Lighthouse check below. The "Do not" list applies to every Kultura site, FanCon and FanHub included. The `fancon` preset stays for now: fancon.id uses the kit's type and buttons until step 2 of its redesign is live, planned for Friday 11 December 2026. Removing the preset is planned for a January 2027 release.

## Tokens

v0.2 tokens come from one source, `src/tokens.ts`, which the build writes out three ways: `tokens.css`, the Tailwind 4 `theme.css` and the Nuxt UI `nuxt-ui.css`. A unit test fails if a committed file differs from the source. Store, grading and both back offices use the same tokens (Ade, 15 December 2026); back offices take the staff look through `nuxt-ui.css`.

**Colour** (Ade, 15 December 2026, R2: the warm KULT v2 base the brand hub chose on 8 December 2026)

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--k-paper` | `#F7F4F0` | Page background | |
| `--k-card` | `#FFFFFF` | Tiles, sheets, inputs | |
| `--k-bone` | `#EDE9DE` | Slab photo backdrop, quiet bands, footer | |
| `--k-ink` | `#151716` | Text, icons, secondary buttons | 16.4:1 on paper |
| `--k-ink-quiet` | `#5F5E5A` | Meta text, captions | 5.9:1 on paper, 5.4:1 on bone |
| `--k-action` | `#C21F32` | The one primary button, links in running text, sale price | 5.9:1 white on it; 5.4:1 on paper |
| `--k-action-press` | `#A11A2A` | Pressed action fill, focus ring (Ade, 15 December 2026, shell board approval; the board calls it action-red-pressed) | 7.8:1 white on it |
| `--k-signal` | `#ED3341` | Wordmark and graphic marks only, never text | 4.1:1 on white: too low for text |
| `--k-line` | `#D6D1C4` | Dividers only | Decorative |
| `--k-field-border` | `#857F73` | Inputs and checkboxes | 3.6:1 on paper |
| `--k-good` | `#1F7A4D` | "Tersedia", "Lunas", grades back | 4.9:1 on paper |
| `--k-wait` | `#9A5B00` | "Menunggu pembayaran", "Di PSA" | 5.0:1 on paper |
| `--k-warning-text-aaa` | `#6B4500` | Warning text at AAA for older readers (UD-03; Gelar, Loyalty). `--k-amber-text` is wait | 7.8:1 on amber tint, 7.7:1 on paper |
| `--k-amber-tint` / `-line`, `--k-green-tint` | `#FFF4DE` / `#F2DCA8`, `#E9F8EF` | Status bands (v0.1 values) | wait and good text pass on their tints |

Good and wait text fall under 4.5:1 on bone, so status words sit on paper, card or their tint. Never red for form errors: wait for warnings, ink for validation text. `tests/contrast.test.ts` checks every text pair at 4.5:1 and every icon and border pair at 3:1 (`contrastPairs`).

**v0.1 names** are kept and point at the v0.2 colours: `--k-red-500` is signal, `--k-red-700` action, `--k-red-800` action-press, `--k-surface` bone, `--k-muted` ink-quiet, `--k-amber-text` wait, `--k-green` good. `--k-ink`, `--k-paper` and `--k-line` keep their names with the new values.

**Type**: `--k-font` Outfit for everything; `--k-mono` JetBrains Mono for cert and order numbers only; `--k-num-price` (`tabular-nums`) for prices. Phone scale `--k-text-display` / `-title` / `-section` / `-body` / `-label` / `-caption`: 34 / 28 / 22 / 17 / 15 / 13 px. Floor 13 px on phones, 12 px on desktop. Tracking `--k-tracking-display` -0.01em (display only), `--k-tracking-label` +0.01em. Desktop scale (Q-HK-8, from the approved 1440 boards), size/line height: `--k-text-desktop-display` 40/46, `-title` 34/40, `-section` 28/34, `-subsection` 22/28, `-lead` 20/26, `-body` 17/24, `-label` 15/20, `-caption` 13/18, with `--k-leading-desktop-*`. Weights `--k-weight-head` 600, `--k-weight-body` 400 (body and lead), `--k-weight-label` 500. Tracking -0.01em at 28 px and above, +0.01em on 15 px labels at weight 500 or more, none elsewhere; the Tailwind 4 theme applies it per size.

**Sizes**: `--k-header-h` 56 px, `--k-target` 44 px, `--k-btn-primary-h-phone` 48 px, `--k-btn-primary-h` 44 px. **Radius** (v0.1): `--k-radius-pill` 9999px for buttons, `-console` 8px, `-card` 12px. **Spacing** `--k-space-1` to `-8`: 4, 8, 12, 16, 24, 32, 48, 64 px. **Layers**: `--k-layer-raised` 10 (sticky action bar), `-header` 20, `-tabbar` 30, `-sheet` 40, `-toast` 50. Both decided by the main session on 15 December 2026 (Q-HK-2, Q-HK-3).

**Scales** (Q-HK-5, main session, 15 December 2026): `--k-action-50` to `-950` and `--k-neutral-50` to `-950`, generated from the R2 colours in OKLab. Action 600 is action red and 700 action-press. The neutral passes through paper (50), bone (100), line (200), field border (400), quiet ink (600) and ink (900). Tailwind 4 gets them as `k-action-*` and `k-neutral-*`; Nuxt UI uses them for primary and neutral.

**Motion**

| Token | Value | Use |
|---|---|---|
| `--k-press` / `--k-press-scale` | `80ms` / `0.97` | Touch-down feedback, 0 to 80 ms |
| `--k-release` + `--k-ease-standard` | `120ms`, `cubic-bezier(0.2, 0, 0, 1)` | Release |
| `--k-shared` | `280ms`, same curve | Shared element transition |
| `--k-sheet-open` + `--k-ease-sheet-open` | `320ms`, a critically damped spring as `linear()` | Sheet open, no overshoot. `linear()` needs Safari 17.2 or Chrome 113; older browsers fall back to `ease` |
| `--k-sheet-close` + `--k-ease-sheet-close` | `220ms`, `cubic-bezier(0.4, 0, 1, 1)` | Sheet close |
| `--k-reveal-turn` / `--k-reveal-settle` + `--k-ease-reveal` | `600ms` / `200ms`, the standard curve | Buka nilai (curve: Q-HK-4, main session, 15 December 2026) |
| `--k-tilt-max` | `6deg` | Slab viewer tilt |

Under `prefers-reduced-motion: reduce` tokens.css sets the transitions to a 120 ms cross-fade (`linear`), press scale to 1, tilt to 0 and the reveal turn to 0 ms, so the grade simply appears. The v0.1 motion tokens (`--k-fast`, `--k-base`, `--k-slow`, `--k-ease`) are unchanged and still drive `.k-reveal` and `.k-lift`.

**Tailwind 4** (kios-storefront):

```css
@import "tailwindcss";
@import "@kultura/house-kit/theme.css";
```

**Nuxt UI 4** (back offices, staff look SB-4):

```css
/* app/assets/css/main.css */
@import "tailwindcss";
@import "@nuxt/ui";
@import "@kultura/house-kit/nuxt-ui.css";
```

```ts
// nuxt.config.ts: the staff look is light only
export default defineNuxtConfig({ ui: { colorMode: false } });
```

```ts
// app/app.config.ts
import { nuxtUiAppConfig } from "@kultura/house-kit";
// merge, so the app's own aliases (green, blue, red in the grading dashboard) stay
export default defineAppConfig({ ui: { colors: { ...nuxtUiAppConfig.ui.colors, green: "green", blue: "blue" } } });
```

nuxt-ui.css sets Nuxt UI's semantic variables (`--ui-primary` to action red, `--ui-text` to ink, `--ui-text-muted` to quiet ink, `--ui-bg`, `--ui-border` and the rest) to the kit tokens. It also sets `--ui-color-primary-*` and `--ui-color-neutral-*` to the kit scales, and `nuxtUiAppConfig` names them (`k-action`, `k-neutral`) for primary, neutral, secondary, error and info (Q-HK-5); success and warning keep Tailwind's green and amber scales. Errors use ink, never red, and a failed state is a text label in ink with no colour of its own (Q-HK-6). Pages are paper with white cards and a 4 px radius (Q-HK-7).

PROVISIONAL marks a value that was not decided; its question is in `STATUS.md`. v0.2 ships none. Values settled after the direction doc carry "decided by" and the decision in `tokens.css`.

## Type scale

Classes `.k-display .k-h1 .k-h2 .k-h3 .k-body .k-small .k-label`. Desktop from 640 px.

| Class | Desktop / mobile | Line height | Weight |
|---|---|---|---|
| `.k-display` | 96 / 48 | 0.95 | 800 |
| `.k-h1` | 64 / 40 | 1.02 | 800 |
| `.k-h2` | 44 / 32 | 1.05 | 700 |
| `.k-h3` | 28 / 22 | 1.15 | 700 |
| `.k-body` | 17 / 16 | 1.5 | 400 |
| `.k-small` | 14 | 1.45 | 400 |
| `.k-label` | 12 mono caps, tracking .08em | 1.4 | 500 |

Tracking -0.02em on everything 40 px and up. Nothing a user must read goes below 14 px; 12 px is for mono caps labels only. These classes are unchanged in v0.2; the v0.2 phone scale is in the tokens above, and the classes move to it with the shared shell.

**Fonts.** Outfit 400/500/700/800, Latin subset, `font-display: swap`, self-hosted through the framework's font loader. In Next:

```ts
import { Outfit, JetBrains_Mono } from "next/font/google";
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "700", "800"], display: "swap", variable: "--k-font-outfit" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], display: "swap", variable: "--k-font-mono" });
// then in CSS: :root { --k-font: var(--k-font-outfit), system-ui, sans-serif; --k-mono: var(--k-font-mono), ui-monospace, monospace; }
```

## Buttons

`.k-btn` + size (`--hero` 52/18, default 44/16, `--compact` 36/14) + variant (`--primary`, `--secondary`, `--ghost`, `--accent`, `--danger`) + shape (`--pill` default, `--console` 8 px). `--mono` gives mono caps and only works with `--compact`. Icon goes in `<span class="k-btn__icon">` after the label, and is never an arrow (see "Do not").

Red fills are red-700 (action red from v0.2) at every size: button text is 14 to 18 px, and white on signal red is only 4.1:1. The accent variant takes each product's text-safe pair, so red presets fill with red-700 and the other presets with their own accent.

![Button matrix](docs/button-matrix.png)

The image and the examples screenshots in `docs/` still show the v0.1 colours; they are regenerated with `pnpm matrix` when the shell build moves the button classes (Q-HK-10).

Generated from `examples/` with `pnpm matrix`. Computed styles for every combination are snapshot-tested.

```tsx
import { Button } from "@kultura/house-kit/react";
<Button size="hero" variant="primary" href="/submit">Mulai pengajuan</Button>
```

## Footer strip

```tsx
import { FooterStrip } from "@kultura/house-kit/react";
<FooterStrip current="kultura" entity="PT Kios Gemar Kreasi" lang="id" />
```

Renders plain HTML on the server, so nothing shifts. Outside React use `<k-footer-strip current="gelar" entity="PT Kultura Digital Kreasi, Jakarta">` with the elements script, or `renderFooterStripHTML()` on the server. The big product wordmark above the link columns stays in each product's footer; the kit provides `.k-footer-wordmark`.

The default band is signal red from v0.2, so all its text is large (19 px bold and up): white on signal red is 4.1:1, which passes only as large text. To line it up with a site's own container, set `--k-strip-max` (default 1280px) and `--k-strip-pad` (default 16px on phones, 32px from 640px) on any ancestor, for example `.k{--k-strip-max:var(--k-maxw);--k-strip-pad:var(--k-pad)}`.

**Bone band (store and grading).** By Ade's decision of 15 December 2026 (Q-HK-9), Kultura Store and Kultura Grading put the strip on bone `#EDE9DE` with ink `#151716` text (14.9:1). Set `band="bone"` on the strip (`<FooterStrip band="bone" />`, `renderFooterStripHTML({ band: "bone" })`), or `data-k-strip-band="bone"` on any ancestor such as `<html>`. Every other product keeps the signal red band; nothing changes unless a product opts in.

**Products listed.** The strip links to nine products from `ecosystem.json`. Kultura Grading (key `grading`) was added in v0.2, right after Kultura Store, and links to `https://grade.kioskultura.com` for now; the link moves to `https://kioskultura.com/grading` when grading's pages move there. Products on v0.1.4 list eight products until they upgrade.

## Card viewer

```tsx
import { CardViewer } from "@kultura/house-kit/react";
<CardViewer src="/c/front.webp" back="/c/back.webp" alt="JICAF 26 nomor 007" />
<CardViewer kind="slab" src="/s/slab.webp" alt="Slab PSA 10" label="PSA 10 · Gem mint" />
```

Attributes: `src`, `back` (tap, click, Enter or Space flips), `alt` (required), `kind="card|slab"`, `sheen="none|holo|foil"`, `max-tilt` (default 8), `eager`, `label` (slab). Pointer tilt on desktop; on phones the first tap turns on device orientation (iOS asks), with drag-to-tilt when refused. No WebGL, no dependencies, never upscales past the image's natural width. Without JS it is the front image.

Server rendering: the React `<CardViewer>` renders the whole stage on the server and registers the element only after hydration; the element adopts that markup and updates it in place, so hydration never mismatches. Other server templates get the same markup from `renderCardViewerHTML()` (whole element) or `renderCardViewerInner()` (children only). A bare `<k-card-viewer><img></k-card-viewer>` is for plain HTML: there the script replaces the `<img>` with the stage, so do not let a framework hydrate it.

## Motion

Only `transform` and `opacity` animate. `.k-reveal` (12 px rise and fade, once) and `.k-lift` (2 px hover lift). Both are off under `prefers-reduced-motion: reduce`. `.k-reveal` hides content only after the elements script runs, so pages without it never lose text.

## Do not

- No loaders or splash screens.
- No scroll hijacking, smooth-scroll libraries or "scroll to continue".
- No sound.
- No cursor replacement.
- No animation of anything other than `transform` and `opacity`.
- No red for form errors (wait for warnings, ink for validation text).
- No retired colour (v0.2, Ade, 15 December 2026): the three old reds, the old pressed reds and the two old meta greys. The list is `RETIRED_COLOURS`. `tests/retired-colours.test.ts` sweeps every tracked text file of the kit, `dist/` included; product repos copy `scripts/check-retired-colours.mjs` and run it in CI. It reads `#hex` in any length and case and `rgb()`, not colours inside images.
- No uppercase button text except compact mono.
- No body text under 14 px.
- No third-party script before interaction, except analytics.
- No arrow glyphs: not as a character, an entity, a CSS escape or an icon, on links, buttons or anywhere else. A link that leaves a site says where it goes in words, for example "Daftar di gelar.co" (Ade, D10, 19 November 2026). A chevron used as an arrow (an angle quote or angle bracket after a link) counts as an arrow. A small triangle does not: it marks a control that opens or sorts.

`tests/no-arrows.test.ts` sweeps every tracked text file of the kit, `dist/` included, and fails when an arrow comes back as a character, an entity, an escape, or a class, id or icon component named after an arrow. It cannot see an arrow drawn as an unnamed SVG path or inside an image, so review still checks icons. Product repos run their own sweep.

## Performance budget and check

Budget: LCP at most 2.5 s and INP at most 200 ms on throttled 4G mobile; Lighthouse performance at least 85; hero image at most 200 KB (AVIF/WebP with a width `srcset`); public-page JS at most 150 KB gzipped; Outfit in two to four weights.

Product repos call the reusable workflow from their fast tier on PRs that touch public pages:

```yaml
  lighthouse:
    needs: changes
    if: needs.changes.outputs.public == 'true' && github.event_name == 'pull_request'
    permissions: { contents: read, deployments: read }
    uses: adesulco/kultura-house-kit/.github/workflows/lighthouse-mobile.yml@<v0.2.0 commit SHA> # v0.2.0
    with:
      paths: |
        /en
        /id
    secrets:
      VERCEL_AUTOMATION_BYPASS_SECRET: ${{ secrets.VERCEL_AUTOMATION_BYPASS_SECRET }}
```

Pin the commit rather than the tag, and pass only the one secret, not `secrets: inherit`. Measure the language pages, not a bare `/` that only redirects.

It waits for the PR's preview deployment, runs Lighthouse (mobile preset, simulated 4G, median of three), fails under the budget and writes a table to the job summary. TBT stands in for INP in a lab run. Optional secret: `VERCEL_AUTOMATION_BYPASS_SECRET`, for protected previews. The script never sends it as a header (Lighthouse would add it to every request, third-party hosts included) and never puts it in the measured URL: before each run it opens Vercel's bypass link on the preview host in a throwaway tab, which sets a cookie for that host only, then measures the clean URL. Locally:

```bash
node scripts/lighthouse-mobile.mjs https://kultura.co.id/ https://kultura.co.id/en
```

## Develop

```bash
pnpm install
pnpm lint && pnpm typecheck && pnpm test:unit
pnpm check:retired # retired colours, the same check product repos copy
pnpm build          # writes src/css/{tokens,theme,nuxt-ui}.css from src/tokens.ts, then dist/; both are committed and CI fails if either is stale
pnpm test:e2e       # examples/ at 390 and 1280
node scripts/serve-examples.mjs   # http://localhost:4173/examples/
```

Rules: `docs/ENGINEERING_RULES.md`. CI follows `Kultura_CI_Standard_v1_2026-10-14.md`: `quick` on every push, `full` (browser tests) on ready PRs and main.
