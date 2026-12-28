// Pictures of the page for all countries. Resumedone has a centered hero without one.
// CV Lite shows all templates as a wall that runs off the page, and ends with the band of its country pages. The other brands copy the hero and the last section of their live page.
const page = (html, cls = "") => `<span class="lg-page${cls}">${html}</span>`;

export function heroArt({ slug, g, picture, alt, icon, esc, wall }) {
  const main = page(picture("Budapest").replace('alt=""', `alt="${alt("Budapest")}"`).replace(' loading="lazy"', ' fetchpriority="high"'));
  const art = {
    "dream-resume": () => `<div class="lg-tabs" aria-hidden="true"><b>PDF</b><b>Word</b></div>${main}`,
    "cv-elevator": () => {
      const { rewrite: [head, weak, good], words: [found, ...words], files } = g.art;
      return `${main}
        <div class="lg-note lg-note-1"><p>${icon("filterModern", 18)}${head}</p><s>${esc(weak)}</s><b>${esc(good)}</b></div>
        <div class="lg-note lg-note-2"><p>${icon("check", 18)}${found}</p><ul>${words.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="lg-note lg-note-3"><p>${icon("filterWord", 18)}${files[0]}</p><span>${files[1]}</span></div>`;
    },
    "elegant-cv": () => `<div class="lg-frame">${main}<ul>${g.art.notes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <a href="#templates" class="lg-more">${["Vienna", "Riga", "Tokyo"].map(picture).join("")}<span>${g.art.count}${icon("arrow", 18)}</span></a>`,
    // Five columns, dealt out in turn from the fourth template on, so twins (Budapest, Lima, Cali) do not meet. The last column starts over to be as long as the others.
    "cv-lite": () => {
      const all = [...wall.slice(3), ...wall.slice(0, 4)];
      return `<div class="lg-wall" aria-hidden="true">${[0, 1, 2, 3, 4].map((c) => `<div>${all.filter((_, i) => i % 5 === c).map((src) => page(`<img src="${src}" alt="" width="400" height="517" decoding="async">`)).join("")}</div>`).join("")}</div>`;
    },
  }[slug];
  return art ? `
      <div class="lg-art">
        ${art()}
      </div>` : "";
}

export function ending({ slug, g, ctas, picture, icon, esc }) {
  const art = {
    resumedone: () => `${["Tokyo", "Riga", "Budapest"].map((n) => page(picture(n))).join("")}`,
    "dream-resume": () => ["Budapest", "Sydney", "Vienna", "Riga"].map((n) => page(picture(n))).join(""),
    "cv-elevator": () => `<div class="lg-old"><b>${g.art.old}</b>${"<i></i>".repeat(9)}</div><svg class="lg-arc" viewBox="0 0 96 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 40C24 8 60 4 88 24" stroke-dasharray="1 6"/><path d="m76 24 13 1-5-12"/></svg><div class="lg-new"><b>${g.art.new}</b>${page(picture("Budapest"))}</div>`,
    "elegant-cv": () => `<div class="lg-up"><span>PDF</span><p><b>${g.art.file[0]}</b>${g.art.file[1]}</p><i></i></div>${icon("arrow", 24)}<div class="lg-new">${page(picture("Budapest"))}<b>${g.art.done}</b></div>`,
  }[slug]();
  return `<div class="lg-end">
        <div class="lg-end-copy">
          <h2 id="rd-close"><span>${g.end[0]}</span> ${g.end[1]}</h2>
          <p>${esc(g.ctaP)}</p>
          <div class="rd-ctas">
            ${ctas("footer")}
          </div>
        </div>
        <div class="lg-end-art" data-enter aria-hidden="true">${art}</div>
      </div>`;
}
