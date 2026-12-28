// The share image of each brand: only the product, no headline, 1200 by 630 at twice the size. One correction is large enough to read in a chat preview.
// Each scene is drawn on the built page of the brand, so its fonts, colors and pictures are the ones of the page.
import { PHOTO, arrow, esc, kit, page, tick } from "../src/brands/parts.mjs";

const { spark, dots } = kit("og");
const base = `
  html, body { margin: 0; overflow: hidden; }
  .og { position: relative; width: 1200px; height: 630px; overflow: hidden; font-family: var(--font-page); color: var(--wordmark); --lift: 0 0 0 1px rgb(20 40 70 / 0.05), 0 40px 90px -24px rgb(20 40 70 / 0.55); }
  .og > * { position: absolute; }
  .og .rs { width: 100%; height: auto; border-radius: 8px; box-shadow: var(--lift); }
  .og .bg { inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .og .card { padding: 26px 28px 28px; border-radius: 18px; background: var(--bg-primary); box-shadow: var(--lift); }
  .og .head { margin: 0 0 18px; display: flex; align-items: center; gap: 12px; font-size: 24px; line-height: 32px; font-weight: 600; }
  .og .og-spark { display: grid; color: var(--bg-brand-solid); zoom: 1.4; }
  .og .kind { margin: 0 0 8px; font-size: 21px; line-height: 28px; color: var(--link-muted); }
  .og .line { margin: 0; font-size: 34px; line-height: 46px; font-weight: 500; }
  .og .swap { margin: 0; display: flex; align-items: center; gap: 16px; font-size: 40px; line-height: 52px; font-weight: 600; white-space: nowrap; }
  .og .swap svg { color: var(--link-muted); }
  .og s { padding: 0 0.16em; border-radius: 0.2em; background: var(--bad-bg); color: var(--bad); text-decoration-thickness: 0.07em; }
  .og b.new { padding: 0 0.16em; border-radius: 0.2em; background: var(--ok-bg); color: var(--ok); font-weight: 600; }
  .og .ok { flex: none; width: 60px; height: 60px; display: grid; place-items: center; border-radius: 50%; background: var(--ok); color: var(--text-white); }
  .og .button { height: 68px; padding: 0 34px; display: grid; place-items: center; border-radius: 10px; color: var(--text-white); font-size: 25px; font-weight: 600; white-space: nowrap; }`;
const swap = (was, now) => `<p class="swap"><s>${esc(was)}</s>${arrow(30)}<b class="new">${esc(now)}</b></p>`;
const line = ([a, was, now, b], fixed) => `<p class="line">${esc(a)}<s>${esc(was)}</s>${fixed ? ` <b class="new">${esc(now)}</b>` : ""}${esc(b)}</p>`;
const bg = (name) => `<img class="bg" src="${PHOTO}/${name}.webp" alt="">`;

export const scenes = {
  // The workspace, close to the resume. The corrections leave the page as a stack of cards.
  "dream-resume": (c) => [`
    .og { background: radial-gradient(90% 120% at 100% 0, rgb(255 153 0 / 0.55), transparent 60%), linear-gradient(120deg, color-mix(in oklab, var(--bg-brand-solid) 16%, white), white 60%, rgb(255 153 0 / 0.14)), white; }
    .sheet { left: 64px; top: 44px; width: 720px; }
    .stack { right: 56px; width: 560px; padding: 0 28px; }
    .og .stack.card { height: 128px; display: flex; align-items: center; justify-content: space-between; gap: 20px; padding-block: 0; }
    .stack .kind { margin: 0; } .stack .swap { font-size: 31px; line-height: 42px; gap: 12px; }
    .stack.is-todo .ok { background: rgb(29 44 67 / 0.08); color: var(--link-muted); }`,
    `<div class="sheet">${page("dream", "")}</div>${c.panel.items.slice(1).map(([kind, was, now], i) => `<div class="card stack${i ? " is-todo" : ""}" style="top:${108 + i * 146}px;right:${[56, 32, 80][i]}px"><div><p class="kind">${esc(kind)}</p>${swap(was, now).replace('width="30" height="30"', 'width="24" height="24"')}</div><span class="ok">${tick(28)}</span></div>`).join("")}`],

  // The silk of the page from edge to edge.
  "cv-lite": (c) => [`
    .sheet { left: 84px; top: 56px; width: 480px; }
    .card { right: 76px; top: 122px; width: 470px; }
    .og .og-dots { margin: 0 0 24px; display: flex; gap: 8px; } .og-dots i { flex: 1; height: 6px; border-radius: 3px; background: rgb(29 44 67 / 0.1); } .og-dots i:first-child { background: var(--ok); }
    .card .button { margin-top: 26px; background: var(--cta-bg); }`,
    `${bg("silk")}<div class="sheet">${page("lite", "")}</div><div class="card"><p class="head">${spark}${esc(c.card.title)}</p>${dots(4)}<p class="kind">${esc(c.issues[3][0])}</p>${line(c.issues[3][1], true)}<div class="button">${esc(c.card.apply)}</div></div>`],

  // The CV rises out of the clouds.
  "cv-elevator": (c) => [`
    .og .bg { object-position: 50% 100%; }
    .sheet { left: 300px; top: 48px; width: 600px; }
    .og .card { left: 140px; right: 140px; bottom: 44px; padding: 24px 28px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
    .card .button { background: var(--blue); }`,
    `${bg("above-sky")}<div class="sheet">${page("elevator", "")}</div><div class="card"><div><p class="kind">${esc(c.issues[3][0])}</p>${line(c.issues[3][1], true)}</div><div class="button">${esc(c.card.apply)}</div></div>`],

  // The comma of the hero, with the CV and the smallest correction of all.
  "elegant-cv": (c) => [`
    .og { background: linear-gradient(115deg, white, var(--pale) 70%); }
    .face { left: 70px; top: 36px; width: 440px; }
    .face svg { width: 100%; display: block; overflow: visible; }
    .sheet { left: 610px; top: 60px; width: 500px; rotate: 3deg; }
    .og .card { left: 372px; bottom: 58px; padding: 22px 30px 26px; }
    .og .card .swap { font-size: 52px; line-height: 68px; }`,
    `<div class="sheet">${page("elegant", "")}</div><div class="face"><svg viewBox="0 0 100 141"><defs><clipPath id="og-cut"><path d="M50 0A50 50 0 0 0 0 50A50 50 0 0 0 47 99.9C47 112 37 121 21 126L27 141C73 132 100 99 100 50A50 50 0 0 0 50 0Z"/></clipPath></defs><g clip-path="url(#og-cut)"><image href="${PHOTO}/elegant-comma.webp" x="-9" y="-5" width="118" height="147.5" preserveAspectRatio="xMidYMin slice"/></g></svg></div><div class="card"><p class="kind">${esc(c.issues[0][0])}</p>${swap(c.issues[0][1][1], c.issues[0][1][2])}</div>`],
};
export const scene = (brand, copy) => { const [css, html] = scenes[brand](copy); return `<style>${base}${css}</style><div class="og">${html}</div>`; };
