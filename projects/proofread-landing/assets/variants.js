// Picker: 1 to 3, or the arrow keys. The choice stays in the hash, so a link opens the same direction.
{
  const NAMES = ["editor", "red-pen", "before-after"];
  const picker = document.querySelector(".proto-picker"), glow = picker.querySelector(".proto-picker-highlight");
  const items = [...picker.querySelectorAll(".proto-picker-item")], pages = [...document.querySelectorAll(".variant")];
  let now = 0;
  const slide = () => { glow.style.width = `${items[now].offsetWidth}px`; glow.style.transform = `translateX(${items[now].offsetLeft}px)`; };
  const show = (i, keep) => {
    now = i;
    items.forEach((el, j) => { el.toggleAttribute("data-active", j === i); if (j === i) el.setAttribute("aria-current", "true"); else el.removeAttribute("aria-current"); });
    pages.forEach((el, j) => (el.hidden = j !== i));
    slide();
    if (!keep) { history.replaceState(null, "", `#${NAMES[i]}`); scrollTo(0, 0); }
    dispatchEvent(new Event("variant"));
  };
  items.forEach((el, i) => el.addEventListener("click", () => show(i)));
  addEventListener("resize", slide);
  addEventListener("hashchange", () => { const i = NAMES.indexOf(location.hash.slice(1)); if (i >= 0) show(i, true); });
  addEventListener("keydown", (e) => {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (+e.key >= 1 && +e.key <= items.length) show(+e.key - 1);
    else if (e.key === "ArrowRight") show((now + 1) % items.length);
    else if (e.key === "ArrowLeft") show((now + items.length - 1) % items.length);
  });
  show(Math.max(0, NAMES.indexOf(location.hash.slice(1))), true);
  document.fonts.ready.then(() => { slide(); dispatchEvent(new Event("variant")); requestAnimationFrame(() => picker.setAttribute("data-ready", "")); });
}

// Slides the page under a fixed frame until mark m is in view. Returns where the mark ends up in the frame.
function bring(m, pan, stage, fold) {
  const frame = stage.getBoundingClientRect(), box = pan.getBoundingClientRect(), r = m.getBoundingClientRect();
  const page = pan.querySelector(".bp").getBoundingClientRect(), wide = Math.min(frame.right, innerWidth) - frame.left;
  const x = r.left - box.left, y = r.top - box.top; // where the mark is on the page, whatever the pan is now
  const end = page.right - box.left + 20, tall = page.bottom - box.top + 28;
  const px = x + r.width + 20 > wide ? Math.min(end - wide, x + r.width / 2 - wide / 2) : 0;
  const py = Math.min(Math.max(0, tall - frame.height * (fold ? 0.4 : 1)), y > frame.height * (fold || 0.8) ? y - frame.height * (fold ? 0.6 : 0.4) : 0);
  pan.style.transform = `translate(${-px}px, ${-py}px)`;
  return { x: x - px, y: y - py, w: r.width, h: r.height, wide, tall: frame.height };
}

