// Dream Resume: an evening at the kitchen table. Warm photos, big pieces of the resume, round amber shapes.
import { arrow, clean, esc, fix, hero, line, page, photo, questions, sec, tick, ticks, top } from "./parts.mjs";

const card = (art, h, d) => `<li><div class="d-art" aria-hidden="true">${art}</div><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`;

export default (c, { ctas, upload, more, caret, crumbs, updated, icon }) => ({
  hero: () => hero("dp", c, ctas("hero"), `<div class="dp-shape" data-in="0 0"></div>${page("dream", c.alt.page, "is-hero").replace("<div", '<div data-in="0 60px 4"')}${photo("dream-maya", 960, 1208, c.alt.person, "dp-maya", true).replace("<img", '<img data-in="48px 0"')}${fix(c.card, 2)}`, crumbs),

  checks: (t = c.checks) => sec("d-checks", "pr-checks", `${top("pr-checks", t)}
      <ol>${t.items.map(([h, d, alt], i) => `<li data-proof>${line("dream", i, alt)}<div><h3>${esc(h)}</h3><p class="pr-text">${esc(d)}</p></div></li>`).join("")}</ol>`),

  own: (t = c.own) => sec("d-own", "pr-own", `<div class="d-own-text">${top("pr-own", t)}
        <div class="d-spots">${t.items.map(([h, d], i) => `<button type="button" data-pick="${i}" aria-pressed="${!i}"><b>${esc(h)}</b><span>${esc(d)}</span></button>`).join("")}</div></div>
      <div class="d-page">${clean("dream", t.alt)}<div class="d-lights" aria-hidden="true">${t.items.map(([, , [x, y, w, h]]) => `<i style="left:${(x / 7.94).toFixed(2)}%;top:${(y / 11.23).toFixed(2)}%;width:${(w / 7.94).toFixed(2)}%;height:${(h / 11.23).toFixed(2)}%"></i>`).join("")}</div></div>`, ' data-set="hover" data-now="0"'),

  answer: (t = c.answer) => sec("d-answer", "pr-what", `<div class="d-photo" data-open>${photo("dream-table", 1600, 1200, t.alt)}</div>
      <div class="d-card"><h2 id="pr-what">${esc(t.h2)}</h2><p class="pr-text">${esc(t.text)}</p><p class="b-note">${esc(t.note)}</p></div>`),

  steps: (t = c.steps, a = c.steps.art) => sec("d-steps", "pr-steps", `${top("pr-steps", t, "is-mid")}
      <ol>${[
        `<span class="d-file">${icon("file-text", 28)}<b>${esc(a.file)}</b></span>`,
        `<span class="d-run">${icon("magic-wand", 20)}${esc(a.run)}</span>`,
        `<span class="d-swap"><s class="w-no">${esc(a.was)}</s>${arrow()}<b class="w-yes">${esc(a.now)}</b></span><span class="d-yes">${tick(18)}</span>`,
        a.formats.map((f) => `<span class="d-out">${icon(f === "PDF" ? "file-pdf" : "file-doc", 22)}<b>${esc(f)}</b></span>`).join(""),
      ].map((art, i) => { const [when, h, d] = t.items[i]; return `<li><div class="d-plate" aria-hidden="true">${art}</div><p class="d-when">${esc(when)}</p><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`; }).join("")}</ol>`),

  compare: (t = c.compare, [a, was, now, z] = c.compare.line.map(esc)) => sec("d-compare", "pr-compare", `${top("pr-compare", t)}
      <ul>${[
        `<p class="d-line">${a}<mark class="is-now">${now}</mark>${z}</p>${fix(c.card, 0, "is-fixed")}`,
        `<p class="d-line is-field">${a}<span class="d-wave">${was}</span>${z}</p>`,
        `<p class="d-ask">${esc(t.ask)} ${a}${was}${z}</p><p class="d-reply">${a}<b>${now}</b>${z}</p>`,
        `<p class="d-line is-paper">${a}<span class="d-pen">${was}<b>${now}</b></span>${z}</p>`,
      ].map((art, i) => card(art, ...t.items[i])).join("")}</ul>
      <p class="b-note">${esc(t.note)}</p>`),

  hand: (t = c.hand) => sec("d-hand", "pr-hand", `${top("pr-hand", t)}
      <ul>${t.items.map(([img, h, d, alt]) => `<li>${photo(img, img === "dream-turn" ? 660 : 900, img === "dream-turn" ? 660 : 900, alt)}<h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join("")}</ul>`),

  // Three notes on the fridge, each held by a magnet.
  checklist: (t = c.checklist) => sec("d-list", "pr-list", `${top("pr-list", t, "is-mid")}
      <div class="d-notes">${ticks(t)}</div>
      <p class="b-link">${esc(t.link[0])}${more(t.link.slice(1))}</p>`),

  ats: (t = c.ats) => sec("d-ats", "pr-ats", `<div class="d-post" aria-hidden="true"><p class="d-post-title">${esc(t.post[0])}</p><p>${t.post[1].map((x) => (Array.isArray(x) ? `<mark class="${x[1] ? "is-in" : "is-out"}">${x[1] ? tick(14) : ""}${esc(x[0])}</mark>` : esc(x))).join("")}</p><p class="d-legend"><span class="is-in">${esc(t.legend[0])}</span><span class="is-out">${esc(t.legend[1])}</span></p></div>
      <div>${top("pr-ats", t)}<dl>${t.items.map(([h, d]) => `<div><dt>${esc(h)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>${upload("ats")}<p class="b-note">${esc(t.note)}</p></div>`),

  faq: () => sec("b-faq d-faq", "pr-faq", `<h2 id="pr-faq">${esc(c.ui.faq)}</h2>
      <div>${questions(c, more, caret)}</div>
      ${updated}`),

  band: () => `<section class="d-band" aria-labelledby="pr-band">
      <div><p class="pr-band-title" id="pr-band">${esc(c.band.title)}</p><p class="pr-text">${esc(c.band.text)}</p>${ctas("footer")}</div>
      <div class="d-band-art" aria-hidden="true"><i></i>${clean("dream")}</div>
    </section>`,
});
