// Elegant CV: Comma. The smallest mark on the page is the largest shape: a portrait in the hero, a pause between the steps, a count in the checklist, a pair of quotation marks. The page ends with a full stop.
import { clean, esc, facts, hero, kit, line, page, photo, questions, sec, ticks, top } from "./parts.mjs";

const { inked, spark, tick, arrow, next, moving, pause } = kit("g");
const COMMA = "M50 0A50 50 0 0 0 0 50A50 50 0 0 0 47 99.9C47 112 37 121 21 126L27 141C73 132 100 99 100 50A50 50 0 0 0 50 0Z", STOP = "M50 0A50 50 0 1 0 50 100A50 50 0 1 0 50 0Z";
const svg = (cls, inner, label = "", box = "0 0 100 141") => `<svg class="${cls}" viewBox="${box}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}>${inner}</svg>`;
// The colours of the backdrop in the photos. The hero defines them once for every sign on the page.
const glow = `<linearGradient id="g-glow" gradientUnits="userSpaceOnUse" x1="50" y1="0" x2="50" y2="141"><stop class="g-from" offset="0.05"/><stop class="g-mid" offset="0.5"/><stop class="g-to" offset="0.95"/></linearGradient>`;
const comma = (cls = "") => svg(`g-c ${cls}`, `<path fill="url(#g-glow)" d="${COMMA}"/>`), stop = (cls = "") => svg(`g-c ${cls}`, `<path fill="url(#g-glow)" d="${STOP}"/>`);
const cut = (id, shape, image, label, cls) => svg(cls, `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})">${image}</g>`, label);
const picture = (name, x, y, w, h) => `<image href="/proofread-landing/assets/photo/${name}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMin slice"/>`;
// A word that changes by one character: "+m" comes in, "-s" goes out, "u>a" changes places. brand.js measures the character, the style sheet moves the rest of the word.
const letter = ([before, change, after]) => {
  const [was, now] = change[0] === "+" ? ["", change.slice(1)] : change[0] === "-" ? [change.slice(1), ""] : change.split(">");
  return `<span>${esc(before)}</span><span class="g-slot${was && now ? "" : now ? " is-in" : " is-out"}" data-letter>${was ? `<i class="g-was">${esc(was)}</i>` : ""}${now ? `<i class="g-now">${esc(now)}</i>` : ""}</span><span class="g-rest">${esc(after)}</span>`;
};
const change = ([a, was, now, b]) => `${esc(a)}<s>${esc(was)}</s> <b>${esc(now)}</b>${esc(b)}`;

