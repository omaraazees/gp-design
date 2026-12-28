// The parts that the pages of Dream Resume, CV Lite, CV Elevator and Elegant CV share. Every section below the hero is drawn in the file of the brand, so no two pages look the same.
import fs from "node:fs";

export const PHOTO = "/proofread-landing/assets/photo";
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Pictures of a resume in the Budapest template of the design system, once with three mistakes (0) and once corrected (1). Drawn by tools/resumes.mjs, which also writes the places of the mistakes.
// Places are in units of the page, 794 by 1123: x, y, width, height. `right` is where the text line ends, `dark` a mistake on the sidebar. `boxes` are the close-ups: one for each mistake, or one of all three.
const PEOPLE = JSON.parse(fs.readFileSync(new URL("resumes.json", import.meta.url), "utf8"));

// The picture with the mistakes, and over each line the corrected picture, clipped to that line. brand.js opens the clip.
function view(name, [x, y, w, h], marks, size, alt, cls) {
  const pc = (v, of) => +((v / of) * 100).toFixed(3);
  const box = ([a, b, c, d]) => `left:${pc(a - x - 1.5, w)}%;top:${pc(b - y - 1, h)}%;width:${pc(c + 3, w)}%;height:${pc(d + 2, h)}%`;
  const over = marks.map(({ was, now, right, dark }, i) => {
    const clip = [pc(was[1] - 1 - y, h), pc(x + w - right, w), pc(y + h - was[1] - was[3] - 1, h), pc(was[0] - 3 - x, w)];
    return `<img class="rs-fix" data-k="${i}" data-clip="${clip.join(" ")}" style="clip-path:inset(${clip[0]}% ${+(100 - clip[3]).toFixed(3)}% ${clip[2]}% ${clip[3]}%)" src="${PHOTO}/${name}-1.webp" width="${size[0]}" height="${size[1]}" alt="" loading="lazy"><i class="rs-bad${dark ? " on-dark" : ""}" data-k="${i}" style="${box(was)}"></i><i class="rs-good${dark ? " on-dark" : ""}" data-k="${i}" style="${box(now)}"></i>`;
  }).join("");
  return `<div class="rs ${cls}" style="aspect-ratio:${w}/${h}"><div class="rs-in"><img src="${PHOTO}/${name}-0.webp" width="${size[0]}" height="${size[1]}" alt="${esc(alt)}"${cls.includes("is-hero") ? ' fetchpriority="high"' : ' loading="lazy"'}>${over}</div></div>`;
}
export const page = (who, alt, cls = "") => view(`${who}-page`, [0, 0, 794, 1123], PEOPLE[who].marks, [1300, 1839], alt, cls);
const close = (who, name, marks, i, alt, cls) => { const b = PEOPLE[who].boxes[i]; return view(name, b, marks, [b[2] * 3, b[3] * 3], alt, cls); };
export const line = (who, i, alt, cls = "") => close(who, `${who}-line-${i}`, [PEOPLE[who].marks[i]], i, alt, cls);
// A close-up with the mistakes of your choice.
export const part = (who, i, marks, alt, cls = "") => close(who, `${who}-line-${i}`, marks.map((k) => PEOPLE[who].marks[k]), i, alt, cls);
export const lines = (who, alt, cls = "") => close(who, `${who}-lines`, PEOPLE[who].marks, 0, alt, cls);
// The corrected page, without marks.
export const clean = (who, alt = "", cls = "") => `<div class="rs ${cls}" style="aspect-ratio:794/1123"><div class="rs-in"><img src="${PHOTO}/${who}-page-1.webp" width="1300" height="1839" alt="${esc(alt)}" loading="lazy"></div></div>`;
export const photo = (name, w, h, alt, cls = "", first) => `<img${cls && ` class="${cls}"`} src="${PHOTO}/${name}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${first ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

export const stroke = (d, size, w) => `<svg width="${size}" height="${size}" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
export const tick = (size = 14) => stroke("M40 144l56 56L224 72", size, 26);
export const arrow = (size = 16) => stroke("M40 128h176M144 56l72 72-72 72", size, 20);
// One correction in a card: the kind, the old word and the new one.
export const fix = ([kind, was, now], i, cls = "") => `<div class="fc ${cls}" data-card="${i}"><span class="fc-kind">${esc(kind)}</span><p><s>${esc(was)}</s>${arrow()}<b>${esc(now)}</b></p><span class="fc-ok">${tick()}</span></div>`;

