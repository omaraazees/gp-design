// node sync-tokens.mjs: copies tokens.css and brands.css from the Great Ponton design system into shared/.
// The design system sits next to this repo; set GP_DS to use another folder.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const HERE = import.meta.dirname;
const DS = process.env.GP_DS || path.join(HERE, "../great-ponton-design-system/design-system");
const NOTE = "/* Copied from the Great Ponton design system by sync-tokens.mjs. Do not edit here. */\n";

// Only the :root variable blocks, without the notes. The design system's own type classes stay out.
const variables = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "").split("}")
  .filter((block) => /^\s*:root\b/.test(block))
  .map((block) => `:root {\n${block.slice(block.indexOf("{") + 1).split("\n").map((l) => l.trim()).filter(Boolean).map((l) => `  ${l}`).join("\n")}\n}\n`).join("");

const files = () => ({
  "shared/tokens.css": NOTE + variables(fs.readFileSync(path.join(DS, "tokens.css"), "utf8")),
  "shared/brands.css": NOTE + fs.readFileSync(path.join(DS, "brands.css"), "utf8"),
});

// Files that differ from the design system. Empty when it is not on this machine, for example on Vercel.
export const outdated = () => (fs.existsSync(path.join(DS, "tokens.css"))
  ? Object.entries(files()).filter(([rel, text]) => !fs.existsSync(path.join(HERE, rel)) || fs.readFileSync(path.join(HERE, rel), "utf8") !== text).map(([rel]) => rel)
  : []);

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const changed = outdated();
  for (const rel of changed) fs.writeFileSync(path.join(HERE, rel), files()[rel]);
  console.log(changed.length ? `Updated ${changed.join(", ")}` : "Already up to date");
}
