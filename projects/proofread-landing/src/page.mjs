// Resume proofreader landing. The text of a brand is in <brand>.json, so a new brand needs its own file and never shares copy.
import fs from "node:fs";
import { variants } from "./variants.mjs";

export const ASSETS = "/proofread-landing/assets";
const ROUTE = "/ai-resume-proofreader";
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const read = (slug) => JSON.parse(fs.readFileSync(new URL(`${slug}.json`, import.meta.url), "utf8"));

// Phosphor regular and bold (MIT), drawn inline so they take the text color.
export const icon = (d, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
export const I = {
  upload: "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-42.34-77.66a8,8,0,0,1-11.32,11.32L136,139.31V184a8,8,0,0,1-16,0V139.31l-10.34,10.35a8,8,0,0,1-11.32-11.32l24-24a8,8,0,0,1,11.32,0Z",
  check: "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z",
  caret: "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z",
};
// The proofread mark of the product: design-system/icons/proofread.svg.
export const mark = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16l6-12 6 12M8 12h8M16 20l2 2 4-4"/></svg>`;

// A correction in running text. Real <del> and <ins>, so it reads right without CSS and for a crawler.
const fix = ([pre, before, after, post]) => `${esc(pre)}<del>${esc(before)}</del>${after ? ` <ins>${esc(after)}</ins>` : ""}${esc(post)}`;

const TYPES = ["Spelling", "Grammar & punctuation", "Repeated details"];

function demo({ name, role, contact, sections, issues }) {
  const slot = (i) => { const x = issues[i]; return `<button type="button" class="pr-mark" data-issue="${i}" aria-label="Issue ${i + 1}: ${esc(x.title)}"><span class="pr-was">${esc(x.before)}</span><span class="pr-now">${esc(x.after)}</span></button>`; };
  const line = (parts) => parts.map((p) => (typeof p === "number" ? slot(p) : esc(p))).join("");
  const n = (type) => issues.filter((x) => x.type === type).length;
  const card = (x, i) => `<li class="pr-issue" data-card="${i}" data-of="${esc(x.type)}"${i ? " hidden" : ""}>
              <p class="pr-place">${esc(x.place)}</p>
              <p class="pr-title">${esc(x.title)}</p>
              <p class="pr-why">${esc(x.why)}</p>
              <dl class="pr-diff"><div><dt>Before</dt><dd><del>${esc(x.before.replace(/^, /, "Figma, WordPress, Teamwork, "))}</del></dd></div><div><dt>After</dt><dd><ins>${esc(x.after || "Figma, WordPress, Teamwork")}</ins></dd></div></dl>
            </li>`;
  return `<div class="pr-demo" data-demo>
        <div class="pr-sheet" role="group" aria-label="Sample resume with ${issues.length} mistakes">
          <div class="pr-top"><div><p class="pr-name">${esc(name)}</p><p class="pr-role">${esc(role)}</p></div><p class="pr-contact">${contact.map(esc).join("<br>")}</p></div>
          ${sections.map((s) => `<div class="pr-sec"><p class="pr-sec-title">${esc(s.title)}</p>${s.lines.map((l) => `<p>${line(l)}</p>`).join("")}</div>`).join("\n          ")}
        </div>
        <div class="pr-panel">
          <div class="pr-panel-head">${mark}<p>Proofread resume</p><p class="pr-count" data-count aria-live="polite">${issues.length} issues found</p></div>
          <ul class="pr-types">${TYPES.map((t) => `<li data-type="${esc(t)}"><span class="pr-tick">${icon(I.check, 14)}</span><span>${esc(t)}</span><span class="pr-num" data-num>${n(t)}</span></li>`).join("")}</ul>
          <ol class="pr-issues">
            ${issues.map(card).join("\n            ")}
          </ol>
          <div class="pr-actions" data-actions hidden>
            <button type="button" class="pr-apply" data-apply data-cta="demo_apply">Apply fix</button>
            <button type="button" class="pr-quiet" data-all data-cta="demo_apply_all">Apply all</button>
          </div>
        </div>
      </div>`;
}

function jsonLd(c, brand, url) {
  const site = brand.site, org = `${site}/#organization`;
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": org, name: brand.name, url: `${site}/` },
    { "@type": "WebSite", "@id": `${site}/#website`, name: brand.name, url: `${site}/`, publisher: { "@id": org } },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: c.title, description: c.description, inLanguage: "en", dateModified: c.updated, isPartOf: { "@id": `${site}/#website` }, about: { "@id": `${url}#app` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "WebApplication", "@id": `${url}#app`, name: `${brand.name} resume proofreader`, url, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: c.answer.text, featureList: [...c.checks.items.map((x) => x.title), "Before and after for every fix", "Apply, dismiss or undo a fix"], publisher: { "@id": org } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${site}/` }, { "@type": "ListItem", position: 2, name: c.crumb, item: url }] },
    { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
}

export const footer = (c, brand, SITE = brand.site) => `<footer class="pr-footer">
    <p class="pr-footer-title">Advance your career with the best professional ${c.doc} tool</p>
    <p>Downloading a ${c.doc} in DOCX or PDF requires a subscription.</p>
    <div class="pr-plans">
      <div><p>Starter plan:</p><p>During the next 3 days, you will have the option of creating as many ${c.doc}s as you want from multiple ${c.doc} templates in our ${c.doc} builder as part of a subscription. The first 3 days are offered as a discovery offer at $0.60, after which the subscription automatically continues at $29.99 per month.</p></div>
      ${brand.savings ? `<div><p>Advanced savings plan:</p><p>This subscription plan can save you money in the long run. There are multiple advantages to writing a ${c.doc} with this subscription. The subscription starts with a discovery monthly offer of $9.99, followed by an automatic yearly subscription fee of $89.99.</p></div>` : ""}
    </div>
    <div class="pr-pay"><p>We accept these payments:</p>${[["cb", "CB"], ["mastercard", "Mastercard"], ["visa", "Visa"], ["amex", "American Express"]].map(([f, alt]) => `<img src="${ASSETS}/pay/${f}.png" alt="${alt}" width="52" height="28" loading="lazy">`).join("")}</div>
    ${brand.footer.map((row, i) => `<nav aria-label="${["Footer", "Footer, continued"][i]}">${row.map(([x, to]) => `<a href="${SITE}${to}">${esc(x)}</a>`).join("")}</nav>`).join("\n    ")}
    <p class="pr-legal">GREAT PONTON LIMITED<br>Address: 151 Thomas Street, The Liberties, Dublin 8, D08 PY5E, Ireland</p>
  </footer>`;

export function render(id, brand) {
  if (id === "variants") return variants(brand);
  const c = read(brand.slug), SITE = brand.site, url = SITE + ROUTE;
  const upload = (at) => `<a href="${SITE}/upload-resume" class="pr-btn pr-cta" data-cta="${at}_upload">${icon(I.upload, 22)}${esc(c.ctaUpload)}</a>`;
  const ctas = (at) => `<div class="pr-ctas">${upload(at)}<a href="${SITE}/onboard/start" class="pr-btn pr-cta-2" data-cta="${at}_create">${esc(c.ctaCreate)}</a></div>`;
  const image = `${SITE}/og/ai-resume-proofreader.jpg`;

  return `<!doctype html>
<html lang="en" data-brand="${brand.slug}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.description)}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${brand.name}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="2400">
<meta property="og:image:height" content="1260">
<meta property="og:image:alt" content="A resume with its mistakes marked, next to the list of fixes">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${image}">
<link rel="preload" as="font" type="font/otf" href="/shared/fonts/gilroy-700.otf" crossorigin>
<link rel="stylesheet" href="/shared/fonts/gilroy.css">
<link rel="stylesheet" href="/shared/tokens.css">
<link rel="stylesheet" href="/shared/brands.css">
<link rel="stylesheet" href="${ASSETS}/styles.css">
<script src="${ASSETS}/demo.js" defer></script>
<script type="application/ld+json">
${JSON.stringify(jsonLd(c, brand, url), null, 2).replace(/</g, "\\u003c")}
</script>
</head>
<body>
  <a href="#main" class="pr-skip">Skip to content</a>
  <header class="pr-header">
    <a href="${SITE}/" class="pr-logo" aria-label="${brand.name} home">${brand.mark}<span>${brand.name}</span></a>
    <a href="${SITE}/onboard/start" class="pr-btn pr-start" data-cta="header_create">${esc(c.ctaCreate)}</a>
  </header>

  <main id="main">
    <section class="pr-hero" aria-labelledby="pr-h1">
      <div class="pr-hero-copy">
        <nav class="pr-crumbs" aria-label="Breadcrumb"><ol><li><a href="${SITE}/">Home</a></li><li aria-current="page">${esc(c.crumb)}</li></ol></nav>
        <h1 id="pr-h1"><span>${esc(c.h1[0])}</span> ${esc(c.h1[1])}</h1>
        <p class="pr-lead">${esc(c.lead)}</p>
        ${ctas("hero")}
      </div>
      ${demo(c.demo)}
    </section>

    <section class="pr-section pr-answer" aria-labelledby="pr-what">
      <div><h2 id="pr-what">${esc(c.answer.h2)}</h2><p class="pr-body">${esc(c.answer.text)}</p></div>
      <dl class="pr-facts">${c.answer.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </section>

    <section class="pr-section pr-tint" aria-labelledby="pr-checks">
      <div class="pr-head"><h2 id="pr-checks">${esc(c.checks.h2)}</h2><p class="pr-body">${esc(c.checks.intro)}</p></div>
      ${c.checks.items.map((x) => `<article class="pr-check"><div><h3>${esc(x.title)}</h3><p class="pr-body">${esc(x.text)}</p></div><ul>${x.examples.map((e) => `<li>${fix(e)}</li>`).join("")}</ul></article>`).join("\n      ")}
    </section>

    <section class="pr-section" aria-labelledby="pr-steps">
      <div class="pr-head"><h2 id="pr-steps">${esc(c.steps.h2)}</h2></div>
      <ol class="pr-steps">${c.steps.items.map(([t, d]) => `<li><h3>${esc(t)}</h3><p class="pr-body">${esc(d)}</p></li>`).join("")}</ol>
    </section>

    <section class="pr-section pr-tint" aria-labelledby="pr-compare">
      <div class="pr-head"><h2 id="pr-compare">${esc(c.compare.h2)}</h2><p class="pr-body">${esc(c.compare.intro)}</p></div>
      <div class="pr-scroll" tabindex="0" role="region" aria-labelledby="pr-compare"><table>
        <thead><tr><td></td>${c.compare.cols.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead>
        <tbody>${c.compare.rows.map(([h, ...cells]) => `<tr><th scope="row">${esc(h)}</th>${cells.map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
    </section>

    <section class="pr-section pr-yours" aria-labelledby="pr-yours">
      <div class="pr-head"><h2 id="pr-yours">${esc(c.yours.h2)}</h2><p class="pr-body">${esc(c.yours.intro)}</p></div>
      <dl>${c.yours.items.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </section>

    <section class="pr-section pr-tint pr-faq" aria-labelledby="pr-faq">
      <h2 id="pr-faq">Questions and answers</h2>
      <div>${c.faq.map(([q, a]) => `<details name="faq"><summary><h3>${esc(q)}</h3>${icon(I.caret)}</summary><p>${esc(a)}</p></details>`).join("\n      ")}</div>
      <p class="pr-updated">Updated <time datetime="${c.updated}">${new Date(c.updated).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time></p>
    </section>

    <section class="pr-section pr-band" aria-labelledby="pr-band">
      <p class="pr-band-title" id="pr-band">${c.band.title.map(esc).join(" ")}</p>
      <p class="pr-lead">${esc(c.band.text)}</p>
      ${ctas("footer")}
    </section>
  </main>

  ${footer(c, brand)}
</body>
</html>
`;
}
