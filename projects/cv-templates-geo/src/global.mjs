// CV Lite only: the page for all countries, https://cv-lite.com/resume-templates. It follows the live resumedone.co/resume-templates section by section
// and has no advice for one country, that is on the country pages. Copy: cv-lite-global.json. Look: "Page for all countries" in cv-lite.css.
export function globalPage({ g, SITE, ALL, bySlug, updated, order, card, picture, crumbNav, ctas, uploadIcon, block, table, band, faqItem, icon, esc, each, match }) {
  const count = (key) => ALL.filter((n) => match[key](bySlug[n])).length;
  const chip = ([key, label, pic, title, hint], i) => `        <li><a href="${key ? `#${key}` : "#templates"}" data-filter="${key}"${key ? ` data-title="${count(key)} ${title}" data-hint="${esc(hint)}"` : ""} class="rd-chip"${i ? "" : ` aria-current="page"`} data-cta="filter_${key || "all"}">${i ? "" : `<span class="rd-chip-on"></span>`}<span class="rd-chip-in" style="--vt:rd-f-${key || "all"}">${icon(pic)}${label}<span class="rd-tnum">${key ? count(key) : ALL.length}</span></span></a></li>`;
  const compare = (h) => `<h2>${esc(h)}</h2>${table(h, g.tableHeads, ALL.map((n) => { const t = bySlug[n]; return [`<a href="#t-${t.slug}">${n}</a>`, t.columns === 1 ? "One" : "Two", t.style[0].toUpperCase() + t.style.slice(1), t.word ? "PDF, Word" : "PDF"]; }))}`;
  const section = (cls, id, html) => `    <section class="rd-section ${cls}" aria-labelledby="${id}">
      ${html}
    </section>`;
  const [before, words, after] = g.h1;

  return `    <section class="rd-hero rd-hero-page lg-hero" aria-labelledby="rd-h1">
      <div class="rd-hero-copy">
        ${crumbNav}
        <h1 id="rd-h1">${before} <span>${words}</span> ${after}</h1>
        <p class="rd-lead">${esc(g.lead)}</p>
        <div class="rd-ctas" data-hero-ctas>
            ${ctas("hero")}
        </div>
      </div>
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
      <ul aria-label="${g.finder[2]}">${g.filters.map(([key, label, pic]) => `<li><a href="#${key}" data-filter="${key}" class="lg-pick" data-cta="category_${key}">${icon(pic, 22)}${label}<span class="rd-tnum">${count(key)}</span></a></li>`).join("")}</ul>`),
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
    section("lg-countries", "lg-countries", `<div class="rd-headline"><h2 id="lg-countries">${g.countriesH}</h2><p>${esc(g.countriesP)}</p></div>
      <ul>
${each(g.countries, ([to, label, text]) => `        <li><a href="${SITE}${to}"><span><b>${label}</b><small>${esc(text)}</small></span>${icon("arrow", 20)}</a></li>`)}
      </ul>`),
    section("rd-faqs rd-tint", "rd-faqs", `<div class="rd-faq">
        <h2 id="rd-faqs">${g.faqH}</h2>
        <div class="rd-faq-list">
${each(g.faq, faqItem)}
        </div>
        <p class="lg-contact">${g.contact[0]} <a href="${SITE}/contact-us">${g.contact[1]}</a> <a href="${SITE}/resume-samples">${g.samples}</a></p>
      </div>`),
    section("rd-close", "rd-close", band),
  ].join("\n\n")}`;
}
