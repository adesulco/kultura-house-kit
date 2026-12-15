"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  AA_LARGE: () => AA_LARGE,
  AA_TEXT: () => AA_TEXT,
  BUTTON_SHAPES: () => BUTTON_SHAPES,
  BUTTON_SIZES: () => BUTTON_SIZES,
  BUTTON_VARIANTS: () => BUTTON_VARIANTS,
  KIT_VERSION: () => KIT_VERSION,
  PROSE_FILE: () => PROSE_FILE,
  RETIRED_COLOURS: () => RETIRED_COLOURS,
  buttonClass: () => buttonClass,
  cardViewerHostAttributes: () => cardViewerHostAttributes,
  contrastPairs: () => contrastPairs,
  contrastRatio: () => contrastRatio,
  ecosystemLinks: () => ecosystemLinks,
  emitNuxtUiCss: () => emitNuxtUiCss,
  emitTailwindTheme: () => emitTailwindTheme,
  emitTokensCss: () => emitTokensCss,
  findRetiredColours: () => findRetiredColours,
  footerStripModel: () => footerStripModel,
  hexToRgb: () => hexToRgb,
  houseKitPreset: () => tailwind_default,
  legacyColourMap: () => legacyColourMap,
  normaliseLang: () => normaliseLang,
  notForText: () => notForText,
  nuxtUiAppConfig: () => nuxtUiAppConfig,
  nuxtUiAppConfigProvisional: () => nuxtUiAppConfigProvisional,
  nuxtUiVariables: () => nuxtUiVariables,
  productPresets: () => productPresets,
  provisionalTokens: () => provisionalTokens,
  relativeLuminance: () => relativeLuminance,
  renderCardViewerHTML: () => renderCardViewerHTML,
  renderCardViewerInner: () => renderCardViewerInner,
  renderFooterStripHTML: () => renderFooterStripHTML,
  renderFooterStripInner: () => renderFooterStripInner,
  tokenDefinitions: () => tokenDefinitions,
  tokens: () => tokens
});
module.exports = __toCommonJS(src_exports);

// src/retired-colours.ts
var RETIRED_COLOURS = [
  { hex: "EE2F42", was: "kit red-500, store red", replacement: "signal" },
  { hex: "C81E2F", was: "kit red-700", replacement: "action" },
  { hex: "C81E30", was: "grading and PSA site red", replacement: "action" },
  { hex: "B0182A", was: "kit red-800", replacement: "action-press" },
  { hex: "A81828", was: "store pressed red", replacement: "action-press" },
  { hex: "9E1624", was: "grading back office dark red", replacement: "action-press" },
  { hex: "6E6E76", was: "kit muted, store meta grey (4.2:1 on bone)", replacement: "ink-quiet" },
  { hex: "999999", was: "grading meta grey (2.9:1 on white)", replacement: "ink-quiet" }
];
var HEX = /(?<![&\w])#([0-9a-f]{3,8})(?![0-9a-f])/gi;
var RGB = /rgba?\(\s*(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})(?![\d.])/gi;
var byHex = new Map(RETIRED_COLOURS.map((c) => [c.hex, c]));
var byRgb = new Map(
  RETIRED_COLOURS.map((c) => [[0, 2, 4].map((i) => parseInt(c.hex.slice(i, i + 2), 16)).join(","), c])
);
function sixDigits(digits) {
  const d = digits.toUpperCase();
  if (d.length === 3 || d.length === 4) return d.slice(0, 3).split("").map((c) => c + c).join("");
  if (d.length === 6 || d.length === 8) return d.slice(0, 6);
  return null;
}
var PROSE_FILE = /\.(md|markdown|txt)$/i;
function findRetiredColours(text, opts = {}) {
  const shortForms = opts.shortForms ?? true;
  const findings = [];
  text.split("\n").forEach((content, i) => {
    for (const m of content.matchAll(HEX)) {
      const digits = m[1] ?? "";
      if (!shortForms && digits.length < 6) continue;
      const six = sixDigits(digits);
      if (six && byHex.has(six)) findings.push({ line: i + 1, hex: six, found: m[0] });
    }
    for (const m of content.matchAll(RGB)) {
      const c = byRgb.get([m[1], m[2], m[3]].map(Number).join(","));
      if (c) findings.push({ line: i + 1, hex: c.hex, found: m[0] });
    }
  });
  return findings;
}

