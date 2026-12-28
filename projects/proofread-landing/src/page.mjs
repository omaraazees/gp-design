// Resume proofreader landing. Every word on the page is in <brand>.json and <brand>.<language>.json, the sample resume included, so a new brand or language needs its own file and no code.
// The sample resume is in the page once, in the demo. Every other picture of it is an empty [data-copy], filled in the browser by copies.js.
import fs from "node:fs";
import { css, sheet } from "./budapest.mjs";
import { LANGUAGES, SCRIPTS } from "./languages.mjs";
import dreamResume from "./brands/dream-resume.mjs";
import cvLite from "./brands/cv-lite.mjs";
import cvElevator from "./brands/cv-elevator.mjs";
import elegantCv from "./brands/elegant-cv.mjs";

const ASSETS = "/proofread-landing/assets";
// The sections here are those of Resumedone. The other brands draw their own from the same parts of the story.
const PAGES = { "dream-resume": dreamResume, "cv-lite": cvLite, "cv-elevator": cvElevator, "elegant-cv": elegantCv };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fill = (s, v, locale = "en") => s.replace(/\{(\w+)\}/g, (all, k) => (typeof v[k] === "number" ? new Intl.NumberFormat(locale).format(v[k]) : v[k] ?? all));

// Phosphor regular and bold (MIT), drawn inline so they take the text color. In a list the second path is the part that moves, the third its class.
const icon = (d, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${[d].flat().map((x, i) => `<path${i ? ` class="i-move ${d[2]}"` : ""} d="${x}"/>`).slice(0, 2).join("")}</svg>`;
const I = {
  upload: ["M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z", "M157.66,138.34a8,8,0,0,1-11.32,11.32L136,139.31V184a8,8,0,0,1-16,0V139.31l-10.34,10.35a8,8,0,0,1-11.32-11.32l24-24a8,8,0,0,1,11.32,0Z", "i-up"],
  check: "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z",
  undo: "M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z",
  globe: "M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z",
  user: "M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z",
  close: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
  caret: "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z",
};
// The icons of the two main buttons, the same as on the CV templates pages: Phosphor file-arrow-up and file-plus as strokes. The inner svg is the window the arrow travels through.
const ctaSvg = (parts) => `<svg class="ci" width="20" height="20" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${parts}</svg>`;
const file = `<path d="M200 224H56a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8h96l56 56v128a8 8 0 0 1-8 8ZM152 32v56h56"/>`;
const ctaIcon = {
  upload: ctaSvg(`${file}<svg x="88" y="96" width="80" height="112" viewBox="88 96 80 112"><g class="ci-go"><path class="ci-old" d="M104 144l24-24 24 24M128 120v64"/><path class="ci-new" d="M104 240l24-24 24 24M128 216v64"/></g></svg>`),
  create: ctaSvg(`<g class="ci-file">${file}<path class="ci-plus" d="M104 152h48M128 128v48"/></g>`),
};

// The proofread mark of the product: design-system/icons/proofread.svg.
const mark = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M6 16l6-12 6 12"/><path pathLength="1" d="M8 12h8"/><path pathLength="1" d="M16 20l2 2 4-4"/></svg>`;

const product = (name) => fs.readFileSync(new URL(`../../../design-system/icons/${name}.svg`, import.meta.url), "utf8").replace("<svg", '<svg aria-hidden="true"').trim();

// SiteHeader has the full logo of Resumedone. The other brands use their mark and name.
const LOGO = { resumedone: "5d30705645f492875b5af746312df6f3" };
const logo = (brand) => (LOGO[brand.slug] ? fs.readFileSync(new URL(`../../../design-system/assets/Uploads/${LOGO[brand.slug]}.svg`, import.meta.url), "utf8").replace("<svg", '<svg aria-hidden="true"').trim() : `${brand.mark}<span>${brand.name}</span>`);

// The sample resume with its issues. In the demo the page carries no marks, like the product. In the examples below it does.
const words = (x) => `<span class="was">${esc(x.before)}</span><span class="now">${esc(x.after)}</span>`;
const resume = (c) => sheet({ fields: c.sample.fields, photo: c.photo, rtl: c.dir === "rtl", mark: (i) => `<span class="mk" data-mark="${i}">${words(c.sample.issues[i])}</span>` });
// A copy that shows the issues in the list. The rest of the text is already corrected in it.
const copy = (issues, cls = "") => `<div${cls && ` class="${cls}"`} data-copy="${issues.join(" ")}"></div>`;
// The order of the demo: by section, then from the top of the resume to the bottom.
const inOrder = (c) => { const places = Object.values(c.sample.fields).flat().filter((x) => typeof x === "number"); return Object.keys(c.ui.sections).flatMap((k) => places.filter((i) => c.sample.issues[i].section === k)); };

// The issue card of the live Proofread panel: open, then folded once the fix is in.
const context = ([a, b, z]) => `${esc(a)}${b ? `<ins>${esc(b)}</ins>` : ""}${esc(z)}`;
const box = (x, t) => { const old = x.old ?? x.before, now = x.new ?? x.after; return `<div class="ed-diff"><dl>${old ? `<div><dt>${esc(t.before)}</dt><dd><del>${esc(old)}</del></dd></div>` : ""}<div><dt>${esc(t.after)}</dt><dd>${now ? `<ins>${esc(now)}</ins>` : esc(t.removed)}</dd></div></dl><p>${context(x.context)}</p></div>`; };
const card = (x, i, t) => `<li data-card="${i}" data-type="${x.type}"><div class="ed-open"><div class="ed-issue">${esc(x.title)}</div><small>${esc(x.place)}</small><p>${esc(x.why)}</p>${box(x, t)}<div class="ed-acts"><button type="button" class="apply" data-fix="${i}" data-cta="demo_apply" aria-label="${esc(`${t.fix}: ${x.title}, ${x.place}`)}">${icon(I.check, 16)}${esc(t.fix)}</button><button type="button" class="quiet" data-dismiss="${i}" aria-label="${esc(`${t.dismiss}: ${x.title}, ${x.place}`)}">${esc(t.dismiss)}</button></div></div><div class="ed-done"><span class="ed-state">${icon(I.check, 12)}</span><div><p>${context(x.context)}</p><small>${esc(t.before)}${t.colon} <del>${esc(x.old ?? x.before)}</del></small><small>${esc(x.place)}</small></div><button type="button" class="ed-undo" data-undo="${i}" aria-label="${esc(`${t.undo}: ${x.title}, ${x.place}`)}">${icon(I.undo, 16)}${esc(t.undo)}</button></div></li>`;

function demo(c) {
  const t = c.ui, issues = c.sample.issues, order = inOrder(c), total = issues.length;
  const chips = ["all", ...Object.keys(t.types).filter((k) => issues.some((x) => x.type === k))];
  const sections = Object.keys(t.sections).filter((k) => issues.some((x) => x.section === k));
  return `<div class="ed-app" data-demo>
      <script type="application/json" data-words>${JSON.stringify({ lang: c.locale, count: t.count, step: t.step, fixAll: t.fixAll, left: t.left }).replace(/</g, "\\u003c")}</script>
      <div class="ed-panel">
        <div class="ed-top"><div><p class="ed-name">${esc(t.name)}</p><p class="ed-count" data-count aria-live="polite">${esc(fill(t.count, { n: 0, total }, c.locale))}</p></div><button type="button" class="apply" data-all data-cta="demo_apply_all">${esc(count(c, t.fixAll, total))}</button></div>
        <div class="ed-bar"><i data-bar></i></div>
        <div class="ed-chips" data-chips role="group" aria-label="${esc(t.filter)}">${chips.map((k) => `<button type="button" data-filter="${k === "all" ? "" : k}" aria-pressed="${k === "all"}">${esc(t.types[k])} <span>${new Intl.NumberFormat(c.locale).format(k === "all" ? total : issues.filter((x) => x.type === k).length)}</span></button>`).join("")}</div>
        <div class="ed-list" data-list tabindex="0" role="region" aria-label="${esc(t.list)}">
          <div class="ed-ready" data-ready hidden><span class="ed-state">${icon(I.check, 12)}</span><p><b>${esc(t.done)}</b>${esc(t.doneText)}</p><button type="button" data-reset>${icon(I.undo, 16)}${esc(t.undoAll)}</button></div>
          ${sections.map((k) => `<section data-section><div class="ed-sec">${product(k)}${esc(t.sections[k])}<small data-left>${esc(count(c, t.left, issues.filter((x) => x.section === k).length))}</small></div><ol>${order.filter((i) => issues[i].section === k).map((i) => card(issues[i], i, t)).join("")}</ol></section>`).join("\n          ")}
        </div>
      </div>
      <div class="ed-stage" role="group" aria-label="${esc(t.preview)}"><div class="ed-pan" data-pan>${resume(c)}</div></div>
      ${steps(c)}
    </div>`;
}

// Phones: the panel becomes a sheet under the resume, with one issue at a time.
const steps = (c) => {
  const t = c.ui, order = inOrder(c).map((i) => ({ ...c.sample.issues[i], i }));
  const one = (x, n) => `<div class="sh-card${n ? " is-next" : ""}" data-step="${x.i}" data-name="${esc(t.sections[x.section])}"><p class="sh-title">${esc(x.title)}</p><p class="sh-swap"><del>${esc(x.old ?? x.before)}</del> <ins>${esc((x.new ?? x.after) || t.removed)}</ins></p><p class="sh-why">${esc(x.why)}</p><div class="sh-acts"><button type="button" class="quiet" data-step-skip aria-label="${esc(`${t.dismiss}: ${x.title}, ${x.place}`)}">${esc(t.dismiss)}</button><button type="button" class="apply" data-step-fix data-cta="demo_apply" aria-label="${esc(`${t.fix}: ${x.title}, ${x.place}`)}">${esc(t.fix)}</button></div></div>`;
  return `<div class="sh" data-steps>
        <p class="sh-head" aria-live="polite"><b data-step-name>${esc(t.sections[order[0].section])}</b> <span data-step-count>${esc(fill(t.step, { n: 1, total: order.length }, c.locale))}</span></p>
        <div class="sh-segs" aria-hidden="true">${order.map(() => "<i></i>").join("")}</div>
        <div class="sh-cards">${order.map(one).join("")}<div class="sh-card sh-end is-next"><span class="ed-state">${icon(I.check, 20)}</span><p class="sh-title">${esc(t.done)}</p><p class="sh-why">${esc(t.doneText)}</p><button type="button" class="quiet" data-step-reset>${esc(t.undoAll)}</button></div></div>
      </div>`;
};

// "Apply 1 fix", "Apply 3 fixes": the JSON has one text per plural form of the language (Intl.PluralRules).
const count = (c, forms, n) => fill(forms[new Intl.PluralRules(c.locale).select(n)] ?? forms.other, { n }, c.locale);

// A check with an issue shows it in a part of the resume. Without one it is text only, for a language that does not have that kind of mistake.
const caught = (c, x) => { const y = c.sample.issues[x.issue]; return `<article${y ? "" : ' class="is-text"'}><div><p class="pr-eyebrow">${esc(c.ui.types[x.type])}</p><h3>${esc(x.title)}</h3><p class="pr-text">${esc(x.text)}</p></div>${y ? `<div class="ed-frame"><div class="crop crop-${x.type}" data-crop data-copy="${x.issue}" aria-hidden="true"></div><div class="ed-note" data-note><b>${esc(y.title)}</b>${box(y, c.ui)}</div></div>` : ""}</article>`; };

// Each step shows the piece of the product it talks about.
const shots = (c) => { const t = c.ui.steps, x = c.sample.issues[0]; return [
  `<div class="s-file">${icon(I.upload, 28)}<b>${esc(t.file)}</b><span>${esc(t.uploaded)}</span></div>`,
  `<div class="s-tile">${mark}<b>${esc(t.tile)}</b><span>${esc(t.tileText)}</span></div>`,
  `<div class="s-fix"><del>${esc(x.before)}</del><ins>${esc(x.after)}</ins><i>${esc(c.ui.fix)}</i></div>`,
  `<div class="s-done"><b>${icon(I.check, 18)}${esc(count(c, t.applied, c.sample.issues.length))}</b>${t.formats.map((f) => `<span>${esc(f)}</span>`).join("")}</div>`,
]; };

// The comparison follows one typo through the four ways to check. Each picture ends where the correction is left.
const rivals = (c) => { const t = c.ui, x = c.sample.issues[0], [a, , z] = x.context.map(esc), word = `<span class="c-word"><span>${esc(x.before)}</span><b>${esc(x.after)}</b></span>`; return [
  `${copy([0], "c-cv")}<div class="c-note"><b>${esc(x.title)}</b>${box(x, t)}<i class="c-btn">${esc(t.fix)}</i></div><div class="c-done"><span class="ed-state">${icon(I.check, 12)}</span><p>${context(x.context)}<small>${esc(t.before)}${t.colon} <del>${esc(x.before)}</del></small></p></div>`,
  `<div class="c-text"><p>${a}${word}${z}</p><div class="c-menu"><b>${esc(x.after)}</b><span>${esc(t.compare.ignore)}</span></div></div>`,
  `<div class="c-chat"><p>${esc(t.compare.ask)} ${a}${esc(x.before)}${z}</p><div><p>${a}<b>${esc(x.after)}</b>${z}</p><i class="c-btn"><span>${esc(t.compare.copy)}</span><b>${icon(I.check, 14)}${esc(t.compare.copied)}</b></i></div></div>`,
  `<div class="c-paper"><p>${a}<span class="c-pen"><span>${esc(x.before)}</span>${ring}<b>${esc(x.after)}</b></span>${z}</p></div>`,
]; };
const ring = '<svg viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M96 6C70 1 26 2 10 13s4 23 44 24 64-8 62-20S84 1 48 4"/></svg>'; // the circle of a pen

// The answer, with a magnifier over the resume. Each button is an issue of the sample. lens.js moves the glass.
const lens = (c, tint) => { const t = c.answer; return `<section class="pr-sec pr-answer${tint}" aria-labelledby="pr-what" data-lens>
      <div class="l-text"><h2 id="pr-what">${esc(t.h2)}</h2><p class="pr-text">${esc(t.text)}</p></div>
      <div class="l-view" aria-hidden="true">${copy(t.issues, "l-page")}<div class="l-glass">${copy(t.issues, "l-in")}</div></div>
      <div class="l-side"><div class="l-tabs" role="group" aria-label="${esc(t.tabs)}">${t.issues.map((n, i) => { const x = c.sample.issues[n]; return `<button type="button" data-issue="${n}" aria-pressed="${!i}"><b>${esc(c.ui.types[x.type])}</b><span><del>${esc(x.before)}</del> <ins>${esc(x.after || c.ui.removed)}</ins></span></button>`; }).join("")}</div>
        <p class="l-note">${esc(t.note)}</p></div>
    </section>`; };

const phosphor = (name) => fs.readFileSync(new URL(`../../../design-system/icons/phosphor/regular/${name}.svg`, import.meta.url), "utf8").match(/ d="([^"]+)"/)[1];
const head = (id, x) => `<div class="pr-head"><h2 id="${id}">${esc(x.h2)}</h2><p class="pr-text">${esc(x.intro)}</p></div>`;

