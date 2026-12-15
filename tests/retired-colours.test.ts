// Colours retired by v0.2 (Ade, 15 December 2026, R2) must not come back. This sweep reads every
// tracked text file, dist/ included, as the arrow sweep does. Product repos copy
// scripts/check-retired-colours.mjs and run it in CI.
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { findRetiredColours, PROSE_FILE, RETIRED_COLOURS } from "../src/retired-colours";
// @ts-expect-error plain JS module with no type declarations
import * as script from "../scripts/check-retired-colours.mjs";

const trackedFiles = () =>
  execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" })
    .split("\n")
    .filter((f) => f && !SKIP.some((re) => re.test(f)));

const SKIP = (script as { SKIP: RegExp[] }).SKIP;
const scriptList = (script as { RETIRED: string[] }).RETIRED;
const scriptFind = (script as { findRetiredColours: typeof findRetiredColours }).findRetiredColours;
const scriptProse = (script as { PROSE_FILE: RegExp }).PROSE_FILE;
const h = (hex: string) => "#" + hex; // keeps the literals out of this file
const fn = (name: string, args: string) => `${name}(${args})`; // the same for rgb()

describe("retired colour list", () => {
  it("holds the eight colours of the decision", () => {
    expect(RETIRED_COLOURS.map((c) => c.hex)).toEqual(["EE2F42", "C81E2F", "C81E30", "B0182A", "A81828", "9E1624", "6E6E76", "999999"]);
  });

  it("is the same list in the copyable script, with the same prose rule", () => {
    expect(scriptList).toEqual(RETIRED_COLOURS.map((c) => c.hex));
    expect(scriptProse.source).toBe(PROSE_FILE.source);
  });
});

describe.each([
  ["package finder", findRetiredColours],
  ["script finder", scriptFind],
])("%s", (_name, find) => {
  it("finds each colour as hex in any case, short, and with alpha", () => {
    for (const c of RETIRED_COLOURS) {
      expect(find(`color:${h(c.hex)}`), c.hex).toHaveLength(1);
      expect(find(`color:${h(c.hex.toLowerCase())}`), c.hex).toHaveLength(1);
      expect(find(`color:${h(c.hex)}CC`), `${c.hex} with alpha`).toHaveLength(1);
    }
    expect(find(`color:${h("999")}`)).toHaveLength(1);
    expect(find(`color:${h("999")}8`)).toHaveLength(1);
  });

  it("finds each colour as rgb() and rgba(), with commas or spaces", () => {
    expect(find(`background:${fn("rgb", "238, 47, 66")}`)).toHaveLength(1);
    expect(find(`background:${fn("rgba", "200,30,47,.5")}`)).toHaveLength(1);
    expect(find(`color:${fn("rgb", "153 153 153 / 50%")}`)).toHaveLength(1);
    expect(find(`expect(bg).toBe("${fn("rgb", "110, 110, 118")}")`)).toHaveLength(1);
  });

  it("reports the line", () => {
    expect(find(`a\nb ${h("C81E30")}\nc`)).toEqual([{ line: 2, hex: "C81E30", found: h("C81E30") }]);
  });

  it("leaves the v0.2 colours, bare hex, longer hex and issue numbers alone", () => {
    const clean = [
      "--k-action:#C21F32; --k-signal:#ED3341; --k-ink-quiet:#5F5E5A; --k-action-press:#A51B2B;",
      'const RETIRED = ["EE2F42", "999999"];',
      `commit ${h("c81e2f0")} and ${h("999999a")} and PR #24 and ${h("9999")}`,
      "rgb(237, 51, 65) rgb(194, 31, 50)",
    ].join("\n");
    const found = find(clean);
    // Four nines after a # is a 4-digit hex colour (999 with alpha), so it is a find; nothing else is.
    expect(found.map((f) => f.found)).toEqual([h("9999")]);
  });

  it("reads issue numbers and entities as prose: no short form in Markdown, never after &", () => {
    expect(find(`Merged in PR ${h("999")} and ${h("9999")}.`, { shortForms: false })).toEqual([]);
    expect(find(`&${h("999")}; &${h("x999")};`)).toEqual([]);
    expect(find(`color ${h("999999")} in a note`, { shortForms: false })).toHaveLength(1);
  });

  it("does not read a longer number in rgb() as a retired colour", () => {
    expect(find(fn("rgb", "238, 47, 660"))).toEqual([]);
    expect(find(fn("rgb", "238, 47, 66.5"))).toEqual([]);
  });
});

describe("no retired colour in the kit", () => {
  const files = trackedFiles();

  it("reads the sources, the docs, the tests and the built files", () => {
    for (const f of ["README.md", "CHANGELOG.md", "src/css/tokens.css", "examples/index.html", "e2e/examples.spec.ts", "tests/__snapshots__/buttons.test.ts.snap", "dist/base.css", "dist/index.js", "dist/kultura-house-kit.css", "dist/kultura-house-kit.js"]) {
      expect(files).toContain(f);
    }
  });

  it("has none in any tracked text file", () => {
    const problems: string[] = [];
    for (const file of files) {
      let text: string;
      try {
        text = readFileSync(file, "utf8");
      } catch {
        continue;
      }
      for (const f of findRetiredColours(text, { shortForms: !PROSE_FILE.test(file) })) problems.push(`${file}:${f.line}: ${f.found}`);
    }
    expect(problems).toEqual([]);
  });

  it("passes the copyable script, run as a product repo would", () => {
    const out = execFileSync("node", ["scripts/check-retired-colours.mjs"], { encoding: "utf8", stdio: "pipe" });
    expect(out).toMatch(/^Retired colours: \d+ files clean\.$/m);
  });
});

describe("the copyable script in another repository", () => {
  const scriptPath = resolve("scripts/check-retired-colours.mjs");
  const repo = (files: Record<string, string>) => {
    const dir = mkdtempSync(join(tmpdir(), "retired-"));
    execFileSync("git", ["init", "-q"], { cwd: dir });
    for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
    return dir;
  };
  const run = (dir: string, ...args: string[]) => spawnSync("node", [scriptPath, ...args], { cwd: dir, encoding: "utf8" });

  it("fails with file and line on a retired colour", () => {
    const dir = repo({ "a.css": `.x{color:red}\n.y{color:${h("c81e30")}}\n`, "NOTES.md": `Fixed in ${h("999")}.\n` });
    try {
      const r = run(dir);
      expect(r.status).toBe(1);
      expect(r.stderr).toContain(`a.css:2: ${h("c81e30")} (retired C81E30)`);
      expect(r.stderr).not.toContain("NOTES.md");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("does not run, and does not throw, when imported from a path that is not a file", () => {
    const r = spawnSync("node", ["--input-type=module", "-e", `import(${JSON.stringify(pathToFileURL(scriptPath).href)}).then((m) => console.log(typeof m.findRetiredColours))`, "/no/such/file"], { encoding: "utf8" });
    expect(r.status).toBe(0);
    expect(r.stdout.trim()).toBe("function");
  });

  it("passes a clean repository and leaves out excluded paths", () => {
    const dir = repo({ "a.css": `.x{color:#C21F32}\n`, "vendor.css": `.y{color:${h("EE2F42")}}\n` });
    try {
      const r = run(dir, "vendor.css");
      expect(r.status).toBe(0);
      expect(r.stdout).toMatch(/1 files clean/);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