// src/tokens.ts
var KIT_VERSION = "0.2.0";
var springOpen = (() => {
  const steps = 16;
  const k = 9.23;
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const x = k * i / steps;
    const y = i === steps ? 1 : 1 - (1 + x) * Math.exp(-x);
    points.push(String(Number(y.toFixed(3))));
  }
  return `linear(${points.join(", ")})`;
})();
var definitions = {
  // Colour. Ade, 15 December 2026 (R2).
  paper: { value: "#F7F4F0", group: "colour", use: "page background" },
  card: { value: "#FFFFFF", group: "colour", use: "tiles, sheets, inputs" },
  bone: { value: "#EDE9DE", group: "colour", use: "slab photo backdrop, quiet bands, footer" },
  ink: { value: "#151716", group: "colour", use: "text, icons, secondary buttons" },
  "ink-quiet": { value: "#5F5E5A", group: "colour", use: "meta text and captions" },
  action: { value: "#C21F32", group: "colour", use: "the one primary button, links in running text, sale price" },
  "action-press": { value: "#A11A2A", group: "colour", use: "pressed action red (board canvas name: action-red-pressed), focus ring", provisional: "Q-HK-1" },
  signal: { value: "#ED3341", group: "colour", use: "wordmark and graphic marks only, never text" },
  line: { value: "#D6D1C4", group: "colour", use: "dividers only (decorative)" },
  "field-border": { value: "#857F73", group: "colour", use: "inputs and checkboxes (3:1)" },
  good: { value: "#1F7A4D", group: "colour", use: "Tersedia, Lunas, grades back" },
  wait: { value: "#9A5B00", group: "colour", use: "Menunggu pembayaran, Di PSA" },
  "amber-tint": { value: "#FFF4DE", group: "colour", use: "warning band behind wait text (v0.1)" },
  "amber-line": { value: "#F2DCA8", group: "colour", use: "warning band border (v0.1)" },
  "green-tint": { value: "#E9F8EF", group: "colour", use: "success band behind good text (v0.1)" },
  // UD-03 (GL-FINAL-07): AAA warning text for older readers, used by Gelar and Loyalty.
  "warning-text-aaa": { value: "#6B4500", group: "colour", use: "warning text at AAA (UD-03), Gelar and Loyalty" },
  // v0.1 names, kept so v0.1 markup keeps working. Each points at its v0.2 colour.
  "red-500": { value: "", group: "alias", aliasOf: "signal", use: "v0.1 name: fills, large type, ecosystem strip" },
  "red-700": { value: "", group: "alias", aliasOf: "action", use: "v0.1 name: links, red button fills" },
  "red-800": { value: "", group: "alias", aliasOf: "action-press", use: "v0.1 name: pressed state, focus ring" },
  surface: { value: "", group: "alias", aliasOf: "bone", use: "v0.1 name: quiet bands" },
  muted: { value: "", group: "alias", aliasOf: "ink-quiet", use: "v0.1 name: meta text" },
  "amber-text": { value: "", group: "alias", aliasOf: "wait", use: "v0.1 name: warning text" },
  green: { value: "", group: "alias", aliasOf: "good", use: "v0.1 name: success text" },
  // Type. Outfit for everything; JetBrains Mono for cert and order numbers only.
  font: { value: '"Outfit",system-ui,sans-serif', group: "type", use: "every text" },
  mono: { value: '"JetBrains Mono",ui-monospace,monospace', group: "type", use: "cert and order numbers only" },
  "num-price": { value: "tabular-nums", group: "type", use: "font-variant-numeric for prices (Outfit)" },
  "text-display": { value: "34px", group: "type", use: "phone scale: display" },
  "text-title": { value: "28px", group: "type", use: "phone scale: title" },
  "text-section": { value: "22px", group: "type", use: "phone scale: section" },
  "text-body": { value: "17px", group: "type", use: "phone scale: body" },
  "text-label": { value: "15px", group: "type", use: "phone scale: label" },
  "text-caption": { value: "13px", group: "type", use: "phone scale: caption" },
  "text-floor-phone": { value: "13px", group: "type", use: "nothing smaller on a phone" },
  "text-floor-desktop": { value: "12px", group: "type", use: "nothing smaller on desktop" },
  "tracking-display": { value: "-0.01em", group: "type", use: "display sizes" },
  "tracking-label": { value: "0.01em", group: "type", use: "labels" },
  // Sizes from the direction doc.
  "header-h": { value: "56px", group: "size", use: "shell header" },
  target: { value: "44px", group: "size", use: "smallest hit area" },
  "btn-primary-h-phone": { value: "48px", group: "size", use: "primary button on phones" },
  "btn-primary-h": { value: "44px", group: "size", use: "primary button elsewhere" },
  // Radii, as in v0.1. Buttons are pills.
  "radius-pill": { value: "9999px", group: "radius", use: "buttons on collectors' sites" },
  "radius-console": { value: "8px", group: "radius", use: "consoles" },
  "radius-card": { value: "12px", group: "radius", use: "cards" },
  // Spacing. v0.1 had no scale and the doc gives none.
  "space-1": { value: "4px", group: "space", use: "", provisional: "Q-HK-2" },
  "space-2": { value: "8px", group: "space", use: "", provisional: "Q-HK-2" },
  "space-3": { value: "12px", group: "space", use: "", provisional: "Q-HK-2" },
  "space-4": { value: "16px", group: "space", use: "phone gutter", provisional: "Q-HK-2" },
  "space-5": { value: "24px", group: "space", use: "", provisional: "Q-HK-2" },
  "space-6": { value: "32px", group: "space", use: "desktop gutter", provisional: "Q-HK-2" },
  "space-7": { value: "48px", group: "space", use: "", provisional: "Q-HK-2" },
  "space-8": { value: "64px", group: "space", use: "", provisional: "Q-HK-2" },
  // Layers. v0.1 had none and the doc gives none.
  "layer-raised": { value: "10", group: "layer", use: "sticky action bar", provisional: "Q-HK-3" },
  "layer-header": { value: "20", group: "layer", use: "shell header", provisional: "Q-HK-3" },
  "layer-tabbar": { value: "30", group: "layer", use: "bottom tabs", provisional: "Q-HK-3" },
  "layer-sheet": { value: "40", group: "layer", use: "sheets, drawers, popovers", provisional: "Q-HK-3" },
  "layer-toast": { value: "50", group: "layer", use: "toasts, above the tab bar", provisional: "Q-HK-3" },
  // Motion, v0.1. Still read by .k-reveal and .k-lift.
  fast: { value: "120ms", group: "motion", use: "v0.1" },
  base: { value: "200ms", group: "motion", use: "v0.1" },
  slow: { value: "320ms", group: "motion", use: "v0.1" },
  ease: { value: "cubic-bezier(.2,.7,.2,1)", group: "motion", use: "v0.1" },
  // Motion, v0.2. Reduced motion turns every transition into a 120 ms cross-fade.
  press: { value: "80ms", group: "motion", use: "touch-down feedback, 0 to 80 ms", reduced: "0ms" },
  "press-scale": { value: "0.97", group: "motion", use: "scale on touch-down", reduced: "1" },
  release: { value: "120ms", group: "motion", use: "release, with ease-standard" },
  "ease-standard": { value: "cubic-bezier(0.2, 0, 0, 1)", group: "motion", use: "release and shared element" },
  shared: { value: "280ms", group: "motion", use: "shared element transition", reduced: "120ms" },
  "sheet-open": { value: "320ms", group: "motion", use: "sheet open", reduced: "120ms" },
  "ease-sheet-open": { value: springOpen, group: "motion", use: "critically damped spring, no overshoot", reduced: "linear" },
  "sheet-close": { value: "220ms", group: "motion", use: "sheet close", reduced: "120ms" },
  "ease-sheet-close": { value: "cubic-bezier(0.4, 0, 1, 1)", group: "motion", use: "sheet close", reduced: "linear" },
  "reveal-turn": { value: "600ms", group: "motion", use: "Buka nilai: slab turns back to front", reduced: "0ms" },
  "reveal-settle": { value: "200ms", group: "motion", use: "Buka nilai: grade label settles", reduced: "120ms" },
  "ease-reveal": { value: "cubic-bezier(0.2, 0, 0, 1)", group: "motion", use: "Buka nilai", provisional: "Q-HK-4" },
  "fade-reduced": { value: "120ms", group: "motion", use: "the cross-fade under reduced motion" },
  "tilt-max": { value: "6deg", group: "motion", use: "slab viewer tilt", reduced: "0deg" }
};
var tokenDefinitions = definitions;
function resolve(name) {
  const def = definitions[name];
  return def.aliasOf ? resolve(def.aliasOf) : def.value;
}
var tokens = Object.fromEntries(Object.keys(definitions).map((n) => [n, resolve(n)]));
var provisionalTokens = Object.fromEntries(
  Object.entries(tokenDefinitions).flatMap(([n, d]) => d.provisional ? [[n, d.provisional]] : [])
);
var contrastPairs = [
  { fg: "ink", bg: "paper", kind: "text", doc: 16.4 },
  { fg: "ink", bg: "card", kind: "text" },
  { fg: "ink", bg: "bone", kind: "text" },
  { fg: "ink-quiet", bg: "paper", kind: "text", doc: 5.9 },
  { fg: "ink-quiet", bg: "card", kind: "text" },
  { fg: "ink-quiet", bg: "bone", kind: "text", doc: 5.4 },
  { fg: "#FFFFFF", bg: "action", kind: "text", doc: 5.9 },
  { fg: "#FFFFFF", bg: "action-press", kind: "text", doc: 7.8 },
  { fg: "action", bg: "paper", kind: "text", doc: 5.4 },
  { fg: "action", bg: "card", kind: "text" },
  { fg: "action", bg: "bone", kind: "text" },
  { fg: "good", bg: "paper", kind: "text", doc: 4.9 },
  { fg: "good", bg: "card", kind: "text" },
  { fg: "good", bg: "green-tint", kind: "text" },
  { fg: "wait", bg: "paper", kind: "text", doc: 5 },
  { fg: "wait", bg: "card", kind: "text" },
  { fg: "wait", bg: "amber-tint", kind: "text" },
  { fg: "warning-text-aaa", bg: "amber-tint", kind: "text" },
  { fg: "warning-text-aaa", bg: "paper", kind: "text" },
  { fg: "warning-text-aaa", bg: "card", kind: "text" },
  { fg: "ink", bg: "paper", kind: "icon" },
  { fg: "ink", bg: "card", kind: "icon" },
  { fg: "ink", bg: "bone", kind: "icon" },
  { fg: "signal", bg: "paper", kind: "icon" },
  { fg: "signal", bg: "card", kind: "icon" },
  { fg: "signal", bg: "bone", kind: "icon" },
  { fg: "field-border", bg: "paper", kind: "border", doc: 3.6 },
  { fg: "field-border", bg: "card", kind: "border" },
  { fg: "field-border", bg: "bone", kind: "border" },
  { fg: "action-press", bg: "paper", kind: "border" },
  { fg: "action-press", bg: "card", kind: "border" },
  { fg: "action-press", bg: "bone", kind: "border" }
];
var notForText = [
  { fg: "signal", bg: "card" },
  { fg: "signal", bg: "paper" },
  { fg: "#FFFFFF", bg: "signal" },
  { fg: "good", bg: "bone" },
  { fg: "wait", bg: "bone" }
];
var red = {
  accent: tokens.signal,
  onAccent: "#FFFFFF",
  textPair: { bg: tokens.action, fg: "#FFFFFF" }
};
var productPresets = {
  kultura: red,
  kult: red,
  kios: red,
  fancon: { accent: "#EFFF42", onAccent: "#0A0A0A", textPair: { bg: "#EFFF42", fg: "#0A0A0A" } },
  floorpass: { accent: "#C74416", onAccent: "#FFFFFF", textPair: { bg: "#C74416", fg: "#FFFFFF" } },
  gelar: { accent: "#141414", onAccent: "#FFF4E1", textPair: { bg: "#141414", fg: "#FFF4E1" } },
  fangir: { accent: "#002366", onAccent: "#FFFFFF", textPair: { bg: "#002366", fg: "#FFFFFF" } },
  // FanHub keeps its own tokens (DS-2).
  fanhub: null
};
var legacyColourMap = Object.fromEntries(
  RETIRED_COLOURS.map((c) => [`#${c.hex}`, c.replacement])
);

