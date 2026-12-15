import { readFileSync } from "node:fs";
import postcss from "postcss";
import { describe, expect, it } from "vitest";
import { contrastRatio } from "../src/contrast";
import { emitNuxtUiCss, emitTailwindTheme, emitTokensCss } from "../src/emit";
import { nuxtUiAppConfig, nuxtUiAppConfigDecision, nuxtUiPageBackground, nuxtUiVariables } from "../src/nuxt-ui";
import { SHADES } from "../src/scale";
import { KIT_VERSION, productPresets, provisionalTokens, tokenDefinitions, tokens, type TokenName } from "../src/tokens";

const css = readFileSync("src/css/tokens.css", "utf8");
const rootBlock = /:root\{([\s\S]*?)\n\}/.exec(css)?.[1] ?? "";
const declared = (block: string) =>
  Object.fromEntries(Array.from(block.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/--k-([\w-]+):([^;]+);/g), (m) => [m[1], (m[2] ?? "").trim()]));
const pkg = JSON.parse(readFileSync("package.json", "utf8")) as { version: string; exports: Record<string, unknown> };
const status = readFileSync("STATUS.md", "utf8");

describe("one token source", () => {
  it("is the version in package.json", () => {
    expect(KIT_VERSION).toBe(pkg.version);
    expect(pkg.version).toBe("0.2.0");
  });

  it("emits the committed tokens.css, theme.css and nuxt-ui.css exactly", () => {
    expect(readFileSync("src/css/tokens.css", "utf8")).toBe(emitTokensCss());
    expect(readFileSync("src/css/theme.css", "utf8")).toBe(emitTailwindTheme());
    expect(readFileSync("src/css/nuxt-ui.css", "utf8")).toBe(emitNuxtUiCss());
  });

  it("ships the three files in dist with tokens.css inlined", () => {
    expect(readFileSync("dist/tokens.css", "utf8")).toBe(css.trimEnd() + "\n");
    for (const f of ["theme", "nuxt-ui"]) {
      const built = readFileSync(`dist/${f}.css`, "utf8");
      expect(built, f).toContain(css.trim());
      expect(built, f).not.toContain('@import "./tokens.css"');
    }
    expect(pkg.exports["./theme.css"]).toBe("./dist/theme.css");
    expect(pkg.exports["./nuxt-ui.css"]).toBe("./dist/nuxt-ui.css");
  });

  it("parses as CSS", () => {
    for (const f of ["tokens", "theme", "nuxt-ui"]) expect(() => postcss.parse(readFileSync(`dist/${f}.css`, "utf8")), f).not.toThrow();
  });
});