// Editor: the Proofread panel of the product. A fix folds its card and changes the page next to it.
for (const demo of document.querySelectorAll('[data-demo="editor"]')) {
  const all = (s) => [...demo.querySelectorAll(s)], one = (s) => demo.querySelector(s);
  const cards = all("[data-card]"), N = cards.length, state = {}; // state: undefined, "fixed" or "dismissed"
  const mark = (i) => one(`[data-mark="${i}"]`), cardOf = (i) => one(`[data-card="${i}"]`);
  let type = "", at = cards[0].dataset.card;
  const place = () => { if (one(".e-stage").offsetWidth) bring(mark(at), one("[data-pan]"), one(".e-stage")); };
  const draw = () => {
    const open = cards.filter((c) => !state[c.dataset.card]), done = N - open.length;
    if (!open.some((c) => c.dataset.type === type)) type = "";
    cards.forEach((c) => { const s = state[c.dataset.card]; c.classList.toggle("is-fixed", s === "fixed"); c.hidden = s === "dismissed" || (!!type && c.dataset.type !== type); mark(c.dataset.card).classList.toggle("is-fixed", s === "fixed"); });
    all("[data-section]").forEach((sec) => {
      const mine = [...sec.querySelectorAll("[data-card]")], n = mine.filter((c) => open.includes(c) && !c.hidden).length;
      sec.hidden = mine.every((c) => c.hidden);
      sec.querySelector("[data-left]").textContent = n ? `${n} issue${n > 1 ? "s" : ""}` : "No issues";
    });
    all("[data-filter]").forEach((f) => {
      const n = open.filter((c) => !f.dataset.filter || c.dataset.type === f.dataset.filter).length;
      f.setAttribute("aria-pressed", f.dataset.filter === type);
      f.querySelector("span").textContent = n;
      f.hidden = !n;
    });
    one("[data-count]").textContent = `${done} of ${N} resolved`;
    one("[data-bar]").style.transform = `scaleX(${done / N})`;
    one("[data-all]").textContent = open.length === 1 ? "Apply 1 fix" : `Apply ${open.length} fixes`;
    one("[data-all]").style.visibility = open.length ? "" : "hidden";
    one("[data-chips]").hidden = !open.length;
    one("[data-ready]").hidden = !!open.length;
  };
  const flash = (i) => {
    const el = mark(i);
    const tint = getComputedStyle(demo).getPropertyValue("--banner-success-border");
    el.animate([{ backgroundColor: tint, color: "black", offset: 0 }, { backgroundColor: tint, color: "black", offset: 0.6 }, { backgroundColor: "transparent" }], { duration: 1600, easing: "ease-out" });
  };
  demo.addEventListener("click", (e) => {
    const b = e.target.closest("button"), d = b?.dataset;
    if (!d) return;
    if (d.fix) { at = d.fix; state[at] = "fixed"; draw(); place(); flash(at); cardOf(at).querySelector("[data-undo]").focus({ preventScroll: true }); }
    else if (d.undo) { at = d.undo; delete state[at]; draw(); place(); cardOf(at).querySelector("[data-fix]").focus({ preventScroll: true }); }
    else if (d.dismiss) { state[d.dismiss] = "dismissed"; draw(); one("[data-list]").focus({ preventScroll: true }); }
    else if ("all" in d) { const left = cards.map((c) => c.dataset.card).filter((i) => !state[i]); left.forEach((i) => (state[i] = "fixed")); type = ""; at = cards[0].dataset.card; draw(); place(); left.forEach(flash); one("[data-list]").scrollTop = 0; one("[data-reset]").focus({ preventScroll: true }); }
    else if ("reset" in d) { for (const k in state) delete state[k]; draw(); one("[data-list]").scrollTop = 0; one("[data-all]").focus({ preventScroll: true }); }
    else if ("filter" in d) { type = d.filter; draw(); one("[data-list]").scrollTop = 0; }
  });
  addEventListener("variant", place);
  addEventListener("resize", place);
  draw();
}

// Red pen: the bubble hangs on the marked word. Its buttons do not change place after a fix.
for (const demo of document.querySelectorAll('[data-demo="pen"]')) {
  const all = (s) => [...demo.querySelectorAll(s)], one = (s) => demo.querySelector(s);
  const order = [4, 6, 1, 0, 2, 3, 5], N = order.length, fixed = Array(N).fill(false); // Starts where the bubble covers no other mistake.
  const mark = (i) => one(`[data-mark="${i}"]`), pop = one("[data-pop]");
  let at = order[0];
  const place = () => {
    if (!demo.offsetWidth) return;
    const m = bring(mark(at), one(".p-paper"), demo, 0.7), w = pop.offsetWidth, h = pop.offsetHeight, mid = m.x + m.w / 2;
    const left = Math.min(m.wide - w - 16, Math.max(8, mid - w / 2)), up = m.y + m.h + 14 + h > m.tall - 12;
    pop.style.left = `${left}px`;
    pop.style.top = `${up ? m.y - 14 - h : m.y + m.h + 14}px`;
    pop.classList.toggle("is-up", up);
    pop.style.setProperty("--tip", `${Math.min(w - 24, Math.max(24, mid - left))}px`);
  };
  const draw = () => {
    order.forEach((i) => { mark(i).classList.toggle("is-fixed", fixed[i]); mark(i).classList.toggle("is-at", i === at); mark(i).setAttribute("aria-pressed", i === at); });
    all("[data-card]").forEach((c) => (c.hidden = +c.dataset.card !== at));
    const b = one("[data-fix]");
    b.textContent = fixed[at] ? "Undo" : "Apply fix";
    b.classList.toggle("is-undo", fixed[at]);
    one("[data-count]").textContent = fixed.every(Boolean) ? "All fixed" : `${order.indexOf(at) + 1} of ${N}`;
    place();
  };
  demo.addEventListener("click", (e) => {
    const d = e.target.closest("button")?.dataset;
    if (!d) return;
    if (d.mark) at = +d.mark;
    else if ("next" in d) at = order[(order.indexOf(at) + 1) % N];
    else fixed[at] = !fixed[at];
    draw();
  });
  addEventListener("variant", draw);
  addEventListener("resize", place);
  draw();
}

// Before / after: a real range input over the resume, so it works by drag, touch and arrow keys.
for (const demo of document.querySelectorAll('[data-demo="compare"]')) {
  const range = demo.querySelector("[data-range]");
  const set = () => demo.style.setProperty("--x", `${range.value}%`);
  range.addEventListener("input", set);
  set();
}
