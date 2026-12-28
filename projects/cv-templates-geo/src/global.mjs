// The page for all countries of every brand: resumedone.co/resume-templates, cv-lite.com/resume-templates, dreamresume.app/resume-templates,
// cvelevator.app/cv-templates and elegantcv.app/cv-templates. Same sections in the same order, no advice for one country (that is on the country pages).
// Copy: <brand>-global.json. Look: ../assets/global.css. What a brand shows in its hero and at the end is in global-art.mjs.
import { heroArt, ending } from "./global-art.mjs";

export function globalPage({ g, SITE, slug, alt, ALL, bySlug, updated, order, card, picture, crumbNav, ctas, uploadIcon, block, table, band, wall, faqItem, icon, chipLabel, esc, each, match }) {
  const count = (key) => ALL.filter((n) => match[key](bySlug[n])).length;
  const chip = ([key, label, pic, title, hint], i) => `        <li><a href="${key ? `#${key}` : "#templates"}" data-filter="${key}"${key ? ` data-title="${count(key)} ${title}" data-hint="${esc(hint)}"` : ""} class="rd-chip"${i ? "" : ` aria-current="page"`} data-cta="filter_${key || "all"}">${i ? "" : `<span class="rd-chip-on"></span>`}<span class="rd-chip-in" style="--vt:rd-f-${key || "all"}">${icon(pic)}${chipLabel(label)}<span class="rd-tnum">${key ? count(key) : ALL.length}</span></span></a></li>`;
  const CELL = { columns: (t) => (t.columns === 1 ? "One" : "Two"), style: (t) => t.style[0].toUpperCase() + t.style.slice(1), photo: (t) => (t.photo ? "Yes" : "No"), files: (t) => (t.word ? "PDF, Word" : "PDF") };
  const compare = (h) => `<h2>${esc(h)}</h2>${table(h, g.tableHeads, ALL.map((n) => { const t = bySlug[n]; return [`<a href="#t-${t.slug}">${n}</a>`, ...g.cells.map((c) => CELL[c](t))]; }))}`;
  const section = (cls, id, html) => `    <section class="rd-section ${cls}" aria-labelledby="${id}">
      ${html}
    </section>`;
  const [before, words, after] = g.h1, art = heroArt({ slug, g, picture, alt, icon, esc, wall });
  // A category is a chip, or a card with a line of text and the number of templates.
  const pickItem = ([key, label, pic, , , text]) => `<li><a href="#${key}" data-filter="${key}" class="lg-pick${g.unit ? " lg-pick-card" : ""}" data-cta="category_${key}">${g.unit ? `<span class="lg-pick-icon">${icon(pic, 24)}</span><span class="lg-pick-text"><b>${label}</b>${text ? `<small>${esc(text)}</small>` : ""}</span><span class="rd-tnum">${count(key)} ${g.unit}</span><span class="lg-pick-go">${g.go ? `<span>${g.go}</span>` : ""}${icon("arrow", 20)}</span>` : `${icon(pic, 22)}${label}<span class="rd-tnum">${count(key)}</span>`}</a></li>`;
  // Elegant CV sets its questions in two columns, so an open answer moves only its own column.
  const half = Math.ceil(g.faq.length / 2), faq = slug === "elegant-cv" ? `<div>
${each(g.faq.slice(0, half), faqItem)}
          </div>
          <div>
${each(g.faq.slice(half), (x) => faqItem(x, 1))}
          </div>` : each(g.faq, faqItem);

  return `    <section class="rd-hero rd-hero-page lg-hero${art ? " has-art" : ""}" aria-labelledby="rd-h1">
      <div class="rd-hero-copy">
        ${crumbNav}
        <h1 id="rd-h1">${[before, `<span>${words}</span>`, after].filter(Boolean).join(" ")}</h1>
        <p class="rd-lead">${esc(g.lead)}</p>
        <div class="rd-ctas" data-hero-ctas>
            ${ctas("hero")}
        </div>
      </div>${art}
    </section>

    <section id="templates" class="rd-section rd-gallery lg-gallery" aria-labelledby="rd-gal">
      <nav class="rd-filters" aria-label="Template filters"><ul>
${each([["", "All templates", "filterAll"], ...g.filters], chip)}
      </ul></nav>
      <div class="rd-gal-head">
        <h2 id="rd-gal">${g.galH}</h2>
        <p class="rd-hint" aria-live="polite">${esc(g.galP)}</p>
      </div>
      <ul id="rd-gal-list" class="rd-cards lg-cards">
${each(order, (n) => card(n))}
      </ul>
    </section>

${[
    section("lg-finder rd-tint", "lg-finder", `<h2 id="lg-finder">${g.finder[0]} <span>${g.finder[1]}</span></h2>
      <ul aria-label="${g.finder[2]}">${g.filters.map(pickItem).join("")}</ul>`),
    section("lg-groups", "lg-ats", each(g.groups, ([key, h, p, names, all]) => `<div class="lg-group">
        <div class="lg-group-head"><div><h2 id="lg-${key}">${h}</h2><p>${esc(p)}</p></div><a href="#${key}" data-filter="${key}" class="lg-all" data-cta="group_${key}">${all}${icon("arrow", 18)}</a></div>
        <ul class="rd-cards lg-cards">
${each(names, (n) => card(n, true))}
        </ul>
      </div>`)),
    section("rd-article lg-article rd-tint", "rd-article", `<div class="rd-article-in">
        <div class="rd-prose">
          <p class="rd-updated">Updated <time datetime="${updated.iso}">${updated.us}</time></p>
          <div class="rd-takeaways"><h2 id="rd-article">${g.takeawaysH}</h2><ul>${g.takeaways.map((x) => `<li>${icon("check", 18)}<span>${esc(x)}</span></li>`).join("")}</ul></div>
${each(g.blocks, ([kind, x]) => (kind === "table" ? compare(x) : block([kind, x])))}
        </div>
        <aside class="lg-side" aria-labelledby="lg-side"><div class="lg-side-art" aria-hidden="true">${picture("Vienna")}${picture("Tokyo")}${picture("Budapest")}</div><h2 id="lg-side">${g.side[0]}</h2><p>${esc(g.side[1])}</p><a href="${SITE}/upload-resume" class="rd-btn rd-cta" data-cta="article_upload">${uploadIcon}${g.ctaUpload}</a></aside>
      </div>`),
    g.countries && section("lg-countries", "lg-countries", `<div class="rd-headline"><h2 id="lg-countries">${g.countriesH}</h2><p>${esc(g.countriesP)}</p></div>
      <ul>
${each(g.countries, ([to, label, text]) => `        <li><a href="${SITE}${to}"><span><b>${label}</b><small>${esc(text)}</small></span>${icon("arrow", 20)}</a></li>`)}
      </ul>`),
    section("rd-faqs rd-tint", "rd-faqs", `<div class="rd-faq">
        <h2 id="rd-faqs">${g.faqH}</h2>
        <div class="rd-faq-list">
${faq}
        </div>
        <p class="lg-contact">${g.contact[0]} <a href="${SITE}/contact-us">${g.contact[1]}</a> <a href="${SITE}/resume-samples">${g.samples}</a></p>
      </div>`),
    section("rd-close", "rd-close", band || ending({ slug, g, ctas, picture, icon, esc })),
  ].filter(Boolean).join("\n\n")}`;
}
