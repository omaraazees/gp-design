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

  // Phones: one issue at a time. The sheet and the panel share their state, so turning a tablet or a phone keeps the fixes.
  const phone = matchMedia("(max-width: 767.98px)"), sheet = one("[data-steps]"), steps = [...sheet.querySelectorAll("[data-step]")], slides = [...sheet.querySelectorAll(".sh-card")], bits = sheet.querySelectorAll(".sh-segs i");
  let step = 0, started = false, busy = false;
  // Moves the resume so that the word stands in the middle. Without a word the whole width shows.
  const look = () => {
    const w = stage.clientWidth, h = stage.clientHeight, el = started && steps[step], page = pan.querySelector(".bp");
    if (!el) {
      const s = (w - 32) / 794;
      return void (pan.style.transform = `translate(16px, 16px) scale(${s})`);
    }
    const p = page.getBoundingClientRect(), m = mark(el.dataset.step).getBoundingClientRect(), s = p.width / 794; // s: the size it has now, also halfway a move
    const x = Math.min(12, Math.max(w - 806, w / 2 - (m.left + m.width / 2 - p.left) / s)), y = Math.min(16, h * 0.46 - (m.top + m.height / 2 - p.top) / s);
    pan.style.transform = `translate(${x}px, ${y}px)`;
  };
  const drawSteps = () => {
    const next = steps.findIndex((el) => !state[el.dataset.step]);
    step = next < 0 ? N : next;
    slides.forEach((el, i) => { el.classList.toggle("is-next", i > step); el.classList.toggle("is-past", i < step); });
    bits.forEach((el, i) => el.classList.toggle("is-on", i < step));
    all("[data-mark]").forEach((m) => m.classList.toggle("is-now", started && m.dataset.mark === steps[step]?.dataset.step));
    one("[data-step-name]").textContent = steps[step]?.dataset.name ?? one(".ed-name").textContent;
    one("[data-step-count]").textContent = words.step.replace("{n}", number.format(Math.min(step + 1, N))).replace("{total}", number.format(N));
  };
  const answer = async (value) => {
    if (busy) return;
    const i = steps[step].dataset.step;
    started = true;
    state[i] = value;
    mark(i).classList.add("is-now");
    if (value === "fixed") {
      // The corrected word shows first, then the resume moves on.
      busy = true;
      mark(i).classList.add("is-fixed");
      bits[step].classList.add("is-on");
      await new Promise((ok) => setTimeout(ok, 650));
      busy = false;
    }
    const focused = sheet.contains(document.activeElement);
    draw();
    place();
    if (focused) focus(slides[step].querySelector(".apply, [data-step-reset]"));
  };

  // Slides the resume under its frame until the corrected word is in view.
  const place = () => {
    if (phone.matches) return look();
    const frame = stage.getBoundingClientRect(), from = pan.getBoundingClientRect(), page = pan.querySelector(".bp").getBoundingClientRect(), m = mark(at).getBoundingClientRect();
    const x = m.left - from.left, y = m.top - from.top, w = frame.width, h = frame.height; // where the word is, whatever the pan is now
    const center = x + m.width / 2 - w / 2;
    const px = x + m.width + 20 > w ? Math.min(page.right - from.left + 20 - w, center) : x < 20 ? Math.max(page.left - from.left - 20, center) : 0;
    const py = y > h * 0.8 ? Math.min(Math.max(0, page.bottom - from.top + 28 - h), y - h * 0.4) : 0;
    pan.style.transform = `translate(${-px}px, ${-py}px)`;
  };
  const go = () => {
    pan.style.transition = keys ? "none" : "";
    place();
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
    if (!busy) drawSteps();
  };
  // The corrected word lights up once, then the resume is clean again.
  const flash = (i, nth = 0) => {
    const tint = getComputedStyle(demo).getPropertyValue("--banner-success-border");
    if (!keys && !calm.matches) {
      // A highlighter that passes over the word and leaves on the other side. With "Apply all" the marks follow each other down the page.
      const base = { backgroundImage: `linear-gradient(${tint}, ${tint})`, backgroundRepeat: "no-repeat", color: "black" }, [start, end] = getComputedStyle(demo).direction === "rtl" ? ["100% 0", "0 0"] : ["0 0", "100% 0"];
      mark(i).animate([
        { ...base, backgroundPosition: start, backgroundSize: "0 100%", offset: 0, easing: inOut },
        { ...base, backgroundPosition: start, backgroundSize: "100% 100%", offset: 0.28, easing: "step-end" },
        { ...base, backgroundPosition: end, backgroundSize: "100% 100%", offset: 0.75, easing: inOut },
        { ...base, backgroundPosition: end, backgroundSize: "0 100%", offset: 1 },
      ], { id: "flash", duration: 1700, delay: 90 * nth ** 0.75 });
      if (!nth) mark(i).querySelector(".now").animate([{ opacity: 0, filter: "blur(3px)" }, {}], { duration: 250, easing: "ease" });
    }
    else mark(i).animate([{ backgroundColor: tint, color: "black", offset: 0 }, { backgroundColor: tint, color: "black", offset: 0.6 }, { backgroundColor: "transparent" }], { duration: 1600, easing: "ease" });
  };
  const quiet = () => all("[data-mark]").forEach((m) => m.getAnimations().filter((a) => a.id === "flash").forEach((a) => a.cancel()));
  const focus = (el) => el.focus({ preventScroll: true });
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const out = "cubic-bezier(0.23, 1, 0.32, 1)", inOut = "cubic-bezier(0.77, 0, 0.175, 1)";
  // Changes the list, then lets every row slide from where it was to its new place. It starts from the place on screen, so a fast second click does not jump.
  // With a key the result is simply there. With reduced motion nothing moves, but the fades stay.
  let keys = false;
  const ghost = (c, r) => {
    const list = one("[data-list]"), box = list.getBoundingClientRect(), old = c.cloneNode(true);
    [old, ...old.querySelectorAll("*")].forEach((el) => Object.keys(el.dataset).forEach((k) => delete el.dataset[k]));
    old.classList.add("ed-ghost");
    old.inert = true;
    old.ariaHidden = "true";
    Object.assign(old.style, { top: `${r.top - box.top + list.scrollTop}px`, left: `${r.left - box.left}px`, width: `${r.width}px`, height: `${r.height}px` });
    return () => { list.prepend(old); old.animate([{ opacity: 1 }, calm.matches ? { opacity: 0 } : { opacity: 0, filter: "blur(2px)" }], { duration: 120, easing: "ease" }).finished.finally(() => old.remove()); };
  };
  const slide = (change, leaving = []) => {
    if (keys) return change();
    const ready = one("[data-ready]"), wasReady = !ready.hidden;
    const ghosts = leaving.map((i) => cardOf(i)).filter((c) => !c.hidden).map((c) => ghost(c, c.getBoundingClientRect()));
    const rows = all(".ed-sec, [data-card]"), was = new Map(rows.map((el) => [el, el.getBoundingClientRect()])), folded = new Set(cards.filter((c) => c.classList.contains("is-fixed")));
    change();
    ghosts.forEach((show) => show());
    if (!calm.matches) move(rows, was);
    if (!ready.hidden && !wasReady) {
      ready.animate([calm.matches ? { opacity: 0 } : { opacity: 0, translate: "0 -16px", scale: 0.97 }, {}], { duration: 350, easing: out });
      if (!calm.matches) check(ready, 150);
    }
    cards.forEach((c) => {
      const fixed = c.classList.contains("is-fixed");
      if (c.hidden || fixed === folded.has(c)) return;
      c.querySelector(fixed ? ".ed-done" : ".ed-open").animate([{ opacity: 0 }, {}], { duration: 200, delay: fixed ? 70 : 0, fill: "backwards", easing: "ease" }); // after the old text has mostly gone
      if (fixed && !calm.matches) check(c, 70);
    });
  };
  // The circle grows and the check is written in it.
  const check = (el, delay) => {
    const state = el.querySelector(".ed-state");
    state.animate([{ scale: 0.6 }, { scale: 1 }], { duration: 350, delay, fill: "backwards", easing: out });
    state.firstElementChild.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], { duration: 300, delay: delay + 80, fill: "backwards", easing: inOut });
  };
  const move = (rows, was) => {
    rows.forEach((el) => el.getAnimations().filter((a) => a.id === "slide").forEach((a) => a.cancel()));
    const now = rows.map((el) => el.getBoundingClientRect());
    rows.forEach((el, i) => {
      if (!now[i].height) return;
      const dy = was.get(el).top - now[i].top;
      if (!was.get(el).height) el.animate([{ opacity: 0 }, {}], { id: "slide", duration: 200, easing: "ease" });
      else if (Math.abs(dy) > 1) el.animate([{ translate: `0 ${dy}px` }, { translate: "0 0" }], { id: "slide", duration: 280, easing: out });
    });
  };
  const fix = (i) => { at = i; slide(() => { state[i] = "fixed"; draw(); }, [i]); go(); flash(i); };
  demo.addEventListener("click", (e) => {
    const d = e.target.closest("button")?.dataset;
    if (!d) return;
    if ("stepFix" in d) return void answer("fixed");
    if ("stepSkip" in d) return void answer("dismissed");
    if ("stepReset" in d) { for (const k in state) delete state[k]; draw(); place(); return focus(slides[0].querySelector(".apply")); }
    keys = e.detail === 0; // a click made with Enter or Space
    if (d.fix) { fix(d.fix); focus(cardOf(at).querySelector("[data-undo]")); }
    else if (d.undo) { at = d.undo; quiet(); slide(() => { delete state[at]; draw(); }); go(); focus(cardOf(at).querySelector("[data-fix]")); }
    else if (d.dismiss) { slide(() => { state[d.dismiss] = "dismissed"; draw(); }, [d.dismiss]); focus(one("[data-list]")); }
    else if ("all" in d) {
      const left = cards.map((c) => c.dataset.card).filter((i) => !state[i]);
      at = cards[0].dataset.card;
      slide(() => { left.forEach((i) => (state[i] = "fixed")); type = ""; draw(); }, left);
      go(); left.forEach((i, n) => flash(i, n)); one("[data-list]").scrollTop = 0; focus(one("[data-reset]"));
    }
    else if ("reset" in d) { quiet(); slide(() => { for (const k in state) delete state[k]; draw(); }); one("[data-list]").scrollTop = 0; focus(one("[data-all]")); }
    else if ("filter" in d) { slide(() => { type = d.filter; draw(); }); one("[data-list]").scrollTop = 0; }
  });
  // No move on load, on resize or when the layout changes.
  const still = () => { pan.style.transition = "none"; pan.style.transform = phone.matches ? pan.style.transform : ""; place(); pan.offsetWidth; pan.style.transition = ""; };
  addEventListener("resize", still);
  phone.addEventListener("change", () => { started = started || step > 0; draw(); still(); });
  document.fonts.ready.then(still);
  draw();
  // The whole resume first, then the first mistake.
  new IntersectionObserver(([e], self) => {
    if (!e.isIntersecting) return;
    self.disconnect();
    setTimeout(() => { if (started) return; started = true; drawSteps(); if (phone.matches) look(); }, calm.matches ? 0 : 700);
  }, { threshold: 0.6 }).observe(stage);

  // The first fix plays by itself, once, to show what the panel does. Any click, key or scroll in the demo comes first and stops it.
  if (!calm.matches) {
    const stop = new AbortController();
    ["pointerdown", "keydown", "wheel", "touchstart", "focusin"].forEach((e) => demo.addEventListener(e, () => stop.abort(), { signal: stop.signal, passive: true }));
    const button = one(phone.matches ? "[data-step-fix]" : "[data-fix]"), wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
    const shown = () => document.hidden && new Promise((ok) => document.addEventListener("visibilitychange", ok, { once: true }));
    const seen = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      await wait(phone.matches ? 2400 : 1400);
      await shown();
      if (stop.signal.aborted) return;
      button.classList.add("is-pressed");
      await wait(180);
      button.classList.remove("is-pressed");
      if (stop.signal.aborted) return;
      const spoken = [one("[data-count]"), one(".sh-head")];
      spoken.forEach((el) => el.setAttribute("aria-live", "off")); // not an action of the visitor, so it is not read out
      if (button.dataset.fix) fix(button.dataset.fix);
      else answer("fixed");
      await wait(1200);
      spoken.forEach((el) => el.setAttribute("aria-live", "polite"));
    }, { threshold: 0.9 });
    seen.observe(button);
  }
}