describe("tokens.css", () => {
  const root = declared(rootBlock);

  it("declares every token: its value, or var() of the v0.2 colour for a v0.1 name", () => {
    for (const [name, def] of Object.entries(tokenDefinitions)) {
      expect(root[name], name).toBe(def.aliasOf ? `var(--k-${def.aliasOf})` : def.value);
    }
  });

  it("resolves every v0.1 name to a v0.2 colour", () => {
    expect(tokens["red-500"]).toBe(tokens.signal);
    expect(tokens["red-700"]).toBe(tokens.action);
    expect(tokens["red-800"]).toBe(tokens["action-press"]);
    expect(tokens.surface).toBe(tokens.bone);
    expect(tokens.muted).toBe(tokens["ink-quiet"]);
    expect(tokens["amber-text"]).toBe(tokens.wait);
    expect(tokens.green).toBe(tokens.good);
  });

  it("keeps every v0.1 name", () => {
    const v01 = ["red-500", "red-700", "red-800", "ink", "paper", "surface", "line", "muted", "amber-text", "amber-tint", "amber-line", "green", "green-tint", "font", "mono", "radius-pill", "radius-console", "radius-card", "fast", "base", "slow", "ease"];
    for (const n of v01) expect(root[n], n).toBeDefined();
    expect(root.accent).toBe("var(--k-red-500)");
    expect(root["on-accent"]).toBe("#FFFFFF");
  });

  it("declares nothing that the source lacks, apart from the accent slot", () => {
    const extra = Object.keys(root).filter((k) => !(k in tokens));
    expect(extra.sort()).toEqual(["accent", "on-accent"]);
  });

  it("carries the colours Ade decided on 15 December 2026 (R2)", () => {
    expect({
      paper: tokens.paper, card: tokens.card, bone: tokens.bone, ink: tokens.ink, quiet: tokens["ink-quiet"],
      action: tokens.action, signal: tokens.signal, line: tokens.line, field: tokens["field-border"], good: tokens.good, wait: tokens.wait,
    }).toEqual({
      paper: "#F7F4F0", card: "#FFFFFF", bone: "#EDE9DE", ink: "#151716", quiet: "#5F5E5A",
      action: "#C21F32", signal: "#ED3341", line: "#D6D1C4", field: "#857F73", good: "#1F7A4D", wait: "#9A5B00",
    });
  });

  it("keeps the UD-03 AAA warning text under its own name, apart from wait (R2)", () => {
    expect(tokens["warning-text-aaa"]).toBe("#6B4500");
    expect(tokens["amber-text"]).toBe(tokens.wait);
  });

  it("carries the type, size and motion values of the direction doc", () => {
    expect(["display", "title", "section", "body", "label", "caption"].map((s) => tokens[`text-${s}` as TokenName])).toEqual(["34px", "28px", "22px", "17px", "15px", "13px"]);
    expect([tokens["text-floor-phone"], tokens["text-floor-desktop"]]).toEqual(["13px", "12px"]);
    expect([tokens["tracking-display"], tokens["tracking-label"]]).toEqual(["-0.01em", "0.01em"]);
    expect(tokens["num-price"]).toBe("tabular-nums");
    expect([tokens["header-h"], tokens.target, tokens["btn-primary-h-phone"], tokens["btn-primary-h"], tokens["radius-pill"]]).toEqual(["56px", "44px", "48px", "44px", "9999px"]);
    expect([tokens.press, tokens.release, tokens["ease-standard"]]).toEqual(["80ms", "120ms", "cubic-bezier(0.2, 0, 0, 1)"]);
    expect([tokens.shared, tokens["sheet-open"], tokens["sheet-close"], tokens["ease-sheet-close"]]).toEqual(["280ms", "320ms", "220ms", "cubic-bezier(0.4, 0, 1, 1)"]);
    expect([tokens["reveal-turn"], tokens["reveal-settle"], tokens["fade-reduced"], tokens["press-scale"], tokens["tilt-max"]]).toEqual(["600ms", "200ms", "120ms", "0.97", "6deg"]);
  });

  it("opens sheets on a spring that never overshoots and ends at rest", () => {
    const pts = /^linear\((.*)\)$/.exec(tokens["ease-sheet-open"])?.[1]?.split(",").map(Number) ?? [];
    expect(pts.length).toBeGreaterThan(8);
    expect(pts[0]).toBe(0);
    expect(pts.at(-1)).toBe(1);
    for (let i = 1; i < pts.length; i++) {
      expect(pts[i]!).toBeGreaterThanOrEqual(pts[i - 1]!);
      expect(pts[i]!).toBeLessThanOrEqual(1);
    }
  });

  it("turns every transition into a 120 ms cross-fade under reduced motion", () => {
    const reduced = declared(/@media \(prefers-reduced-motion:reduce\)\{:root\{([\s\S]*?)\}\}/.exec(css)?.[1] ?? "");
    for (const n of ["shared", "sheet-open", "sheet-close", "reveal-settle"]) expect(reduced[n], n).toBe("120ms");
    expect(reduced["reveal-turn"]).toBe("0ms");
    expect(reduced["press-scale"]).toBe("1");
    expect(reduced["tilt-max"]).toBe("0deg");
    expect(reduced["ease-sheet-open"]).toBe("linear");
  });

  it("sets each product preset in CSS to the JS preset", () => {
    for (const [product, preset] of Object.entries(productPresets)) {
      const block = new RegExp(`\\[data-k-product="${product}"\\][^{]*\\{([^}]*)\\}`).exec(css)?.[1];
      if (preset === null) {
        expect(block, `${product} sets no accent (DS-2)`).toBeUndefined();
        continue;
      }
      expect(block, product).toBeDefined();
      const d = declared(block ?? "");
      expect(d.accent, product).toBe(preset.accent);
      expect(d["on-accent"], product).toBe(preset.onAccent);
    }
  });
});

