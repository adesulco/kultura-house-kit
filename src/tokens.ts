// The one token source for the house kit. scripts/build-css.mjs emits three files from it
// (src/emit.ts holds the emitters): tokens.css (CSS custom properties), theme.css (a
// Tailwind 4 theme) and nuxt-ui.css (the variables Nuxt UI 4 reads). tests/tokens.test.ts
// fails when a committed file differs from what this source emits.
//
// v0.2 values: colour from Ade's decision of 15 December 2026 (R2, the warm KULT v2 base that
// the brand hub chose on 8 December 2026), type, sizes and motion from the store and grading direction
// approved the same day. A value marked `decided` was settled after the doc, by the decision
// named (a versioned config value: it changes only in a later release). A value marked
// `provisional` was not decided; its question is filed in
// STATUS.md under the same id, and the value may change in a later minor release.
import { RETIRED_COLOURS } from "./retired-colours";
import { actionScale, neutralScale, SHADES, type Shade } from "./scale";

export const KIT_VERSION = "0.2.0";

export type TokenGroup = "colour" | "scale" | "alias" | "type" | "size" | "radius" | "space" | "layer" | "motion";

export interface TokenDef {
  value: string;
  group: TokenGroup;
  /** What the token is for, written into tokens.css as a comment. */
  use: string;
  /**
   * For a v0.1 name kept in v0.2: the v0.2 token it now points to. tokens.css writes var(),
   * and `value` is empty here; read the resolved colour from `tokens`.
   */
  aliasOf?: string;
  /** Question id in STATUS.md when the value was not decided. */
  provisional?: string;
  /** Who settled a value the doc did not give, and when, with the question id. */
  decided?: string;
  /** Value under prefers-reduced-motion: reduce. */
  reduced?: string;
}

const springOpen = (() => {
  // A critically damped spring has no overshoot. omega * 320 ms = 9.23 puts it within 0.1%
  // of rest at the end of the sheet's 320 ms; the curve is sampled at 17 points.
  const steps = 16;
  const k = 9.23;
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (k * i) / steps;
    const y = i === steps ? 1 : 1 - (1 + x) * Math.exp(-x);
    points.push(String(Number(y.toFixed(3))));
  }
  return `linear(${points.join(", ")})`;
})();

// R2 colours the scales are generated from (Q-HK-5).
const R2 = { paper: "#F7F4F0", bone: "#EDE9DE", ink: "#151716", quiet: "#5F5E5A", action: "#C21F32", line: "#D6D1C4", field: "#857F73" } as const;
const ACTION_PRESS = "#A11A2A";
const Q5 = "main session, 15 December 2026 (Q-HK-5)";

function scaleDefs<P extends string>(prefix: P, values: Record<Shade, string>, use: string): Record<`${P}-${Shade}`, TokenDef> {
  return Object.fromEntries(SHADES.map((sh) => [`${prefix}-${sh}`, { value: values[sh], group: "scale", use: sh === SHADES[0] ? use : "", decided: Q5 }])) as Record<`${P}-${Shade}`, TokenDef>;
}

const scales = {
  ...scaleDefs("action", actionScale(R2.action, ACTION_PRESS, R2.ink), "action red scale: 600 is action, 700 action-press"),
  ...scaleDefs("neutral", neutralScale(R2), "warm neutral scale: 50 paper, 100 bone, 200 line, 400 field border, 600 quiet ink, 900 ink"),
};