// Ten things to check, in three groups. The boxes can be ticked, nothing is saved. The numbers go on through the groups.
const checklist = (c, tint, base) => { const t = c.checklist; let n = 0; return `<section class="pr-sec pr-list${tint}" aria-labelledby="pr-list">
      ${head("pr-list", t)}
      <div class="k-groups">${t.groups.map(([name, items], i) => `<div class="k-group" role="group" aria-labelledby="pr-list-${i}"><h3 id="pr-list-${i}">${esc(name)}</h3><ol start="${n + 1}">${items.map((x) => `<li><label><input type="checkbox" autocomplete="off"><i>${icon(I.check, 14)}</i><b>${new Intl.NumberFormat(c.locale).format(++n)}</b><span>${esc(x)}</span></label></li>`).join("")}</ol></div>`).join("")}</div>
      <p class="k-more">${esc(t.link[0])}${more(t.link.slice(1), base)}</p>
    </section>`; };

// Proofreading without the tool. Real words in the wrong place are only there for a language that has them.
const hand = (c, tint) => { const t = c.hand, w = t.words; return `<section class="pr-sec pr-hand${tint}" aria-labelledby="pr-hand">
      ${head("pr-hand", t)}
      <ul>${t.items.map(([h, d], i) => `<li>${icon(phosphor(c.icons[i]), 28)}<h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join("")}</ul>
      ${w ? `<div class="h-words"><div><h3 id="pr-words">${esc(w.h3)}</h3><p>${esc(w.text)}</p></div>${table(w, "pr-words")}</div>` : ""}
    </section>`; };
// A cell is a text, or three parts with the word that matters in the middle.
const cell = (x) => (Array.isArray(x) ? `${esc(x[0])}<b>${esc(x[1])}</b>${esc(x[2])}` : esc(x));
const table = (t, label) => `<div class="pr-table${t.stack ? " is-stack" : ""}"><table aria-labelledby="${label}"><thead><tr>${t.cols.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((x, i) => `<td data-col="${esc(t.cols[i])}"><span>${cell(x)}</span></td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

// The next step after the language: the match with the job. The pictures use the skills and job titles of the sample, and no score.
const ats = (c, tint, button) => { const t = c.ats, f = c.sample.fields, line = (n) => "<i></i>".repeat(n); return `<section class="pr-sec pr-ats${tint}" aria-labelledby="pr-ats">
      ${head("pr-ats", t)}
      <ul>${[
        `<div class="a-match">${["{s.0}", "{s.1}", "{s.3}"].map((k) => `<span>${icon(I.check, 16)}${esc(f[k])}</span>`).join("")}${`<span class="is-gap">${icon(phosphor("plus"), 16)}<i></i></span>`.repeat(2)}</div>`,
        `<div class="a-copies"><div><b>${esc(f["{title}"])}</b>${line(4)}</div><div><b>${esc(f["{e.1.t}"])}</b>${line(4)}</div></div>`,
      ].map((art, i) => `<li><div class="a-shot" aria-hidden="true">${art}</div><h3>${esc(t.items[i][0])}</h3><p>${esc(t.items[i][1])}</p></li>`).join("")}</ul>
      <div class="a-end">${button}<p>${esc(t.note)}</p></div>
    </section>`; };

// A link after a text: [words, address]. An address that starts with a slash is on the site of the brand.
const more = (to, site) => (to ? ` <a href="${to[1].startsWith("/") ? site : ""}${to[1]}">${esc(to[0])}</a>` : "");

function jsonLd(c, brand, url, base) {
  const site = brand.site, org = `${site}/#organization`;
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": org, name: brand.name, url: `${site}/` },
    { "@type": "WebSite", "@id": `${site}/#website`, name: brand.name, url: `${site}/`, publisher: { "@id": org } },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: c.title, description: c.description, inLanguage: c.lang, dateModified: c.updated, isPartOf: { "@id": `${site}/#website` }, about: { "@id": `${url}#app` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "WebApplication", "@id": `${url}#app`, name: fill(c.ui.appName, { brand: brand.name }), url, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: c.answer.text, featureList: [...(c.ui.types ? c.checks.items.map((x) => c.ui.types[x.type]) : []), ...c.ui.features], publisher: { "@id": org } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: c.ui.home, item: `${base}/` }, { "@type": "ListItem", position: 2, name: c.crumb, item: url }] },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
}

