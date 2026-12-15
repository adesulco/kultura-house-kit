#!/usr/bin/env node
// Fails when a retired Kultura colour (house kit v0.2, Ade, 15 December 2026, R2) appears in any
// tracked text file of the repository it runs in. One file with no dependencies: a product
// repo copies it in and runs `node scripts/check-retired-colours.mjs` in CI.
// A colour counts when written as #hex (any case, 3, 4, 6 or 8 digits) or as rgb()/rgba().
// Hex values are kept here without their # so this file passes its own check.
// In Markdown and .txt files only six and eight digit hex counts, so an issue number
// of three nines is not read as the grey. An HTML numeric entity is never read.
// Optional arguments: paths (prefix match) to leave out, for example a vendored file.
import { execFileSync } from "node:child_process";
import { readFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const RETIRED = ["EE2F42", "C81E2F", "C81E30", "B0182A", "A81828", "9E1624", "6E6E76", "999999"];

export const SKIP = [/(^|\/)pnpm-lock\.yaml$/, /(^|\/)package-lock\.json$/, /(^|\/)yarn\.lock$/, /\.(png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|pdf|zip)$/i];
const HEX = /(?<![&\w])#([0-9a-f]{3,8})(?![0-9a-f])/gi;
const RGB = /rgba?\(\s*(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})(?:\s*,\s*|\s+)(\d{1,3})(?![\d.])/gi;
const rgbOf = (hex) => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(",");
const RETIRED_RGB = new Map(RETIRED.map((h) => [rgbOf(h), h]));

function sixDigits(digits) {
  const d = digits.toUpperCase();
  if (d.length === 3 || d.length === 4) return d.slice(0, 3).split("").map((c) => c + c).join("");
  if (d.length === 6 || d.length === 8) return d.slice(0, 6);
  return null;
}

export const PROSE_FILE = /\.(md|markdown|txt)$/i;

/** Every retired colour in `text`: [{ line, hex, found }]. opts.shortForms (default true) reads 3 and 4 digit hex. */
export function findRetiredColours(text, opts = {}) {
  const shortForms = opts.shortForms ?? true;
  const out = [];
  text.split("\n").forEach((content, i) => {
    for (const m of content.matchAll(HEX)) {
      if (!shortForms && m[1].length < 6) continue;
      const six = sixDigits(m[1]);
      if (six && RETIRED.includes(six)) out.push({ line: i + 1, hex: six, found: m[0] });
    }
    for (const m of content.matchAll(RGB)) {
      const hex = RETIRED_RGB.get([m[1], m[2], m[3]].map(Number).join(","));
      if (hex) out.push({ line: i + 1, hex, found: m[0] });
    }
  });
  return out;
}

function main(exclude) {
  const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" })
    .split("\n")
    .filter((f) => f && !SKIP.some((re) => re.test(f)) && !exclude.some((p) => f.startsWith(p)));
  const problems = [];
  for (const file of files) {
    let text;
    try {
      text = readFileSync(file, "utf8");
    } catch {
      continue;
    }
    for (const f of findRetiredColours(text, { shortForms: !PROSE_FILE.test(file) })) problems.push(`${file}:${f.line}: ${f.found} (retired ${f.hex})`);
  }
  if (problems.length) {
    console.error("Retired colours found. Use the house kit v0.2 tokens instead:\n" + problems.map((p) => `  ${p}`).join("\n"));
    process.exit(1);
  }
  console.log(`Retired colours: ${files.length} files clean.`);
}

// Run when called as a script (through a symlink too), not when imported.
function calledAsScript() {
  try {
    return !!process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false; // argv[1] is not a real file: imported, not run
  }
}
if (calledAsScript()) main(process.argv.slice(2));