// src/nuxt-ui.ts
var nuxtUiVariables = {
  "--ui-primary": { value: "var(--k-action)" },
  "--ui-secondary": { value: "var(--k-ink)" },
  "--ui-success": { value: "var(--k-good)" },
  "--ui-warning": { value: "var(--k-wait)" },
  // The house rule: never red for form errors; ink carries validation text.
  "--ui-error": { value: "var(--k-ink)", provisional: "Q-HK-6" },
  "--ui-info": { value: "var(--k-ink)", provisional: "Q-HK-6" },
  "--ui-text-dimmed": { value: "var(--k-ink-quiet)" },
  "--ui-text-muted": { value: "var(--k-ink-quiet)" },
  "--ui-text-toned": { value: "var(--k-ink-quiet)" },
  "--ui-text": { value: "var(--k-ink)" },
  "--ui-text-highlighted": { value: "var(--k-ink)" },
  "--ui-text-inverted": { value: "var(--k-card)" },
  "--ui-bg": { value: "var(--k-card)", provisional: "Q-HK-7" },
  "--ui-bg-muted": { value: "var(--k-paper)", provisional: "Q-HK-7" },
  "--ui-bg-elevated": { value: "var(--k-paper)", provisional: "Q-HK-7" },
  "--ui-bg-accented": { value: "var(--k-bone)", provisional: "Q-HK-7" },
  "--ui-bg-inverted": { value: "var(--k-ink)" },
  "--ui-border": { value: "var(--k-line)" },
  "--ui-border-muted": { value: "var(--k-line)" },
  "--ui-border-accented": { value: "var(--k-field-border)" },
  "--ui-border-inverted": { value: "var(--k-ink)" },
  "--ui-radius": { value: "0.25rem", provisional: "Q-HK-7" }
};
var nuxtUiAppConfig = {
  ui: {
    colors: {
      primary: "red",
      secondary: "stone",
      success: "green",
      warning: "amber",
      error: "stone",
      info: "stone",
      neutral: "stone"
    }
  }
};
var nuxtUiAppConfigProvisional = "Q-HK-5";

