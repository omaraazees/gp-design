// Dream Resume: the corrections in a clean app window, then Maya and her resume. White and pale blue grounds.
import { arrow, clean, esc, fix, hero, line, page, photo, questions, sec, stroke, ticks, tick as still, top } from "./parts.mjs";

// Ticks that can be drawn as a line.
const drawn = (html) => html.replaceAll('<path d="M40 144', '<path class="i-tick" pathLength="1" d="M40 144');
const tick = (size) => drawn(still(size));
// Phosphor icons in parts, so that the style sheet can move a part: where a part starts in the path, how it starts on its own, and its class.
const PARTS = {
  "file-text": [["m-32-80a8", "M168,136a8", "i-row"], ["m0,32a8,8,0,0,1-8,8H96", "M168,168a8,8,0,0,1-8,8H96", "i-row"]],
  "file-pdf": [["M40,112V40", "M40,112V40", "i-page"]],
  "file-doc": [["M48,120a8", "M48,120a8", "i-page"]],
};
const FIRST = { "file-text": "i-page", "file-pdf": "i-name", "file-doc": "i-name" };
const moving = (svg, name) => PARTS[name].reduce((s, [at, start, cls]) => {
  if (s.split(at).length !== 2) throw new Error(`Icon ${name} has changed: ${at}`);
  return s.replace(at, `"/><path class="${cls}" d="${start}`);
}, svg.replace("<path", `<path class="${FIRST[name]}"`));
// The icon and the arrow of the Proofread card in the builder, from LiveAiSuperpowers in the design system.
const live = (w, h, width, paths) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths.map((d) => `<path class="i-tick" pathLength="1" d="${d}"/>`).join("")}</svg>`;
// Stops and starts every loop of the page. brand.js shows it, so it is not there without motion.
const pause = ([stop, go]) => `<button class="d-pause" type="button" data-pause data-stop="${esc(stop)}" data-go="${esc(go)}" hidden>${stroke("M88 56v144M168 56v144", 18, 24)}${stroke("M80 48l128 80-128 80z", 18, 24)}<span>${esc(stop)}</span></button>`;

const card = (art, h, d, more = "") => `<li><div class="d-art" aria-hidden="true">${art}</div><div><h3>${esc(h)}</h3><p class="d-small">${esc(d)}</p>${more}</div></li>`;

export default (c, { ctas, upload, more, caret, crumbs, updated, icon: whole }, icon = (name, size) => moving(whole(name, size), name)) => ({
  // The window shows the resume and the list of corrections. The first one is approved by itself, the visitor can approve the others.
  hero: (t = c.panel) => hero("dw", c, `${ctas("hero")}<ul class="d-facts">${c.facts.map((x) => `<li>${still(16)}${esc(x)}</li>`).join("")}</ul>`, `<div class="dw-window" data-in="0 48px">
        <div class="dw-bar">${photo("dream-face", 96, 96, "", "", true)}<b>${esc(t.person)}</b><span>${esc(t.template)}</span></div>
        <div class="dw-main"><div class="dw-page">${page("dream", c.alt.page, "is-hero")}</div>
          <div class="dw-panel" data-approve data-left="${esc(t.left)}" data-done="${esc(t.done)}"><div class="dw-head"><b>${esc(t.title)}</b><span aria-live="polite">${esc(t.left.replace("{n}", t.items.length))}</span></div>
            <ul>${t.items.map(([kind, was, now], i) => `<li data-card="${i}"${i ? "" : ' class="is-now"'}><div><span>${esc(kind)}</span><p><s>${esc(was)}</s>${arrow(14)}<b>${esc(now)}</b></p></div><button type="button" aria-label="${esc(t.approve.replace("{word}", now))}">${tick(18)}</button></li>`).join("")}</ul></div></div>
      </div>`, crumbs),

  // One correction up close: the line on the resume, and the card that belongs to it.
  answer: (t = c.answer, [kind, was, now] = c.card) => sec("d-answer", "pr-what", `<div><h2 id="pr-what">${esc(t.h2)}</h2><p class="pr-text">${esc(t.text)}</p><p class="b-note">${esc(t.note)}</p></div>
      <div><div class="d-stage" data-proof data-wait="600" data-loop="6000">${line("dream", 2, t.alt)}<i class="d-link" aria-hidden="true"></i>
        <div class="d-card" data-card="0"><p>${esc(kind)}<span class="fc-ok">${tick(16)}</span></p><dl>${[`<s class="w-no">${esc(was)}</s>`, `<b class="w-yes">${esc(now)}</b>`, esc(t.reason)].map((x, i) => `<div><dt>${esc(t.labels[i])}</dt><dd>${x}</dd></div>`).join("")}</dl></div>
      </div>${pause(c.motion)}</div>`),

  checks: (t = c.checks) => sec("d-checks", "pr-checks", `${top("pr-checks", t)}
      <ol class="d-win">${t.items.map(([h, d, alt], i) => { const [kind, was, now] = c.panel.items[i]; return `<li data-proof data-wait="${i * 350}" data-loop><div class="d-crop">${line("dream", i, alt)}</div><div class="d-row" data-card="0"><div><span>${esc(kind)}</span><p><s class="w-no">${esc(was)}</s>${arrow(14)}<b class="w-yes">${esc(now)}</b></p></div><span class="fc-ok">${tick(16)}</span></div><h3>${esc(h)}</h3><p class="d-small">${esc(d)}</p></li>`; }).join("")}</ol>${pause(c.motion)}`),

  // One row for each step, with the part of the screen it is about.
  steps: (t = c.steps, a = c.steps.art) => sec("d-steps", "pr-steps", `${top("pr-steps", t)}
      <ol>${[
        `<span class="d-file">${icon("file-text", 24)}<b>${esc(a.file)}</b><i class="d-yes">${tick(14)}</i></span>`,
        `<span class="d-run">${live(24, 24, 2, ["M6 16L12 4L18 16", "M8 12H16", "M16 20L18 22L22 18"])}<span><b>${esc(a.run)}</b><small>${esc(a.about)}</small></span>${live(12, 10, 1.5, ["M1 5H11M11 5L7 1M11 5L7 9"]).replaceAll(' class="i-tick" pathLength="1"', "")}</span>`,
        `<span class="d-swap"><s class="w-no">${esc(a.was)}</s>${arrow()}<b class="w-yes">${esc(a.now)}</b><i class="d-yes">${tick(14)}</i></span>`,
        a.formats.map((f) => `<span class="d-out">${icon(f === "PDF" ? "file-pdf" : "file-doc", 22)}<b>${esc(f)}</b></span>`).join(""),
      ].map((art, i) => { const [when, h, d] = t.items[i]; return `<li data-play data-loop><p class="d-when">${esc(when)}</p><div class="d-do"><h3>${esc(h)}</h3><p class="d-small">${esc(d)}</p></div><div class="d-plate" aria-hidden="true">${art}</div></li>`; }).join("")}</ol>${pause(c.motion)}`),

  own: (t = c.own) => sec("d-own", "pr-own", `${top("pr-own", t)}
      <div class="d-win" data-set="hover" data-now="0"><div class="d-spots">${t.items.map(([h, d], i) => `<button type="button" data-pick="${i}" aria-pressed="${!i}"><b>${esc(h)}</b><span>${esc(d)}</span></button>`).join("")}</div>
        <div class="d-desk"><div class="d-page">${clean("dream", t.alt)}<div class="d-lights" aria-hidden="true">${t.items.map(([, , [x, y, w, h]]) => `<i style="left:${(x / 7.94).toFixed(2)}%;top:${(y / 11.23).toFixed(2)}%;width:${(w / 7.94).toFixed(2)}%;height:${(h / 11.23).toFixed(2)}%"></i>`).join("")}</div></div></div></div>`),

  // Dream Resume on the large card, the three others next to it.
  compare: (t = c.compare, [a, was, now, z] = c.compare.line.map(esc)) => sec("d-compare", "pr-compare", `${top("pr-compare", t)}
      <ul>${[
        `<p class="d-line">${a}<mark class="is-now">${now}</mark>${z}</p><i class="d-link"></i>${drawn(fix(c.card, 0, "is-fixed"))}`,
        `<p class="d-line is-field">${a}<span class="d-wave">${was}</span>${z}</p>`,
        `<p class="d-ask">${esc(t.ask)} ${a}${was}${z}</p><p class="d-reply">${a}<b>${now}</b>${z}</p>`,
        `<p class="d-line is-paper">${a}<span class="d-pen">${was}<b>${now}</b></span>${z}</p>`,
      ].map((art, i) => { const [h, d, ...facts] = t.items[i]; return card(art, h, d, `<dl class="d-best">${facts.map((x, n) => `<div><dt>${esc(t.labels[n])}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl>`); }).join("")}</ul>
      <p class="b-note">${esc(t.note)}</p>`),

  // What the tool and the template took care of is ticked, the rest is up to the visitor.
  checklist: (t = c.checklist) => sec("d-list", "pr-list", `${top("pr-list", t)}
      <div class="d-win">${drawn(ticks(t, undefined, 2))}</div>
      <p class="b-link">${esc(t.link[0])}${more(t.link.slice(1))}</p>`),

  // Four habits without a tool, each drawn as something to do on the screen. brand.js holds them at their start until they are in view, and plays them again in turn.
  hand: (t = c.hand, w = t.words, a = t.art, part = (x, mark) => x.map((v, i) => (i === 1 ? mark(esc(v)) : esc(v))).join(""), wave = (v) => `<span class="d-wave">${v}</span>`) => sec("d-hand", "pr-hand", `${top("pr-hand", t)}
      <ul class="d-win">${[
        `<div class="h-sheet h-wait"><p>${stroke("M128 32a96 96 0 1 0 .1 0M128 76v52l36 22", 22, 18)}<span>${a.times.map((x) => `<b>${esc(x)}</b>`).join("")}</span></p><p>${part(a.wait, wave)}</p></div>`,
        `<div class="h-sheet h-rule"><b>${esc(a.title)}</b>${a.lines.map((x) => `<p>${part(x, wave)}</p>`).join("")}<i></i></div>`,
        `<div class="h-sheet h-round"><p>${a.rounds.map((x) => `<span>${tick(16)}${esc(x)}</span>`).join("")}</p><p><mark>${esc(a.job[0])}</mark><mark>${esc(a.job[1])}</mark></p><p><mark>${esc(a.job[2])}</mark>${esc(a.job[3])}</p></div>`,
        `<div class="h-sheet h-file"><p>${icon("file-pdf", 24)}<b>${esc(a.file)}</b></p><div>${clean("dream")}</div></div>`,
      ].map((art, i) => { const [h, d] = t.items[i]; return `<li data-play data-loop="3400"><div class="h-art" aria-hidden="true">${art}</div><div class="h-text"><h3>${esc(h)}</h3><p class="d-small">${esc(d)}</p></div></li>`; }).join("")}</ul>${pause(c.motion)}
      <div class="d-win d-words"><div><h3 id="pr-words">${esc(w.h3)}</h3><p class="d-small">${esc(w.text)}</p></div>
        <table aria-labelledby="pr-words"><thead><tr>${w.cols.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${w.rows.map(([was, now]) => `<tr><td>${part(was, wave)}</td><td>${esc(now)}</td></tr>`).join("")}</tbody></table></div>`),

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
