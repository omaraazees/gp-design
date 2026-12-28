// CV Elevator: the day of the interview. City photos, big numbers, square blocks, blue and orange.
import { clean, esc, fix, hero, line, page, photo, questions, sec, tick, ticks, top } from "./parts.mjs";

export default (c, { ctas, upload, more, caret, crumbs, updated }) => ({
  hero: () => hero("eo", c, ctas("hero"), `${photo("elevator-office", 2000, 1125, c.alt.person, "eo-bg", true)}${page("elevator", c.alt.page, "is-hero").replace("<div", '<div data-in="0 80px 6"')}${fix(c.card, 2)}`, crumbs),

  answer: (t = c.answer) => sec("e-answer", "pr-what", `<h2 id="pr-what">${esc(t.h2)}</h2>
      <div><p class="pr-text">${esc(t.text)}</p><p class="b-note">${esc(t.note)}</p></div>
      <ul>${t.facts.map(([n, d]) => `<li><b>${esc(n)}</b> ${esc(d)}</li>`).join("")}</ul>`),

  steps: (t = c.steps) => sec("e-steps", "pr-steps", `${top("pr-steps", t)}
      <div class="e-track" data-track data-now="0"><div class="e-cv"><p class="e-state" aria-hidden="true">${t.states.map((s) => `<span>${esc(s)}</span>`).join("")}</p>${page("elevator", t.alt)}</div>
        <ol>${t.items.map(([h, d], i) => `<li data-at="${i}"><h3>${esc(h)}</h3><p>${esc(d)}</p></li>`).join("")}</ol></div>`),

  own: (t = c.own) => sec("e-own", "pr-own", `${top("pr-own", t)}
      <div class="e-lands"><div class="e-sky">${photo("elevator-uk", 1100, 1375, t.alt[0])}${photo("elevator-us", 1100, 1375, t.alt[1])}</div>
        <table role="table"><thead role="rowgroup"><tr role="row">${t.cols.map((x) => `<th scope="col" role="columnheader">${esc(x)}</th>`).join("")}</tr></thead><tbody role="rowgroup">${t.rows.map(([a, uk, us]) => `<tr role="row"><th scope="row" role="rowheader">${esc(a)}</th><td role="cell" lang="en-GB">${esc(uk)}</td><td role="cell" lang="en-US">${esc(us)}</td></tr>`).join("")}</tbody></table></div>
      <p class="b-note">${esc(t.note)}</p>`),

  checks: (t = c.checks) => sec("e-checks", "pr-checks", `${top("pr-checks", t)}
      <ol>${t.items.map(([kind, h, d, alt], i) => `<li data-proof>${line("elevator", i, alt)}<div><p class="e-kind">${esc(kind)}</p><h3>${esc(h)}</h3><p class="pr-text">${esc(d)}</p></div></li>`).join("")}</ol>
      <p class="b-note">${esc(t.note)}</p>`),

  compare: (t = c.compare) => sec("e-compare", "pr-compare", `${top("pr-compare", t)}
      <ul class="e-stacks">${t.items.map(([n, d, todo]) => `<li><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><div class="e-stack"><p>${esc(t.left)}: ${todo.length}</p><ul>${todo.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></li>`).join("")}</ul>
      <p class="b-note">${esc(t.note)}</p>`),

  checklist: (t = c.checklist) => sec("e-list", "pr-list", `${photo("elevator-talk", 2000, 1125, t.alt)}
      <div class="e-sheet">${top("pr-list", t)}${ticks(t)}<p class="b-link">${esc(t.link[0])}${more(t.link.slice(1))}</p></div>`),

  // The way to the interview as a departure board: one stop, one thing to check.
  hand: (t = c.hand) => sec("e-hand", "pr-hand", `${top("pr-hand", t)}
      <ol class="e-board">${t.items.map(([time, stop, h, d]) => `<li><time>${esc(time)}</time><p class="e-stop">${esc(stop)}</p><div><h3>${esc(h)}</h3><p>${esc(d)}</p></div></li>`).join("")}</ol>`),

  ats: (t = c.ats) => sec("e-ats", "pr-ats", `${top("pr-ats", t)}
      <table role="table"><thead role="rowgroup"><tr role="row">${t.cols.map((x) => `<th scope="col" role="columnheader">${esc(x)}</th>`).join("")}</tr></thead><tbody role="rowgroup">${t.rows.map(([ad, cv, ok]) => `<tr role="row" class="${ok ? "is-ok" : "is-gap"}"><th scope="row" role="rowheader">${esc(ad)}</th><td role="cell"><i aria-hidden="true">${ok ? tick(18) : ""}</i>${esc(cv)}</td></tr>`).join("")}</tbody></table>
      <div class="e-do">${t.items.map(([h, d]) => `<div><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join("")}<div>${upload("ats")}<p class="b-note">${esc(t.note)}</p></div></div>`),

  faq: () => sec("b-faq e-faq", "pr-faq", `<h2 id="pr-faq">${esc(c.ui.faq)}</h2>
      <div>${questions(c, more, caret)}</div>
      ${updated}`),

  band: () => `<section class="e-band" aria-labelledby="pr-band">
      <div><p class="pr-band-title" id="pr-band">${esc(c.band.title)}</p><p class="pr-text">${esc(c.band.text)}</p>${ctas("footer")}</div>
      <div class="e-band-cv" aria-hidden="true">${clean("elevator")}</div>
    </section>`,
});