export default (c, { ctas, upload, more, caret, crumbs, updated, icon, art = (name, size) => moving(name, icon(name, size)) }) => ({
  // The headline first misses an m. Without motion, and for crawlers, it is spelt correctly.
  hero: (t = c.card, [kind, text, rule] = c.issues[0], count = t.count.replace("{all}", c.issues.length)) => hero("g-hero", c, ctas("hero") + facts(c), `<div class="g-face" data-in="0 -40px">${cut("g-cut", COMMA, picture("elegant-comma", -9, -5, 118, 147.5), c.alt.person, "g-photo").replace("<defs>", `<defs>${glow}`)}</div>
        <div class="g-cv" data-in="0 70px">${page("elegant", c.alt.page, "is-hero")}</div>
        <div class="g-bar" data-in="0 24px" data-steps-through="${esc(JSON.stringify(c.issues))}" data-count="${esc(count)}" data-apply="${esc(t.apply)}" data-next="${esc(t.next)}" data-again="${esc(t.again)}"><div><p class="g-kind" data-kind>${esc(kind)}</p><p class="g-line" data-line>${esc(text[0])}<s>${esc(text[1])}</s>${esc(text[3])}</p><span class="sr-only" data-rule>${esc(rule)}</span><span class="sr-only" data-count>${esc(count.replace("{n}", 0))}</span></div><button type="button" data-go>${esc(t.apply)}</button></div>`, crumbs).replace("comma</h1>", '<span class="g-wd" data-missing>com<i>m</i><i>a</i></span></h1>'),

  // The answer as one sentence. Its commas are the shape of the hero.
  answer: (t = c.answer) => sec("g-answer", "pr-what", `<h2 id="pr-what">${esc(t.h2)}</h2>
      <p class="g-list" data-play data-loop="4200">${t.list.map((x, i, all) => { const words = x.split(" "), last = words.pop(), end = i === all.length - 1; return `${esc(words.join(" "))} <span>${esc(last)}<span class="sr-only">${end ? "." : ","}</span>${end ? stop("is-stop") : comma()}</span>`; }).join(" ")}</p>
      <div class="g-two"><p class="pr-text">${esc(t.text)}</p><div><p class="b-note">${esc(t.note)}</p>${pause(c.motion)}</div></div>`),

  // Four words. In each of them one character changes.
  checks: (t = c.checks) => sec("g-checks", "pr-checks", `${top("pr-checks", t)}
      <ol>${t.items.map(([word, h, d, alt], i) => `<li><p class="g-word" data-play data-loop="2600" aria-hidden="true">${letter(word)}</p><div><h3>${esc(h)}</h3><p class="g-small">${esc(d)}</p><div class="g-strip" data-proof>${line("elegant", i, alt)}</div></div></li>`).join("")}</ol>
      <div class="g-foot"><p class="b-note">${esc(t.note)}</p>${pause(c.motion)}</div>`),

  // Three commas and a full stop, with the product in front of them.
  steps: (t = c.steps, a = c.steps.art) => sec("g-steps", "pr-steps", `${top("pr-steps", t)}
      <ol>${[
        `<span class="g-sheet">${clean("elegant")}</span><span class="g-file">${art("file-pdf", 24)}<b>${esc(a.file)}</b></span>`,
        `<span class="g-run">${spark}<span><b>${esc(a.run)}</b><small>${esc(a.about)}</small></span>${next}</span>`,
        `<span class="g-ask"><small>${esc(a.kind)}</small><span class="g-swap"><s>${esc(a.was)}</s>${arrow}<b>${esc(a.now)}</b></span><span class="g-duo"><em>${esc(a.yes)}</em><em>${esc(a.no)}</em></span></span>`,
        `<span class="g-sheet">${clean("elegant")}</span><span class="g-get">${a.formats.map((f) => `<span>${esc(f)}${art("download-simple", 18)}</span>`).join("")}</span>`,
      ].map((scene, i) => `<li data-play data-loop="2600"><div class="g-shot" aria-hidden="true">${i === 3 ? stop() : comma()}${scene}</div><h3>${esc(t.items[i][0])}</h3><p class="g-small">${esc(t.items[i][1])}</p></li>`).join("")}</ol>${pause(c.motion)}`),

  // The same line, as each of the four gives it back.
  compare: (t = c.compare, [a, x, y, z] = c.compare.line.map(esc)) => sec("g-compare", "pr-compare", `${top("pr-compare", t)}
      <table role="table" aria-labelledby="pr-compare"><thead role="rowgroup"><tr role="row">${t.cols.map((k) => `<th scope="col" role="columnheader">${esc(k)}</th>`).join("")}</tr></thead><tbody role="rowgroup">${[
        `${a}<b>${y}</b>${z}`, `${a}<span class="g-wave">${x}</span>${z}`, esc(t.chat), `${a}<span class="g-pen">${x}<em>${y}</em></span>${z}`,
      ].map((way, i) => { const [n, d, time, use] = t.rows[i]; return `<tr role="row"><th scope="row" role="rowheader">${esc(n)}</th><td role="cell"><p class="g-back" aria-hidden="true">${way}</p><p>${esc(d)}</p></td><td role="cell" data-col="${esc(t.cols[2])}">${esc(time)}</td><td role="cell" data-col="${esc(t.cols[3])}">${esc(use)}</td></tr>`; }).join("")}</tbody></table>
      <p class="b-note">${esc(t.note)}</p>`),

  // The comma fills with each tick. With all ten its tail goes, and it is a full stop.
  checklist: (t = c.checklist, all = t.groups.flatMap(([, x]) => x).length, done = t.groups[0][1].length + t.groups[1][1].length, fill = '<rect class="g-fill" fill="url(#g-glow)" width="100" height="141"/>') => sec("g-check", "pr-list", `<div class="g-lead">${top("pr-list", t)}<div class="g-mark">${cut("g-tail", COMMA, `<rect class="g-empty" width="100" height="141"/>${fill}`, "", "g-tail")}${cut("g-round", STOP, `<rect class="g-empty" width="100" height="141"/>${fill}`, "", "g-round")}<p data-tally-text data-text="${esc(t.count)}">${esc(t.count.replace("{n}", done))}</p></div></div>
      <div class="g-ten">${inked(ticks(t, undefined, 2))}<p class="b-link">${esc(t.link[0])}${more(t.link.slice(1))}</p></div>`, ` data-tally style="--n:${done / all}"`),

  // Read aloud: her face in one quotation mark, the page she reads in the other.
  hand: (t = c.hand, w = c.hand.words) => `${sec("g-hand", "pr-hand", `<div class="g-quote" data-play>${["l", "r"].map((side, i) => svg("g-q", `<defs><clipPath id="g-q${side}"><path transform="rotate(180 ${50 + i * 108} 70.5) translate(${i * 108} 0)" d="${COMMA}"/></clipPath></defs><g clip-path="url(#g-q${side})">${picture("elegant-read", ...[[-105, -52], [-64, -119]][i], 324, 288)}</g>`, i ? "" : c.alt.read, "0 0 208 141")).join("")}</div>
      <div>${top("pr-hand", t)}<ol>${t.items.map(([h, d]) => `<li><h3>${esc(h)}</h3><p class="g-small">${esc(d)}</p></li>`).join("")}</ol></div>`)}
    ${sec("g-words", "pr-words", `<div class="b-head"><h2 id="pr-words">${esc(w.h3)}</h2><p class="pr-text">${esc(w.text)}</p></div>
      <table role="table" aria-labelledby="pr-words"><thead class="sr-only" role="rowgroup"><tr role="row">${w.cols.map((k) => `<th scope="col" role="columnheader">${esc(k)}</th>`).join("")}</tr></thead><tbody role="rowgroup">${w.rows.map(([word, sentence]) => `<tr role="row" data-play><th scope="row" role="rowheader"><span class="sr-only">${esc(sentence[2])}</span><span class="g-word" aria-hidden="true">${letter(word)}</span></th><td role="cell" class="g-line">${change(sentence)}</td></tr>`).join("")}</tbody></table>`)}`,

  // The words of the advert, in the index of a book.
  ats: (t = c.ats) => sec("g-ats", "pr-ats", `<div class="g-start">${top("pr-ats", t)}${upload("ats")}</div>
      <div class="g-book"><div class="g-index" data-play><p>${esc(t.title)}</p><dl>${t.rows.map(([l, words]) => words.map(([w, at, ok]) => `<div class="${ok ? "is-ok" : "is-gap"}"><dt><i aria-hidden="true">${esc(l)}</i>${esc(w)}</dt><dd><span class="sr-only">${esc(t.legend[ok ? 0 : 1])}: </span>${esc(at)}${ok ? tick(16) : ""}</dd></div>`).join("")).join("")}</dl></div>
      <div class="g-do">${t.items.map(([h, d]) => `<div><h3>${esc(h)}</h3><p class="g-small">${esc(d)}</p></div>`).join("")}</div></div>`),

  faq: () => sec("b-faq g-faq", "pr-faq", `<div><h2 id="pr-faq">${esc(c.ui.faq)}</h2>${updated}</div>
      <div>${questions(c, more, caret)}</div>`),

  // The comma of the hero loses its tail.
  band: (t = c.band) => `<section class="g-band" aria-labelledby="pr-band">
      <div><p class="pr-band-title" id="pr-band">${esc(t.title)}</p><p class="pr-text">${esc(t.text)}</p>${ctas("footer")}</div>
      <div class="g-end" data-play>${cut("g-last", COMMA, picture("elegant-stop", -20, -4, 140, 140), "", "g-tail")}${cut("g-dot", STOP, picture("elegant-stop", -20, -4, 140, 140), c.alt.done, "g-round")}<div aria-hidden="true">${clean("elegant")}</div></div>
    </section>`,
});
