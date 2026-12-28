// The four brand pages. Marks a mistake in the picture of a resume and wipes the correction over it when it comes into view, again each time it comes back. Only parts with data-loop loop.
// Everything can be read without this file. With reduced motion the corrections appear without moving.
const OUT = "cubic-bezier(0.23, 1, 0.32, 1)", INOUT = "cubic-bezier(0.77, 0, 0.175, 1)";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, back = document.documentElement.classList.contains("is-back");
const $ = (s, root = document) => root.querySelector(s), $$ = (s, root = document) => [...root.querySelectorAll(s)];
const move = (el, from, to, o) => el && (calm ? el.animate([{ opacity: 0 }, {}], { duration: 150 }) : el.animate([from, to], { duration: 600, easing: OUT, fill: "backwards", ...o }));

// The corrections of one part, one after the other.
const runs = new WeakMap(), steppers = new WeakMap();
function reset(root, soft) {
  clearTimeout(runs.get(root));
  steppers.get(root)?.clear();
  $$(".rs-fix", root).forEach((el) => { const [t, , b, l] = el.dataset.clip.split(" "), from = getComputedStyle(el).clipPath; el.getAnimations().forEach((a) => a.cancel()); el.style.clipPath = `inset(${t}% ${100 - l}% ${b}% ${l}%)`; if (soft) el.animate([{ clipPath: from }, { clipPath: el.style.clipPath }], { duration: 300, easing: OUT }); });
  $$(".is-done, .is-on, .is-fixed", root).forEach((el) => el.classList.remove("is-done", "is-on", "is-fixed"));
  count(root);
}
function correct(root, i, on = true) {
  $$(`.rs-fix[data-k="${i}"]`, root).forEach((el) => {
    const [t, r, b, l] = el.dataset.clip.split(" "), to = `inset(${t}% ${on ? r : 100 - l}% ${b}% ${l}%)`, from = getComputedStyle(el).clipPath; // from where it is now, also halfway
    el.getAnimations().forEach((a) => a.cancel());
    el.style.clipPath = to;
    if (calm) move(el); else el.animate([{ clipPath: from }, { clipPath: to }], { duration: on ? 450 : 300, easing: INOUT });
  });
  $$(`.rs-bad[data-k="${i}"]`, root).forEach((el) => el.classList.toggle("is-done", on));
  $$(`.rs-good[data-k="${i}"]`, root).forEach((el) => el.classList.toggle("is-on", on));
  $$(`[data-card="${i}"]`, root).forEach((el) => el.classList.toggle("is-fixed", on));
  count(root, 500);
}
// Dream Resume hero: a list of corrections to approve, or to take back. It says how many are left. Phones show the next one only, after the tick of the last one was seen.
let swap = 0;
function count(root, wait = 0) {
  const list = $("[data-approve]", root);
  if (!list) return;
  const rows = $$("[data-card]", list), left = rows.filter((el) => !el.matches(".is-fixed")), now = left[0] ?? rows.at(-1);
  $("[aria-live]", list).textContent = left.length ? list.dataset.left.replace("{n}", left.length) : list.dataset.done;
  list.classList.toggle("is-all", !left.length);
  rows.forEach((el) => $("button", el).setAttribute("aria-pressed", el.matches(".is-fixed")));
  clearTimeout(swap);
  const show = () => { const had = list.contains(document.activeElement); rows.forEach((el) => el.classList.toggle("is-now", el === now)); if (had && !document.activeElement.checkVisibility()) $("button", now).focus({ preventScroll: true }); };
  if (wait) swap = setTimeout(show, wait); else show();
}
$$("[data-approve]").forEach((list) => list.addEventListener("click", ({ target }) => {
  const row = target.closest("button")?.closest("[data-card]"), root = list.closest("[data-proof]");
  if (!row) return;
  clearTimeout(runs.get(root));
  correct(root, row.dataset.card, !row.matches(".is-fixed"));
}));
// A row under the mouse or with the focus shows its place on the resume.
$$("[data-approve]").forEach((list) => {
  const root = list.closest("[data-proof]"), look = (row) => $$(".rs-bad, .rs-good", root).forEach((el) => el.classList.toggle("is-look", el.dataset.k === row?.dataset.card));
  list.addEventListener("pointerover", (e) => e.pointerType === "mouse" && look(e.target.closest("[data-card]")));
  list.addEventListener("pointerleave", () => look());
  list.addEventListener("focusin", ({ target }) => target.matches(":focus-visible") && look(target.closest("[data-card]")));
  list.addEventListener("focusout", () => look());
});
function play(root, wait = 900, gap = 650) {
  if (steppers.has(root)) { steppers.get(root).play(wait); return; }
  const all = [...new Set($$("[data-k]", root).map((el) => el.dataset.k))];
  if ($("[data-approve]", root)) all.length = 1; // the visitor approves the rest
  const next = () => { if (!all.length) return; correct(root, all.shift()); runs.set(root, setTimeout(next, gap)); };
  runs.set(root, setTimeout(next, wait));
}
// Hero of CV Lite, CV Elevator and Elegant CV: one card that goes through the mistakes. It shows each one, then corrects it. The run waits while the mouse or the focus is on the card and in a hidden tab, then goes on from there. The button does the same by hand and ends the run.
$$("[data-steps-through]").forEach((card) => {
  const root = card.closest("[data-proof]"), list = JSON.parse(card.dataset.stepsThrough), t = card.dataset, part = (name) => $(`[data-${name}]`, card), button = part("go");
  let now = 0, queue = [], timer = 0, due = 0; const done = new Set(), holds = new Set();
  const run = () => { if (timer || holds.size || !queue.length) return; due = performance.now() + queue[0][0]; timer = setTimeout(() => { timer = 0; queue.shift()[1](); run(); }, queue[0][0]); };
  const hold = (why, on) => { if (!on) { holds.delete(why); run(); return; } holds.add(why); if (timer) { clearTimeout(timer); timer = 0; queue[0][0] = Math.max(300, due - performance.now()); } };
  const stop = () => { clearTimeout(timer); timer = 0; queue = []; };
  const word = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
  const draw = (from) => {
    const [kind, [before, was, is, after], rule] = list[now], ok = done.has(now), all = done.size === list.length, text = part("line");
    part("kind").textContent = kind; part("rule").textContent = rule;
    text.replaceChildren(before, word(ok ? "b" : "s", ok ? is : was), after);
    part("count").textContent = t.count.replace("{n}", done.size);
    $$(".k-dots i", card).forEach((el, i) => el.classList.toggle("is-full", i < done.size));
    card.classList.toggle("is-open", !ok && !calm); // the tick of the icon is drawn with each correction
    button.classList.toggle("is-ok", ok); button.textContent = !ok ? t.apply : all ? t.again : t.next;
    if (from === 0) move($("b", text), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }, { duration: 350, easing: INOUT });
    else if (from) move(text, { opacity: 0, transform: `translateY(${from}px)` }, {}, { duration: 250 });
  };
  const fix = () => { done.add(now); correct(root, now); draw(0); }, show = (i) => { now = i; draw(8); };
  const press = () => { if (!calm) button.animate([{ scale: 0.97 }, {}], { duration: 250, easing: OUT }); fix(); }; // the run presses the button too
  const clear = () => { stop(); done.clear(); now = 0; draw(); };
  steppers.set(root, { clear, play(wait) { clear(); queue = list.flatMap((_, i) => (i ? [[1100, () => show(i)], [1200, press]] : [[wait + 1500, press]])); run(); } });
  card.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && hold("mouse", true));
  card.addEventListener("pointerleave", () => hold("mouse", false));
  card.addEventListener("focusin", ({ target }) => target.matches(":focus-visible") && hold("focus", true));
  card.addEventListener("focusout", () => hold("focus", false));
  document.addEventListener("visibilitychange", () => hold("tab", document.hidden));
  button.addEventListener("click", () => {
    stop(); part("line").setAttribute("aria-live", "polite"); // not while it runs by itself
    if (!done.has(now)) fix(); else if (done.size === list.length) reset(root, true); else show(list.findIndex((_, i) => !done.has(i)));
  });
});
const seen = new Set();
const proofs = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting, intersectionRatio, intersectionRect }) => {
  if (!isIntersecting) { if (seen.delete(target)) reset(target); } else if (!seen.has(target) && (intersectionRatio >= 0.55 || intersectionRect.height > innerHeight * 0.55)) { seen.add(target); play(target, target.matches(".hx") ? 1200 : 700 + (+target.dataset.wait || 0)); }
}), { threshold: [0, 0.3, 0.55, 0.8] });
$$("[data-proof]").forEach((el) => proofs.observe(el));