const footer = (c, brand, base) => { const t = c.footer; return `<footer class="pr-footer">
    <div>
    <p class="pr-footer-title">${esc(t.title)}</p>
    <p>${esc(t.note)}</p>
    <div class="pr-plans">
      ${t.plans.slice(0, brand.savings ? 2 : 1).map(([name, text]) => `<div><p>${esc(name)}</p><p>${esc(text)}</p></div>`).join("\n      ")}
    </div>
    <p class="pr-prices">${esc(t.prices)}</p>
    <div class="pr-pay"><p>${esc(t.pay)}</p><div>${[["cb", "CB"], ["mastercard", "Mastercard"], ["visa", "Visa"], ["amex", "American Express"]].map(([f, alt]) => `<img src="${ASSETS}/pay/${f}.png" alt="${alt}" width="52" height="28" loading="lazy">`).join("")}</div></div>
    </div>
    <div>
    ${brand.footer.map((row, i) => `<nav aria-label="${esc(t.navs[i])}">${row.map(([label, to], n) => `<a href="${base}${to}">${esc(t.links?.[i][n] ?? label)}</a>`).join("")}</nav>`).join("\n    ")}
    <p class="pr-legal"><b>${esc(brand.company[0])}</b>${brand.company.slice(1).map(([label, text]) => `<span>${esc(label ?? t.address)} <bdi>${esc(text)}</bdi></span>`).join("")}</p>
    </div>
  </footer>`; };

