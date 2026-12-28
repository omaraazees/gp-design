// CV Lite: Silk. White cards on framed pictures of folded blue and coral light, the same in every section.
import { clean, esc, hero, page, part, photo, questions, sec, stroke, tick as still, ticks, top } from "./parts.mjs";

const words = (x, mark) => x.map((v, i) => (i === 1 ? mark(esc(v)) : esc(v))).join("");
const silk = (name, h, first) => photo(name, name.match(/tall|coral/) ? 1300 : 2400, h, "", "k-silk", first);
// The icon and the arrow of the Proofread card in the builder, from LiveAiSuperpowers in the design system. Lines with .k-ink can be drawn.
const live = (w, h, width, paths) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths.map((d) => `<path class="k-ink" pathLength="1" d="${d}"/>`).join("")}</svg>`;
const spark = `<span class="k-spark">${live(24, 24, 2, ["M6 16L12 4L18 16", "M8 12H16", "M16 20L18 22L22 18"])}</span>`;
const inked = (html) => html.replaceAll('<path d="M40 144', '<path class="k-ink" pathLength="1" d="M40 144');
const tick = (size) => inked(still(size));
const arrow = live(14, 14, 1.2, ["M2 7H12", "M8 3L12 7L8 11"]);
// Icons in two parts, so that one can move: the letters of a file, the lens of the camera, the arrow over its tray.
const PARTS = { "file-pdf": ["M40,112V40", "M40,112V40", "k-type", "k-sheet"], "file-doc": ["M48,120a8", "M48,120a8", "k-type", "k-sheet"], camera: ["M128,88a44", "M128,88a44", "", "k-lens"], "download-simple": ["m-101.66,5.66", "M122.34,149.66", "", "k-drop"] };
const moving = (svg, [at, start, first, second]) => {
  if (svg.split(at).length !== 2) throw new Error(`The icon has changed: ${at}`);
  return svg.replace("<path", `<path class="${first}"`).replace(at, `"/><path class="${second}" d="${start}`);
};
const dots = (n) => `<span class="k-dots" aria-hidden="true">${"<i></i>".repeat(n)}</span>`;
// Stops and starts every loop of the page. brand.js shows it, so it is not there without motion.
const pause = ([stop, go]) => `<button class="k-pause" type="button" data-pause data-stop="${esc(stop)}" data-go="${esc(go)}" hidden>${stroke("M88 56v144M168 56v144", 18, 24)}${stroke("M80 48l128 80-128 80z", 18, 24)}<span>${esc(stop)}</span></button>`;

export default (c, { ctas, upload, more, caret, crumbs, updated, icon, art = (name, size) => moving(icon(name, size), PARTS[name]) }) => ({
  hero: (t = c.card, [kind, line, rule] = c.issues[0], count = t.count.replace("{all}", c.issues.length)) => hero("k-hero", c, ctas("hero"), `<div class="k-frame" data-in="0 60px">${silk("silk", 1350, true)}
        <div class="k-page">${page("lite", c.alt.page, "is-hero")}</div>
        <div class="k-card" data-steps-through="${esc(JSON.stringify(c.issues))}" data-count="${esc(count)}" data-apply="${esc(t.apply)}" data-next="${esc(t.next)}" data-again="${esc(t.again)}"><p class="k-top">${spark}<b>${esc(t.title)}</b><span data-count>${esc(count.replace("{n}", 0))}</span></p>${dots(c.issues.length)}<p class="k-kind" data-kind>${esc(kind)}</p><p class="k-line" data-line>${esc(line[0])}<s>${esc(line[1])}</s>${esc(line[3])}</p><p class="k-rule" data-rule>${esc(rule)}</p><button type="button" data-go>${esc(t.apply)}</button></div>
      </div>`, crumbs),

  // The card goes down the resume, part by part.
  answer: (t = c.answer, s = c.answer.scan) => sec("k-answer", "pr-what", `<div><h2 id="pr-what">${esc(t.h2)}</h2><p class="pr-text">${esc(t.text)}</p><p class="b-note">${esc(t.note)}</p></div>
      <div><div class="k-frame">${silk("silk-coral", 1626)}<div class="k-card" data-play data-loop="5200"><p class="k-top">${spark}<b>${esc(s.title)}</b></p><ul>${s.rows.map(([name, n]) => `<li><b>${esc(name)}</b><span class="${n ? "is-bad" : "is-ok"}">${n ? "" : tick(14)}${esc(n ? s.found.replace("{n}", n) : s.clean)}</span></li>`).join("")}</ul></div></div>${pause(c.motion)}</div>`),

  // Grammar over the full width, spelling and repeats below it.
  checks: (t = c.checks, [a, b, r] = c.checks.items, text = ([h, d]) => `<div class="k-text"><h3>${esc(h)}</h3><p class="k-small">${esc(d)}</p></div>`) => sec("k-checks", "pr-checks", `${top("pr-checks", t)}
      <ul><li class="is-wide" data-proof data-loop="3800">${text(a)}<div class="k-frame">${silk("silk-fan", 1028)}${part("lite", 0, [0, 1], a[2][0])}${part("lite", 1, [3], a[2][1])}</div></li>
        <li data-proof data-loop><div class="k-frame">${silk("silk-tall", 1626)}${part("lite", 2, [2], b[2][0])}</div>${text(b)}</li>
        <li data-play data-loop="3400"><div class="k-frame">${silk("silk-coral", 1626)}<p class="k-chips" aria-hidden="true">${r[2].map((x, i) => `<span${r[2].indexOf(x) < i ? ' class="is-twice"' : ""}>${esc(x)}</span>`).join("")}</p></div>${text(r)}</li></ul>${pause(c.motion)}`),

  // One picture runs through the four steps.
  steps: (t = c.steps, a = c.steps.art) => sec("k-steps", "pr-steps", `${top("pr-steps", t, "is-mid")}
      <ol>${[
        `<span class="k-card k-rows"><span>${art("file-pdf", 22)}<b>${esc(a.file)}</b><i class="k-yes">${tick(12)}</i></span><span>${art("camera", 22)}<b>${esc(a.photo)}</b></span></span>`,
        `<span class="k-run">${spark}<span><b>${esc(a.run)}</b><small>${esc(a.about)}</small></span>${live(12, 10, 1.5, ["M1 5H11", "M7 1L11 5L7 9"])}</span>`,
        `<span class="k-card k-mini"><small>${esc(a.kind)}</small><span class="k-swap"><s>${esc(a.was)}</s>${arrow}<b>${esc(a.now)}</b></span><small>${esc(a.rule)}</small><span class="k-two"><em>${esc(a.apply)}</em><em>${esc(a.dismiss)}</em></span></span>`,
        `<span class="k-card k-rows">${a.formats.map((f) => `<span>${art(f === "PDF" ? "file-pdf" : "file-doc", 22)}<b>${esc(f)}</b>${art("download-simple", 18)}</span>`).join("")}</span>`,
      ].map((scene, i) => `<li data-play data-loop="2600"><div class="k-win" aria-hidden="true">${scene}</div>${dots(4)}<h3>${esc(t.items[i][0])}</h3><p class="k-small">${esc(t.items[i][1])}</p></li>`).join("")}</ol>${pause(c.motion)}`),

  // One bullet on top, what each kind of check does with it below.
  compare: (t = c.compare, mark = [(v) => `<b class="w-ok">${v}</b>`, (v) => v, (v) => `<b class="w-new">${v}</b>`, (v) => `<b class="w-pen">${v}</b>`]) => sec("k-compare", "pr-compare", `${top("pr-compare", t)}
      <div class="k-frame">${silk("silk-wide", 1029)}<p class="k-card" data-play><small>${esc(t.context)}</small><span>${words(t.line, (v) => `<s>${v}</s>`)}</span></p></div>
      <ul>${t.items.map(([name, line, d, ...facts], i) => `<li data-play><h3>${i ? "" : spark}${esc(name)}</h3><p class="k-result">${words(line, mark[i])}</p><p class="k-small">${esc(d)}</p><dl>${facts.map((x, n) => `<div><dt>${esc(t.labels[n])}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl></li>`).join("")}</ul>
      <p class="b-note">${esc(t.note)}</p>`),

  // The checker and the template have ticked their boxes, the count waits for the rest.
  checklist: (t = c.checklist, n = t.groups.flatMap(([, x]) => x).length, own = t.groups[0][1].length + t.groups[1][1].length) => sec("k-list", "pr-list", `<div class="k-frame">${silk("silk-tall", 1626)}<div class="k-card"><p class="k-tally" data-tally-text data-text="${esc(t.count)}">${esc(t.count.replace("{n}", own))}</p><span class="k-ten"><i data-tally-bar style="transform:scaleX(${own / n})"></i></span></div></div>
      <div>${top("pr-list", t)}${inked(ticks(t, undefined, 2))}<p class="b-link">${esc(t.link[0])}${more(t.link.slice(1))}</p></div>`, " data-tally"),

  hand: (t = c.hand, w = c.hand.words) => sec("k-hand", "pr-hand", `<div class="k-habits"><div>${top("pr-hand", t)}<ol>${t.items.map(([h, d]) => `<li><h3>${esc(h)}</h3><p class="k-small">${esc(d)}</p></li>`).join("")}</ol></div>
        <div class="k-frame" data-open>${photo("lite-grace", 1200, 1604, c.alt.person, "k-silk")}</div></div>
      <div class="k-words"><div><h3 id="pr-words">${esc(w.h3)}</h3><p class="k-small">${esc(w.text)}</p></div>
        <table aria-labelledby="pr-words"><thead><tr>${w.cols.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody data-play>${w.rows.map(([was, now]) => `<tr><td>${words(was, (v) => `<s>${v}</s>`)}</td><td>${esc(now)}</td></tr>`).join("")}</tbody></table></div>`),

  // The words of a job ad on the silk: white is on the resume, an outline is missing.
  ats: (t = c.ats) => sec("k-ats", "pr-ats", `${top("pr-ats", t, "is-mid")}
      <div class="k-frame">${silk("silk", 1350)}<div class="k-ad"><p><b>${esc(t.ad)}</b></p><ul data-play>${t.words.map(([w, ok]) => `<li class="${ok ? "is-in" : "is-out"}">${ok ? tick(18) : ""}${esc(w)}<span class="sr-only">: ${esc(t.legend[ok ? 0 : 1])}</span></li>`).join("")}</ul><p class="k-legend" aria-hidden="true"><span class="is-in">${esc(t.legend[0])}</span><span class="is-out">${esc(t.legend[1])}</span></p></div></div>
      <div class="k-next">${t.items.map(([h, d]) => `<div><h3>${esc(h)}</h3><p class="k-small">${esc(d)}</p></div>`).join("")}<div>${upload("ats")}<p class="b-note">${esc(t.note)}</p></div></div>`),

  faq: () => sec("b-faq k-faq", "pr-faq", `<h2 id="pr-faq">${esc(c.ui.faq)}</h2>
      <div>${questions(c, more, caret)}</div>
      ${updated}`),

  band: (t = c.band) => `<section class="k-band" aria-labelledby="pr-band"><div class="k-frame">${silk("silk-end", 1350)}
      <div class="k-end"><p class="pr-band-title" id="pr-band">${esc(t.title)}</p><p class="pr-text">${esc(t.text)}</p>${ctas("footer")}</div>
      <div class="k-done" data-play aria-hidden="true"><div>${clean("lite")}</div><p class="k-card">${spark}<b>${esc(t.done)}</b><i class="k-yes">${tick(12)}</i></p></div>
    </div></section>`,
});
