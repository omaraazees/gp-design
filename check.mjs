// Keeps projects on the design system. Runs in every build: stops on raw colors and unknown tokens, warns when the copied files are out of date.
import fs from "node:fs";
import path from "node:path";
import { outdated } from "./sync.mjs";

const HERE = import.meta.dirname;
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const defined = (css) => [...css.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]);

export function check() {
  const stale = outdated();
  const count = stale.write.length + stale.remove.length;
  if (count) console.warn(`WARNING: ${count} files differ from the design system. Run: node sync.mjs`);

  const shared = ["tokens.css", "brands.css"].flatMap((f) => defined(fs.readFileSync(path.join(HERE, "shared", f), "utf8")));
  const problems = [];
  for (const project of fs.readdirSync(path.join(HERE, "projects"), { withFileTypes: true }).filter((e) => e.isDirectory())) {
    const sources = walk(path.join(HERE, "projects", project.name)).filter((f) => /\.(css|mjs|js|html)$/.test(f)).map((f) => [f, fs.readFileSync(f, "utf8")]);
    const known = new Set([...shared, ...sources.flatMap(([, text]) => [...defined(text), ...[...text.matchAll(/setProperty\("(--[\w-]+)"/g)].map((m) => m[1])])]);
    for (const [file, text] of sources) text.split("\n").forEach((line, i) => {
      const at = `${path.relative(HERE, file)}:${i + 1}`;
      // #000 is only the opaque end of a mask.
      for (const [hex] of line.matchAll(/(?<![&\w/])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?![\w-])/gi)) if (!(hex === "#000" && line.includes("mask"))) problems.push(`${at} raw color ${hex}`);
      for (const [, name] of line.matchAll(/var\((--[\w-]+)/g)) if (!known.has(name)) problems.push(`${at} unknown token ${name}`);
    });
  }
  if (problems.length) {
    console.error(`Design system check failed:\n  ${problems.join("\n  ")}`);
    process.exit(1);
  }
}