// The examples show an enlarged part of the resume. The CSS offsets fit the English text. Where another text moves the word out of view, this brings it back.
const crops = () => document.querySelectorAll("[data-crop]").forEach((crop) => {
  const page = crop.querySelector(".bp"), zoom = +getComputedStyle(page).zoom || 1;
  page.style.translate = "";
  crop.parentElement.classList.add("is-measuring");
  const c = crop.getBoundingClientRect(), n = crop.parentElement.querySelector("[data-note]").getBoundingClientRect(), m = crop.querySelector(".mk").getBoundingClientRect(), p = page.getBoundingClientRect();
  crop.parentElement.classList.remove("is-measuring");
  page.style.transformOrigin = `${((m.left + m.right) / 2 - p.left) / p.width * 100}% ${((m.top + m.bottom) / 2 - p.top) / p.height * 100}%`; // the view moves in on the word
  if (m.left >= c.left + 16 && m.right <= c.right - 16 && m.top >= c.top + 16 && m.bottom <= n.top - 16) return;
  const x = Math.max(c.right - p.right, Math.min(c.left - p.left, (c.left + c.right) / 2 - (m.left + m.right) / 2));
  const y = Math.min(c.top - p.top, (c.top + n.top) / 2 - (m.top + m.bottom) / 2);
  page.style.translate = `${x / zoom}px ${y / zoom}px`;
});
// The same for the resume in the comparison. The word stays in the upper half, above the note.
const compared = () => document.querySelectorAll(".c-cv").forEach((frame) => {
  const page = frame.querySelector(".bp"), zoom = +getComputedStyle(page).zoom || 1;
  page.style.translate = "";
  const c = frame.getBoundingClientRect(), m = frame.querySelector(".c-word").getBoundingClientRect(), p = page.getBoundingClientRect();
  const side = m.left < c.left + 24 || m.right > c.right - 24, y = m.top < c.top + 48 || m.bottom > c.top + c.height / 2 ? c.top + 110 - m.top : 0;
  if (!side && !y) return;
  const x = side ? Math.max(c.right - p.right, Math.min(c.left - p.left, (c.left + c.right) / 2 - (m.left + m.right) / 2)) : 0;
  page.style.translate = `${x / zoom}px ${y / zoom}px`;
});
const fit = () => { crops(); compared(); };
addEventListener("resize", fit);
document.fonts.ready.then(fit);
