// CV templates landing: one layout, three countries. Copy lives in content.json, styles in public/assets/cv-templates-geo/styles.css.
import fs from "node:fs";
const read = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url), "utf8"));
const { templates, countries } = read("content.json");
const icons = read("icons.json");

const SITE = "https://resumedone.co";
const ASSETS = "/assets/cv-templates-geo";
const UPDATED = ["2026-12-17", "December 17, 2026"];
const bySlug = Object.fromEntries(templates.map((t) => [t.name, t]));
const ALL = templates.map((t) => t.name);

export const PAGES = {
  uk: { route: "/cv-templates-uk", og: "cv-templates-uk.png", locale: "en_GB",
    title: "CV Templates UK: 24 Designs in PDF and Word | Resumedone",
    description: "Pick a UK CV template, add your details and download a PDF or Word file. 24 designs, including layouts with no photo for the 2-page UK format.",
    ogAlt: "Three Resumedone CV templates without a photo, set for UK applications" },
  ae: { route: "/cv-templates-uae", og: "cv-templates-uae.png", locale: "en_AE",
    title: "UAE CV Templates for Dubai and Gulf Jobs | Resumedone",
    description: "Pick a UAE CV template with a photo slot, add your nationality and visa status, and download a PDF or Word file for jobs in Dubai and Abu Dhabi.",
    ogAlt: "Three Resumedone CV templates with a photo, set for UAE applications" },
  us: { route: "/resume-templates", og: "resume-templates-us.png", locale: "en_US",
    title: "Resume Templates for US Jobs: PDF and Word | Resumedone",
    description: "Pick a resume template, add your experience and download a PDF or Word file. 24 designs, including one-page layouts with no photo for US jobs.",
    ogAlt: "Three Resumedone resume templates without a photo, set for US applications" },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const each = (list, fn) => list.map(fn).join("\n");
const icon = (name, size = 20, cls = "") => `<svg${cls ? ` class="${cls}"` : ""} width="${size}" height="${size}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const bones = (...w) => w.map((x) => (x === "h" ? `<i class="rd-sk rd-sk-h"></i>` : x[0] === "n" ? `<i class="rd-sk rd-sk-n" style="width:${x.slice(1)}%"></i>` : `<i class="rd-sk" style="width:${x}%"></i>`)).join("");

function jsonLd(geo, g, p, order) {
  const url = SITE + p.route;
  const crumbs = [["Home", SITE + "/"], [g.hub, SITE + "/resume-templates"]].concat(geo === "us" ? [] : [[g.country, url]]);
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": url + "#webpage", url, name: p.title, description: p.description, inLanguage: g.lang, dateModified: UPDATED[0],
      isPartOf: { "@id": SITE + "/#website" }, breadcrumb: { "@id": url + "#breadcrumb" }, mainEntity: { "@id": url + "#templates" } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    { "@type": "ItemList", "@id": url + "#templates", name: g.h1a + " " + g.h1b, numberOfItems: order.length,
      itemListElement: order.map((n, i) => ({ "@type": "ListItem", position: i + 1, name: n + " template" })) },
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: g.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
}

const ctas = (g, where) => `<a href="#" class="rd-btn rd-coral" data-cta="${where}_upload">${icon("upload")}${esc(g.ctaUpload)}</a>
            <a href="#" class="rd-btn rd-blue" data-cta="${where}_linkedin">${icon("linkedin")}Start with LinkedIn</a>`;

const layoutMock = {
  uk: `<div>${bones("n56", 70, "h", 100, 92, 96, 60, "h", 100, 88, 94, 72)}</div>`,
  ae: `<div class="rd-lp"><div class="rd-lp-side"><i class="rd-ph"></i>${bones(80, 64, 72, 56, 70)}</div><div class="rd-lp-main">${bones("n70", "h", 100, 90, 96, 62, "h", 100, 84, 70)}</div></div>`,
  us: `<div>${bones("n62", 84)}<div class="rd-lc-cols"><div>${bones("h", 100, 76, 88, 64, 80)}</div><div>${bones("h", 100, 94, 88, 96, 70, 90)}</div></div></div>`,
};

export function render(geo) {
  const g = countries[geo], p = PAGES[geo], url = SITE + p.route, isUS = geo === "us";
  const img = (n) => `${ASSETS}/templates/${geo}/${bySlug[n].slug}.webp`;
  const slugs = (list) => list.map((n) => bySlug[n].slug).join(" ");
  const order = g.rec.concat(ALL.filter((n) => !g.rec.includes(n)));

  // Gallery filters. The list order is the display order; main.js reorders and hides the cards.
  const word = templates.filter((t) => t.word).map((t) => t.name);
  const filters = [
    ["rec", g.recLabel, g.rec, g.galP],
    ...(g.photoChip ? [["photo", "With photo", templates.filter((t) => t.photo).map((t) => t.name), "Every template here has a photo slot."]] : []),
    ["ats", "ATS", ["Tokyo", "Budapest", "Oslo", "Gibraltar", "Napoli"], "Built for applicant tracking systems: standard headings, a clear reading order and every key detail as text."],
    ["word", "Word", word, "These also download as an editable Word file."],
    ["all", "All templates", ALL, `All 24 download as a PDF, and ${word.length} of them also as an editable Word file.`],
  ];

  // Hero: the first four picks with names short enough for the tab row.
  const hero = order.filter((n) => n.length <= 9).slice(0, 4);
  // Closing band: templates the hero did not show. Budapest, Lima and Cali share one layout, so at most one of them appears.
  const twins = ["Budapest", "Lima", "Cali"], used = [...hero], foot = [];
  for (const n of order) {
    if (used.includes(n) || (twins.includes(n) && used.some((u) => twins.includes(u)))) continue;
    used.push(n); foot.push(n);
  }

  const atsRows = geo === "ae" ? ["Photo", "Contact", "Experience", "Skills"] : ["Contact", isUS ? "Summary" : "Profile", "Experience", "Skills"];
  const pickArt = [
    `<div class="rd-ats"><span class="rd-ats-scan"></span><span class="rd-ats-h">ATS read</span>${atsRows.map((x, i) => `<span class="rd-ats-row"><span>${x}</span><svg class="rd-ats-ok" style="animation-delay:${i * 700 + 300}ms" width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="${icons.atsOk}"/></svg></span>`).join("")}</div>`,
    `<div class="rd-pv">${layoutMock[geo]}</div>`,
    `<div class="rd-files"><span class="rd-file"><span class="rd-file-b rd-file-b-doc">DOCX</span><span class="rd-file-n">My-${g.doc}.docx</span></span><span class="rd-file"><span class="rd-file-b rd-file-b-pdf">PDF</span><span class="rd-file-n">My-${g.doc}.pdf</span></span></div>`,
  ];

  const field = (cls, caret, label, value) => `<div class="rd-fld ${cls}"><span class="rd-fld-label">${label}</span><span class="rd-fld-box">${value}<span class="${caret}"><span class="rd-caret"></span></span></span><span class="rd-fld-ok">${icon("fieldOk", 16)}</span></div>`;
  const second = { uk: ["Location", "Manchester"], ae: ["Visa status", "Employment visa"], us: ["Location", "Austin, TX"] }[geo];
  const steps = [
    ["Pick a template", "Start with one of the templates above. You can switch to another one later without retyping anything.",
      `<div class="rd-mock rd-mock-pick"><div class="rd-mock-pair"><img class="rd-dimA" src="${img(g.rec[0])}" alt="" width="720" height="1018" loading="lazy" decoding="async"><img class="rd-dimB" src="${img(g.rec[1])}" alt="" width="720" height="1018" loading="lazy" decoding="async"><span class="rd-sel"></span></div><span class="rd-mock-chip">${esc(g.recLabel)}</span></div>`],
    [isUS ? "Add your experience" : "Add your details",
      geo === "ae" ? "Fill in each section in the builder, add your photo, nationality and visa status, or upload your current CV." : `Fill in each section in the builder, upload your current ${g.doc}, or import your LinkedIn profile. Your content moves into the template you picked.`,
      `<div class="rd-mock rd-mock-form">${field("rd-f1", "rd-c1", "Job title", "Marketing manager")}${field("rd-f2", "rd-c2", ...second)}<span class="rd-mock-upload">${icon("uploadSmall", 14)}Upload my ${g.doc}</span></div>`],
    ["Download it", `Download ${isUS ? "a US Letter" : "an A4"} PDF, or a Word file if the template supports it. PDF and Word downloads need a subscription.`,
      `<div class="rd-mock"><div class="rd-dl"><span class="rd-dl-icon rd-dl-pdf">${icon("pdf")}</span><span class="rd-dl-body"><span class="rd-dl-name rd-trunc">My-${g.doc}.pdf</span><span class="rd-dl-state"><span class="rd-ready">${icon("ready", 14)}Ready</span><span class="rd-bar"><span class="rd-fill"></span></span></span></span><span class="rd-dl-go rd-ping">${icon("download", 16)}</span></div><div class="rd-dl rd-dl-line"><span class="rd-dl-icon rd-dl-word">${icon("word")}</span><span class="rd-dl-body"><span class="rd-dl-name rd-trunc">My-${g.doc}.docx</span><span class="rd-dl-meta">Word</span></span><span class="rd-dl-go rd-dl-go-idle">${icon("download", 16)}</span></div></div>`],
  ];

  const card = (n) => {
    const t = bySlug[n];
    const tags = [t.photo ? "Photo slot" : "No photo", t.columns + (t.columns === 1 ? " column" : " columns"), t.word ? "PDF, Word" : "PDF", ...(t.ats ? ["ATS"] : [])];
    return `          <li data-template="${t.slug}"${g.rec.slice(0, 8).includes(n) ? "" : " hidden"}>
            <a href="${SITE}/resume-options" class="rd-card" data-cta="gallery_use_template" aria-label="${esc(`Use the ${n} template. ${t.description} ${tags.join(", ")}`)}">
              <span class="rd-prev"><img src="${img(n)}" alt="" width="720" height="1018" loading="lazy" decoding="async"><span class="rd-scrim" aria-hidden="true"></span><span class="rd-use" aria-hidden="true">Use template</span></span>
              <span class="rd-card-name">${n}</span>
              <span class="rd-card-desc">${esc(t.description)}</span>
              <span class="rd-tags">${t.badge ? `<span class="rd-tag rd-tag-badge">${t.badge}</span>` : ""}${tags.map((x) => `<span class="rd-tag">${x}</span>`).join("")}</span>
            </a>
          </li>`;
  };

  return `<!doctype html>
<html lang="${g.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en-GB" href="${SITE}${PAGES.uk.route}">
<link rel="alternate" hreflang="en-AE" href="${SITE}${PAGES.ae.route}">
<link rel="alternate" hreflang="en-US" href="${SITE}${PAGES.us.route}">
<link rel="alternate" hreflang="x-default" href="${SITE}${PAGES.us.route}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Resumedone">
<meta property="og:locale" content="${p.locale}">
<meta property="og:image" content="${SITE}/og/${p.og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/og/${p.og}">
<link rel="preload" as="image" href="${img(hero[0])}">
<link rel="stylesheet" href="${ASSETS}/styles.css">
<script src="${ASSETS}/main.js" defer></script>
<script type="application/ld+json">
${JSON.stringify(jsonLd(geo, g, p, order), null, 2).replace(/</g, "\\u003c")}
</script>
</head>
<body>
  <header class="rd-header">
    <a href="${SITE}/" class="rd-logo" aria-label="Resumedone home"><svg width="24" height="24" viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M0 33.23h29.538V48H6a6 6 0 0 1-6-6v-8.77z" fill="#FFC666"/><path d="M0 6a6 6 0 0 1 6-6h23.538v29.538H0V6z" fill="#FF6F5B"/><path d="M33.23 0C41.389 0 48 6.612 48 14.77c0 8.156-6.612 14.768-14.77 14.768V0z" fill="#855AEA"/><path d="M33.23 33.23c6.084 0 11.309 3.679 13.571 8.932C48.112 45.206 45.314 48 42 48h-8.77V33.23z" fill="#FF9CAE"/></svg><span>Resumedone</span></a>
    <nav class="rd-account" aria-label="Account">
      <a href="#" class="rd-crumb rd-lang" aria-label="Language: English">${icon("globe")}<span>English</span></a>
      <a href="#" class="rd-btn rd-start" data-cta="header_get_started">Get started</a>
    </nav>
  </header>

  <main>
    <section class="rd-hero" aria-labelledby="rd-h1">
      <div class="rd-hero-copy">
        <nav class="rd-crumbs" aria-label="Breadcrumb"><ol><li><a href="${SITE}/" class="rd-crumb rd-hit">Home</a></li><li aria-hidden="true">/</li><li><a href="${SITE}/resume-templates" class="rd-crumb rd-hit">${g.hub}</a></li><li aria-hidden="true">/</li><li aria-current="page">${g.country}</li></ol></nav>
        <h1 id="rd-h1"><span>${g.h1a}</span> ${g.h1b}</h1>
        <p class="rd-lead">${esc(g.lead)}</p>
        <div class="rd-ctas" data-hero-ctas>
            ${ctas(g, "hero")}
        </div>
      </div>
      <div class="rd-hero-art">
        <div class="rd-tbx rd-loop" data-hero-tabs>
          <div class="rd-doc"><span class="rd-grid" aria-hidden="true"></span><span class="rd-crop rd-ca" aria-hidden="true"></span><span class="rd-crop rd-cb" aria-hidden="true"></span><span class="rd-crop rd-cc" aria-hidden="true"></span><span class="rd-crop rd-cd" aria-hidden="true"></span><span class="rd-page">${hero.map((n, i) => `<img class="rd-sync" style="--i:${i}" src="${img(n)}" alt="" width="720" height="1018" decoding="async">`).join("")}</span></div>
          <div class="rd-tabs" role="group" aria-label="Preview a template"><span class="rd-pill" aria-hidden="true"></span>${hero.map((n, i) => `<button type="button" class="rd-tab" style="--i:${i}" aria-pressed="false">${n}</button>`).join("")}</div>
        </div>
      </div>
      <ul class="rd-proof">${g.proof.map((x) => `<li>${icon("check", 18)}${esc(x)}</li>`).join("")}</ul>
    </section>

    <section id="templates" class="rd-section rd-gallery" aria-labelledby="rd-gal">
      <h2 id="rd-gal">${g.galH}</h2>
      <div role="group" aria-label="Filter templates" class="rd-chips">
${each(filters, ([key, label, list, hint], i) => `        <button type="button" class="rd-chip" data-filter="${key}" data-list="${slugs(list)}" data-hint="${esc(hint)}" aria-pressed="${i === 0}">${label}<span class="rd-tnum">${list.length}</span></button>`)}
      </div>
      <p class="rd-hint" aria-live="polite" data-gallery-hint>${esc(g.galP)}</p>
      <ul id="rd-gal-list" class="rd-cards">
${each(order, card)}
      </ul>
      <p class="rd-more-row" data-gallery-more hidden><span data-gallery-status></span> <button type="button" class="rd-more" aria-expanded="false" aria-controls="rd-gal-list"><span data-gallery-action></span>${icon("caret", 16)}</button></p>
    </section>

    <section class="rd-section rd-pick" aria-labelledby="rd-pick">
      <h2 id="rd-pick">${g.pickH}</h2>
      <ul class="rd-three">
${each(g.pick, ([h, text], i) => `        <li><div class="rd-pick-stage" aria-hidden="true">${pickArt[i]}</div><div class="rd-pick-copy"><h3>${esc(h)}</h3><p>${esc(text)}</p></div></li>`)}
      </ul>
    </section>

    <section class="rd-section rd-tint" aria-labelledby="rd-glance">
      <div class="rd-facts">
        <div class="rd-facts-copy">
          <h2 id="rd-glance">${g.glanceH}</h2>
          <p class="rd-facts-lead">${esc(g.glanceP)}</p>
          <p class="rd-updated">Updated <time datetime="${UPDATED[0]}">${UPDATED[1]}</time>${g.srcUrl ? `. Personal details and profile advice follow the <a href="${g.srcUrl}">National Careers Service</a>.` : ""}</p>
        </div>
        <dl>
${each(g.facts, ([k, v]) => `          <div><dt>${k}</dt><dd>${esc(v)}</dd></div>`)}
        </dl>
      </div>
    </section>

    <section class="rd-section rd-steps" aria-labelledby="rd-steps">
      <div class="rd-steps-head">
        <h2 id="rd-steps">${g.stepsH}</h2>
        <p>${esc(g.stepsP)}</p>
      </div>
      <ol class="rd-three">
${each(steps, ([h, text, mock], i) => `        <li>
          <div class="rd-step-head"><h3>${h}</h3><span class="rd-tnum">Step ${i + 1}</span></div>
          <p>${esc(text)}</p>
          <div class="rd-step-art rd-loop rd-st rd-s1" aria-hidden="true">${mock}</div>
        </li>`)}
      </ol>
    </section>

    <section class="rd-section rd-tint" aria-labelledby="rd-faq">
      <div class="rd-faq">
        <h2 id="rd-faq">${g.faqH}</h2>
        <div class="rd-faq-list">
${each(g.faq, ([q, a], i) => `          <details name="rd-faq" class="rd-faq-item"${i ? "" : " open"}><summary class="rd-sum"><h3>${esc(q)}</h3><span class="rd-pm" aria-hidden="true">${icon("faqCaret")}</span></summary><p class="rd-ans">${esc(a)}</p></details>`)}
        </div>
      </div>
    </section>

    <section class="rd-section" aria-labelledby="rd-cta">
      <div class="rd-band">
        <div class="rd-band-copy">
          <p id="rd-cta" class="rd-band-title">${esc(g.ctaH)}</p>
          <p class="rd-band-text">${esc(g.ctaP)}</p>
          <div class="rd-ctas">
            ${ctas(g, "footer")}
          </div>
        </div>
        <div class="rd-foot" aria-hidden="true">${foot.slice(0, 5).map((n) => `<span class="rd-page"><img src="${img(n)}" alt="" width="720" height="1018" loading="lazy" decoding="async"></span>`).join("")}</div>
      </div>
    </section>
  </main>

  <footer class="rd-footer">
    <div class="rd-footer-main">
      <div class="rd-footer-intro"><p>Advance your career with the best professional resume tool</p><p>Downloading a resume in DOCX or PDF requires a subscription.</p></div>
      <div class="rd-plans">
        <div><p>Starter plan:</p><p>During the next 3 days, you will have the option of creating as many resumes as you want from multiple resume templates in our resume builder as part of a subscription. The first 3 days are offered as a discovery offer at $0.60, after which the subscription automatically continues at $29.99 per month.</p></div>
        <div><p>Advanced savings plan:</p><p>This subscription plan can save you money in the long run. There are multiple advantages to writing a resume with this subscription. The subscription starts with a discovery monthly offer of $9.99, followed by an automatic yearly subscription fee of $89.99.</p></div>
      </div>
      <div class="rd-pay"><p>We accept these payments:</p><div>${[["cb", "CB"], ["mastercard", "Mastercard"], ["visa", "Visa"], ["amex", "American Express"]].map(([f, alt]) => `<img src="${ASSETS}/pay/${f}.png" alt="${alt}" width="52" height="28" loading="lazy">`).join("")}</div></div>
    </div>
    <div class="rd-legal">
      <nav aria-label="Account links">${["Login", "Contact Us", "Cancel Subscription"].map((x) => `<a href="#" class="rd-flink">${x}</a>`).join("")}</nav>
      <nav aria-label="Footer">${["Terms & Conditions", "Terms and Conditions of Sale", "Privacy Policy", "Pricing", "Cookie Policy", "Resume Templates", "Legal Notice", "FAQ"].map((x) => `<a href="#" class="rd-flink">${esc(x)}</a>`).join("")}</nav>
      <div><p>GREAT PONTON LIMITED</p><p>Address: 151 Thomas Street, The Liberties, Dublin 8, D08 PY5E, Ireland</p></div>
    </div>
  </footer>

  <div class="rd-sticky" data-sticky inert><a href="#" class="rd-btn rd-coral" data-cta="sticky_upload">${icon("upload")}${esc(g.ctaUpload)}</a></div>
</body>
</html>
`;
}
