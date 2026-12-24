// CV templates landing: three countries, one main page each plus a page per filter. Copy lives in content.json and filters.json, styles in ../assets/styles.css. The brand comes in as an argument, see shared/brands/index.mjs.
import { sectionIcon } from "./section-icons.mjs";
import fs from "node:fs";
const read = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), "utf8"));
const { templates, countries } = read("content.json");
const filters = read("filters.json"); // one page per filter and country, and the card that links to it
const icons = read("icons.json");
const locales = read("locales.json"); // languages of the live /resume-templates pages, per brand and filter

const ASSETS = "/cv-templates-geo/assets";
const UPDATED = ["2026-12-24", "December 24, 2026"];
const bySlug = Object.fromEntries(templates.map((t) => [t.name, t]));
const ALL = templates.map((t) => t.name);

const PAGES = {
  uk: { route: "/cv-templates-uk", og: "cv-templates-uk.jpg", locale: "en_GB",
    title: "CV Templates UK: 24 Designs in PDF and Word",
    description: "Pick a UK CV template, add your details and download a PDF or Word file. 24 designs, including layouts with no photo for the 2-page UK format.",
    ogAlt: "{brand} CV template for UK jobs with no photo, the name and work experience lifted off the page" },
  ae: { route: "/cv-templates-uae", og: "cv-templates-uae.jpg", locale: "en_AE",
    title: "UAE CV Templates for Dubai and Gulf Jobs",
    description: "Pick a UAE CV template with a photo slot, add your nationality and visa status, and download a PDF or Word file for jobs in Dubai and Abu Dhabi.",
    ogAlt: "{brand} CV template for UAE jobs, the photo and work experience lifted off the page" },
  us: { route: "/resume-templates", og: "resume-templates-us.jpg", locale: "en_US",
    title: "Resume Templates for US Jobs: PDF and Word",
    description: "Pick a resume template, add your experience and download a PDF or Word file. 24 designs, including one-page layouts with no photo for US jobs.",
    ogAlt: "{brand} resume template for US jobs with no photo, the name and work experience lifted off the page" },
};

// Which templates a filter page shows. The label, icon and copy are in filters.json.
const MATCH = {
  ats: (t) => t.ats,
  word: (t) => t.word,
  simple: (t) => t.style === "simple",
  modern: (t) => t.style === "modern",
  creative: (t) => t.style === "creative",
};
const PER_VIEW = 12; // cards before "See all", the same number as in main.js
const GEOS = Object.keys(PAGES);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const each = (list, fn) => list.map(fn).join("\n");
const icon = (name, size = 20, cls = "") => `<svg${cls ? ` class="${cls}"` : ""} width="${size}" height="${size}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const bones = (...w) => w.map((x, i) => (x === "h" ? `<i class="rd-sk rd-sk-h" style="--n:${i}"></i>` : x[0] === "n" ? `<i class="rd-sk rd-sk-n" style="--n:${i};width:${x.slice(1)}%"></i>` : `<i class="rd-sk" style="--n:${i};width:${x}%"></i>`)).join("");

const HREFLANG = { "en-GB": "uk", "en-AE": "ae", "en-US": "us" };
// Each page lists the pages that list it back. The US page is the live /resume-templates, so it keeps every language that page already has.
function alternates(geo, brand, filter) {
  const end = filter ? `/${filter}` : "";
  const country = Object.entries(HREFLANG).map(([lang, id]) => [lang, PAGES[id].route + end]);
  const other = Object.entries(locales[brand.slug + end] || {}).filter(([lang]) => geo === "us" || lang === "en");
  return [...country, ...other, ["x-default", PAGES.us.route + end]].map(([lang, route]) => `<link rel="alternate" hreflang="${lang}" href="${brand.site}${route}">`).join("\n");
}

// The @id values of Organization and WebSite match the ones the live site already uses.
function jsonLd(g, p, order, brand, title, description, crumbs) {
  const SITE = brand.site, url = SITE + p.route, org = { "@id": SITE + "/#org" };
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", ...org, name: brand.name, url: SITE + "/" },
    { "@type": "WebSite", "@id": SITE + "/#website", url: SITE + "/", name: brand.name, publisher: org },
    { "@type": "CollectionPage", "@id": url + "#webpage", url, name: title, description, inLanguage: g.lang, dateModified: UPDATED[0],
      isPartOf: { "@id": SITE + "/#website" }, publisher: org, primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}/og/${p.og}`, width: 2400, height: 1260 },
      breadcrumb: { "@id": url + "#breadcrumb" }, mainEntity: { "@id": url + "#templates" } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + item })) },
    { "@type": "ItemList", "@id": url + "#templates", name: g.h1a + " " + g.h1b, numberOfItems: order.length,
      itemListElement: order.map((n, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "CreativeWork", name: `${n} ${g.doc} template`, description: bySlug[n].description } })) },
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: g.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
}