// Small scenes drawn by the style sheet: .is-wait is their start, it goes when most of the scene is in view and comes back off screen.
if (!calm) {
  const scenes = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
    if (!isIntersecting) target.classList.add("is-wait"); else if (intersectionRatio >= 0.6) target.classList.remove("is-wait");
  }), { threshold: [0, 0.6] });
  $$("[data-play]").forEach((el) => scenes.observe(el));
}

// Loops: the parts with data-loop that are in view play again, one at a time across the page, with a rest in between. data-loop is the time until the next one.
// They stop off screen, in a hidden tab, and with the pause button. A run that has started always ends with the corrected text.
const loops = calm ? [] : $$("[data-loop]");
if (loops.length) {
  const inView = new Set(), buttons = $$("[data-pause]"); let last = -1, timer = 0, paused = false;
  const again = (el) => {
    if (el.matches("[data-proof]")) { reset(el, true); play(el, 900); return; }
    el.classList.add("is-wait");
    setTimeout(() => { const r = el.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) el.classList.remove("is-wait"); }, 700);
  };
  const plan = (ms) => { if (!timer && !paused && !document.hidden && inView.size) timer = setTimeout(turn, ms); };
  const stop = () => { clearTimeout(timer); timer = 0; };
  function turn() {
    timer = 0;
    const next = loops.findIndex((el, i) => i > last && inView.has(el));
    last = next < 0 ? loops.findIndex((el) => inView.has(el)) : next;
    if (last < 0) return;
    again(loops[last]);
    plan(+loops[last].dataset.loop || 3000);
  }
  const near = new IntersectionObserver((entries) => {
    entries.forEach(({ target, intersectionRatio, intersectionRect }) => inView[intersectionRatio >= 0.6 || intersectionRect.height > innerHeight * 0.6 ? "add" : "delete"](target));
    if (inView.size) plan(4500); else stop(); // the first run belongs to the scroll
  }, { threshold: [0, 0.3, 0.6, 0.9] });
  loops.forEach((el) => near.observe(el));
  document.addEventListener("visibilitychange", () => { stop(); plan(1500); });
  buttons.forEach((b) => {
    b.hidden = false;
    b.addEventListener("click", () => {
      paused = !paused; stop(); plan(400);
      buttons.forEach((x) => { x.classList.toggle("is-off", paused); $("span", x).textContent = paused ? x.dataset.go : x.dataset.stop; });
    });
  });
}

