// CV Lite: everything on a phone. Cards to tap, big blue surfaces, short rows.
import { clean, esc, hero, line, photo, questions, sec, tick, ticks, top } from "./parts.mjs";

const was = ([a, x, y, z]) => `${esc(a)}<s>${esc(x)}</s> <b>${esc(y)}</b>${esc(z)}`;
const now = ([a, b, c]) => `${esc(a)}<b>${esc(b)}</b>${esc(c)}`;

export default (c, { ctas, upload, more, caret, crumbs, updated, icon }) => ({
  hero: (p = c.phone) => hero("lp", c, ctas("hero"), `<div class="lp-bg"></div>${clean("lite").replace("<div", '<div data-in="-60px 0 -6"')}<div class="lp-hand" data-in="0 80px">${photo("lite-phone", 1100, 1774, c.alt.phone, "", true)}<div class="lp-s" data-left="${esc(p.left)}" aria-hidden="true"><header>${esc(p.name)}<span>${esc(p.left.replace("{n}", 3))}</span></header><div class="lp-bar"><i></i></div>${c.issues.map(([, l]) => `<div class="lp-c"><small>${esc(p.place)}<b>${esc(p.fixed)}</b></small><p>${was(l)}</p><em><span>${esc(p.apply)}</span><span>${esc(p.fixed)}</span></em></div>`).join("")}</div></div>`, crumbs),

  answer: (t = c.answer) => sec("l-answer", "pr-what", `<div><h2 id="pr-what">${esc(t.h2)}</h2><p class="pr-text">${esc(t.text)}</p><p class="b-note">${esc(t.note)}</p></div>
      <div class="l-deck" data-deck><p class="l-deck-top"><b>${esc(t.try_)}</b><span data-deck-count data-text="${esc(t.count)}" data-end="${esc(t.end)}" aria-live="polite"></span></p>
        <div class="l-pile">${c.issues.map(([kind, l, rule]) => `<div class="l-card" data-deck-card><p class="l-kind">${esc(kind)}</p><p class="l-line">${was(l)}</p><p class="l-rule">${esc(rule)}</p><div class="l-two"><button type="button" data-yes><span>${esc(t.yes)}</span><span aria-hidden="true">${tick(20)}</span></button><button type="button">${esc(t.no)}</button></div></div>`).join("")}<div class="l-card is-end" data-deck-card><span class="l-big">${tick(40)}</span><h3>${esc(t.done[0])}</h3><p>${esc(t.done[1])}</p><button type="button" data-again>${esc(t.again)}</button></div></div></div>`),

  own: (t = c.own) => sec("l-own", "pr-own", `${top("pr-own", t, "is-mid")}
      <div class="l-job"><div class="l-seg" role="group" aria-label="${esc(t.h2)}">${t.buttons.map((b, i) => `<button type="button" data-pick="${i}" aria-pressed="${!i}">${esc(b)}</button>`).join("")}<i></i></div>
        <div class="l-role"><h3>${esc(t.job)}</h3><p>${esc(t.company)}</p><p>${t.dates.map((d, i) => `<span class="v-${i}">${esc(d)}</span>`).join("")}</p></div>
        <ul>${t.lines.map(([a, b, z]) => `<li><b class="v-0">${esc(a)}</b><b class="v-1">${esc(b)}</b> ${esc(z)}</li>`).join("")}</ul></div>
      <div class="l-cases"><h3>${esc(t.table.title)}</h3><table><thead><tr>${t.table.cols.map((x) => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${t.table.rows.map(([a, b, x]) => `<tr><th scope="row">${esc(a)}</th><td><span>${esc(b)}</span></td><td>${now(x)}</td></tr>`).join("")}</tbody></table><p class="b-note">${esc(t.note)}</p></div>`, ' data-set data-now="0"'),

  checks: (t = c.checks) => sec("l-checks", "pr-checks", `${top("pr-checks", t)}
      <ol>${t.items.map(([h, d, alt], i) => `<li data-proof><h3>${esc(h)}</h3><p>${esc(d)}</p>${line("lite", i, alt)}</li>`).join("")}</ol>
      <p class="b-note">${esc(t.note)}</p>`),

  hand: (t = c.hand) => sec("l-hand", "pr-hand", `<div class="l-hand-photo" data-open>${photo("lite-pen", 1400, 1050, t.alt)}</div>
      <div>${top("pr-hand", t)}<ol>${t.items.map(([h, d, [pen, l]]) => `<li><h3>${esc(h)}</h3><p>${esc(d)}</p><p class="l-pen">${pen ? `<i>${esc(pen)}</i>` : ""}<span>${l}</span></p></li>`).join("")}</ol></div>`),

  steps: (t = c.steps, a = c.steps.art) => sec("l-steps", "pr-steps", `${top("pr-steps", t, "is-mid")}
      <ol tabindex="0" aria-labelledby="pr-steps">${[
        `<b class="l-t">${esc(a.add)}</b>${a.ways.map((w, i) => `<span class="l-way${i ? "" : " is-now"}">${icon(["file-text", "camera", "plus"][i], 18)}${esc(w)}</span>`).join("")}`,
        `<b class="l-t">${esc(a.finish)}</b>${clean("lite", "", "l-mini")}<span class="l-tools">${a.tools.map((w, i) => `<span class="l-way${i ? "" : " is-now"}">${icon(["magic-wand", "target", "download-simple"][i], 18)}${esc(w)}</span>`).join("")}</span>`,
        `<b class="l-t">${esc(c.phone.name)}</b><span class="l-prog"><i></i></span><span class="l-shot is-done">${was(c.issues[0][1])}</span><span class="l-shot">${was(c.issues[1][1])}<em>${esc(c.phone.apply)}</em></span>`,
        `<span class="l-big">${tick(34)}</span><b class="l-t">${esc(a.ready)}</b>${a.formats.map((f, i) => `<span class="l-way${i ? "" : " is-now"}">${icon(i ? "file-doc" : "file-pdf", 18)}${esc(f)}</span>`).join("")}`,
      ].map((art, i) => `<li><div class="l-ph" aria-hidden="true"><div class="s-${i}">${art}</div></div><h3>${esc(t.items[i][0])}</h3><p>${esc(t.items[i][1])}</p></li>`).join("")}</ol>`),

  compare: (t = c.compare) => sec("l-compare", "pr-compare", `${top("pr-compare", t)}
      <p class="l-ask">${esc(t.line)}</p>
      <table role="table"><thead role="rowgroup"><tr role="row"><td role="cell"></td>${t.cols.map((x) => `<th scope="col" role="columnheader">${esc(x)}</th>`).join("")}</tr></thead><tbody role="rowgroup">${t.rows.map(([n, l, k, u]) => `<tr role="row"><th scope="row" role="rowheader">${esc(n)}</th><td role="cell" class="l-says"><span>${now(l)}</span></td><td role="cell">${esc(k)}</td><td role="cell"><small>${esc(t.cols[2])}: </small>${esc(u)}</td></tr>`).join("")}</tbody></table>
      <p class="b-note">${esc(t.note)}</p>`),

  checklist: (t = c.checklist) => sec("l-list", "pr-list", `<div>${top("pr-list", t)}<p class="b-link">${esc(t.link[0])}${more(t.link.slice(1))}</p></div>
      <div class="l-tick" data-tally><p class="l-tally"><b data-tally-text data-text="${esc(t.count)}">${esc(t.count.replace("{n}", 0))}</b><span class="l-prog"><i data-tally-bar></i></span></p>${ticks(t)}</div>`),

  // The words of a job ad as chips: blue is in the resume, a dashed line is missing.
  ats: (t = c.ats) => sec("l-ats", "pr-ats", `${top("pr-ats", t, "is-mid")}
      <div class="l-ad"><p><b>${esc(t.ad)}</b></p><ul>${t.words.map(([w, ok]) => `<li class="${ok ? "is-in" : "is-out"}">${ok ? tick(18) : ""}${esc(w)}<span class="sr-only">: ${esc(t.legend[ok ? 0 : 1])}</span></li>`).join("")}</ul><p class="l-legend" aria-hidden="true"><span class="is-in">${esc(t.legend[0])}</span><span class="is-out">${esc(t.legend[1])}</span></p></div>
      <div class="l-next">${t.items.map(([h, d]) => `<div><h3>${esc(h)}</h3><p>${esc(d)}</p></div>`).join("")}<div>${upload("ats")}<p class="b-note">${esc(t.note)}</p></div></div>`),

  faq: () => sec("b-faq l-faq", "pr-faq", `<h2 id="pr-faq">${esc(c.ui.faq)}</h2>
      <div>${questions(c, more, caret)}</div>
      ${updated}`),

  band: () => `<section class="l-band" aria-labelledby="pr-band">
      <div><p class="pr-band-title" id="pr-band">${esc(c.band.title)}</p><p class="pr-text">${esc(c.band.text)}</p>${ctas("footer")}</div>
      ${photo("lite-sarah", 960, 1129, c.alt.person)}
    </section>`,
});
