#!/usr/bin/env node
// Builds the CSS entry points into dist/. Runs after tsup.
// First writes the three token files to src/css/ from the one token source (src/tokens.ts,
// through the emitters in the built dist/index.js). Readable files keep the source text
// exactly (token values stay as written); lightningcss validates every entry and produces
// the minified vendored bundle.
import { bundle, browserslistToTargets } from "lightningcss";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const targets = browserslistToTargets(["chrome >= 90", "safari >= 14", "firefox >= 90", "samsung >= 15"]);

/** Inlines @import "./x.css" lines, keeping every other byte as written. */
function concat(file, seen = new Set()) {
  if (seen.has(file)) return "";
  seen.add(file);
  return readFileSync(file, "utf8").replace(/^@import\s+"(\.\/[^"]+)";\s*$/gm, (_, rel) => concat(join(dirname(file), rel), seen).trimEnd());
}

const kit = await import(new URL("../dist/index.js", import.meta.url).href);
for (const [file, emit] of [
  ["src/css/tokens.css", kit.emitTokensCss],
  ["src/css/theme.css", kit.emitTailwindTheme],
  ["src/css/nuxt-ui.css", kit.emitNuxtUiCss],
]) {
  writeFileSync(file, emit());
  console.log(`${file} written from src/tokens.ts`);
}

const readable = [
  ["src/css/tokens.css", "dist/tokens.css"],
  ["src/css/base.css", "dist/base.css"],
  ["src/css/footer.css", "dist/footer.css"],
  ["src/css/motion.css", "dist/motion.css"],
  ["src/css/theme.css", "dist/theme.css"],
  ["src/css/nuxt-ui.css", "dist/nuxt-ui.css"],
];

mkdirSync("dist", { recursive: true });
for (const [from, to] of readable) {
  bundle({ filename: from, targets, errorRecovery: false }); // throws on invalid CSS
  const code = concat(from).trimEnd() + "\n";
  writeFileSync(to, code);
  console.log(`${to} ${code.length} bytes`);
}
const min = bundle({ filename: "src/css/base.css", minify: true, targets }).code;
writeFileSync("dist/kultura-house-kit.css", min);
console.log(`dist/kultura-house-kit.css ${min.length} bytes (minified)`);
copyFileSync("src/ecosystem.json", "dist/ecosystem.json");
