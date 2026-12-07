// Fails the build when source code uses a --ds-* variable that tokens.css does not define.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = fileURLToPath(new URL("../src/", import.meta.url));
const tokensCss = readFileSync(join(SRC, "styles/tokens.css"), "utf8");
const defined = new Set([...tokensCss.matchAll(/(--ds-[a-z0-9-]+):/g)].map((m) => m[1]));

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : /\.(astro|css|ts)$/.test(e.name) ? [join(dir, e.name)] : [],
  );

const missing = [];
for (const file of files(SRC)) {
  for (const [, name] of readFileSync(file, "utf8").matchAll(/var\((--ds-[a-z0-9-]+)/g)) {
    if (!defined.has(name)) missing.push(`${file.replace(SRC, "src/")}: ${name}`);
  }
}

if (missing.length) {
  console.error(`Undefined design tokens:\n${[...new Set(missing)].join("\n")}`);
  process.exit(1);
}
console.log(`tokens: all var(--ds-*) references resolve (${defined.size} defined)`);
