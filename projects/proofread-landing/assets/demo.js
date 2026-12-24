// The Proofread panel of the product, on a sample resume. A fix folds its card and changes the page next to it.
// Its words come from the page (data-words), so a translation needs no change here.
for (const demo of document.querySelectorAll("[data-demo]")) {
  const all = (s) => [...demo.querySelectorAll(s)], one = (s) => demo.querySelector(s);
  const words = JSON.parse(one("[data-words]").textContent), plural = new Intl.PluralRules(words.lang), number = new Intl.NumberFormat(words.lang);
  const say = (forms, n) => ((n === 0 && forms.zero) || forms[plural.select(n)] || forms.other).replace("{n}", number.format(n));
  const cards = all("[data-card]"), N = cards.length, state = {}; // state: undefined, "fixed" or "dismissed"
  const mark = (i) => one(`[data-mark="${i}"]`), cardOf = (i) => one(`[data-card="${i}"]`);
  const pan = one("[data-pan]"), stage = one(".ed-stage");
  let type = "", at = cards[0].dataset.card;

  // Slides the resume under its frame until the corrected word is in view.
  const place = () => {
    const frame = stage.getBoundingClientRect(), from = pan.getBoundingClientRect(), page = pan.querySelector(".bp").getBoundingClientRect(), m = mark(at).getBoundingClientRect();
    const x = m.left - from.left, y = m.top - from.top, w = frame.width, h = frame.height; // where the word is, whatever the pan is now
    const center = x + m.width / 2 - w / 2;
    const px = x + m.width + 20 > w ? Math.min(page.right - from.left + 20 - w, center) : x < 20 ? Math.max(page.left - from.left - 20, center) : 0;
    const py = y > h * 0.8 ? Math.min(Math.max(0, page.bottom - from.top + 28 - h), y - h * 0.4) : 0;
    pan.style.transform = `translate(${-px}px, ${-py}px)`;
  };
  const draw = () => {
    const open = cards.filter((c) => !state[c.dataset.card]), done = N - open.length;
    if (!open.some((c) => c.dataset.type === type)) type = "";
    cards.forEach((c) => {
      const s = state[c.dataset.card];
      c.classList.toggle("is-fixed", s === "fixed");
      c.hidden = s === "dismissed" || (!!type && c.dataset.type !== type);
      mark(c.dataset.card).classList.toggle("is-fixed", s === "fixed");
    });
    all("[data-section]").forEach((sec) => {
      const mine = [...sec.querySelectorAll("[data-card]")];
      sec.hidden = mine.every((c) => c.hidden);
      sec.querySelector("[data-left]").textContent = say(words.left, mine.filter((c) => open.includes(c) && !c.hidden).length);
    });
    all("[data-filter]").forEach((f) => {
      const n = open.filter((c) => !f.dataset.filter || c.dataset.type === f.dataset.filter).length;
      f.setAttribute("aria-pressed", f.dataset.filter === type);
      f.querySelector("span").textContent = number.format(n);
      f.hidden = !n;
    });
    one("[data-count]").textContent = words.count.replace("{n}", number.format(done)).replace("{total}", number.format(N));
    one("[data-bar]").style.transform = `scaleX(${done / N})`;
    if (open.length) one("[data-all]").textContent = say(words.fixAll, open.length);
    one("[data-all]").style.visibility = open.length ? "" : "hidden";
    one("[data-chips]").hidden = !open.length;
    one("[data-ready]").hidden = !!open.length;
  };
  // The corrected word lights up once, then the resume is clean again.
  const flash = (i) => {
    const tint = getComputedStyle(demo).getPropertyValue("--banner-success-border");
    mark(i).animate([{ backgroundColor: tint, color: "black", offset: 0 }, { backgroundColor: tint, color: "black", offset: 0.6 }, { backgroundColor: "transparent" }], { duration: 1600, easing: "ease-out" });
  };
  const focus = (el) => el.focus({ preventScroll: true });
  demo.addEventListener("click", (e) => {
    const d = e.target.closest("button")?.dataset;
    if (!d) return;
    if (d.fix) { at = d.fix; state[at] = "fixed"; draw(); place(); flash(at); focus(cardOf(at).querySelector("[data-undo]")); }
    else if (d.undo) { at = d.undo; delete state[at]; draw(); place(); focus(cardOf(at).querySelector("[data-fix]")); }
    else if (d.dismiss) { state[d.dismiss] = "dismissed"; draw(); focus(one("[data-list]")); }
    else if ("all" in d) {
      const left = cards.map((c) => c.dataset.card).filter((i) => !state[i]);
      left.forEach((i) => (state[i] = "fixed"));
      type = ""; at = cards[0].dataset.card;
      draw(); place(); left.forEach(flash); one("[data-list]").scrollTop = 0; focus(one("[data-reset]"));
    }
    else if ("reset" in d) { for (const k in state) delete state[k]; draw(); one("[data-list]").scrollTop = 0; focus(one("[data-all]")); }
    else if ("filter" in d) { type = d.filter; draw(); one("[data-list]").scrollTop = 0; }
  });
  addEventListener("resize", place);
  document.fonts.ready.then(place);
  draw();
}

// The examples show an enlarged part of the resume. The CSS offsets fit the English text. Where another text moves the word out of view, this brings it back.
const crops = () => document.querySelectorAll("[data-crop]").forEach((crop) => {
  const page = crop.querySelector(".bp"), zoom = +getComputedStyle(page).zoom || 1;
  page.style.translate = "";
  const c = crop.getBoundingClientRect(), n = crop.parentElement.querySelector("[data-note]").getBoundingClientRect(), m = crop.querySelector(".mk").getBoundingClientRect(), p = page.getBoundingClientRect();
  if (m.left >= c.left + 16 && m.right <= c.right - 16 && m.top >= c.top + 16 && m.bottom <= n.top - 16) return;
  const x = Math.max(c.right - p.right, Math.min(c.left - p.left, (c.left + c.right) / 2 - (m.left + m.right) / 2));
  const y = Math.min(c.top - p.top, (c.top + n.top) / 2 - (m.top + m.bottom) / 2);
  page.style.translate = `${x / zoom}px ${y / zoom}px`;
});
addEventListener("resize", crops);
document.fonts.ready.then(crops);