// src/emit.ts
var GENERATED = "Generated from src/tokens.ts by scripts/build-css.mjs. Edit that file, not this one.";
var HEADINGS = {
  colour: "colour (Ade, 15 December 2026, R2)",
  alias: "v0.1 names, kept: each points at its v0.2 colour",
  type: "type: Outfit, mono for cert and order numbers only; phone scale 34/28/22/17/15/13",
  size: "sizes",
  radius: "radius (v0.1)",
  space: "spacing",
  layer: "layers (z-index)",
  motion: "motion: only transform and opacity animate"
};
var entries = () => Object.entries(tokenDefinitions);
var cssValue = (d) => d.aliasOf ? `var(--k-${d.aliasOf})` : d.value;
function comment(d) {
  const parts = [d.use, d.provisional ? `PROVISIONAL ${d.provisional}` : ""].filter(Boolean);
  return parts.length ? ` /* ${parts.join("; ")} */` : "";
}
function emitTokensCss() {
  const lines = [
    `/* @kultura/house-kit tokens v${KIT_VERSION}. Custom properties only. ${GENERATED}`,
    "   PROVISIONAL marks a value that was not decided; its question is in STATUS.md. */",
    ":root{"
  ];
  let group = null;
  for (const [name, d] of entries()) {
    if (d.group !== group) {
      group = d.group;
      lines.push(`  /* ${HEADINGS[group]} */`);
    }
    lines.push(`  --k-${name}:${cssValue(d)};${comment(d)}`);
  }
  lines.push("  /* product accent slot: each product sets these two, contrast-gated */");
  lines.push("  --k-accent:var(--k-red-500); --k-on-accent:#FFFFFF;");
  lines.push("}");
  lines.push("");
  lines.push("/* Reduced motion: every transition becomes a 120 ms cross-fade; the reveal simply appears. */");
  lines.push("@media (prefers-reduced-motion:reduce){:root{");
  for (const [name, d] of entries()) if (d.reduced !== void 0) lines.push(`  --k-${name}:${d.reduced};`);
  lines.push("}}");
  lines.push("");
  lines.push("/* Product accent presets. Set data-k-product on <html>. FanHub sets none (DS-2). */");
  const red2 = productPresets.kultura;
  lines.push(`[data-k-product="kultura"],[data-k-product="kult"],[data-k-product="kios"]{--k-accent:${red2.accent};--k-on-accent:${red2.onAccent};}`);
  for (const key of ["fancon", "floorpass", "gelar", "fangir"]) {
    const p = productPresets[key];
    lines.push(`[data-k-product="${key}"]{--k-accent:${p.accent};--k-on-accent:${p.onAccent};}`);
  }
  return lines.join("\n") + "\n";
}
var TW_NAMESPACE = {
  colour: (n) => `--color-k-${n}`,
  alias: (n) => `--color-k-${n}`,
  type: (n) => {
    if (n === "font") return "--font-k";
    if (n === "mono") return "--font-k-mono";
    if (n.startsWith("text-") && !n.startsWith("text-floor")) return `--text-k-${n.slice(5)}`;
    if (n.startsWith("tracking-")) return `--tracking-k-${n.slice(9)}`;
    return null;
  },
  radius: (n) => `--radius-k-${n.slice("radius-".length)}`,
  space: (n) => `--spacing-k-${n.slice("space-".length)}`,
  size: (n) => `--spacing-k-${n}`,
  motion: (n) => n.startsWith("ease-") ? `--ease-k-${n.slice(5)}` : null
};
function emitTailwindTheme() {
  const lines = [
    `/* @kultura/house-kit Tailwind 4 theme v${KIT_VERSION}. ${GENERATED}`,
    '   Use after Tailwind: @import "tailwindcss"; @import "@kultura/house-kit/theme.css";',
    "   Utilities read the kit's custom properties (bg-k-paper, text-k-ink, rounded-k-pill, ease-k-standard). */",
    '@import "./tokens.css";',
    "@theme inline{"
  ];
  for (const [name, d] of entries()) {
    const key = TW_NAMESPACE[d.group]?.(name);
    if (!key) continue;
    lines.push(`  ${key}:var(--k-${name});`);
    if (name === "text-display") lines.push(`  ${key}--letter-spacing:var(--k-tracking-display);`);
    if (name === "text-label") lines.push(`  ${key}--letter-spacing:var(--k-tracking-label);`);
  }
  lines.push("  --color-k-accent:var(--k-accent);");
  lines.push("  --color-k-on-accent:var(--k-on-accent);");
  lines.push("  --breakpoint-k-desktop:640px;");
  lines.push("}");
  return lines.join("\n") + "\n";
}
function emitNuxtUiCss() {
  const lines = [
    `/* @kultura/house-kit Nuxt UI 4 theme v${KIT_VERSION}, the staff look (SB-4). ${GENERATED}`,
    '   Import after Nuxt UI: @import "tailwindcss"; @import "@nuxt/ui"; @import "@kultura/house-kit/nuxt-ui.css";',
    "   and merge nuxtUiAppConfig.ui.colors into app.config.ts. Light only: set ui: { colorMode: false } in nuxt.config.ts. */",
    '@import "./tokens.css";',
    ":root{"
  ];
  for (const [prop, v] of Object.entries(nuxtUiVariables)) {
    lines.push(`  ${prop}:${v.value};${v.provisional ? ` /* PROVISIONAL ${v.provisional} */` : ""}`);
  }
  lines.push("}");
  return lines.join("\n") + "\n";
}