describe("hand-written fallbacks follow the token source", () => {
  it("footer strip band is signal red and the card viewer focus fallback is action-press", () => {
    expect(readFileSync("src/css/footer-strip.css", "utf8")).toContain(`--k-strip-bg:${tokens.signal};`);
    expect(readFileSync("src/css/card-viewer.css", "utf8")).toContain(`var(--k-red-800,${tokens["action-press"]})`);
  });
});

describe("PROVISIONAL values", () => {
  const ids = new Set([
    ...Object.values(provisionalTokens),
    ...Object.values(nuxtUiVariables).flatMap((v) => (v.provisional ? [v.provisional] : [])),
  ]);

  it("are none left in v0.2: Q-HK-9 is open but ships no value", () => {
    expect([...ids]).toEqual([]);
    expect(css).not.toContain("PROVISIONAL Q-HK");
  });

  it("are marked in the emitted files", () => {
    for (const [name, id] of Object.entries(provisionalTokens)) expect(css, name).toMatch(new RegExp(`--k-${name}:[^;]+; /\\*[^*]*PROVISIONAL ${id}`));
  });

  it("each have a question filed in STATUS.md", () => {
    for (const id of ids) expect(status, id).toMatch(new RegExp(`\\*\\*${id}\\*\\*`));
  });
});