export const hero = (cls, c, text, art, crumbs) => `<section class="hx ${cls}" aria-labelledby="pr-h1" data-proof>
      <div class="hx-t"><h1 id="pr-h1">${esc(c.h1[0])}<span>${esc(c.h1[1])}</span>${esc(c.h1[2])}</h1><p class="pr-lead">${esc(c.lead)}</p>${text}</div>
      <div class="hx-v">${art}</div>
    </section>
    <div class="hx-crumbs">${crumbs}</div>`;
export const sec = (cls, id, inner, more = "") => `<section class="pr-sec ${cls}" aria-labelledby="${id}"${more}>
      ${inner}
    </section>`;
export const top = (id, x, cls = "") => `<div class="b-head ${cls}"><h2 id="${id}">${esc(x.h2)}</h2>${x.intro ? `<p class="pr-text">${esc(x.intro)}</p>` : ""}</div>`;

// Three facts under the buttons of the hero.
export const facts = (c) => `<ul class="hx-facts">${c.facts.map((x) => `<li>${tick(14)}${esc(x)}</li>`).join("")}</ul>`;

// Ten things to check in three groups. The boxes can be ticked, nothing is saved. The first `done` groups start ticked.
export const ticks = (t, name = (g) => `<h3>${esc(g)}</h3>`, done = 0) => { let n = 1; return t.groups.map(([g, items], i) => `<div class="t-group" role="group" aria-label="${esc(g)}">${name(g, i)}<ol start="${(n += items.length) - items.length}">${items.map((x) => `<li><label><input type="checkbox" autocomplete="off"${i < done ? " checked" : ""}><i>${tick()}</i><span>${esc(x)}</span></label></li>`).join("")}</ol></div>`).join(""); };
export const questions = (c, more, icon) => c.faq.map(([q, a, source], i) => `<details name="faq"${i ? "" : " open"}><summary><h3>${esc(q)}</h3>${icon}</summary><p>${esc(a)}${more(source)}</p></details>`).join("\n        ");

// The moving icons of CV Lite and CV Elevator. The classes start with the letter of the brand, so each style sheet times its own scenes.
// Icons in two parts, so that one can move: the letters of a file, the lens of the camera, the arrow over its tray.
const PARTS = { "file-pdf": ["M40,112V40", "M40,112V40", "type", "sheet"], "file-doc": ["M48,120a8", "M48,120a8", "type", "sheet"], camera: ["M128,88a44", "M128,88a44", "", "lens"], "download-simple": ["m-101.66,5.66", "M122.34,149.66", "", "drop"] };
export const kit = (p) => {
  // The icon and the arrow of the Proofread card in the builder, from LiveAiSuperpowers in the design system. Lines with -ink can be drawn.
  const live = (w, h, width, paths) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths.map((d) => `<path class="${p}-ink" pathLength="1" d="${d}"/>`).join("")}</svg>`;
  const inked = (html) => html.replaceAll('<path d="M40 144', `<path class="${p}-ink" pathLength="1" d="M40 144`);
  return {
    live, inked,
    spark: `<span class="${p}-spark">${live(24, 24, 2, ["M6 16L12 4L18 16", "M8 12H16", "M16 20L18 22L22 18"])}</span>`,
    tick: (size) => inked(tick(size)),
    arrow: live(14, 14, 1.2, ["M2 7H12", "M8 3L12 7L8 11"]),
    next: live(12, 10, 1.5, ["M1 5H11", "M7 1L11 5L7 9"]),
    moving(name, svg) {
      const [at, start, first, second] = PARTS[name];
      if (svg.split(at).length !== 2) throw new Error(`The icon has changed: ${name}`);
      return svg.replace("<path", `<path class="${first && `${p}-${first}`}"`).replace(at, `"/><path class="${p}-${second}" d="${start}`);
    },
    dots: (n) => `<span class="${p}-dots" aria-hidden="true">${"<i></i>".repeat(n)}</span>`,
    // Stops and starts every loop of the page. brand.js shows it, so it is not there without motion.
    pause: ([stop, go]) => `<button class="${p}-pause" type="button" data-pause data-stop="${esc(stop)}" data-go="${esc(go)}" hidden>${stroke("M88 56v144M168 56v144", 18, 24)}${stroke("M80 48l128 80-128 80z", 18, 24)}<span>${esc(stop)}</span></button>`,
  };
};
// The place of a mistake on the page, from 0 to 1, for a camera that goes to it.
export const spot = (who, i) => { const [x, y, w, h] = PEOPLE[who].marks[i].was; return [(x + w / 2) / 794, (y + h / 2) / 1123]; };