// A photo opens once, from its lower edge.
if (!calm && !back) {
  const open = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    open.unobserve(target);
    target.animate([{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0)" }], { duration: 900, easing: INOUT });
  }), { threshold: 0.01, rootMargin: "0px 0px -8% 0px" });
  $$("[data-open]").forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) open.observe(el); });
}

// The hero: the text first, then the picture of the brand.
if (!back) {
  const hero = $(".hx"), q = (s) => $(s, hero), rise = (y) => ({ opacity: 0, transform: `translateY(${y}px)` });
  [...$(".hx-t", hero).children].forEach((el, i) => move(el, rise(12), {}, { delay: i * 60 }));
  const turn = (el) => (getComputedStyle(el).transform === "none" ? "" : getComputedStyle(el).transform);
  $$("[data-in]", hero).forEach((el, i) => { const [x, y, r = 0] = el.dataset.in.split(" "); move(el, { opacity: 0, transform: `translate(${x}, ${y}) ${turn(el)} rotate(${r}deg)` }, { opacity: 1, transform: turn(el) || "none" }, { duration: 800, delay: 80 + i * 80 }); });
  move(q(".fc"), { opacity: 0, transform: "translateY(10px) scale(0.95)" }, {}, { duration: 400, delay: 750 });
}
// How many boxes are ticked. --n moves the sky of CV Elevator and fills the comma of Elegant CV, which becomes a full stop when all are ticked.
const tally = $("[data-tally]");
if (tally) { const boxes = $$("input", tally), bar = $("[data-tally-bar]", tally), text = $("[data-tally-text]", tally); const set = () => { const n = boxes.filter((x) => x.checked).length; if (bar) bar.style.transform = `scaleX(${n / boxes.length})`; tally.classList.toggle("is-full", n === boxes.length); tally.style.setProperty("--n", n / boxes.length); text.textContent = text.dataset.text.replace("{n}", n); }; tally.addEventListener("change", set); set(); }
// CV Elevator: the camera goes down the CV with the mistake that is being read and corrects it. Scrolling back up takes the later ones back.
const track = $("[data-track]");
if (track) {
  const view = $("[data-view]", track), order = $$("[data-at]", track), fixed = (el) => $(`.rs-good[data-k="${el.dataset.at}"]`, view).matches(".is-on");
  const read = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    const n = order.indexOf(target);
    if (!isIntersecting) return;
    track.dataset.now = n;
    clearTimeout(runs.get(track));
    order.forEach((el, i) => i > n && fixed(el) && correct(view, el.dataset.at, false));
    runs.set(track, setTimeout(() => order.forEach((el, i) => i <= n && !fixed(el) && correct(view, el.dataset.at)), 1100)); // the camera arrives first
  }), { rootMargin: "-45% 0px -45% 0px" });
  order.forEach((el) => read.observe(el));
}