// The list of languages, like the dialog of the live site. Every entry is a link to the same page in that language, so it works for crawlers too. lang.js opens it.
// The translated names come from the browser data (CLDR), because some of those on the live site are wrong: Polish is "polishing" in Arabic, Japanese and Kazakh.
const nameOf = (l, inLang) => { if (inLang === "en" && l.id === "bn") return "Bengali"; const x = new Intl.DisplayNames([inLang], { type: "language", languageDisplay: "standard" }).of(l.code ?? l.lang); return inLang === "ka" ? x : x[0].toLocaleUpperCase(inLang) + x.slice(1); }; // Georgian has no capitals at the start of a word
const languages = (c, id, site, route) => `<dialog class="pr-langs" data-langs aria-labelledby="pr-langs">
    <button type="button" class="pr-langs-close" data-langs-close aria-label="${esc(c.ui.close)}">${icon(I.close, 24)}</button>
    <p class="pr-langs-title" id="pr-langs">${esc(c.ui.language)}</p>
    <ul>${LANGUAGES.map((l) => `<li><a href="${site}${l.path}${route}" hreflang="${l.lang}"${l.id === id ? ' aria-current="page"' : ""}><span>${esc(nameOf(l, c.lang))}</span><small lang="${l.lang}" dir="${l.dir ?? "ltr"}">${esc(l.name)}</small></a></li>`).join("")}</ul>
  </dialog>`;

