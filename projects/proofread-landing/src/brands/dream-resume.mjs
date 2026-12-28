// Dream Resume: the corrections in a clean app window, then Maya and her resume. White and pale blue grounds.
import { arrow, clean, esc, fix, hero, line, page, photo, questions, sec, stroke, tick, ticks, top } from "./parts.mjs";

const card = (art, h, d) => `<li><div class="d-art" aria-hidden="true">${art}</div><div><h3>${esc(h)}</h3><p class="d-small">${esc(d)}</p></div></li>`;

// The sound of a voice, one bar for each number.
const WAVE = `<svg viewBox="0 0 236 40" preserveAspectRatio="none">${[8, 14, 24, 34, 20, 12, 28, 38, 30, 16, 8, 6, 18, 32, 26, 14, 22, 36, 24, 10, 6, 16, 30, 38, 22, 12, 26, 18, 10, 6].map((h, i) => `<rect x="${i * 8}" y="${20 - h / 2}" width="4" height="${h}" rx="2"/>`).join("")}</svg>`;

export default (c, { ctas, upload, more, caret, crumbs, updated, icon }) => ({
  // The window shows the resume and the list of corrections. The first one is approved by itself, the visitor can approve the others.
  hero: (t = c.panel) => hero("dw", c, ctas("hero"), `<div class="dw-window" data-in="0 48px">
        <div class="dw-bar">${photo("dream-face", 96, 96, "", "", true)}<b>${esc(t.person)}</b><span>${esc(t.template)}</span></div>
        <div class="dw-main"><div class="dw-page">${page("dream", c.alt.page, "is-hero")}</div>
          <div class="dw-panel" data-approve data-left="${esc(t.left)}" data-done="${esc(t.done)}"><div class="dw-head"><b>${esc(t.title)}</b><span aria-live="polite">${esc(t.left.replace("{n}", t.items.length))}</span></div>
            <ul>${t.items.map(([kind, was, now], i) => `<li data-card="${i}"${i ? "" : ' class="is-now"'}><div><span>${esc(kind)}</span><p><s>${esc(was)}</s>${arrow(14)}<b>${esc(now)}</b></p></div><button type="button" aria-label="${esc(t.approve.replace("{word}", now))}">${tick(18)}</button></li>`).join("")}</ul></div></div>
      </div>`, crumbs),

  // One correction up close: the line on the resume, and the card that belongs to it.
  answer: (t = c.answer, [kind, was, now] = c.card) => sec("d-answer", "pr-what", `<div><h2 id="pr-what">${esc(t.h2)}</h2><p class="pr-text">${esc(t.text)}</p><p class="b-note">${esc(t.note)}</p></div>
      <div class="d-stage" data-proof data-wait="600">${line("dream", 2, t.alt)}<i class="d-link" aria-hidden="true"></i>
        <div class="d-card" data-card="0"><p>${esc(kind)}<span class="fc-ok">${tick(16)}</span></p><dl>${[`<s class="w-no">${esc(was)}</s>`, `<b class="w-yes">${esc(now)}</b>`, esc(t.reason)].map((x, i) => `<div><dt>${esc(t.labels[i])}</dt><dd>${x}</dd></div>`).join("")}</dl></div>
      </div>`),

  checks: (t = c.checks) => sec("d-checks", "pr-checks", `${top("pr-checks", t)}
      <ol class="d-win">${t.items.map(([h, d, alt], i) => { const [kind, was, now] = c.panel.items[i]; return `<li data-proof data-wait="${i * 350}"><div class="d-crop">${line("dream", i, alt)}</div><div class="d-row" data-card="0"><div><span>${esc(kind)}</span><p><s class="w-no">${esc(was)}</s>${arrow(14)}<b class="w-yes">${esc(now)}</b></p></div><span class="fc-ok">${tick(16)}</span></div><h3>${esc(h)}</h3><p class="d-small">${esc(d)}</p></li>`; }).join("")}</ol>`),

  // One row for each step, with the part of the screen it is about.
  steps: (t = c.steps, a = c.steps.art) => sec("d-steps", "pr-steps", `${top("pr-steps", t)}
      <ol>${[
        `<span class="d-file">${icon("file-text", 24)}<b>${esc(a.file)}</b><i class="d-yes">${tick(14)}</i></span>`,
        `<span class="d-run">${icon("magic-wand", 20)}${esc(a.run)}</span>`,
        `<span class="d-swap"><s class="w-no">${esc(a.was)}</s>${arrow()}<b class="w-yes">${esc(a.now)}</b><i class="d-yes">${tick(14)}</i></span>`,
        a.formats.map((f) => `<span class="d-out">${icon(f === "PDF" ? "file-pdf" : "file-doc", 22)}<b>${esc(f)}</b></span>`).join(""),
      ].map((art, i) => { const [when, h, d] = t.items[i]; return `<li><p class="d-when">${esc(when)}</p><div class="d-do"><h3>${esc(h)}</h3><p class="d-small">${esc(d)}</p></div><div class="d-plate" aria-hidden="true">${art}</div></li>`; }).join("")}</ol>`),

  own: (t = c.own) => sec("d-own", "pr-own", `${top("pr-own", t)}
      <div class="d-win" data-set="hover" data-now="0"><div class="d-spots">${t.items.map(([h, d], i) => `<button type="button" data-pick="${i}" aria-pressed="${!i}"><b>${esc(h)}</b><span>${esc(d)}</span></button>`).join("")}</div>
        <div class="d-desk"><div class="d-page">${clean("dream", t.alt)}<div class="d-lights" aria-hidden="true">${t.items.map(([, , [x, y, w, h]]) => `<i style="left:${(x / 7.94).toFixed(2)}%;top:${(y / 11.23).toFixed(2)}%;width:${(w / 7.94).toFixed(2)}%;height:${(h / 11.23).toFixed(2)}%"></i>`).join("")}</div></div></div></div>`),

  // Dream Resume on the large card, the three others next to it.
  compare: (t = c.compare, [a, was, now, z] = c.compare.line.map(esc)) => sec("d-compare", "pr-compare", `${top("pr-compare", t)}
      <ul>${[
        `<p class="d-line">${a}<mark class="is-now">${now}</mark>${z}</p><i class="d-link"></i>${fix(c.card, 0, "is-fixed")}`,
        `<p class="d-line is-field">${a}<span class="d-wave">${was}</span>${z}</p>`,
        `<p class="d-ask">${esc(t.ask)} ${a}${was}${z}</p><p class="d-reply">${a}<b>${now}</b>${z}</p>`,
        `<p class="d-line is-paper">${a}<span class="d-pen">${was}<b>${now}</b></span>${z}</p>`,
      ].map((art, i) => card(art, ...t.items[i])).join("")}</ul>
      <p class="b-note">${esc(t.note)}</p>`),

  // What the tool and the template took care of is ticked, the rest is up to the visitor.
  checklist: (t = c.checklist) => sec("d-list", "pr-list", `${top("pr-list", t)}
      <div class="d-win">${ticks(t, undefined, 2)}</div>
      <p class="b-link">${esc(t.link[0])}${more(t.link.slice(1))}</p>`),

  // Four ways without a tool, each drawn as something to do on the screen. brand.js holds them at their start until they are in view.
  hand: (t = c.hand, a = c.hand.art, part = (x, mark) => x.map((w, i) => (i === 1 ? mark(esc(w)) : esc(w))).join("")) => sec("d-hand", "pr-hand", `${top("pr-hand", t)}
      <ul class="d-win">${[
        `<div class="h-sheet h-rule"><b>${esc(a.title)}</b>${a.lines.map((x) => `<p>${part(x, (w) => `<span class="d-wave">${w}</span>`)}</p>`).join("")}<i></i></div>`,
        `<div class="h-turn">${clean("dream")}</div>`,
        `<div class="h-sheet h-play"><p><span>${stroke("M88 56v144M168 56v144", 20, 26)}</span><i class="h-wave">${WAVE}<i>${WAVE}</i></i><small>${esc(a.time)}</small></p><p>${part(a.heard, (w) => `<mark>${w}</mark>`)}</p></div>`,
        `<div class="h-sheet h-talk"><p>${part(a.shared, (w) => `<mark>${w}</mark>`)}</p>${a.comments.map(([img, who, x]) => `<div>${photo(img, 96, 96, "")}<p><b>${esc(who)}</b>${esc(x)}</p></div>`).join("")}</div>`,
      ].map((art, i) => { const [h, d] = t.items[i]; return `<li data-play><div class="h-art" aria-hidden="true">${art}</div><div class="h-text"><h3>${esc(h)}</h3><p class="d-small">${esc(d)}</p></div></li>`; }).join("")}</ul>`),

  ats: (t = c.ats) => sec("d-ats", "pr-ats", `<div class="d-win d-post" aria-hidden="true"><p class="d-post-title">${esc(t.post[0])}</p><p class="d-post-text">${t.post[1].map((x) => (Array.isArray(x) ? `<mark class="${x[1] ? "is-in" : "is-out"}">${x[1] ? tick(14) : ""}${esc(x[0])}</mark>` : esc(x))).join("")}</p><p class="d-legend"><span class="is-in">${esc(t.legend[0])}</span><span class="is-out">${esc(t.legend[1])}</span></p></div>
      <div>${top("pr-ats", t)}<dl>${t.items.map(([h, d]) => `<div><dt>${esc(h)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>${upload("ats")}<p class="b-note">${esc(t.note)}</p></div>`),

  faq: () => sec("b-faq d-faq", "pr-faq", `<h2 id="pr-faq">${esc(c.ui.faq)}</h2>
      <div class="d-win">${questions(c, more, caret)}</div>
      ${updated}`),

  // The window of the hero again, at the end of the work: everything checked, the files ready.
  band: (t = c.band) => `<section class="d-band" aria-labelledby="pr-band">
      <p class="pr-band-title" id="pr-band">${esc(t.title)}</p><p class="pr-text">${esc(t.text)}</p>${ctas("footer")}
      <div class="d-end" data-play aria-hidden="true">
        <div class="dw-bar">${photo("dream-face", 96, 96, "")}<b>${esc(c.panel.person)}</b><span>${esc(c.panel.template)}</span></div>
        <div class="d-end-main"><div class="dw-page">${clean("dream")}</div>
          <div class="d-end-done"><p><span>${tick(32)}</span><b>${esc(c.panel.done)}</b></p><ul>${t.files.map((f) => `<li>${icon(f.endsWith("pdf") ? "file-pdf" : "file-doc", 24)}<b>${esc(f)}</b></li>`).join("")}</ul></div></div>
      </div>
    </section>`,
});
