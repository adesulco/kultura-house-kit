import { describe, expect, it } from "vitest";
import { AA_LARGE, AA_TEXT, contrastRatio } from "../src/contrast";
import { RETIRED_COLOURS } from "../src/retired-colours";
import { contrastPairs, legacyColourMap, notForText, productPresets, tokens, type TokenName } from "../src/tokens";

const value = (n: TokenName | "#FFFFFF") => (n === "#FFFFFF" ? n : tokens[n]);

describe("contrast maths", () => {
  it("matches known WCAG values", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 5);
    expect(contrastRatio("#FFFFFF", "#FFFFFF")).toBeCloseTo(1, 5);
    expect(contrastRatio("#777777", "#FFFFFF")).toBeCloseTo(4.48, 2);
  });

  it("agrees with the figures of earlier decisions that still hold", () => {
    expect(contrastRatio("#C74416", "#FFFFFF")).toBeCloseTo(4.9, 1);
    expect(contrastRatio("#E8632B", "#FFFFFF")).toBeLessThan(AA_TEXT); // retired FloorPass orange, 3.4:1
  });
});

describe("every pair the direction doc lists (15 December 2026)", () => {
  const need = { text: AA_TEXT, icon: AA_LARGE, border: AA_LARGE } as const;
  for (const p of contrastPairs) {
    const ratio = contrastRatio(value(p.fg), value(p.bg));
    it(`${p.kind}: ${p.fg} on ${p.bg} is ${ratio.toFixed(2)}:1, at least ${need[p.kind]}:1`, () => {
      expect(ratio).toBeGreaterThanOrEqual(need[p.kind]);
      if (p.doc !== undefined) expect(Math.abs(ratio - p.doc), "matches the ratio quoted in the doc").toBeLessThan(0.06);
    });
  }

  it("covers each text colour on paper and card, and each icon colour on every surface", () => {
    const has = (fg: string, bg: string, kind?: string) => contrastPairs.some((p) => p.fg === fg && p.bg === bg && (!kind || p.kind === kind));
    for (const fg of ["ink", "ink-quiet", "action", "good", "wait"]) for (const bg of ["paper", "card"]) expect(has(fg, bg, "text"), `${fg} on ${bg}`).toBe(true);
    for (const fg of ["ink", "signal"]) for (const bg of ["paper", "card", "bone"]) expect(has(fg, bg, "icon"), `${fg} icon on ${bg}`).toBe(true);
    expect(has("field-border", "paper", "border")).toBe(true);
    expect(has("#FFFFFF", "action", "text")).toBe(true);
  });

  it("keeps text off the pairs that fail, as the doc says", () => {
    for (const p of notForText) expect(contrastRatio(value(p.fg), value(p.bg)), `${p.fg} on ${p.bg}`).toBeLessThan(AA_TEXT);
    expect(contrastRatio(tokens.signal, "#FFFFFF")).toBeCloseTo(4.1, 1);
  });

  it("keeps the UD-03 warning text at AAA (7:1) on its tint, paper and card", () => {
    for (const bg of ["amber-tint", "paper", "card"] as const) expect(contrastRatio(tokens["warning-text-aaa"], tokens[bg]), bg).toBeGreaterThanOrEqual(7);
  });

  it("leaves the line colour decorative", () => {
    expect(contrastRatio(tokens.line, tokens.paper)).toBeLessThan(AA_LARGE);
  });
});

describe("product accent presets (fails under 4.5:1)", () => {
  for (const [product, preset] of Object.entries(productPresets)) {
    if (preset === null) {
      it(`${product}: keeps its own tokens`, () => expect(preset).toBeNull());
      continue;
    }
    it(`${product}: text pair ${preset.textPair.fg} on ${preset.textPair.bg} is at least 4.5:1`, () => {
      expect(contrastRatio(preset.textPair.bg, preset.textPair.fg)).toBeGreaterThanOrEqual(AA_TEXT);
    });
    it(`${product}: accent fill ${preset.onAccent} on ${preset.accent} is at least 3:1 for large type`, () => {
      expect(contrastRatio(preset.accent, preset.onAccent)).toBeGreaterThanOrEqual(AA_LARGE);
    });
  }

  it("uses action red as the text pair wherever the accent is signal red", () => {
    for (const preset of Object.values(productPresets)) {
      if (preset && preset.accent === tokens.signal) expect(preset.textPair.bg).toBe(tokens.action);
    }
  });
});

describe("retired colours", () => {
  it("map each to a v0.2 token", () => {
    for (const c of RETIRED_COLOURS) {
      const to = legacyColourMap[`#${c.hex}`];
      expect(to, c.hex).toBe(c.replacement);
      expect(to! in tokens, c.hex).toBe(true);
    }
  });

  it("are no longer the value of any token", () => {
    const values = new Set(Object.values(tokens).map((v) => v.toUpperCase()));
    for (const c of RETIRED_COLOURS) expect(values.has(`#${c.hex}`), c.hex).toBe(false);
  });

  it("include the two meta greys the doc names, which fail where they are used", () => {
    const grey = (hex: string) => `#${RETIRED_COLOURS.find((c) => c.hex === hex)!.hex}`;
    expect(contrastRatio(grey("999999"), "#FFFFFF")).toBeLessThan(3);
    expect(contrastRatio(grey("6E6E76"), tokens.bone)).toBeLessThan(AA_TEXT);
  });
});