// A translation has the keys of the English file. A missing or extra key stops the build, so no English is left on the page.
const FREE = /^\.(locale|order|tone|icons|sample\.issues|hand\.words|ui\.(fixAll|left|steps\.applied))$/; // may differ per language: plural forms, the parts of an issue and the table of real words. The order, the colour and the icons are only in the English file
function same(en, c, at = "") {
  if (FREE.test(at)) return;
  if (typeof en !== typeof c || Array.isArray(en) !== Array.isArray(c)) { if (!at.startsWith(".sample.fields")) throw new Error(`${at || "file"}: not the same kind of value as in English`); return; }
  if (typeof en === "string" && !c.trim()) throw new Error(`${at}: empty`);
  if (typeof en === "string" && String(en.match(/\{\w+\}/g)?.sort()) !== String(c.match(/\{\w+\}/g)?.sort())) throw new Error(`${at}: not the same {placeholders} as in English`);
  if (typeof en !== "object") return;
  if (at.startsWith(".sample.fields.")) return;
  const keys = (x) => Object.keys(x).filter((k) => !FREE.test(`${at}.${k}`));
  const odd = [...keys(en).filter((k) => !(k in c)), ...keys(c).filter((k) => !(k in en))];
  if (odd.length) throw new Error(`${at || "file"}: missing or extra ${odd.join(", ")}`);
  for (const k of keys(en)) same(en[k], c[k], `${at}.${k}`);
}
const read = (name) => JSON.parse(fs.readFileSync(new URL(`${name}.json`, import.meta.url), "utf8"));
function load(brand, l) {
  const en = read(brand.slug), c = l.path ? read(`${brand.slug}.${l.id}`) : en;
  try { if (c !== en) same(en, c); } catch (error) { throw new Error(`${brand.slug}.${l.id}.json ${error.message}`); }
  const colon = { fr: "\u00a0:", ja: "：", "zh-cn": "：" }[l.id] ?? ":"; // French puts a space before it, Japanese and Chinese have their own
  return { ...c, ui: { ...c.ui, colon }, order: en.order, tone: en.tone, icons: en.icons, locale: c.locale ?? c.lang, photo: l.path ? `photo-${l.id}` : en.photo ?? "photo" };
}