// src/contrast.ts
function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m || !m[1]) throw new Error(`Not a hex colour: ${hex}`);
  let h = m[1];
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrastRatio(a, b) {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
var AA_TEXT = 4.5;
var AA_LARGE = 3;

// src/button.ts
var BUTTON_SIZES = ["hero", "default", "compact"];
var BUTTON_VARIANTS = ["primary", "secondary", "ghost", "accent", "danger"];
var BUTTON_SHAPES = ["pill", "console"];
function buttonClass({ size = "default", variant = "primary", shape = "pill", mono = false } = {}) {
  const out = ["k-btn", `k-btn--${variant}`];
  if (size !== "default") out.push(`k-btn--${size}`);
  if (shape !== "pill") out.push(`k-btn--${shape}`);
  if (mono && size === "compact") out.push("k-btn--mono");
  return out.join(" ");
}

// src/ecosystem.json
var ecosystem_default = [
  { key: "kult", label: "KULT", href: "https://kult.co.id" },
  { key: "kios", label: "Kultura Store", href: "https://kioskultura.com" },
  { key: "fangir", label: "FanGir", href: "https://fangir.com" },
  { key: "fancon", label: "FanCon", href: "https://fancon.id" },
  { key: "floorpass", label: "FloorPass", href: "https://floorpass.co" },
  { key: "gelar", label: "Gelar", href: "https://gelar.co" },
  { key: "fanhub", label: "fanhub.", href: "https://fanhub.id" },
  { key: "kultura", label: "Kultura", href: "https://kultura.co.id" }
];

// src/footer-model.ts
var ecosystemLinks = ecosystem_default;
var COPY = {
  id: { line: "Bagian dari ekosistem Kultura", navLabel: "Ekosistem Kultura" },
  en: { line: "Part of the Kultura ecosystem", navLabel: "Kultura ecosystem" }
};
function normaliseLang(lang) {
  return lang && lang.toLowerCase().startsWith("en") ? "en" : "id";
}
function footerStripModel(opts = {}) {
  const lang = normaliseLang(opts.lang);
  const current = opts.current?.trim().toLowerCase() || null;
  const entity = opts.entity?.trim() || null;
  return {
    lang,
    line: COPY[lang].line,
    navLabel: COPY[lang].navLabel,
    links: ecosystemLinks.filter((l) => l.key !== current),
    entity
  };
}
var escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
function renderFooterStripInner(model) {
  const links = model.links.map((l) => `<li><a class="k-footer-strip__link" href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`).join("");
  const entity = model.entity ? `<p class="k-footer-strip__entity">${escapeHtml(model.entity)}</p>` : "";
  return `<div class="k-footer-strip__inner"><p class="k-footer-strip__line">${escapeHtml(model.line)}</p><nav class="k-footer-strip__nav" aria-label="${escapeHtml(model.navLabel)}"><ul class="k-footer-strip__links">${links}</ul></nav>` + entity + `</div>`;
}
function renderFooterStripHTML(opts = {}) {
  const model = footerStripModel(opts);
  const attrs = [
    `lang="${model.lang}"`,
    opts.current ? `current="${escapeHtml(opts.current)}"` : "",
    model.entity ? `entity="${escapeHtml(model.entity)}"` : ""
  ].filter(Boolean).join(" ");
  return `<k-footer-strip class="k-footer-strip" ${attrs}>${renderFooterStripInner(model)}</k-footer-strip>`;
}

// src/tailwind.ts
var colourNames = [
  "red-500",
  "red-700",
  "red-800",
  "ink",
  "paper",
  "surface",
  "line",
  "muted",
  "amber-text",
  "amber-tint",
  "amber-line",
  "green",
  "green-tint",
  "accent",
  "on-accent",
  // v0.2
  "card",
  "bone",
  "ink-quiet",
  "action",
  "action-press",
  "signal",
  "field-border",
  "good",
  "wait",
  "warning-text-aaa"
];
var fontSize = (size, lineHeight, extra = {}) => [size, { lineHeight, ...extra }];
var houseKitPreset = {
  theme: {
    extend: {
      colors: {
        k: Object.fromEntries(colourNames.map((n) => [n, `var(--k-${n})`]))
      },
      fontFamily: {
        k: ["var(--k-font)"],
        "k-mono": ["var(--k-mono)"]
      },
      fontSize: {
        "k-display": fontSize("96px", "0.95", { letterSpacing: "-0.02em", fontWeight: "800" }),
        "k-display-sm": fontSize("48px", "0.95", { letterSpacing: "-0.02em", fontWeight: "800" }),
        "k-h1": fontSize("64px", "1.02", { letterSpacing: "-0.02em", fontWeight: "800" }),
        "k-h1-sm": fontSize("40px", "1.02", { letterSpacing: "-0.02em", fontWeight: "800" }),
        "k-h2": fontSize("44px", "1.05", { letterSpacing: "-0.02em", fontWeight: "700" }),
        "k-h2-sm": fontSize("32px", "1.05", { fontWeight: "700" }),
        "k-h3": fontSize("28px", "1.15", { fontWeight: "700" }),
        "k-h3-sm": fontSize("22px", "1.15", { fontWeight: "700" }),
        "k-body": fontSize("17px", "1.5"),
        "k-body-sm": fontSize("16px", "1.5"),
        "k-small": fontSize("14px", "1.45"),
        "k-label": fontSize("12px", "1.4", { letterSpacing: "0.08em", fontWeight: "500" })
      },
      borderRadius: {
        "k-pill": "var(--k-radius-pill)",
        "k-console": "var(--k-radius-console)",
        "k-card": "var(--k-radius-card)"
      },
      transitionDuration: { "k-fast": "120ms", "k-base": "200ms", "k-slow": "320ms" },
      transitionTimingFunction: { k: "cubic-bezier(.2,.7,.2,1)" },
      screens: { "k-desktop": "640px" }
    }
  }
};
var tailwind_default = houseKitPreset;

// src/elements/card-viewer-logic.ts
function parseKind(value) {
  return value === "slab" ? "slab" : "card";
}
function parseSheen(value, kind) {
  if (value === "none" || value === "holo" || value === "foil") return value;
  return kind === "slab" ? "none" : "holo";
}

// src/card-viewer-markup.ts
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function img(src, alt, loading, width, height) {
  const size = `${width === void 0 ? "" : ` width="${width}"`}${height === void 0 ? "" : ` height="${height}"`}`;
  return `<img src="${esc(src)}" alt="${esc(alt)}"${size} loading="${loading}" decoding="async" draggable="false"/>`;
}
function face(side, kind, image, label) {
  const inner = kind === "slab" ? `<div class="k-cv__label">${esc(side === "front" ? label : "")}</div><div class="k-cv__window">${image}</div>` : image;
  const sheen = side === "front" ? `<span class="k-cv__sheen" aria-hidden="true"></span>` : "";
  return `<div class="k-cv__face k-cv__face--${side}">${inner}${sheen}</div>`;
}
function renderCardViewerInner(o) {
  const kind = parseKind(o.kind ?? null);
  const front = face("front", kind, img(o.src, o.alt, o.eager ? "eager" : "lazy", o.width, o.height), o.label ?? "");
  const back = o.back ? face("back", kind, img(o.back, "", "lazy"), "") : "";
  return `<div class="k-cv__stage"><div class="k-cv__card">${front}${back}</div></div>`;
}
function cardViewerHostAttributes(o) {
  const kind = parseKind(o.kind ?? null);
  const attrs = { src: o.src, alt: o.alt };
  if (o.back) attrs.back = o.back;
  attrs.kind = kind;
  if (o.sheen) attrs.sheen = o.sheen;
  if (o.label) attrs.label = o.label;
  if (o.maxTilt !== void 0) attrs["max-tilt"] = String(o.maxTilt);
  if (o.eager) attrs.eager = "";
  attrs["data-k-kind"] = kind;
  attrs["data-k-sheen"] = parseSheen(o.sheen ?? null, kind);
  attrs["data-k-side"] = "front";
  return attrs;
}
function renderCardViewerHTML(o) {
  const attrs = Object.entries(cardViewerHostAttributes(o)).map(([k, v]) => v === "" ? k : `${k}="${esc(v)}"`).join(" ");
  return `<k-card-viewer ${attrs}>${renderCardViewerInner(o)}</k-card-viewer>`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AA_LARGE,
  AA_TEXT,
  BUTTON_SHAPES,
  BUTTON_SIZES,
  BUTTON_VARIANTS,
  KIT_VERSION,
  PROSE_FILE,
  RETIRED_COLOURS,
  buttonClass,
  cardViewerHostAttributes,
  contrastPairs,
  contrastRatio,
  ecosystemLinks,
  emitNuxtUiCss,
  emitTailwindTheme,
  emitTokensCss,
  findRetiredColours,
  footerStripModel,
  hexToRgb,
  houseKitPreset,
  legacyColourMap,
  normaliseLang,
  notForText,
  nuxtUiAppConfig,
  nuxtUiAppConfigProvisional,
  nuxtUiVariables,
  productPresets,
  provisionalTokens,
  relativeLuminance,
  renderCardViewerHTML,
  renderCardViewerInner,
  renderFooterStripHTML,
  renderFooterStripInner,
  tokenDefinitions,
  tokens
});