// Elegant CV: the width of the character that comes or goes, for the letters after it.
const letters = $$("[data-letter]"), measure = () => letters.forEach((el) => el.parentElement.style.setProperty("--w", `${el.offsetWidth / parseFloat(getComputedStyle(el).fontSize)}em`));
if (letters.length) { measure(); document.fonts.ready.then(measure); }
// Elegant CV: the last word of the headline is misspelt for a moment, then the missing letter comes in.
const missing = $("[data-missing]");
if (missing && !calm && !back) document.fonts.ready.then(() => {
  const [m, a] = $$("i", missing), o = { duration: 450, delay: 1500, fill: "backwards" };
  a.animate([{ transform: `translateX(${-m.offsetWidth}px)` }, { transform: "none" }], { ...o, easing: INOUT });
  m.animate([{ opacity: 0, transform: "translateY(-0.5em)" }, { opacity: 1, transform: "none" }], { ...o, delay: 1620, easing: OUT });
  missing.animate([{ "--sq": 1 }, { "--sq": 1, offset: 0.9 }, { "--sq": 0 }], { duration: 1600 });
});

// Phones: the bar with the main button shows while neither the hero buttons nor the closing ones are on screen, and not above the hero.
const sticky = $("[data-sticky]"), pairs = $$(".pr-ctas"), visible = new Set();
const bar = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => visible[isIntersecting ? "add" : "delete"](target));
  sticky.classList.toggle("is-on", !visible.size && pairs[0].getBoundingClientRect().bottom < 0);
});
pairs.forEach((el) => bar.observe(el));
