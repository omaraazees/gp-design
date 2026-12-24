// Three directions for the landing on one page, with a picker. For review only: the chosen one moves into page.mjs and this file goes.
import fs from "node:fs";
import { ASSETS, I, esc, footer, icon, mark, read } from "./page.mjs";
import { css, sheet } from "./budapest.mjs";

const D = JSON.parse(fs.readFileSync(new URL("variants.json", import.meta.url), "utf8"));
const TYPES = ["Spelling", "Grammar & punctuation", "Repeated details"];
const ARROW = "M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z";
const ARROWS = "M181.66,133.66l-32,32a8,8,0,0,1-11.32-11.32L156.69,136H99.31l18.35,18.34a8,8,0,0,1-11.32,11.32l-32-32a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,11.32L99.31,120h57.38l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,181.66,133.66Z";

const words = (x) => `<span class="was">${esc(x.before)}</span><span class="now">${esc(x.after)}</span>`;
const live = (i) => `<button type="button" class="mk" data-mark="${i}" aria-label="Mistake ${i + 1}: ${esc(D.issues[i].title)}">${words(D.issues[i])}</button>`;
const still = (fixed, only) => (i) => { const x = D.issues[i]; return only !== undefined && only !== i ? esc(x.after || x.before) : `<span class="mk${fixed ? " is-fixed" : ""}">${words(x)}</span>`; };
const text = (i) => `<span class="mk" data-mark="${i}">${words(D.issues[i])}</span>`; // Editor: like the product, the page itself carries no marks.
const resume = (m) => sheet({ fields: D.fields, mark: m });
const diff = (x) => `<dl class="diff"><div><dt>Before</dt><dd><del>${esc(x.before)}</del></dd></div><div><dt>After</dt><dd>${x.after ? `<ins>${esc(x.after)}</ins>` : "<ins>Removed</ins>"}</dd></div></dl>`;
// The issue card of the live Proofread panel: open, then folded once the fix is in.
const svg = (name) => fs.readFileSync(new URL(`../../../design-system/icons/${name}.svg`, import.meta.url), "utf8").replace("<svg", '<svg aria-hidden="true"').trim();
const SECTIONS = [["Contact details", "contact"], ["Professional Summary", "summary"], ["Employment History", "employment"], ["Skills", "skills"]];
const UNDO = "M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z";
const context = ([a, b, z]) => `${esc(a)}${b ? `<ins>${esc(b)}</ins>` : ""}${esc(z)}`;
const box = (x) => `<div class="e-diff"><dl>${x.old ? `<div><dt>Before</dt><dd><del>${esc(x.old)}</del></dd></div>` : ""}<div><dt>After</dt><dd>${x.new ? `<ins>${esc(x.new)}</ins>` : "Removed"}</dd></div></dl><p>${context(x.context)}</p></div>`;
const card = (x, i) => `<li data-card="${i}" data-type="${esc(x.type)}"><div class="e-open"><h3>${esc(x.title)}</h3><small>${esc(x.place)}</small><p>${esc(x.why)}</p>${box(x)}<div class="e-acts"><button type="button" class="apply" data-fix="${i}" aria-label="Apply fix: ${esc(x.title)}, ${esc(x.place)}">${icon(I.check, 16)}Apply fix</button><button type="button" class="quiet" data-dismiss="${i}">Dismiss</button></div></div><div class="e-done"><span class="e-state">${icon(I.check, 12)}</span><div><p>${context(x.context)}</p>${x.old ? `<small>Before: <del>${esc(x.old)}</del></small>` : ""}<small>${esc(x.place)}</small></div><button type="button" class="e-undo" data-undo="${i}" aria-label="Undo: ${esc(x.title)}, ${esc(x.place)}">${icon(UNDO, 16)}Undo</button></div></li>`;
// A real part of the resume, enlarged around one mistake.
const crop = (i) => `<div class="crop crop-${i}" aria-hidden="true">${resume(still(false, i))}</div>`;

