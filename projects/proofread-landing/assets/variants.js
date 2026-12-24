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

// Editor and Red pen: apply, undo and step through the same seven issues. Nothing changes place after a fix.
for (const demo of document.querySelectorAll('[data-demo="editor"], [data-demo="pen"]')) {
  const all = (s) => [...demo.querySelectorAll(s)], one = (s) => demo.querySelector(s);
  const pen = demo.dataset.demo === "pen", N = 7;
  const marks = all("[data-mark]").sort((a, b) => a.dataset.mark - b.dataset.mark), cards = all("[data-card]"), fixed = Array(N).fill(false);
  const order = pen ? [4, 6, 1, 0, 2, 3, 5] : [0, 1, 2, 3, 4, 5, 6]; // Red pen starts where the bubble covers no other mistake.
  let at = order[0], type = "";
  const list = () => pen ? order : cards.map((_, i) => i).filter((i) => !type || cards[i].dataset.type === type);

  // Slides the page under a fixed frame until the current mistake is in view, then hangs the bubble on it.
  const pan = pen ? one(".p-paper") : one("[data-pan]"), stage = pen ? demo : one(".e-stage");
  const place = () => {
    const frame = stage.getBoundingClientRect(), box = pan.getBoundingClientRect(), m = marks[at].getBoundingClientRect();
    if (!frame.width) return;
    const page = pan.querySelector(".bp").getBoundingClientRect(), wide = Math.min(frame.right, innerWidth) - frame.left;
    const x = m.left - box.left, y = m.top - box.top; // where the mistake is on the page, whatever the pan is now
    const end = page.right - box.left + 20, tall = page.bottom - box.top + 28;
    const px = x + m.width + 20 > wide ? Math.min(end - wide, x + m.width / 2 - wide / 2) : 0;
    const py = pen ? (y > frame.height * 0.7 ? y - frame.height * 0.6 : 0) : Math.min(Math.max(0, tall - frame.height), Math.max(0, y - frame.height * 0.38));
    pan.style.transform = `translate(${-px}px, ${-py}px)`;
    if (!pen) return;
    const pop = one("[data-pop]"), w = pop.offsetWidth, h = pop.offsetHeight, mid = x - px + m.width / 2, top = y - py;
    const left = Math.min(wide - w - 16, Math.max(8, mid - w / 2)), up = top + m.height + 14 + h > frame.height - 12;
    pop.style.left = `${left}px`;
    pop.style.top = `${up ? top - 14 - h : top + m.height + 14}px`;
    pop.classList.toggle("is-up", up);
    pop.style.setProperty("--tip", `${Math.min(w - 24, Math.max(24, mid - left))}px`);
  };

  const draw = () => {
    const left = fixed.filter((x) => !x).length;
    marks.forEach((m, i) => { m.classList.toggle("is-fixed", fixed[i]); m.classList.toggle("is-at", i === at); m.setAttribute("aria-pressed", i === at); });
    cards.forEach((card, i) => {
      card.classList.toggle("is-at", i === at);
      card.classList.toggle("is-fixed", fixed[i]);
      if (pen) return void (card.hidden = i !== at);
      card.hidden = !!type && card.dataset.type !== type;
      card.querySelector("[data-go]").setAttribute("aria-expanded", i === at);
      const b = card.querySelector("[data-fix]");
      b.textContent = fixed[i] ? "Undo" : "Apply fix";
      b.classList.toggle("is-undo", fixed[i]);
    });
    if (pen) {
      const b = one("[data-fix]");
      b.textContent = fixed[at] ? "Undo" : "Apply fix";
      b.classList.toggle("is-undo", fixed[at]);
      one("[data-count]").textContent = left ? `${order.indexOf(at) + 1} of ${N}` : "All fixed";
    } else {
      one("[data-count]").textContent = left === N ? `${N} issues found` : left ? `${left} of ${N} left` : `All ${N} fixed`;
      const b = one("[data-all]");
      b.textContent = left ? `Apply all ${left} fixes`.replace("all 1 fixes", "the last fix") : "Undo all";
      b.classList.toggle("is-undo", !left);
      all("[data-filter]").forEach((f) => f.setAttribute("aria-pressed", f.dataset.filter === type));
    }
    place();
  };
  const go = (i) => {
    at = i;
    draw();
    if (!pen) { const box = one("[data-list]"), top = cards[at].offsetTop - box.offsetTop; if (top < box.scrollTop || top + cards[at].offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top - 8; }
  };
  const next = () => { const l = list(); go(l[(l.indexOf(at) + 1) % l.length]); };

  demo.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.mark) { if (type && cards[+d.mark].dataset.type !== type) type = ""; go(+d.mark); }
    else if (d.go) go(+d.go);
    else if ("next" in d) next();
    else if ("fix" in d) { const i = pen ? at : +d.fix; fixed[i] = !fixed[i]; draw(); }
    else if ("all" in d) { const on = fixed.some((x) => !x); fixed.fill(on); draw(); }
    else if ("filter" in d) { type = d.filter; go(list()[0]); }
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