const definitions = {
  // Colour. Ade, 15 December 2026 (R2).
  paper: { value: R2.paper, group: "colour", use: "page background" },
  card: { value: "#FFFFFF", group: "colour", use: "tiles, sheets, inputs" },
  bone: { value: R2.bone, group: "colour", use: "slab photo backdrop, quiet bands, footer" },
  ink: { value: R2.ink, group: "colour", use: "text, icons, secondary buttons" },
  "ink-quiet": { value: R2.quiet, group: "colour", use: "meta text and captions" },
  action: { value: R2.action, group: "colour", use: "the one primary button, links in running text, sale price" },
  "action-press": { value: ACTION_PRESS, group: "colour", use: "pressed action red (board canvas name: action-red-pressed), focus ring", decided: "Ade, 15 December 2026 (Q-HK-1, shell board approval)" },
  signal: { value: "#ED3341", group: "colour", use: "wordmark and graphic marks only, never text" },
  line: { value: R2.line, group: "colour", use: "dividers only (decorative)" },
  "field-border": { value: R2.field, group: "colour", use: "inputs and checkboxes (3:1)" },
  good: { value: "#1F7A4D", group: "colour", use: "Tersedia, Lunas, grades back" },
  wait: { value: "#9A5B00", group: "colour", use: "Menunggu pembayaran, Di PSA" },
  "amber-tint": { value: "#FFF4DE", group: "colour", use: "warning band behind wait text (v0.1)" },
  "amber-line": { value: "#F2DCA8", group: "colour", use: "warning band border (v0.1)" },
  "green-tint": { value: "#E9F8EF", group: "colour", use: "success band behind good text (v0.1)" },
  // UD-03 (GL-FINAL-07): AAA warning text for older readers, used by Gelar and Loyalty.
  "warning-text-aaa": { value: "#6B4500", group: "colour", use: "warning text at AAA (UD-03), Gelar and Loyalty" },

  // Scales (Q-HK-5).
  ...scales,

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
  "tracking-display": { value: "-0.01em", group: "type", use: "28 px and above; none below except labels" },
  "tracking-label": { value: "0.01em", group: "type", use: "labels: 15 px at weight 500 or more" },
  // Desktop scale, size and line height (Q-HK-8). Phone keeps the scale above.
  "text-desktop-display": { value: "40px", group: "type", use: "desktop: display", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "leading-desktop-display": { value: "46px", group: "type", use: "", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "text-desktop-title": { value: "34px", group: "type", use: "desktop: title", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "leading-desktop-title": { value: "40px", group: "type", use: "", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "text-desktop-section": { value: "28px", group: "type", use: "desktop: section", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "leading-desktop-section": { value: "34px", group: "type", use: "", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "text-desktop-subsection": { value: "22px", group: "type", use: "desktop: subsection", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "leading-desktop-subsection": { value: "28px", group: "type", use: "", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "text-desktop-lead": { value: "20px", group: "type", use: "desktop: lead", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "leading-desktop-lead": { value: "26px", group: "type", use: "", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "text-desktop-body": { value: "17px", group: "type", use: "desktop: body", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "leading-desktop-body": { value: "24px", group: "type", use: "", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "text-desktop-label": { value: "15px", group: "type", use: "desktop: label", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "leading-desktop-label": { value: "20px", group: "type", use: "", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "text-desktop-caption": { value: "13px", group: "type", use: "desktop: caption", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "leading-desktop-caption": { value: "18px", group: "type", use: "", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "weight-head": { value: "600", group: "type", use: "heads", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "weight-body": { value: "400", group: "type", use: "body and lead", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },
  "weight-label": { value: "500", group: "type", use: "labels", decided: "main session, 15 December 2026 (Q-HK-8, approved 1440 boards)" },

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
  "space-1": { value: "4px", group: "space", use: "", decided: "main session, 15 December 2026 (Q-HK-2)" },
  "space-2": { value: "8px", group: "space", use: "", decided: "main session, 15 December 2026 (Q-HK-2)" },
  "space-3": { value: "12px", group: "space", use: "", decided: "main session, 15 December 2026 (Q-HK-2)" },
  "space-4": { value: "16px", group: "space", use: "phone gutter", decided: "main session, 15 December 2026 (Q-HK-2)" },
  "space-5": { value: "24px", group: "space", use: "", decided: "main session, 15 December 2026 (Q-HK-2)" },
  "space-6": { value: "32px", group: "space", use: "desktop gutter", decided: "main session, 15 December 2026 (Q-HK-2)" },
  "space-7": { value: "48px", group: "space", use: "", decided: "main session, 15 December 2026 (Q-HK-2)" },
  "space-8": { value: "64px", group: "space", use: "", decided: "main session, 15 December 2026 (Q-HK-2)" },

  // Layers. v0.1 had none and the doc gives none.
  "layer-raised": { value: "10", group: "layer", use: "sticky action bar", decided: "main session, 15 December 2026 (Q-HK-3)" },
  "layer-header": { value: "20", group: "layer", use: "shell header", decided: "main session, 15 December 2026 (Q-HK-3)" },
  "layer-tabbar": { value: "30", group: "layer", use: "bottom tabs", decided: "main session, 15 December 2026 (Q-HK-3)" },
  "layer-sheet": { value: "40", group: "layer", use: "sheets, drawers, popovers", decided: "main session, 15 December 2026 (Q-HK-3)" },
  "layer-toast": { value: "50", group: "layer", use: "toasts, above the tab bar", decided: "main session, 15 December 2026 (Q-HK-3)" },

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
  "ease-reveal": { value: "cubic-bezier(0.2, 0, 0, 1)", group: "motion", use: "Buka nilai", decided: "main session, 15 December 2026 (Q-HK-4)" },
  "fade-reduced": { value: "120ms", group: "motion", use: "the cross-fade under reduced motion" },
  "tilt-max": { value: "6deg", group: "motion", use: "slab viewer tilt", reduced: "0deg" },
} as const satisfies Record<string, TokenDef>;

export type TokenName = keyof typeof definitions;

export const tokenDefinitions: Readonly<Record<TokenName, TokenDef>> = definitions;

/** The value a name resolves to (an alias resolves to its v0.2 colour). */
function resolve(name: TokenName): string {
  const def: TokenDef = definitions[name];
  return def.aliasOf ? resolve(def.aliasOf as TokenName) : def.value;
}

/** Every token and its resolved value. v0.1 names are kept and carry their v0.2 values. */
export const tokens = Object.fromEntries(Object.keys(definitions).map((n) => [n, resolve(n as TokenName)])) as Record<TokenName, string>;

/** Tokens whose values were not decided, with the STATUS.md question that settles each. */
export const provisionalTokens = Object.fromEntries(
  Object.entries(tokenDefinitions).flatMap(([n, d]) => (d.provisional ? [[n, d.provisional]] : [])),
) as Partial<Record<TokenName, string>>;

/** Text and icon pairs from the direction doc (15 December 2026), each with the ratio it must reach. */
export interface ContrastPair {
  fg: TokenName | "#FFFFFF";
  bg: TokenName;
  kind: "text" | "icon" | "border";
  /** Ratio quoted in the doc, where it quotes one. */
  doc?: number;
}

export const contrastPairs: readonly ContrastPair[] = [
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
  { fg: "wait", bg: "paper", kind: "text", doc: 5.0 },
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
  { fg: "action-press", bg: "bone", kind: "border" },
];

/**
 * Pairs that must never carry text. Signal red is 4.1:1 on white (doc); good and wait fall
 * under 4.5:1 on bone, so status words sit on paper, card or their own tint.
 */
export const notForText: readonly { fg: TokenName | "#FFFFFF"; bg: TokenName }[] = [
  { fg: "signal", bg: "card" },
  { fg: "signal", bg: "paper" },
  { fg: "#FFFFFF", bg: "signal" },
  { fg: "good", bg: "bone" },
  { fg: "wait", bg: "bone" },
];

export type ProductKey = "kultura" | "kult" | "kios" | "fancon" | "floorpass" | "gelar" | "fangir" | "fanhub";

export interface AccentPreset {
  /** Value of --k-accent. */
  accent: string;
  /** Value of --k-on-accent. */
  onAccent: string;
  /**
   * The pair that carries text at body and button sizes. For the red presets the accent
   * (signal red) is a fill and large-type colour only; text-size red uses action red.
   */
  textPair: { bg: string; fg: string };
}

const red: AccentPreset = {
  accent: tokens.signal,
  onAccent: "#FFFFFF",
  textPair: { bg: tokens.action, fg: "#FFFFFF" },
};

export const productPresets: Record<Exclude<ProductKey, "fanhub">, AccentPreset> & { fanhub: null } = {
  kultura: red,
  kult: red,
  kios: red,
  fancon: { accent: "#EFFF42", onAccent: "#0A0A0A", textPair: { bg: "#EFFF42", fg: "#0A0A0A" } },
  floorpass: { accent: "#C74416", onAccent: "#FFFFFF", textPair: { bg: "#C74416", fg: "#FFFFFF" } },
  gelar: { accent: "#141414", onAccent: "#FFF4E1", textPair: { bg: "#141414", fg: "#FFF4E1" } },
  fangir: { accent: "#002366", onAccent: "#FFFFFF", textPair: { bg: "#002366", fg: "#FFFFFF" } },
  // FanHub keeps its own tokens (DS-2).
  fanhub: null,
};

/** Retired colours (with their leading #) and the v0.2 token that replaces each. */
export const legacyColourMap: Record<string, TokenName> = Object.fromEntries(
  RETIRED_COLOURS.map((c) => [`#${c.hex}`, c.replacement as TokenName]),
);
