// Emitters: the token source (tokens.ts) written out three ways. scripts/build-css.mjs writes
// their output to src/css/ (committed, then bundled into dist/); tests/tokens.test.ts fails
// when a committed file differs from what these return.
import { nuxtUiPageBackground, nuxtUiVariables } from "./nuxt-ui";
import { KIT_VERSION, productPresets, tokenDefinitions, type TokenDef, type TokenGroup, type TokenName } from "./tokens";

const GENERATED = "Generated from src/tokens.ts by scripts/build-css.mjs. Edit that file, not this one.";

const HEADINGS: Record<TokenGroup, string> = {
  colour: "colour (Ade, 15 December 2026, R2)",
  scale: "50 to 950 scales generated from the R2 colours",
  alias: "v0.1 names, kept: each points at its v0.2 colour",
  type: "type: Outfit, mono for cert and order numbers only; phone scale 34/28/22/17/15/13",
  size: "sizes",
  radius: "radius (v0.1)",
  space: "spacing",
  layer: "layers (z-index)",
  motion: "motion: only transform and opacity animate",
};

const entries = () => Object.entries(tokenDefinitions) as [TokenName, TokenDef][];

const cssValue = (d: TokenDef) => (d.aliasOf ? `var(--k-${d.aliasOf})` : d.value);

function comment(d: TokenDef): string {
  const parts = [d.use, d.provisional ? `PROVISIONAL ${d.provisional}` : "", d.decided ? `decided by ${d.decided}` : ""].filter(Boolean);
  return parts.length ? ` /* ${parts.join("; ")} */` : "";
}

/** tokens.css: custom properties, the reduced-motion values and the product presets. */
export function emitTokensCss(): string {
  const lines: string[] = [
    `/* @kultura/house-kit tokens v${KIT_VERSION}. Custom properties only. ${GENERATED}`,
    "   PROVISIONAL marks a value that was not decided; its question is in STATUS.md. */",
    ":root{",
  ];
  let group: TokenGroup | null = null;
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
  for (const [name, d] of entries()) if (d.reduced !== undefined) lines.push(`  --k-${name}:${d.reduced};`);
  lines.push("}}");
  lines.push("");
  lines.push("/* Product accent presets. Set data-k-product on <html>. FanHub sets none (DS-2). */");
  const red = productPresets.kultura;
  lines.push(`[data-k-product="kultura"],[data-k-product="kult"],[data-k-product="kios"]{--k-accent:${red.accent};--k-on-accent:${red.onAccent};}`);
  for (const key of ["fancon", "floorpass", "gelar", "fangir"] as const) {
    const p = productPresets[key];
    lines.push(`[data-k-product="${key}"]{--k-accent:${p.accent};--k-on-accent:${p.onAccent};}`);
  }
  return lines.join("\n") + "\n";
}

// Tailwind 4 theme namespaces for each group. Layers have no namespace (z-index takes numbers),
// so they stay custom properties only.
const TW_NAMESPACE: Partial<Record<TokenGroup, (name: string) => string | null>> = {
  colour: (n) => `--color-k-${n}`,
  scale: (n) => `--color-k-${n}`,
  alias: (n) => `--color-k-${n}`,
  type: (n) => {
    if (n === "font") return "--font-k";
    if (n === "mono") return "--font-k-mono";
    if (n.startsWith("text-") && !n.startsWith("text-floor")) return `--text-k-${n.slice(5)}`;
    if (n.startsWith("tracking-")) return `--tracking-k-${n.slice(9)}`;
    if (n.startsWith("weight-")) return `--font-weight-k-${n.slice(7)}`;
    return null;
  },
  radius: (n) => `--radius-k-${n.slice("radius-".length)}`,
  space: (n) => `--spacing-k-${n.slice("space-".length)}`,
  size: (n) => `--spacing-k-${n}`,
  motion: (n) => (n.startsWith("ease-") ? `--ease-k-${n.slice(5)}` : null),
};

/** theme.css: tokens.css plus a Tailwind 4 `@theme inline` block that maps utilities to them. */
export function emitTailwindTheme(): string {
  const lines: string[] = [
    `/* @kultura/house-kit Tailwind 4 theme v${KIT_VERSION}. ${GENERATED}`,
    '   Use after Tailwind: @import "tailwindcss"; @import "@kultura/house-kit/theme.css";',
    "   Utilities read the kit's custom properties (bg-k-paper, text-k-ink, rounded-k-pill, ease-k-standard). */",
    '@import "./tokens.css";',
    "@theme inline{",
  ];
  for (const [name, d] of entries()) {
    const key = TW_NAMESPACE[d.group]?.(name);
    if (!key) continue;
    lines.push(`  ${key}:var(--k-${name});`);
    if (name.startsWith("text-desktop-")) lines.push(`  ${key}--line-height:var(--k-leading-desktop-${name.slice(13)});`);
    // Tracking: -0.01em at 28 px and above, +0.01em on labels (15 px, weight 500), none elsewhere.
    if (name.startsWith("text-") && parseInt(d.value, 10) >= 28) lines.push(`  ${key}--letter-spacing:var(--k-tracking-display);`);
    if (name === "text-label" || name === "text-desktop-label") lines.push(`  ${key}--letter-spacing:var(--k-tracking-label);`);
  }
  lines.push("  --color-k-accent:var(--k-accent);");
  lines.push("  --color-k-on-accent:var(--k-on-accent);");
  lines.push("  --breakpoint-k-desktop:640px;");
  lines.push("}");
  return lines.join("\n") + "\n";
}

/** nuxt-ui.css: tokens.css plus the Nuxt UI 4 variables set to the kit tokens. */
export function emitNuxtUiCss(): string {
  const lines: string[] = [
    `/* @kultura/house-kit Nuxt UI 4 theme v${KIT_VERSION}, the staff look (SB-4). ${GENERATED}`,
    '   Import after Nuxt UI: @import "tailwindcss"; @import "@nuxt/ui"; @import "@kultura/house-kit/nuxt-ui.css";',
    "   and merge nuxtUiAppConfig.ui.colors into app.config.ts. Light only: set ui: { colorMode: false } in nuxt.config.ts. */",
    '@import "./tokens.css";',
    ":root{",
  ];
  for (const [prop, v] of Object.entries(nuxtUiVariables)) {
    const note = v.provisional ? ` /* PROVISIONAL ${v.provisional} */` : v.decided ? ` /* decided by ${v.decided} */` : "";
    lines.push(`  ${prop}:${v.value};${note}`);
  }
  lines.push("}");
  lines.push(`body{background-color:${nuxtUiPageBackground}}`);
  return lines.join("\n") + "\n";
}
