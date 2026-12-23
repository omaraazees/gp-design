// node build.mjs: writes the static pages into public/. No dependencies.
import fs from "node:fs";
import { PAGES, render } from "./src/cv-templates-geo/page.mjs";
for (const [geo, { route }] of Object.entries(PAGES)) {
  fs.writeFileSync(new URL(`public${route}.html`, import.meta.url), render(geo));
  console.log("public" + route + ".html");
}