function parts(c, brand, v) {
  const S = brand.site, id = (x) => `${v}-${x}`;
  const ctas = (at) => `<div class="v-ctas"><a href="${S}/upload-resume" class="v-btn v-cta" data-cta="${at}_upload">${icon(I.upload, 22)}${esc(c.ctaUpload)}</a><a href="${S}/onboard/start" class="v-btn v-cta-2" data-cta="${at}_create">${esc(c.ctaCreate)}</a></div>`;
  return {
    ctas,
    answer: `<section class="v-sec v-answer" aria-labelledby="${id("what")}"><div><h2 id="${id("what")}">${esc(c.answer.h2)}</h2><p class="v-text">${esc(c.answer.text)}</p></div><dl>${c.answer.facts.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl></section>`,
    compare: `<section class="v-sec v-vs" aria-labelledby="${id("vs")}"><div class="v-head"><h2 id="${id("vs")}">${esc(c.compare.h2)}</h2><p class="v-text">${esc(c.compare.intro)}</p></div><div class="v-scroll" tabindex="0" role="region" aria-labelledby="${id("vs")}"><table><thead><tr><td></td>${c.compare.cols.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${c.compare.rows.map(([h, ...r]) => `<tr><th scope="row">${esc(h)}</th>${r.map((x, i) => `<td>${i ? "" : icon(I.check, 18)}<span>${esc(x)}</span></td>`).join("")}</tr>`).join("")}</tbody></table></div></section>`,
    yours: `<section class="v-sec v-yours" aria-labelledby="${id("yours")}"><div class="v-head"><h2 id="${id("yours")}">${esc(c.yours.h2)}</h2><p class="v-text">${esc(c.yours.intro)}</p></div><ul>${c.yours.items.map(([k, x]) => `<li><h3>${esc(k)}</h3><p>${esc(x)}</p></li>`).join("")}</ul></section>`,
    faq: `<section class="v-sec v-faq" aria-labelledby="${id("faq")}"><h2 id="${id("faq")}">Questions about proofreading your resume</h2><div>${c.faq.map(([q, a], i) => `<details name="${id("faq")}"${i ? "" : " open"}><summary><h3>${esc(q)}</h3>${icon(I.caret)}</summary><p>${esc(a)}</p></details>`).join("")}</div></section>`,
    band: `<section class="v-band" aria-labelledby="${id("band")}"><div><p class="v-band-title" id="${id("band")}">${c.band.title.map(esc).join(" ")}</p><p class="v-text">${esc(c.band.text)}</p>${ctas("footer")}</div><div class="v-band-art" aria-hidden="true">${resume(still(true))}</div></section>`,
    // Each step shows the piece of the product it talks about.
    steps: `<section class="v-sec v-steps" aria-labelledby="${id("steps")}"><div class="v-head"><h2 id="${id("steps")}">${esc(c.steps.h2)}</h2></div><ol>${c.steps.items.map(([t, d], i) => `<li><div class="v-shot" aria-hidden="true">${[
      `<div class="s-file">${icon(I.upload, 28)}<b>Emily-Carter.pdf</b><span>Uploaded</span></div>`,
      `<div class="s-tile">${mark}<b>Proofread resume</b><span>Typos, grammar &amp; more</span></div>`,
      `<div class="s-fix"><del>driving 18% drop</del><ins>driving an 18% drop</ins><i>Apply fix</i></div>`,
      `<div class="s-done"><b>${icon(I.check, 18)}7 fixes applied</b><span>PDF</span><span>Word</span></div>`,
    ][i]}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join("")}</ol></section>`,
  };
}

const editor = (c, p) => `<main class="variant v-editor" data-variant="1">
  <section class="e-hero" aria-labelledby="e-h1">
    <h1 id="e-h1"><span>${D.hero.editor.h1[0]}</span> ${D.hero.editor.h1[1]}</h1>
    <p class="v-lead">${esc(D.hero.editor.lead)}</p>
    ${p.ctas("hero")}
    <div class="e-app" data-demo="editor">
      <div class="e-panel">
        <div class="e-top"><div><p class="e-name">Proofread</p><p class="e-count" data-count aria-live="polite">0 of 7 resolved</p></div><button type="button" class="apply" data-all>Apply 7 fixes</button></div>
        <div class="e-bar"><i data-bar></i></div>
        <div class="e-chips" data-chips role="group" aria-label="Filter issues">${["", ...TYPES].map((t) => `<button type="button" data-filter="${esc(t)}" aria-pressed="${!t}">${esc(t || "All")} <span>${t ? D.issues.filter((x) => x.type === t).length : 7}</span></button>`).join("")}</div>
        <div class="e-list" data-list tabindex="0" role="region" aria-label="Issues by section">
          <div class="e-ready" data-ready hidden><span class="e-state">${icon(I.check, 12)}</span><p><b>All issues resolved</b>No issues left. Your resume is ready to send.</p><button type="button" data-reset>${icon(UNDO, 16)}Undo all</button></div>
          ${SECTIONS.map(([name, ico]) => `<section data-section><h2>${svg(ico)}${name}<small data-left></small></h2><ol>${D.issues.map((x, i) => (x.section === name ? card(x, i) : "")).join("")}</ol></section>`).join("\n          ")}
        </div>
      </div>
      <div class="e-stage" role="group" aria-label="Preview of the sample resume"><div class="e-pan" data-pan>${resume(text)}</div></div>
    </div>
  </section>
  <section class="v-sec e-catch" aria-labelledby="e-catch"><div class="v-head"><h2 id="e-catch">${esc(c.checks.h2)}</h2><p class="v-text">${esc(c.checks.intro)}</p></div>
    ${D.catches.map((x) => `<article><div><p class="v-eyebrow">${esc(x.type)}</p><h3>${esc(x.title)}</h3><p class="v-text">${esc(x.text)}</p></div><div class="e-frame">${crop(x.issue)}<div class="e-note"><b>${esc(D.issues[x.issue].title)}</b>${box(D.issues[x.issue])}</div></div></article>`).join("\n    ")}
  </section>
  ${p.steps}${p.answer}${p.compare}${p.yours}${p.faq}${p.band}
</main>`;

const pen = (c, p) => `<main class="variant v-pen" data-variant="2" hidden>
  <section class="p-hero" aria-labelledby="p-h1">
    <div class="p-copy">
      <h1 id="p-h1"><small>${D.hero.pen.eyebrow}</small> ${D.hero.pen.h1[0]} <span class="p-typo"><s aria-hidden="true">${D.hero.pen.h1[1]}</s> <em>${D.hero.pen.h1[2]}</em></span> ${D.hero.pen.h1[3]}</h1>
      <p class="v-lead">${esc(D.hero.pen.lead)}</p>
      ${p.ctas("hero")}
    </div>
    <div class="p-stage" data-demo="pen" role="group" aria-label="Sample resume with 7 mistakes">
      <div class="p-paper">${resume(live)}</div>
      <div class="p-pop" data-pop>
        <span class="p-tip" aria-hidden="true"></span>
        ${D.issues.map((x, i) => `<div data-card="${i}"${i === 4 ? "" : " hidden"}><b>${esc(x.title)}</b><p>${esc(x.why)}</p>${diff(x)}</div>`).join("")}
        <div class="p-acts"><button type="button" class="apply" data-fix>Apply fix</button><button type="button" class="quiet" data-next>Next</button><span data-count aria-live="polite">1 of 7</span></div>
      </div>
    </div>
  </section>
  <section class="p-catch" aria-labelledby="p-catch"><h2 id="p-catch">${esc(c.checks.h2)}</h2>
    ${D.catches.map((x) => { const y = D.issues[x.issue]; return `<article><p class="p-line">${esc(y.line[0])}<del>${esc(y.before)}</del> ${y.after ? `<ins>${esc(y.after)}</ins>` : ""}${esc(y.line[1])}</p><div><h3>${esc(x.type.replace("&", "and"))}</h3><p class="v-text">${esc(x.text)}</p></div></article>`; }).join("\n    ")}
  </section>
  ${p.answer}${p.steps}${p.yours}${p.compare}${p.faq}${p.band}
</main>`;

const compare = (c, p) => `<main class="variant v-compare" data-variant="3" hidden>
  <section class="c-hero" aria-labelledby="c-h1">
    <div class="c-copy">
      <h1 id="c-h1"><span>${D.hero.compare.h1[0]}</span> ${D.hero.compare.h1[1]}</h1>
      <p class="c-sub">${esc(D.hero.compare.sub)}</p>
      <p class="v-lead">${esc(D.hero.compare.lead)}</p>
      ${p.ctas("hero")}
    </div>
    <div class="c-stage" data-demo="compare">
      <div class="c-side c-before" role="group" aria-label="Resume before, with 7 mistakes">${resume(still(false))}</div>
      <div class="c-side c-after" aria-hidden="true">${resume(still(true))}</div>
      <p class="c-tag c-tag-b">Before, 7 mistakes</p><p class="c-tag c-tag-a">After, 7 fixes</p>
      <input type="range" min="0" max="100" value="72" step="1" aria-label="Compare before and after" data-range>
      <span class="c-line" aria-hidden="true"><i>${icon(ARROWS, 26)}</i></span>
    </div>
  </section>
  <section class="v-sec c-log" aria-labelledby="c-log"><div class="v-head"><h2 id="c-log">The 7 fixes in this resume</h2><p class="v-text">${esc(c.checks.intro)}</p></div>
    ${TYPES.map((t) => `<div class="c-group"><h3>${esc(t.replace("&", "and"))}</h3><ul>${D.issues.filter((x) => x.type === t).map((x) => `<li><p class="c-b">${esc(x.line[0])}<del>${esc(x.before)}</del>${esc(x.line[1])}</p>${icon(ARROW, 20)}<p class="c-a">${esc(x.after ? x.line[0] : x.line[0].replace(/, $/, ""))}${x.after ? `<ins>${esc(x.after)}</ins>` : ""}${esc(x.line[1])}</p><small>${esc(x.why)}</small></li>`).join("")}</ul></div>`).join("\n    ")}
  </section>
  ${p.answer}${p.steps}${p.compare}${p.yours}${p.faq}${p.band}
</main>`;

export function variants(brand) {
  const c = read(brand.slug), S = brand.site;
  return `<!doctype html>
<html lang="en" data-brand="${brand.slug}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Resume proofreader, three directions</title>
<meta name="robots" content="noindex">
<link rel="stylesheet" href="/shared/fonts/gilroy.css">
<link rel="stylesheet" href="/shared/tokens.css">
<link rel="stylesheet" href="/shared/brands.css">
<link rel="stylesheet" href="${ASSETS}/styles.css">
<style>${css}</style>
<link rel="stylesheet" href="${ASSETS}/variants.css">
</head>
<body>
  <header class="v-header"><a href="${S}/" class="pr-logo" aria-label="${brand.name} home">${brand.mark}<span>${brand.name}</span></a><a href="${S}/onboard/start" class="v-btn v-start">Get started</a></header>
  ${editor(c, parts(c, brand, "e"))}
  ${pen(c, parts(c, brand, "p"))}
  ${compare(c, parts(c, brand, "c"))}
  ${footer(c, brand)}
  <nav class="proto-picker" aria-label="Prototype variants"><span class="proto-picker-highlight" aria-hidden="true"></span>${["Editor", "Red pen", "Before / after"].map((x, i) => `<button type="button" class="proto-picker-item"${i ? "" : ' data-active aria-current="true"'}>${x}</button>`).join("")}</nav>
  <script src="${ASSETS}/variants.js"></script>
</body>
</html>
`;
}