// The page "cv" is the English page of the brands that say CV.
export function render(id, brand) {
  const l = LANGUAGES.find((x) => x.id === (id === "cv" ? "en" : id)), ROUTE = id === "cv" ? "/ai-cv-proofreader" : "/ai-resume-proofreader", all = brand.slug === "resumedone"; // the other brands are in English only
  const c = load(brand, l), t = c.ui, SITE = brand.site, BASE = SITE + l.path, url = BASE + ROUTE, script = SCRIPTS[l.script];
  const upload = (at) => `<a href="${BASE}/upload-resume" class="pr-btn pr-cta" data-cta="${at}_upload">${ctaIcon.upload}${esc(c.ctaUpload)}</a>`;
  const ctas = (at) => `<div class="pr-ctas">${upload(at)}<a href="${BASE}/onboard/start" class="pr-btn pr-cta-2" data-cta="${at}_create">${ctaIcon.create}${esc(c.ctaCreate)}</a></div>`;
  const image = `${SITE}/og${ROUTE}${l.path && `-${l.id}`}.jpg`;

  const crumbs = `<nav class="pr-crumbs" aria-label="${esc(t.breadcrumb)}"><ol><li><a href="${BASE}/">${esc(t.home)}</a></li><li aria-current="page">${esc(c.crumb)}</li></ol></nav>`;
  const updated = `<p class="pr-updated">${esc(t.updated)} <time datetime="${c.updated}">${new Date(c.updated).toLocaleDateString(c.locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time></p>`;

  // Resumedone has its sections here, with white and tinted ones in turn. The other brands draw every section themselves, in brands/.
  const steps = all && shots(c), tools = all && rivals(c);
  const section = all ? {
    answer: (tint) => lens(c, tint),
    checks: (tint) => `<section class="pr-sec ed-catch${tint}" aria-labelledby="pr-checks">
      <div class="pr-head"><h2 id="pr-checks">${esc(c.checks.h2)}</h2><p class="pr-text">${esc(c.checks.intro)}</p></div>
      ${c.checks.items.map((x) => caught(c, x)).join("\n      ")}
    </section>`,
    steps: (tint) => `<section class="pr-sec pr-steps${tint}" aria-labelledby="pr-steps">
      <div class="pr-head"><h2 id="pr-steps">${esc(c.steps.h2)}</h2></div>
      <ol>${c.steps.items.map(([h, d], i) => `<li><div class="pr-shot" aria-hidden="true">${steps[i]}</div><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join("")}</ol>
    </section>`,
    compare: (tint) => `<section class="pr-sec pr-vs${tint}" aria-labelledby="pr-compare">
      <div class="pr-head"><h2 id="pr-compare">${esc(c.compare.h2)}</h2><p class="pr-text">${esc(c.compare.intro)}</p></div>
      <ul>${c.compare.cols.map((tool, i) => `<li><div class="c-shot" aria-hidden="true">${tools[i]}</div><h3>${esc(tool)}</h3><dl>${c.compare.rows.map(([k, ...v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v[i])}</dd></div>`).join("")}</dl></li>`).join("\n        ")}</ul>
      <p class="c-end">${esc(c.compare.note)}</p>
    </section>`,
    checklist: (tint) => checklist(c, tint, BASE),
    hand: (tint) => hand(c, tint),
    ats: (tint) => ats(c, tint, upload("ats")),
    faq: (tint) => `<section class="pr-sec pr-faq${tint}" aria-labelledby="pr-faq">
      <h2 id="pr-faq">${esc(t.faq)}</h2>
      <div>${c.faq.map(([q, a, source], i) => `<details name="faq"${i ? "" : " open"}><summary><h3>${esc(q)}</h3>${icon(I.caret)}</summary><p>${esc(a)}${more(source, BASE)}</p></details>`).join("\n      ")}</div>
      ${updated}
    </section>`,
  } : PAGES[brand.slug](c, { ctas, upload, crumbs, updated, caret: icon(I.caret), more: (to) => more(to, BASE), icon: (name, size) => icon(phosphor(name), size) });

  return `<!doctype html>
<html lang="${c.lang}" dir="${c.dir}" data-brand="${brand.slug}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
${all ? `${LANGUAGES.map((x) => `<link rel="alternate" hreflang="${x.lang}" href="${SITE}${x.path}${ROUTE}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE}${ROUTE}">
` : ""}<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.description)}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${brand.name}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="2400">
<meta property="og:image:height" content="1260">
<meta property="og:image:alt" content="${esc(c.ui.imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${image}">
<link rel="preload" as="font" type="font/otf" href="/shared/fonts/gilroy-700.otf" crossorigin>
<link rel="stylesheet" href="/shared/fonts/gilroy.css">
<link rel="stylesheet" href="/shared/tokens.css">
<link rel="stylesheet" href="/shared/brands.css">
${all ? `<style>${css(script, c.dir === "rtl", c.tone)}</style>
` : ""}<link rel="stylesheet" href="${ASSETS}/styles.css">${all ? "" : ["brands", "brand", brand.slug].map((f) => `\n<link rel="stylesheet" href="${ASSETS}/${f}.css">`).join("")}
<script>if (performance.getEntriesByType("navigation")[0]?.type === "back_forward") document.documentElement.classList.add("is-back");</script>
${all ? `<noscript><style>.ed-top .apply, .ed-chips, .ed-acts, .sh-acts, .sh-end { display: none !important; } .sh-card.is-next { grid-area: auto; margin-top: 24px; opacity: 1; visibility: visible; translate: none; } .ed-frame, .l-view, .l-tabs, .c-shot, .pr-band-art { display: none !important; }</style></noscript>
<script src="${ASSETS}/copies.js" defer></script>
<script src="${ASSETS}/demo.js" defer></script>
<script src="${ASSETS}/lens.js" defer></script>
<script src="${ASSETS}/motion.js" defer></script>
<script src="${ASSETS}/lang.js" defer></script>` : `<script src="${ASSETS}/brand.js" defer></script>`}
<script type="application/ld+json">
${JSON.stringify(jsonLd(c, brand, url, BASE), null, 2).replace(/</g, "\\u003c")}
</script>
</head>
<body>
  <a href="#main" class="pr-skip">${esc(t.skip)}</a>
  <header class="pr-header">
    <a href="${BASE}/" class="pr-logo" aria-label="${esc(fill(t.homeLabel, { brand: brand.name }))}">${logo(brand)}</a>
    <nav aria-label="${esc(t.account)}">${t.contact ? `<a href="${BASE}/contact-us" class="pr-contact">${esc(t.contact)}</a>` : ""}${all ? `<button type="button" class="pr-lang" data-langs-open aria-haspopup="dialog" aria-label="${esc(`${t.language}: ${l.name}`)}">` : '<span class="pr-lang">'}${icon(I.globe)}<span>${esc(l.name)}</span><b>${l.id.toUpperCase()}</b>${all ? "</button>" : "</span>"}<a href="${BASE}/login" class="pr-login" aria-label="${esc(t.login)}">${icon(I.user, 24)}<span>${esc(t.login)}</span></a>${c.ctaHeader ? `<a href="${BASE}/onboard/start" class="pr-btn pr-start" data-cta="header_create">${esc(c.ctaHeader)}</a>` : ""}</nav>
  </header>

  <main id="main">
    ${all ? `<section class="ed-hero" aria-labelledby="pr-h1">
      ${crumbs}
      <h1 id="pr-h1">${c.h1.length === 3 ? `${esc(c.h1[0])}<span>${esc(c.h1[1])}</span>${esc(c.h1[2])}` : `<span>${esc(c.h1[0])}</span>${["japanese", "chinese"].includes(l.script) ? "" : " "}${esc(c.h1[1])}`}</h1>
      <p class="pr-lead">${esc(c.lead)}</p>
      ${ctas("hero")}
      <ul class="pr-facts">${c.facts.map((x) => `<li>${icon(I.check, 16)}${esc(x)}</li>`).join("")}</ul>
      ${demo(c)}
    </section>` : section.hero()}

    ${c.order.map((k, i) => section[k](all ? (i % 2 ? " is-tint" : "") : undefined)).join("\n\n    ")}

    ${all ? `<section class="pr-band" aria-labelledby="pr-band">
      <div><p class="pr-band-title" id="pr-band">${esc(c.band.title)}</p><p class="pr-text">${esc(c.band.text)}</p>${ctas("footer")}</div>
      <div class="pr-band-art" data-copy="${c.sample.issues.map((x, i) => i).join(" ")}" data-fixed aria-hidden="true"></div>
    </section>` : section.band()}
  </main>

  ${footer(c, brand, BASE)}
  ${all ? languages(c, id, SITE, ROUTE) : ""}
  <div class="pr-sticky" data-sticky>${upload("sticky")}</div>
</body>
</html>
`;
}
