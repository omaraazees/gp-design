// The parts that the pages of Dream Resume, CV Lite, CV Elevator and Elegant CV share. Every section below the hero is drawn in the file of the brand, so no two pages look the same.
export const PHOTO = "/proofread-landing/assets/photo";
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Pictures of a resume made with a template of the design system, once with three mistakes (0) and once corrected (1). The names are invented.
// Places are in units of the page, 794 by 1123: x, y, width, height. `right` is where the text line ends.
// `line` is a close-up of one mistake, `lines` one of all three.
const PEOPLE = {
  dream: { marks: [
    { was: [56, 86, 72.9, 15], now: [56, 86, 33.8, 15], right: 260, line: [20, 10, 440, 150] },
    { was: [219.4, 411.8, 23.4, 15], now: [219.4, 411.8, 30.1, 15], right: 476, line: [24, 345, 440, 150] },
    { was: [112.3, 437.8, 61.9, 15], now: [112.3, 437.8, 68.1, 15], right: 476, line: [24, 345, 440, 150] }] },
  lite: { marks: [
    { was: [143.2, 302.3, 41, 13], now: [143.2, 302.3, 36.2, 13], right: 288, line: [18, 250, 270, 190] },
    { was: [114.5, 340.3, 46.2, 13], now: [114.5, 340.3, 45.6, 13], right: 288, line: [18, 250, 270, 190] },
    { was: [96.8, 406.1, 52.9, 13], now: [96.8, 406.1, 48.1, 13], right: 288, line: [18, 340, 270, 190] }] },
  elevator: { marks: [
    { was: [184, 124.8, 130.2, 15], now: [184, 124.8, 62.3, 15], right: 460, line: [20, 20, 440, 200] },
    { was: [329.2, 244.7, 26.4, 15], now: [329.2, 244.7, 26.4, 15], right: 460, line: [20, 190, 440, 200] },
    { was: [290.3, 394.6, 48.9, 15], now: [290.3, 394.6, 54.9, 15], right: 460, line: [20, 310, 440, 200] }] },
  elegant: { lines: [300, 140, 494, 200], marks: [
    { was: [516.4, 224.9, 33.9, 15], now: [516.4, 224.9, 36.2, 15], right: 745 },
    { was: [475, 250.9, 74, 15], now: [475, 250.9, 83.9, 15], right: 745 },
    { was: [333.8, 302.9, 57, 15], now: [333.8, 302.9, 51.8, 15], right: 745 }] },
};

// The picture with the mistakes, and over each line the corrected picture, clipped to that line. brand.js opens the clip.
function view(name, [x, y, w, h], marks, size, alt, cls) {
  const pc = (v, of) => +((v / of) * 100).toFixed(3);
  const box = ([a, b, c, d]) => `left:${pc(a - x - 3, w)}%;top:${pc(b - y - 1, h)}%;width:${pc(c + 6, w)}%;height:${pc(d + 2, h)}%`;
  const over = marks.map(({ was, now, right }, i) => {
    const clip = [pc(was[1] - 1 - y, h), pc(x + w - right, w), pc(y + h - was[1] - was[3] - 1, h), pc(was[0] - 3 - x, w)];
    return `<img class="rs-fix" data-k="${i}" data-clip="${clip.join(" ")}" style="clip-path:inset(${clip[0]}% ${+(100 - clip[3]).toFixed(3)}% ${clip[2]}% ${clip[3]}%)" src="${PHOTO}/${name}-1.webp" width="${size[0]}" height="${size[1]}" alt="" loading="lazy"><i class="rs-bad" data-k="${i}" style="${box(was)}"></i><i class="rs-good" data-k="${i}" style="${box(now)}"></i>`;
  }).join("");
  return `<div class="rs ${cls}" style="aspect-ratio:${w}/${h}"><div class="rs-in"><img src="${PHOTO}/${name}-0.webp" width="${size[0]}" height="${size[1]}" alt="${esc(alt)}"${cls.includes("is-hero") ? ' fetchpriority="high"' : ' loading="lazy"'}>${over}</div></div>`;
}
export const page = (who, alt, cls = "") => view(`${who}-page`, [0, 0, 794, 1123], PEOPLE[who].marks, [1300, 1839], alt, cls);
export const line = (who, i, alt, cls = "") => { const m = PEOPLE[who].marks[i], z = 1320 / 440; return view(`${who}-line-${i}`, m.line, [m], who === "lite" ? [1134, 798] : [1320, m.line[3] * z], alt, cls); };
export const lines = (who, alt, cls = "") => view(`${who}-lines`, PEOPLE[who].lines, PEOPLE[who].marks, [1482, 600], alt, cls);
// The corrected page, without marks.
export const clean = (who, alt = "", cls = "") => `<div class="rs ${cls}" style="aspect-ratio:794/1123"><div class="rs-in"><img src="${PHOTO}/${who}-page-1.webp" width="1300" height="1839" alt="${esc(alt)}" loading="lazy"></div></div>`;
export const photo = (name, w, h, alt, cls = "", first) => `<img${cls && ` class="${cls}"`} src="${PHOTO}/${name}.webp" width="${w}" height="${h}" alt="${esc(alt)}"${first ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

const stroke = (d, size, w) => `<svg width="${size}" height="${size}" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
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

// Ten things to check in three groups. The boxes can be ticked, nothing is saved.
export const ticks = (t, name = (g) => `<h3>${esc(g)}</h3>`) => { let n = 1; return t.groups.map(([g, items], i) => `<div class="t-group" role="group" aria-label="${esc(g)}">${name(g, i)}<ol start="${(n += items.length) - items.length}">${items.map((x) => `<li><label><input type="checkbox" autocomplete="off"><i>${tick()}</i><span>${esc(x)}</span></label></li>`).join("")}</ol></div>`).join(""); };
export const questions = (c, more, icon) => c.faq.map(([q, a, source], i) => `<details name="faq"${i ? "" : " open"}><summary><h3>${esc(q)}</h3>${icon}</summary><p>${esc(a)}${more(source)}</p></details>`).join("\n        ");
