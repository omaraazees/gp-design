// Elegant CV: a quiet desk by the window. Still lifes, large type, thin rules, no boxes and no shadows.
import { clean, esc, fix, hero, lines, page, photo, sec, ticks, top } from "./parts.mjs";

const abc = ["a", "b", "c"];

export default (c, { ctas, upload, more, crumbs, updated }) => ({
  hero: () => hero("gd", c, ctas("hero"), `${photo("elegant-desk", 2000, 1125, "", "gd-bg", true)}<div class="gd-in">${page("elegant", c.alt.page, "is-hero").replace("<div", '<div data-in="0 60px -5"')}${fix(c.card, 0)}</div>`, crumbs),

  steps: (t = c.steps, [, , now] = c.card) => sec("g-steps", "pr-steps", `${top("pr-steps", t)}
      <ol>${[
        `<div class="g-pic is-linen">${clean("elegant", t.alt[0])}</div>`,
        `<div class="g-pic is-marks" data-proof>${lines("elegant", t.alt[1])}</div>`,
        `<div class="g-pic is-word" aria-hidden="true"><b>${esc(now).replace("’", "<i>’</i>")}</b></div>`,
        `<div class="g-pic">${photo("elegant-envelope", 895, 1120, t.alt[3])}</div>`,
      ].map((art, i) => `<li>${art}<h3>${esc(t.items[i][0])}</h3><p>${esc(t.items[i][1])}</p></li>`).join("")}</ol>`),

  checks: (t = c.checks) => sec("g-checks", "pr-checks", `${top("pr-checks", t)}
      <div class="g-sheet" data-proof>${lines("elegant", t.alt)}<div class="g-abc" aria-hidden="true">${abc.map((x) => `<b>${x}</b>`).join("")}</div></div>
      <ol>${t.items.map(([h, d], i) => `<li><b aria-hidden="true">${abc[i]}</b><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>
      <p class="b-note">${esc(t.note)}</p>`),

  own: (t = c.own) => sec("g-own", "pr-own", `${top("pr-own", t)}
      <ul>${t.items.map(([glyph, h, rule, no, yes]) => `<li><span class="g-glyph${glyph.length > 2 ? " is-long" : ""}" aria-hidden="true">${esc(glyph)}</span><h3>${esc(h)}</h3><p>${esc(rule)}</p><dl><div><dt>${esc(t.labels[0])}</dt><dd>${esc(no)}</dd></div><div><dt>${esc(t.labels[1])}</dt><dd>${esc(yes)}</dd></div></dl></li>`).join("")}</ul>`),

  answer: (t = c.answer) => sec("g-answer", "pr-what", `<div data-open>${photo("elegant-isla", 1500, 1876, t.alt)}</div>
      <div><h2 id="pr-what">${esc(t.h2)}</h2><p class="pr-text">${esc(t.text)}</p><p class="b-note">${esc(t.note)}</p></div>`),

  checklist: (t = c.checklist) => sec("g-list", "pr-list", `<div class="g-list-top">${top("pr-list", t)}<p class="b-link">${esc(t.link[0])}${more(t.link.slice(1))}</p></div>
      <div class="g-cols">${ticks(t)}</div>
      <div class="g-tea" data-open>${photo("elegant-tea", 2000, 1125, t.alt)}</div>`),

  hand: (t = c.hand) => sec("g-hand", "pr-hand", `${top("pr-hand", t, "is-mid")}
      <div class="g-rounds">${photo("elegant-pen", 1100, 1375, t.alt)}<ol>${t.items.map(([h, d]) => `<li><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join("")}</ol></div>`),

  compare: (t = c.compare, [a, x, y, z] = c.compare.line.map(esc)) => sec("g-compare", "pr-compare", `${top("pr-compare", t)}
      <table role="table"><thead role="rowgroup"><tr role="row">${t.cols.map((k) => `<th scope="col" role="columnheader">${esc(k)}</th>`).join("")}</tr></thead><tbody role="rowgroup">${[
        `${a}<b class="g-ok">${y}</b>${z}`, `${a}<span class="g-wave">${x}</span>${z}`, esc(t.chat), `${a}<span class="g-pen">${x}<b>${y}</b></span>${z}`,
      ].map((art, i) => { const [n, d, time, use] = t.rows[i]; return `<tr role="row"><th scope="row" role="rowheader">${esc(n)}</th><td role="cell"><p class="g-line" aria-hidden="true">${art}</p><p>${esc(d)}</p></td><td role="cell">${esc(time)}</td><td role="cell">${esc(use)}</td></tr>`; }).join("")}</tbody></table>
      <p class="b-note">${esc(t.note)}</p>`),

  // The words of the advert as the index of a book: the term, dots, and where it stands in the CV.
  ats: (t = c.ats) => sec("g-ats", "pr-ats", `<div>${top("pr-ats", t)}${t.items.map(([h, d]) => `<h3>${esc(h)}</h3><p>${esc(d)}</p>`).join("")}${upload("ats")}<p class="b-note">${esc(t.note)}</p></div>
      <dl class="g-index">${t.rows.map(([w, at, ok]) => `<div${ok ? "" : ' class="is-out"'}><dt>${esc(w)}</dt><i aria-hidden="true"></i><dd>${esc(at)}</dd></div>`).join("")}</dl>`),

  // All the answers are open: eight short ones read faster than eight taps.
  faq: () => sec("g-faq", "pr-faq", `<h2 id="pr-faq">${esc(c.ui.faq)}</h2>
      <div>${c.faq.map(([q, a, source]) => `<div><h3>${esc(q)}</h3><p>${esc(a)}${more(source)}</p></div>`).join("")}</div>
      ${updated}`),

  band: () => `<section class="g-band" aria-labelledby="pr-band">
      <p class="pr-band-title" id="pr-band">${esc(c.band.title)}</p><p class="pr-text">${esc(c.band.text)}</p>${ctas("footer")}
      <div class="g-band-cv" aria-hidden="true">${clean("elegant")}</div>
    </section>`,
});
