// CV Elevator: Above. One day over the clouds: sunrise in the hero, daylight, dusk at the job advert and the next morning at the end. The skies run from edge to edge and dissolve into the page.
import { clean, esc, facts, hero, kit, line, page, photo, questions, sec, spot, ticks, top } from "./parts.mjs";

const { inked, spark, tick, arrow, next, moving, pause } = kit("e");
const SKY = { sky: 1238, day: 1165, rise: 1238, dusk: 1238, hannah: 1238 };
const sky = (name, alt = "", first) => photo(`above-${name}`, 2200, SKY[name], alt, "e-sky", first);
const words = (x, mark) => x.map((v, i) => (i === 1 ? mark(esc(v)) : esc(v))).join("");
// Where the camera stands for one mistake: the page is enlarged and moved, never past its left or right edge. The picture starts at the middle of the window.
const ZOOM = 1.8;
const camera = (i, [x, y] = spot("elevator", i)) => `translate(${Math.min(0, Math.max(100 - ZOOM * 100, 50 - ZOOM * x * 100)).toFixed(2)}%, ${(-ZOOM * y * 100).toFixed(2)}%) scale(${ZOOM})`;

export default (c, { ctas, upload, more, caret, crumbs, updated, icon, art = (name, size) => moving(name, icon(name, size)) }) => ({
  hero: (t = c.card, [kind, text, rule] = c.issues[0], count = t.count.replace("{all}", c.issues.length)) => hero("e-hero", c, ctas("hero") + facts(c), `${sky("sky", "", true)}
        <div class="e-rise" data-in="0 110px">${page("elevator", c.alt.page, "is-hero")}</div>
        <div class="e-bar" data-in="0 24px" data-steps-through="${esc(JSON.stringify(c.issues))}" data-count="${esc(count)}" data-apply="${esc(t.apply)}" data-next="${esc(t.next)}" data-again="${esc(t.again)}">${spark}<div><p class="e-kind"><b data-kind>${esc(kind)}</b> <span data-rule>${esc(rule)}</span></p><p class="e-line" data-line>${esc(text[0])}<s>${esc(text[1])}</s>${esc(text[3])}</p><span class="sr-only" data-count>${esc(count.replace("{n}", 0))}</span></div><button type="button" data-go>${esc(t.apply)}</button></div>`, crumbs),

  // The way of the checker through the CV, drawn over the clouds.
  answer: (t = c.answer) => sec("e-answer", "pr-what", `<div class="e-two"><h2 id="pr-what">${esc(t.h2)}</h2><div><p class="pr-text">${esc(t.text)}</p><p class="b-note">${esc(t.note)}</p></div></div>
      <div class="e-path" data-play data-loop="5200">${sky("day")}<svg class="e-way" viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M0 372C60 352 80 300 110 292S250 262 305 214S430 236 500 220S640 150 695 142S830 90 890 74S970 34 1000 20"/></svg>
        <ul>${t.path.map(([name, text, bad]) => `<li><b>${esc(name)}</b><span class="${bad ? "is-bad" : "is-ok"}">${bad ? "" : tick(14)}${esc(text)}</span></li>`).join("")}</ul></div>
      ${pause(c.motion)}`),

  // One window on the CV. The camera goes to the mistake of the text that is being read. Small screens get a close-up with each text.
  checks: (t = c.checks) => sec("e-checks", "pr-checks", `${top("pr-checks", t)}
      <div class="e-track" data-track data-now="0"><div class="e-view" data-view aria-hidden="true" style="${t.items.map(([i], n) => `--c${n}:${camera(i)}`).join(";")}">${sky("day")}<div class="e-cam">${page("elevator", "")}</div></div>
        <ol>${t.items.map(([i, h, d, alt]) => `<li data-at="${i}" data-proof><div class="e-close">${line("elevator", i, alt)}</div><h3>${esc(h)}</h3><p class="pr-text">${esc(d)}</p></li>`).join("")}</ol></div>
      <p class="b-note">${esc(t.note)}</p>`),

  // Each step stands higher than the one before.
  steps: (t = c.steps, a = c.steps.art) => sec("e-steps", "pr-steps", `${sky("rise")}${top("pr-steps", t)}
      <ol>${[
        `<span class="e-file">${art("file-doc", 26)}<b>${esc(a.file)}</b><small>${tick(14)}${esc(a.ready)}</small></span>`,
        `<span class="e-run">${spark}<span><b>${esc(a.run)}</b><small>${esc(a.about)}</small></span>${next}</span>`,
        `<span class="e-ask"><small>${esc(a.kind)}</small><span class="e-swap"><s>${esc(a.was)}</s>${arrow}<b>${esc(a.now)}</b></span><span class="e-duo"><em>${esc(a.yes)}</em><em>${esc(a.no)}</em></span></span>`,
        `<span class="e-get">${a.formats.map((f) => `<span>${art(f === "PDF" ? "file-pdf" : "file-doc", 26)}<b>${esc(f)}</b>${art("download-simple", 18)}</span>`).join("")}</span>`,
      ].map((scene, i) => `<li data-play data-loop="2600"><div class="e-shot" aria-hidden="true">${scene}</div><h3>${esc(t.items[i][0])}</h3><p class="e-small">${esc(t.items[i][1])}</p></li>`).join("")}</ol>${pause(c.motion)}`),

  compare: (t = c.compare) => sec("e-compare", "pr-compare", `${top("pr-compare", t)}
      <table role="table" aria-labelledby="pr-compare"><thead role="rowgroup"><tr role="row">${t.cols.map((x) => `<th scope="col" role="columnheader">${esc(x)}</th>`).join("")}</tr></thead><tbody role="rowgroup">${t.items.map(([name, ...cells], i) => `<tr role="row"${i ? "" : " data-play"}><th scope="row" role="rowheader">${i ? "" : spark}${esc(name)}</th>${cells.map((x, n) => `<td role="cell" data-col="${esc(t.cols[n + 1])}">${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>
      <p class="b-note">${esc(t.note)}</p>`),

  // The view climbs out of the clouds with each tick.
  checklist: (t = c.checklist, n = t.groups.flatMap(([, x]) => x).length, done = t.groups[0][1].length + t.groups[1][1].length) => sec("e-list", "pr-list", `<div class="e-climb">${photo("above-tall", 1600, 2001, "")}</div>
      <div class="e-lead">${top("pr-list", t)}<div class="e-count"><p data-tally-text data-text="${esc(t.count)}">${esc(t.count.replace("{n}", done))}</p><span><i data-tally-bar style="transform:scaleX(${done / n})"></i></span></div></div>
      <div class="e-paper">${inked(ticks(t, undefined, 2))}</div>
      <p class="b-link">${esc(t.link[0])}${more(t.link.slice(1))}</p>`, ` data-tally style="--n:${done / n}"`),

  hand: (t = c.hand, w = c.hand.words) => `${sec("e-hand", "pr-hand", `${sky("hannah", c.alt.person)}<div class="e-by">${top("pr-hand", t)}<ol>${t.items.map(([h, d]) => `<li><h3>${esc(h)}</h3><p class="e-small">${esc(d)}</p></li>`).join("")}</ol></div>`)}
    ${sec("e-words", "pr-words", `<div class="e-two"><h2 id="pr-words">${esc(w.h3)}</h2><p class="pr-text">${esc(w.text)}</p></div>
      <table aria-labelledby="pr-words"><thead><tr>${w.cols.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody data-play>${w.rows.map(([was, now]) => `<tr><td>${words(was, (v) => `<s>${v}</s>`)}</td><td>${esc(now)}</td></tr>`).join("")}</tbody></table>`)}`,

  // Dusk: the advert on the left, the answers of the CV on the right.
  ats: (t = c.ats) => sec("e-ats", "pr-ats", `${sky("dusk")}<div class="e-start">${top("pr-ats", t)}${upload("ats")}</div>
      <table role="table" aria-labelledby="pr-ats"><thead role="rowgroup"><tr role="row">${t.cols.map((x) => `<th scope="col" role="columnheader">${esc(x)}</th>`).join("")}</tr></thead><tbody role="rowgroup" data-play>${t.rows.map(([ad, cv, ok]) => `<tr role="row" class="${ok ? "is-ok" : "is-gap"}"><th scope="row" role="rowheader">${esc(ad)}</th><td role="cell"><i aria-hidden="true">${ok ? tick(16) : ""}</i><span class="sr-only">${esc(t.legend[ok ? 0 : 1])}: </span>${esc(cv)}</td></tr>`).join("")}</tbody></table>
      <div class="e-do">${t.items.map(([h, d], i) => `<div><h3>${esc(h)}</h3><p class="e-small">${esc(d)}${i ? ` ${esc(t.note)}` : ""}</p></div>`).join("")}</div>`),

  faq: (all = questions(c, more, caret).split(/(?<=<\/details>)\s+/), half = Math.ceil(all.length / 2)) => sec("b-faq e-faq", "pr-faq", `<h2 id="pr-faq">${esc(c.ui.faq)}</h2>
      <div class="e-cols"><div>${all.slice(0, half).join("\n        ")}</div><div>${all.slice(half).join("\n        ")}</div></div>
      ${updated}`),

  band: (t = c.band) => `<section class="e-band" aria-labelledby="pr-band">${sky("sky")}
      <div class="e-end"><p class="pr-band-title" id="pr-band">${esc(t.title)}</p><p class="pr-text">${esc(t.text)}</p>${ctas("footer")}</div>
      <div class="e-top" data-play aria-hidden="true"><div>${clean("elevator")}</div><p>${spark}<b>${esc(t.done)}</b></p></div>
    </section>`,
});