describe("values the main session decided on 15 December 2026", () => {
  const decided = (id: string) => `main session, 15 December 2026 (${id})`;

  it("carry the decision in the source and in tokens.css, and are no longer PROVISIONAL", () => {
    const expected: Record<string, string> = { "space-1": "Q-HK-2", "space-8": "Q-HK-2", "layer-raised": "Q-HK-3", "layer-toast": "Q-HK-3", "ease-reveal": "Q-HK-4", "action-600": "Q-HK-5", "neutral-50": "Q-HK-5" };
    for (const [name, id] of Object.entries(expected)) {
      expect(tokenDefinitions[name as TokenName].decided, name).toBe(decided(id));
      expect(tokenDefinitions[name as TokenName].provisional, name).toBeUndefined();
      expect(css, name).toMatch(new RegExp(`--k-${name}:[^;]+; /\\*[^*]*decided by ${decided(id).replace(/[()]/g, "\\$&")}`));
    }
    expect([tokens["space-1"], tokens["space-4"], tokens["space-8"]]).toEqual(["4px", "16px", "64px"]);
    expect([tokens["layer-raised"], tokens["layer-header"], tokens["layer-tabbar"], tokens["layer-sheet"], tokens["layer-toast"]]).toEqual(["10", "20", "30", "40", "50"]);
    expect(tokens["ease-reveal"]).toBe(tokens["ease-standard"]);
    for (const v of ["--ui-error", "--ui-info"]) expect(nuxtUiVariables[v]!.decided, v).toBe(decided("Q-HK-6"));
    for (const v of ["--ui-bg", "--ui-radius"]) expect(nuxtUiVariables[v]!.decided, v).toBe(decided("Q-HK-7"));
    expect(nuxtUiAppConfigDecision).toBe(decided("Q-HK-5"));
  });

  it("settles pressed action red by Ade's shell board approval (Q-HK-1)", () => {
    expect(tokens["action-press"]).toBe("#A11A2A");
    expect(tokenDefinitions["action-press"].decided).toBe("Ade, 15 December 2026 (Q-HK-1, shell board approval)");
    expect(tokenDefinitions["action-press"].provisional).toBeUndefined();
  });

  it("carries the desktop type scale of the approved boards and keeps the phone scale (Q-HK-8)", () => {
    const desktop = ["display", "title", "section", "subsection", "lead", "body", "label", "caption"].map(
      (s) => `${tokens[`text-desktop-${s}` as TokenName]}/${tokens[`leading-desktop-${s}` as TokenName]}`,
    );
    expect(desktop).toEqual(["40px/46px", "34px/40px", "28px/34px", "22px/28px", "20px/26px", "17px/24px", "15px/20px", "13px/18px"]);
    expect([tokens["weight-head"], tokens["weight-body"], tokens["weight-label"]]).toEqual(["600", "400", "500"]);
    expect(tokens["text-floor-desktop"]).toBe("12px");
    expect(["display", "title", "section", "body", "label", "caption"].map((s) => tokens[`text-${s}` as TokenName])).toEqual(["34px", "28px", "22px", "17px", "15px", "13px"]);
    for (const s of ["display", "title", "section", "subsection", "lead", "body", "label", "caption"]) {
      expect(tokenDefinitions[`text-desktop-${s}` as TokenName].decided, s).toBe("main session, 15 December 2026 (Q-HK-8, approved 1440 boards)");
    }
  });

  it("tracks -0.01em at 28 px and above, +0.01em on labels, and nothing else (Q-HK-8)", () => {
    const theme = readFileSync("src/css/theme.css", "utf8");
    const tracked = Array.from(theme.matchAll(/--text-(k-[\w-]+)--letter-spacing:var\(--k-tracking-(\w+)\)/g), (m) => `${m[1]} ${m[2]}`);
    expect(tracked.sort()).toEqual([
      "k-desktop-display display", "k-desktop-label label", "k-desktop-section display", "k-desktop-title display",
      "k-display display", "k-label label", "k-title display",
    ]);
  });

  it("anchors the action red scale on the R2 colours (Q-HK-5)", () => {
    expect(tokens["action-600"]).toBe(tokens.action);
    expect(tokens["action-600"]).toBe("#C21F32");
    expect(tokens["action-700"]).toBe(tokens["action-press"]);
  });

  it("runs the warm neutral through paper, bone, line, field border, quiet ink and ink (Q-HK-5)", () => {
    expect([tokens["neutral-50"], tokens["neutral-100"], tokens["neutral-200"], tokens["neutral-400"], tokens["neutral-600"], tokens["neutral-900"]]).toEqual([
      tokens.paper, tokens.bone, tokens.line, tokens["field-border"], tokens["ink-quiet"], tokens.ink,
    ]);
  });

  it("gives both scales eleven shades that darken step by step", () => {
    const lum = (hex: string) => contrastRatio(hex, "#000000");
    for (const scale of ["action", "neutral"]) {
      const values = SHADES.map((sh) => tokens[`${scale}-${sh}` as TokenName]);
      expect(values.every((v) => /^#[0-9A-F]{6}$/.test(v)), scale).toBe(true);
      for (let i = 1; i < values.length; i++) expect(lum(values[i]!), `${scale}-${SHADES[i]}`).toBeLessThan(lum(values[i - 1]!));
    }
  });

  it("points Nuxt UI's primary and neutral at the kit scales", () => {
    expect(nuxtUiAppConfig.ui.colors.primary).toBe("k-action");
    expect(nuxtUiAppConfig.ui.colors.neutral).toBe("k-neutral");
    for (const sh of SHADES) {
      expect(nuxtUiVariables[`--ui-color-primary-${sh}`]!.value).toBe(`var(--k-action-${sh})`);
      expect(nuxtUiVariables[`--ui-color-neutral-${sh}`]!.value).toBe(`var(--k-neutral-${sh})`);
    }
  });

  it("puts white cards on paper pages in back offices, 4 px radius (Q-HK-7)", () => {
    expect(nuxtUiVariables["--ui-bg"]!.value).toBe("var(--k-card)");
    expect(nuxtUiPageBackground).toBe("var(--k-paper)");
    expect(readFileSync("src/css/nuxt-ui.css", "utf8")).toContain("body{background-color:var(--k-paper)}");
    expect(nuxtUiVariables["--ui-radius"]!.value).toBe("0.25rem");
  });
});

describe("Tailwind 4 theme", () => {
  const theme = readFileSync("src/css/theme.css", "utf8");
  const block = /@theme inline\{([\s\S]*?)\n\}/.exec(theme)?.[1] ?? "";

  it("maps every colour, both names, to a utility", () => {
    for (const [name, def] of Object.entries(tokenDefinitions)) {
      if (def.group === "colour" || def.group === "alias") expect(block, name).toContain(`--color-k-${name}:var(--k-${name});`);
    }
    expect(block).toContain("--color-k-accent:var(--k-accent);");
  });

  it("maps fonts, the type scale with its tracking, radii and easings", () => {
    for (const line of [
      "--font-k:var(--k-font);", "--font-k-mono:var(--k-mono);",
      "--text-k-display:var(--k-text-display);", "--text-k-display--letter-spacing:var(--k-tracking-display);",
      "--text-k-label--letter-spacing:var(--k-tracking-label);", "--text-k-caption:var(--k-text-caption);",
      "--radius-k-pill:var(--k-radius-pill);", "--ease-k-standard:var(--k-ease-standard);", "--ease-k-sheet-open:var(--k-ease-sheet-open);",
      "--spacing-k-header-h:var(--k-header-h);", "--breakpoint-k-desktop:640px;",
    ]) expect(block, line).toContain(line);
  });
});

describe("Nuxt UI theme", () => {
  const nuxt = readFileSync("src/css/nuxt-ui.css", "utf8");

  it("sets the semantic variables Nuxt UI 4 reads to kit tokens", () => {
    for (const v of ["--ui-primary", "--ui-text", "--ui-text-muted", "--ui-text-dimmed", "--ui-bg", "--ui-bg-elevated", "--ui-border", "--ui-border-accented", "--ui-radius"]) {
      expect(nuxtUiVariables[v], v).toBeDefined();
      expect(nuxt, v).toContain(`${v}:${nuxtUiVariables[v]!.value};`);
    }
    expect(nuxtUiVariables["--ui-primary"]!.value).toBe("var(--k-action)");
    expect(nuxtUiVariables["--ui-text"]!.value).toBe("var(--k-ink)");
    expect(nuxtUiVariables["--ui-text-muted"]!.value).toBe("var(--k-ink-quiet)");
    expect(nuxtUiVariables["--ui-header-height"], "the 56 px header is the collectors' shell, not the staff look").toBeUndefined();
  });

  it("points every var() at a token the kit declares", () => {
    for (const [prop, v] of Object.entries(nuxtUiVariables)) {
      for (const m of v.value.matchAll(/var\(--k-([\w-]+)\)/g)) expect(m[1]! in tokens, `${prop} reads --k-${m[1]}`).toBe(true);
    }
  });

  it("never colours errors red (house rule)", () => {
    expect(nuxtUiVariables["--ui-error"]!.value).not.toMatch(/action|signal|red/);
    expect(nuxtUiAppConfig.ui.colors.error).not.toBe("red");
  });

  it("gives app.config the colour aliases Nuxt UI expects", () => {
    expect(Object.keys(nuxtUiAppConfig.ui.colors).sort()).toEqual(["error", "info", "neutral", "primary", "secondary", "success", "warning"]);
    const theme = readFileSync("src/css/theme.css", "utf8");
    for (const name of ["k-action", "k-neutral"]) for (const sh of SHADES) expect(theme, `${name}-${sh}`).toContain(`--color-${name}-${sh}:`);
  });
});