// Phosphor file-arrow-up and plus as strokes, so the arrow and the plus can move on their own. The inner svg is the window the arrow travels through.
const ctaSvg = (parts) => `<svg class="rd-ci" width="20" height="20" viewBox="0 0 256 256" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${parts}</svg>`;
const ctaIcon = {
  upload: ctaSvg(`<path d="M200 224H56a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8h96l56 56v128a8 8 0 0 1-8 8ZM152 32v56h56"/><svg x="88" y="96" width="80" height="112" viewBox="88 96 80 112"><g class="rd-ci-go"><path class="rd-ci-old" d="M104 144l24-24 24 24M128 120v64"/><path class="rd-ci-new" d="M104 240l24-24 24 24M128 216v64"/></g></svg>`),
  // The official LinkedIn logo, not a Phosphor icon.
  linkedin: `<svg class="rd-ci rd-ci-logo" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  create: ctaSvg(`<path class="rd-ci-turn" d="M40 128h176M128 40v176"/>`),
};
const ctas = (g, brand, where) => `<a href="${brand.site}/upload-resume" class="rd-btn rd-cta" data-cta="${where}_upload">${ctaIcon.upload}${esc(g.ctaUpload)}</a>
            ${brand.linkedin
    ? `<a href="${brand.site}${brand.linkedin}" class="rd-btn rd-cta-2" data-cta="${where}_linkedin">${ctaIcon.linkedin}Import from LinkedIn</a>`
    : `<a href="${brand.site}/onboard/start" class="rd-btn rd-cta-2" data-cta="${where}_create">${ctaIcon.create}Create new ${g.doc}</a>`}`;

// A brand without a LinkedIn import page does not promise the import in its copy.
const LINKEDIN_COPY = [
  [/Start from a template, the (.+?), or your LinkedIn profile\./g, "Start from a template or the $1."],
  [/ You can also import your LinkedIn profile\./g, ""],
  [/ or import your LinkedIn profile, then/g, " or create a new one, then"],
];
const withoutLinkedIn = (copy) => JSON.parse(LINKEDIN_COPY.reduce((text, [from, to]) => text.replace(from, to), JSON.stringify(copy)));

const layoutMock = {
  uk: `<div>${bones("n56", 70, "h", 100, 92, 96, 60, "h", 100, 88, 94, 72)}</div>`,
  ae: `<div class="rd-lp"><div class="rd-lp-side"><i class="rd-ph"></i>${bones(80, 64, 72, 56, 70)}</div><div class="rd-lp-main">${bones("n70", "h", 100, 90, 96, 62, "h", 100, 84, 70)}</div></div>`,
  creative: `<div class="rd-cr"><div class="rd-cr-card">${bones("n90", 60, "h", 100, 80, 92, "h", 100, 70)}</div><div class="rd-cr-card">${bones("h", 100, 88, 60, "h", 100, 76, 94, "h", 100, 82)}</div></div>`,
};

export const pages = Object.entries(PAGES).flatMap(([geo, p]) => [
  { id: geo, route: p.route, label: countries[geo].country, og: p.og },
  ...Object.entries(filters).map(([id, f]) => ({ id: `${geo}/${id}`, route: `${p.route}/${id}`, label: `${countries[geo].country} - ${f.label}`, og: p.og, brands: f.brands, parent: p.route })),
]);

export function render(id, brand) {
  const [geo, filter] = id.split("/");
  // A brand can replace any country text, so two domains do not compete with the same page.
  const copy = { ...countries[geo], ...countries[geo][brand.slug] };
  const g = { ...(brand.linkedin ? copy : withoutLinkedIn(copy)), ...(filter && { ctaH: countries[geo].ctaH, ...filters[filter][geo] }) };
  const hub = PAGES[geo].route, p = { ...PAGES[geo], ...(filter && { route: `${hub}/${filter}` }), ...(filter && { title: g.title, description: g.description }) };
  const SITE = brand.site, url = SITE + p.route, isUS = geo === "us";
  const title = `${g.title || p.title} | ${brand.name}`, description = g.description || p.description;
  const alt = (n) => `${n} ${g.doc} template: ${bySlug[n].columns === 1 ? "one column" : "two columns"}, ${bySlug[n].photo ? "with a photo" : "no photo"}`;
  // Links inside FAQ answers. The structured data keeps the plain text.
  // The word for the document follows the country: CV in the UK and the UAE, resume in the US.
  const doc = isUS ? "resume" : "CV";
  const linked = (text) => esc(text).replace(/AI (?:CV|resume) translator/, `<a href="${SITE}/ai-resume-translator">$&</a>`).replace("import your LinkedIn profile", `<a href="${SITE}${brand.linkedin}">$&</a>`);
  const kinds = Object.entries(filters).filter(([, f]) => !f.brands || f.brands.includes(brand.slug));
  const crumbs = [["Home", "/"], ...(filter ? [[isUS ? g.hub : `${{ uk: "UK", ae: "UAE" }[geo]} ${g.hub}`, hub], [filters[filter].label, p.route]] : isUS ? [[g.hub, hub]] : [[g.hub, PAGES.us.route], [g.country, hub]])];
  const other = { uk: "UK CV templates", ae: "UAE CV templates", us: "US resume templates" };
  const more = [
    ...GEOS.filter((x) => x !== geo).map((x) => [PAGES[x].route + (filter ? `/${filter}` : ""), filter ? `${other[x]} - ${filters[filter].label}` : other[x]]),
    // The live photo page is not part of this design. The link keeps it reachable from the page that replaces /resume-templates.
    ...(isUS && !filter && brand.photoPage ? [[brand.photoPage, "Resume templates with photo"]] : []),
    ["/resume-samples", isUS ? "Resume examples by job" : "CV examples by job"],
  ];
  const img = (n) => `${ASSETS}/templates/${geo}/${bySlug[n].slug}.webp`;
  const all = g.rec.concat(ALL.filter((n) => !g.rec.includes(n)));
  const order = all.filter((n) => !filter || MATCH[filter](bySlug[n]));

  // Filters are links, so every filter has its own address, title and answers.
  const cols = kinds.length - (filter ? 1 : 0); // category cards, without the page itself
  const bar = [["", { label: "All templates", icon: "filterAll" }, ALL.length], ...kinds.map(([k, f]) => [k, f, templates.filter(MATCH[k]).length])];

  const crumbNav = `<nav class="rd-crumbs" aria-label="Breadcrumb"><ol>${crumbs.map(([name, to], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${name}</li>` : `<li><a href="${SITE}${to}" class="rd-crumb rd-hit">${name}</a></li><li aria-hidden="true">/</li>`)).join("")}</ol></nav>`;

  // Hero: the first four picks with names short enough for the tab row.
  const hero = all.filter((n) => n.length <= 9).slice(0, 4);
  // Closing band: templates the hero did not show. Budapest, Lima and Cali share one layout, so at most one of them appears.
  const twins = ["Budapest", "Lima", "Cali"], used = [...hero], foot = [];
  for (const n of all) {
    if (used.includes(n) || (twins.includes(n) && used.some((u) => twins.includes(u)))) continue;
    used.push(n); foot.push(n);
  }

  const atsRows = geo === "ae" ? ["Photo", "Contact", "Experience", "Skills"] : ["Contact", isUS ? "Summary" : "Profile", "Experience", "Skills"];
  const art = {
    ats: `<div class="rd-ats"><span class="rd-ats-scan"></span><span class="rd-ats-h">ATS read</span>${atsRows.map((x, i) => `<span class="rd-ats-row"><span>${x}</span><svg class="rd-ats-ok" style="animation-delay:${i * 350 + 460}ms" width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="${icons.atsOk}"/></svg></span>`).join("")}</div>`,
    simple: `<div class="rd-pv">${layoutMock.uk}</div>`,
    modern: `<div class="rd-pv">${layoutMock.ae}</div>`,
    creative: `<div class="rd-pv">${layoutMock.creative}</div>`,
    word: `<div class="rd-files" data-enter><span class="rd-file"><span class="rd-file-b rd-file-b-doc">DOCX</span><span class="rd-file-n">My-${g.doc}.docx</span></span><span class="rd-file"><span class="rd-file-b rd-file-b-pdf">PDF</span><span class="rd-file-n">My-${g.doc}.pdf</span></span></div>`,
  };

  const field = (cls, label, value) => `<div class="rd-fld ${cls}"><span class="rd-fld-label">${label}</span><span class="rd-fld-box"><span class="rd-type">${value}</span><span class="rd-caret"></span></span><span class="rd-fld-ok">${icon("fieldOk", 16)}</span></div>`;
  const second = { uk: ["Location", "Manchester"], ae: ["Visa status", "Employment visa"], us: ["Location", "Austin, TX"] }[geo];
  const steps = [
    ["Pick a template", "Start with one of the templates above. You can switch to another one later without retyping anything.",
      `<div class="rd-mock rd-mock-pick"><div class="rd-mock-pair"><img class="rd-dimA" src="${img(g.rec[0])}" alt="" width="720" height="1018" loading="lazy" decoding="async"><img class="rd-dimB" src="${img(g.rec[1])}" alt="" width="720" height="1018" loading="lazy" decoding="async"><span class="rd-sel"></span><span class="rd-cursor"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.3z" fill="currentColor" stroke="white" stroke-width="1.5" stroke-linejoin="round"/></svg></span></div><span class="rd-mock-chip">${esc(g.recLabel)}</span></div>`],
    [isUS ? "Add your experience" : "Add your details",
      geo === "ae" ? "Fill in each section in the builder or upload your current CV. Then add your photo, nationality and visa status." : `Fill in each section in the builder${brand.linkedin ? `, upload your current ${g.doc}, or import your LinkedIn profile` : ` or upload your current ${g.doc}`}. Your content moves into the template you picked.`,
      `<div class="rd-mock rd-mock-form">${field("is-ok", "Job title", "Marketing manager")}${field("is-focus", ...second)}<span class="rd-mock-upload">${icon("uploadSmall", 14)}Upload my ${g.doc}</span></div>`],
    ["Download it", `Download ${isUS ? "a US Letter" : "an A4"} PDF, or a Word file if the template supports it. PDF and Word downloads need a subscription.`,
      `<div class="rd-mock"><div class="rd-dl"><span class="rd-dl-icon rd-dl-pdf">${icon("pdf")}</span><span class="rd-dl-body"><span class="rd-dl-name rd-trunc">My-${g.doc}.pdf</span><span class="rd-dl-state"><span class="rd-ready">${icon("ready", 14)}Ready</span><span class="rd-bar"><span class="rd-fill"></span></span></span></span><span class="rd-dl-go rd-ping">${icon("download", 16)}</span></div><div class="rd-dl rd-dl-line"><span class="rd-dl-icon rd-dl-word">${icon("word")}</span><span class="rd-dl-body"><span class="rd-dl-name rd-trunc">My-${g.doc}.docx</span><span class="rd-dl-meta">Word</span></span><span class="rd-dl-go rd-dl-go-idle">${icon("download", 16)}</span></div></div>`],
  ];

  const card = (n, i) => {
    const t = bySlug[n], best = g.rec.includes(n) && !filter;
    const tags = [t.columns + (t.columns === 1 ? " column" : " columns"), t.word ? "PDF, Word" : "PDF", ...(t.ats ? ["ATS"] : [])];
    return `          <li data-template="${t.slug}"${i < PER_VIEW ? ` style="view-transition-name:rd-t-${t.slug}"` : " hidden"}>
            <a href="${esc(`${SITE}/resume-options?template=${t.builder[0]}&color=${t.builder[1]}&uploadPhotoConfirmation=${t.photo ? "addPhotoNow" : "skipForNow"}`)}" class="rd-card" data-cta="gallery_use_template" aria-label="${esc(`Use the ${n} template. ${t.description} ${tags.join(", ")}`)}">
              <span class="rd-prev"><img src="${img(n)}" alt="${alt(n)}" width="720" height="1018" loading="lazy" decoding="async"><span class="rd-scrim" aria-hidden="true"></span><span class="rd-use" aria-hidden="true">Use template</span></span>
              <h3 class="rd-card-name">${n}</h3>
              <span class="rd-card-desc">${esc(t.description)}</span>
              <span class="rd-tags">${best || t.badge ? `<span class="rd-tag rd-tag-badge">${best ? g.recLabel : t.badge}</span>` : ""}${tags.map((x) => `<span class="rd-tag">${x}</span>`).join("")}</span>
            </a>
          </li>`;
  };

  return `<!doctype html>
<html lang="${g.lang}" data-brand="${brand.slug}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
${alternates(geo, brand, filter)}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${brand.name}">
<meta property="og:locale" content="${p.locale}">
<meta property="og:image" content="${SITE}/og/${p.og}">
<meta property="og:image:width" content="2400">
<meta property="og:image:height" content="1260">
<meta property="og:image:alt" content="${esc(p.ogAlt.replace("{brand}", brand.name))}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/og/${p.og}">
${filter ? "" : `<link rel="preload" as="image" href="${img(hero[0])}" fetchpriority="high">`}
<link rel="preload" as="font" type="font/otf" href="/shared/fonts/gilroy-700.otf" crossorigin>
<link rel="stylesheet" href="/shared/fonts/gilroy.css">
<link rel="stylesheet" href="/shared/tokens.css">
<link rel="stylesheet" href="/shared/brands.css">
<link rel="stylesheet" href="${ASSETS}/styles.css">
<link rel="stylesheet" href="${ASSETS}/motion.css">
<script src="${ASSETS}/main.js" defer></script>
<noscript><style>.rd-cards [hidden]{display:block!important}</style></noscript>
<script type="application/ld+json">
${JSON.stringify(jsonLd(g, p, order, brand, title, description, crumbs), null, 2).replace(/</g, "\\u003c")}
</script>
</head>
<body>
  <header class="rd-header">
    <a href="${SITE}/" class="rd-logo" aria-label="${brand.name} home">${brand.mark}<span>${brand.name}</span></a>
    <nav class="rd-account" aria-label="Account">
      <a href="${SITE}/onboard/start" class="rd-btn rd-start" data-cta="header_create">Create new ${g.doc}</a>
    </nav>
  </header>

  <main>
${filter ? `    <section class="rd-hero rd-hero-page" aria-labelledby="rd-h1">
      <div class="rd-hero-copy" data-hero-ctas>
        ${crumbNav}
        <h1 id="rd-h1"><span>${g.h1a}</span> ${g.h1b}</h1>
        <p class="rd-lead">${esc(g.lead)}</p>
      </div>
    </section>` : `    <section class="rd-hero" aria-labelledby="rd-h1">
      <div class="rd-hero-copy">
        ${crumbNav}
        <h1 id="rd-h1"><span>${g.h1a}</span> ${g.h1b}</h1>
        <p class="rd-lead">${esc(g.lead)}</p>
        <div class="rd-ctas" data-hero-ctas>
            ${ctas(g, brand, "hero")}
        </div>
      </div>
      <div class="rd-hero-art">
        <div class="rd-tbx rd-loop" data-hero-tabs>
          <div class="rd-doc"><span class="rd-grid" aria-hidden="true"></span><span class="rd-crop rd-ca" aria-hidden="true"></span><span class="rd-crop rd-cb" aria-hidden="true"></span><span class="rd-crop rd-cc" aria-hidden="true"></span><span class="rd-crop rd-cd" aria-hidden="true"></span><span class="rd-page rd-deck">${hero.map((n, i) => `<span class="rd-sheet${i ? "" : " is-on"}"><img src="${img(n)}" alt="${alt(n)}" width="720" height="1018" decoding="async" fetchpriority="${i ? "low" : "high"}"></span>`).join("")}<span class="rd-shade"></span></span></div>
          <div class="rd-tabs" role="group" aria-label="Preview a template"><span class="rd-pill" aria-hidden="true"></span>${hero.map((n, i) => `<button type="button" class="rd-tab" aria-pressed="${i === 0}">${n}</button>`).join("")}</div>
        </div>
      </div>
      <ul class="rd-proof">${g.proof.map((x) => `<li>${icon("check", 18)}${esc(x)}</li>`).join("")}</ul>
    </section>`}

    <section id="templates" class="rd-section rd-gallery" aria-labelledby="rd-gal">
      <nav class="rd-filters" aria-label="Template filters"><ul>
${each(bar, ([key, f, count]) => { const on = key === (filter || ""); return `        <li><a href="${SITE}${hub}${key && `/${key}`}" class="rd-chip"${on ? ` aria-current="page"` : ""} data-cta="filter_${key || "all"}">${on ? `<span class="rd-chip-on"></span>` : ""}<span class="rd-chip-in" style="--vt:rd-f-${key || "all"}">${icon(f.icon)}${f.label}<span class="rd-tnum">${count}</span></span></a></li>`; })}
      </ul></nav>
      <div class="rd-gal-head">
        <h2 id="rd-gal">${filter ? `${order.length} ${filters[filter].grid[GEOS.indexOf(geo)]}` : g.galH}</h2>
        <p class="rd-hint">${esc(filter ? g.hint : g.galP)}</p>
      </div>
      <ul id="rd-gal-list" class="rd-cards">
${each(order, card)}
      </ul>
${order.length > PER_VIEW ? `      <p class="rd-more-row" data-gallery-more><span data-gallery-status>Showing ${PER_VIEW} of ${order.length}.</span> <button type="button" class="rd-more" aria-expanded="false" aria-controls="rd-gal-list"><span data-gallery-action>See all ${order.length} templates</span>${icon("caret", 16)}</button></p>` : ""}
    </section>

${filter ? `    <section class="rd-section rd-tint rd-guide" aria-labelledby="rd-guide">
      <h2 id="rd-guide">${g.guideH}</h2>
      <ol class="rd-three">
${each(g.guide, ([h, text, pic]) => `        <li data-play>${sectionIcon(pic)}<h3>${esc(h)}</h3><p>${esc(text)}</p></li>`)}
      </ol>
    </section>` : `    <section class="rd-section rd-steps" aria-labelledby="rd-steps">
      <div class="rd-steps-head">
        <h2 id="rd-steps">${g.stepsH}</h2>
        <p>${esc(g.stepsP)}</p>
      </div>
      <ol class="rd-three">
${each(steps, ([h, text, mock], i) => `        <li>
          <div class="rd-step-head"><h3>${h}</h3><span class="rd-tnum">Step ${i + 1}</span></div>
          <p>${esc(text)}</p>
          <div class="rd-step-art rd-loop" data-scene="${["pick", "form", "download"][i]}" aria-hidden="true">${mock}</div>
        </li>`)}
      </ol>
    </section>`}

    <section class="rd-section rd-pick${filter ? " rd-pick-page" : ""}" aria-labelledby="rd-pick">
      <h2 id="rd-pick">${filter ? `More ${g.doc} templates by category` : `Browse ${g.doc} templates by category`}</h2>
      <ul class="rd-kinds rd-kinds-${cols}" style="--cols:${cols}">
${each(kinds.filter(([k]) => k !== filter), ([k, f]) => { const [h, text] = f[geo].card, n = templates.filter(MATCH[k]).length; return `        <li><a href="${SITE}${hub}/${k}" class="rd-kind" data-cta="category_${k}"><div class="rd-pick-stage rd-loop" aria-hidden="true">${art[k]}</div><div class="rd-pick-copy"><h3>${esc(h)}</h3><p>${esc(text)}</p><span class="rd-kind-go">See ${n} ${f.grid[GEOS.indexOf(geo)]}${icon("arrow", 18)}</span></div></a></li>`; })}
      </ul>
    </section>

${filter ? "" : `    <section class="rd-section rd-tint" aria-labelledby="rd-glance">
      <div class="rd-facts">
        <div class="rd-facts-copy">
          <h2 id="rd-glance">${g.glanceH}</h2>
          <p class="rd-facts-lead">${esc(g.glanceP)}</p>
          <p class="rd-updated">Updated <time datetime="${UPDATED[0]}">${UPDATED[1]}</time>${g.source ? `. ${g.source[0]} <a href="${g.source[1]}">${g.source[2]}</a>.` : ""}</p>
        </div>
        <dl>
${each(g.facts, ([k, v]) => `          <div><dt>${k}</dt><dd>${esc(v)}</dd></div>`)}
        </dl>
      </div>
      <div class="rd-order">
        <h2 id="rd-order">${g.orderH}</h2>
        <ol class="rd-three">
${each(g.order, ([h, text, example, pic]) => `          <li data-play>${sectionIcon(pic)}<h3>${h}</h3><p>${esc(text)}</p><p class="rd-eg"><span>Example</span>${esc(example)}</p></li>`)}
        </ol>
      </div>
    </section>
`}
    <section class="rd-section" aria-labelledby="rd-cta">
      <div class="rd-band">
        <div class="rd-band-copy">
          <p id="rd-cta" class="rd-band-title">${esc(g.ctaH)}</p>
          <p class="rd-band-text">${esc(g.ctaP)}</p>
          <div class="rd-ctas">
            ${ctas(g, brand, "footer")}
          </div>
        </div>
        <div class="rd-foot" data-enter aria-hidden="true">${foot.slice(0, 5).map((n) => `<span class="rd-page"><img src="${img(n)}" alt="" width="720" height="1018" loading="lazy" decoding="async"></span>`).join("")}</div>
      </div>
    </section>

    <section class="rd-section rd-tint" aria-labelledby="rd-faq">
      <div class="rd-faq">
        <h2 id="rd-faq">${filter ? `${filters[filter].label} ${g.doc} template FAQ` : g.faqH}</h2>
        <div class="rd-faq-list">
${each(g.faq, ([q, a], i) => `          <details name="rd-faq" class="rd-faq-item"${i ? "" : " open"}><summary class="rd-sum"><h3>${esc(q)}</h3><span class="rd-pm" aria-hidden="true">${icon("faqCaret")}</span></summary><p class="rd-ans">${linked(a)}</p></details>`)}
        </div>
        <nav class="rd-links" aria-labelledby="rd-links"><h2 id="rd-links">More templates and examples</h2><ul>${more.map(([route, label]) => `<li><a href="${SITE}${route}">${label}</a></li>`).join("")}</ul></nav>
      </div>
    </section>
  </main>

  <footer class="rd-footer">
    <div class="rd-footer-main">
      <div class="rd-footer-intro"><p>Advance your career with the best professional ${doc} tool</p><p>Downloading a ${doc} in DOCX or PDF requires a subscription.</p></div>
      <div class="rd-plans">
        <div><p>Starter plan:</p><p>During the next 3 days, you will have the option of creating as many ${doc}s as you want from multiple ${doc} templates in our ${doc} builder as part of a subscription. The first 3 days are offered as a discovery offer at $0.60, after which the subscription automatically continues at $29.99 per month.</p></div>
        <div><p>Advanced savings plan:</p><p>This subscription plan can save you money in the long run. There are multiple advantages to writing a ${doc} with this subscription. The subscription starts with a discovery monthly offer of $9.99, followed by an automatic yearly subscription fee of $89.99.</p></div>
      </div>
      <div class="rd-pay"><p>We accept these payments:</p><div>${[["cb", "CB"], ["mastercard", "Mastercard"], ["visa", "Visa"], ["amex", "American Express"]].map(([f, alt]) => `<img src="${ASSETS}/pay/${f}.png" alt="${alt}" width="52" height="28" loading="lazy">`).join("")}</div></div>
    </div>
    <div class="rd-legal">
      <nav aria-label="Account links">${[["Login", "/login"], ["Contact Us", "/contact-us"], ["Cancel Subscription", "/cancel-subscription"]].map(([x, to]) => `<a href="${SITE}${to}" class="rd-flink">${x}</a>`).join("")}</nav>
      <nav aria-label="Footer">${[["Terms & Conditions", "/terms-and-conditions"], ["Terms and Conditions of Sale", "/terms-and-conditions-of-sale"], ["Privacy Policy", "/privacy-policy"], ["Cookie Policy", "/cookie-policy"], [isUS ? "Resume Templates" : "CV Templates", hub], ["Legal Notice", "/legal-notice"]].map(([x, to]) => `<a href="${SITE}${to}" class="rd-flink">${esc(x)}</a>`).join("")}</nav>
      <div><p>GREAT PONTON LIMITED</p><p>Address: 151 Thomas Street, The Liberties, Dublin 8, D08 PY5E, Ireland</p></div>
    </div>
  </footer>

  <div class="rd-sticky" data-sticky inert><a href="${SITE}/upload-resume" class="rd-btn rd-cta" data-cta="sticky_upload">${ctaIcon.upload}${esc(g.ctaUpload)}</a></div>
</body>
</html>
`;
}
