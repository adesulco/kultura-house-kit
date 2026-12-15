// 50 to 950 colour scales generated from the R2 colours (Q-HK-5, main session, 15 December
// 2026). Anchor shades are the R2 values exactly; the shades between are mixed in OKLab, so
// steps look even. Nuxt UI reads them for its primary and neutral shade utilities.

type Rgb = [number, number, number];

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function hexToLinear(hex: string): Rgb {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => toLinear(parseInt(h.slice(i, i + 2), 16) / 255)) as Rgb;
}

function linearToHex(rgb: Rgb): string {
  return (
    "#" +
    rgb
      .map((c) => Math.round(Math.min(1, Math.max(0, toGamma(c))) * 255).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function toOklab([r, g, b]: Rgb): Rgb {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function fromOklab([L, a, b]: Rgb): Rgb {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** `from` mixed toward `to` by t (0 keeps `from`), in OKLab. */
export function mix(from: string, to: string, t: number): string {
  const a = toOklab(hexToLinear(from));
  const b = toOklab(hexToLinear(to));
  return linearToHex(fromOklab([0, 1, 2].map((i) => a[i]! + (b[i]! - a[i]!) * t) as Rgb));
}

export const SHADES = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"] as const;
export type Shade = (typeof SHADES)[number];

/** Action red: 600 is action, 700 is action-press; lighter shades toward white, darker toward ink. */
export function actionScale(action: string, press: string, ink: string): Record<Shade, string> {
  const w = "#FFFFFF";
  return {
    "50": mix(action, w, 0.94),
    "100": mix(action, w, 0.88),
    "200": mix(action, w, 0.74),
    "300": mix(action, w, 0.56),
    "400": mix(action, w, 0.36),
    "500": mix(action, w, 0.16),
    "600": action,
    "700": press,
    "800": mix(press, ink, 0.3),
    "900": mix(press, ink, 0.55),
    "950": mix(press, ink, 0.78),
  };
}

/** Warm neutral through paper (50), bone (100), line (200), field border (400), quiet ink (600) and ink (900). */
export function neutralScale(c: { paper: string; bone: string; line: string; field: string; quiet: string; ink: string }): Record<Shade, string> {
  return {
    "50": c.paper,
    "100": c.bone,
    "200": c.line,
    "300": mix(c.line, c.field, 0.5),
    "400": c.field,
    "500": mix(c.field, c.quiet, 0.5),
    "600": c.quiet,
    "700": mix(c.quiet, c.ink, 0.4),
    "800": mix(c.quiet, c.ink, 0.7),
    "900": c.ink,
    "950": mix(c.ink, "#000000", 0.4),
  };
}
