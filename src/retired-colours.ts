// Colours retired by v0.2 (Ade, 15 December 2026, R2). None may come back in a Kultura repo.
// Hex values are stored without their leading # so this list can travel in the files it
// guards: the finder reads a colour only as #hex or rgb(), never as bare letters.
// scripts/check-retired-colours.mjs carries the same list for repos that copy the check in;
// tests/retired-colours.test.ts keeps the two identical.

export interface RetiredColour {
  /** Six hex digits, upper case, no #. */
  hex: string;
  /** Where it was used. */
  was: string;
  /** The v0.2 token that replaces it. */
  replacement: string;
}

export const RETIRED_COLOURS: readonly RetiredColour[] = [
  { hex: "EE2F42", was: "kit red-500, store red", replacement: "signal" },
  { hex: "C81E2F", was: "kit red-700", replacement: "action" },
  { hex: "C81E30", was: "grading and PSA site red", replacement: "action" },
  { hex: "B0182A", was: "kit red-800", replacement: "action-press" },
  { hex: "A81828", was: "store pressed red", replacement: "action-press" },
  { hex: "9E1624", was: "grading back office dark red", replacement: "action-press" },
  { hex: "6E6E76", was: "kit muted, store meta grey (4.2:1 on bone)", replacement: "ink-quiet" },
  { hex: "999999", was: "grading meta grey (2.9:1 on white)", replacement: "ink-quiet" },
];

export interface RetiredColourFinding {
  line: number;
  hex: string;
  found: string;
}

const HEX = /(?<![&\w])#([0-9a-f]{3,8})(?![0-9a-f])/gi;
const RGB = /rgba?\(\s*(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})(?![\d.])/gi;

const byHex = new Map(RETIRED_COLOURS.map((c) => [c.hex, c]));
const byRgb = new Map(
  RETIRED_COLOURS.map((c) => [[0, 2, 4].map((i) => parseInt(c.hex.slice(i, i + 2), 16)).join(","), c]),
);

/** The six-digit form of a 3, 4, 6 or 8 digit hex colour (alpha dropped), upper case. */
function sixDigits(digits: string): string | null {
  const d = digits.toUpperCase();
  if (d.length === 3 || d.length === 4) return d.slice(0, 3).split("").map((c) => c + c).join("");
  if (d.length === 6 || d.length === 8) return d.slice(0, 6);
  return null;
}

export interface FindRetiredOptions {
  /**
   * Read 3 and 4 digit hex (the short form of the retired grey). Default true. The sweeps
   * turn it off for Markdown, where an issue number of three nines would read as a colour.
   */
  shortForms?: boolean;
}

/** Text files where a short hex is prose (an issue number), not a colour. */
export const PROSE_FILE = /\.(md|markdown|txt)$/i;

/** Every retired colour in `text`, written as #hex (any case, short or with alpha) or rgb(). */
export function findRetiredColours(text: string, opts: FindRetiredOptions = {}): RetiredColourFinding[] {
  const shortForms = opts.shortForms ?? true;
  const findings: RetiredColourFinding[] = [];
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
