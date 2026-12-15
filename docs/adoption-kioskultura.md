# Adoption: grade.kioskultura.com and the kios storefront

These repos are Nuxt (Vue) on GitLab and are read-only for now, so they take the kit as vendored files, not a package. The grading session picks this up when its repos are open for writes. grade.kioskultura.com is the reference implementation (DS-1), so the expected visual change is small.

## Files

From the GitHub release `v0.2.0` of `adesulco/kultura-house-kit`, download:

- `kultura-house-kit.css`: tokens (v0.2 colours, type, sizes and motion), type scale, buttons, focus, motion, footer strip and card viewer, minified
- `kultura-house-kit.js`: registers `<k-card-viewer>` and `<k-footer-strip>` and starts `.k-reveal` (one file, no dependencies)
- `ecosystem.json`: the footer links, for reference

```bash
gh release download v0.2.0 -R adesulco/kultura-house-kit -p 'kultura-house-kit.*' -D assets/vendor/house-kit
```

Commit them under `assets/vendor/house-kit/` with a one-line `VERSION` file holding `v0.2.0`.

## Steps

1. Load the CSS once, before the app's own styles, in `nuxt.config.ts`: `css: ["~/assets/vendor/house-kit/kultura-house-kit.css", ...]`.
2. Set the product on `<html>`: `app.head.htmlAttrs: { lang: "id", "data-k-product": "kios" }`.
3. Load the elements script on the client only, for example a `plugins/house-kit.client.ts` that imports `~/assets/vendor/house-kit/kultura-house-kit.js`.
4. Tell Vue the `k-` tags are custom elements: `vue.compilerOptions.isCustomElement: (tag) => tag.startsWith("k-")`.
5. Colour (v0.2, Ade, 15 December 2026): the grading red and the store reds are retired. Text-size red, links and the one primary button become `var(--k-action)` (#C21F32); the wordmark and graphic marks become `var(--k-signal)` (#ED3341), never text; meta grey becomes `var(--k-ink-quiet)` (#5F5E5A). The full list of retired values is `RETIRED_COLOURS` in the package. Copy `scripts/check-retired-colours.mjs` from the kit into the repo and run it in CI, so none comes back.
6. Buttons: map the existing pill to `.k-btn .k-btn--primary`. The direction of 15 December 2026 sets the primary button at 48 px on phones and 44 px elsewhere (`--k-btn-primary-h-phone`, `--k-btn-primary-h`) and every target at 44 px (`--k-target`). The `.k-btn` size classes (hero 52 px, default 44 px, compact 36 px) are unchanged in v0.2 and move to those sizes with the shared shell (Q-HK-10), so set the height from the tokens until then. The "+ NEW SUBMISSION" pill is 12 px uppercase today; use sentence case, in one language per page (benchmark 6.7).
7. Footer: below the existing footer add `<k-footer-strip current="kios" band="bone" entity="PT Kios Gemar Kreasi"></k-footer-strip>` (the bone band is for store and grading, Q-HK-9). For server rendering, the markup can be produced at build time with `renderFooterStripHTML()` from the package, or written out by hand from `ecosystem.json`.
8. Slab hero and tracking page (benchmark 6.7, P6): `<k-card-viewer kind="slab" src="..." alt="..." label="PSA 10 · Gem mint" eager><img src="..." alt="..."></k-card-viewer>`. Keep the `<img>` child so the page has the image before the script runs. In a server-rendered Vue page, do not let Vue hydrate the element: the client script upgrades it first and replaces the `<img>` with the stage. Either wrap it in `<ClientOnly>` with the same `<img>` as the `#fallback`, or give the element its stage markup from `renderCardViewerInner()` (generated at build time) through `v-html`; the element adopts that markup and only updates it in place.
9. Walk the pages at 390 and 1280. Run the Lighthouse check by hand until the repo is on GitHub Actions:

```bash
node scripts/lighthouse-mobile.mjs https://grade.kioskultura.com/ https://grade.kioskultura.com/lacak
```

## Updating

Download the next tag's files over the vendored ones and update `VERSION`. Tokens are stable within 0.x minor releases; breaking changes are listed in the kit's CHANGELOG.
