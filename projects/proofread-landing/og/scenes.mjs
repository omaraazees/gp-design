// The share image of each brand: only the product and no words at all, so one picture works in every language. 1200 by 630 at twice the size.
// Text is drawn as bars: gray as it is, red for a mistake, green for the correction. The resumes come from og/resumes (tools/resumes.mjs).
// Each scene is drawn on the built page of the brand, so its colors and pictures are the ones of the page.
import fs from "node:fs";
import { PHOTO, arrow, tick } from "../src/brands/parts.mjs";

const base = `
  html, body { margin: 0; overflow: hidden; }
  .og { position: relative; width: 1200px; height: 630px; overflow: hidden; --ink: rgb(29 44 67 / 0.2); --lift: 0 0 0 1px rgb(20 40 70 / 0.05), 0 40px 90px -24px rgb(20 40 70 / 0.55); }
  .og > * { position: absolute; }
  .og .sheet img { width: 100%; height: auto; display: block; border-radius: 8px; box-shadow: var(--lift); }
  .og .bg { inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .og .card { border-radius: 20px; background: var(--bg-primary); box-shadow: var(--lift); }
  .og .row { display: flex; align-items: center; gap: 14px; }
  .og .t { flex: none; height: 20px; border-radius: 7px; background: var(--ink); }
  .og .small { height: 14px; border-radius: 5px; }
  .og .no { position: relative; background: color-mix(in oklab, var(--bad) 32%, white); }
  .og .no::after { content: ""; position: absolute; inset: calc(50% - 2.5px) -7px auto; height: 5px; border-radius: 3px; background: var(--bad); }
  .og .yes { background: var(--ok); }
  .og .row svg { flex: none; }
  .og .to { display: grid; color: var(--link-muted); }
  .og .ok { flex: none; display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: var(--ok); color: var(--text-white); }
  .og .button { display: grid; place-items: center; height: 72px; border-radius: 12px; color: var(--text-white); }`;
const t = (width, kind = "") => `<i class="t ${kind}" style="width:${width}px"></i>`;
const row = (...parts) => `<div class="row">${parts.join("")}</div>`;
const to = `<span class="to">${arrow(30)}</span>`;
const bg = (name) => `<img class="bg" src="${PHOTO}/${name}.webp" alt="">`;
const sheet = (name) => `<div class="sheet"><img src="data:image/webp;base64,${fs.readFileSync(new URL(`resumes/${name}.webp`, import.meta.url)).toString("base64")}" alt=""></div>`;

const scenes = {
  // The workspace, close to the resume. The corrections leave the page as a stack of cards.
  "dream-resume": () => [`
    .og { background: radial-gradient(90% 120% at 100% 0, rgb(255 153 0 / 0.55), transparent 60%), linear-gradient(120deg, color-mix(in oklab, var(--bg-brand-solid) 16%, white), white 60%, rgb(255 153 0 / 0.14)), white; }
    .sheet { left: 64px; top: 44px; width: 720px; }
    .og .stack { width: 540px; height: 136px; padding: 0 30px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; }
    .stack .t { height: 26px; border-radius: 9px; } .stack .small { height: 14px; margin-bottom: 20px; display: block; }
    .is-todo .ok { background: rgb(29 44 67 / 0.08); color: var(--link-muted); }`,
    `${sheet("dream")}${[[120, 110, 124], [90, 150, 160], [140, 130, 146]].map(([kind, was, now], i) => `<div class="card stack${i ? " is-todo" : ""}" style="top:${92 + i * 156}px;right:${[56, 32, 80][i]}px"><div>${t(kind, "small")}${row(t(was, "no"), to, t(now, "yes"))}</div><span class="ok">${tick(30)}</span></div>`).join("")}`],

  // The silk of the page from edge to edge.
  "cv-lite": () => [`
    .sheet { left: 84px; top: 56px; width: 480px; }
    .og .card { right: 76px; top: 116px; width: 470px; padding: 34px; box-sizing: border-box; display: grid; gap: 24px; }
    .dots { display: flex; gap: 8px; } .dots i { flex: 1; height: 8px; border-radius: 4px; background: rgb(29 44 67 / 0.1); } .dots i:first-child { background: var(--ok); }
    .card .t:not(.small) { height: 26px; border-radius: 9px; }
    .card .button { margin-top: 12px; background: var(--cta-bg); }`,
    `${bg("silk")}${sheet("lite")}<div class="card"><div class="dots"><i></i><i></i><i></i><i></i></div>${t(150, "small")}${row(t(130, "no"), t(150, "yes"), t(80))}${row(t(230), t(130))}${row(t(180))}<div class="button">${tick(36)}</div></div>`],

  // The CV rises out of the clouds.
  "cv-elevator": () => [`
    .og .bg { object-position: 50% 100%; }
    .sheet { left: 300px; top: 48px; width: 600px; }
    .og .card { left: 140px; right: 140px; bottom: 48px; padding: 32px 34px; display: flex; align-items: center; justify-content: space-between; }
    .card .t { height: 28px; border-radius: 9px; } .card .small { height: 14px; display: block; margin-bottom: 22px; }
    .card .button { width: 150px; height: 84px; background: var(--blue); }`,
    `${bg("above-sky")}${sheet("elevator")}<div class="card"><div>${t(140, "small")}${row(t(190), t(130, "no"), t(140, "yes"), t(90))}</div><div class="button">${tick(40)}</div></div>`],

  // The comma of the hero, with the CV and the smallest correction of all: the missing apostrophe.
  "elegant-cv": () => [`
    .og { background: linear-gradient(115deg, white, var(--pale) 70%); }
    .face { left: 70px; top: 36px; width: 440px; }
    .face svg { width: 100%; display: block; overflow: visible; }
    .sheet { left: 610px; top: 60px; width: 500px; rotate: 3deg; }
    .og .card { left: 384px; bottom: 60px; padding: 38px 40px; }
    .card .row { gap: 12px; } .card .t { height: 40px; border-radius: 13px; }
    .card .mark { align-self: start; width: 26px; margin-top: -10px; color: var(--ok); }
    .card .ok { margin-inline-start: 26px; }`,
    `${sheet("elegant")}<div class="face"><svg viewBox="0 0 100 141"><defs><clipPath id="og-cut"><path d="${COMMA}"/></clipPath></defs><g clip-path="url(#og-cut)"><image href="${PHOTO}/elegant-comma.webp" x="-9" y="-5" width="118" height="147.5" preserveAspectRatio="xMidYMin slice"/></g></svg></div><div class="card">${row(t(190), `<svg class="mark" viewBox="0 0 100 141" fill="currentColor"><path d="${COMMA}"/></svg>`, t(44), `<span class="ok">${tick(30)}</span>`)}</div>`],
};
const COMMA = "M50 0A50 50 0 0 0 0 50A50 50 0 0 0 47 99.9C47 112 37 121 21 126L27 141C73 132 100 99 100 50A50 50 0 0 0 50 0Z";
export const scene = (brand) => { const [css, html] = scenes[brand](); return `<style>${base}${css}</style><div class="og">${html}</div>`; };
