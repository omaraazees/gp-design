// The four brand pages. Marks a mistake in the picture of a resume and wipes the correction over it when it comes into view, again each time it comes back. Nothing loops.
// Everything can be read without this file. With reduced motion the corrections appear without moving.
const OUT = "cubic-bezier(0.23, 1, 0.32, 1)", INOUT = "cubic-bezier(0.77, 0, 0.175, 1)";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, back = document.documentElement.classList.contains("is-back");
const $ = (s, root = document) => root.querySelector(s), $$ = (s, root = document) => [...root.querySelectorAll(s)];
const move = (el, from, to, o) => el && (calm ? el.animate([{ opacity: 0 }, {}], { duration: 150 }) : el.animate([from, to], { duration: 600, easing: OUT, fill: "backwards", ...o }));

// The corrections of one part, one after the other.
const runs = new WeakMap();
function reset(root) {
  clearTimeout(runs.get(root));
  $$(".rs-fix", root).forEach((el) => { const [t, , b, l] = el.dataset.clip.split(" "); el.getAnimations().forEach((a) => a.cancel()); el.style.clipPath = `inset(${t}% ${100 - l}% ${b}% ${l}%)`; });
  $$(".is-done, .is-on, .is-fixed", root).forEach((el) => el.classList.remove("is-done", "is-on", "is-fixed"));
  count(root);
}
function correct(root, i) {
  $$(`.rs-fix[data-k="${i}"]`, root).forEach((el) => {
    const [t, r, b, l] = el.dataset.clip.split(" "), open = `inset(${t}% ${r}% ${b}% ${l}%)`, shut = el.style.clipPath;
    el.style.clipPath = open;
    if (calm) move(el); else el.animate([{ clipPath: shut }, { clipPath: open }], { duration: 450, easing: INOUT });
  });
  $$(`.rs-bad[data-k="${i}"]`, root).forEach((el) => el.classList.add("is-done"));
  $$(`.rs-good[data-k="${i}"]`, root).forEach((el) => el.classList.add("is-on"));
  $$(`[data-card="${i}"]`, root).forEach((el) => el.classList.add("is-fixed"));
  count(root);
}
// Dream Resume hero: a list of corrections to approve. It says how many are left, and phones show the next one only.
function count(root) {
  const list = $("[data-approve]", root);
  if (!list) return;
  const rows = $$("[data-card]", list), left = rows.filter((el) => !el.matches(".is-fixed")), now = left[0] ?? rows.at(-1);
  $("[aria-live]", list).textContent = left.length ? list.dataset.left.replace("{n}", left.length) : list.dataset.done;
  rows.forEach((el) => el.classList.toggle("is-now", el === now));
}
$$("[data-approve]").forEach((list) => list.addEventListener("click", ({ target }) => {
  const row = target.closest("button")?.closest("[data-card]"), root = list.closest("[data-proof]");
  if (!row || row.matches(".is-fixed")) return;
  clearTimeout(runs.get(root));
  correct(root, row.dataset.card);
}));
function play(root, wait = 900, gap = 650) {
  const all = [...new Set($$("[data-k]", root).map((el) => el.dataset.k))];
  if ($("[data-approve]", root)) all.length = 1; // the visitor approves the rest
  const next = () => { if (!all.length) return; correct(root, all.shift()); runs.set(root, setTimeout(next, gap)); };
  runs.set(root, setTimeout(next, wait));
}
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
// The phone of the CV Lite hero: two of the three cards are corrected.
const phone = $(".lp-s");
if (phone) $$(".lp-c", phone).slice(0, 2).forEach((el, i) => setTimeout(() => { el.classList.add("is-fixed"); $(".lp-bar i", phone).style.transform = `scaleX(${(i + 1) / 3})`; $("header span", phone).textContent = phone.dataset.left.replace("{n}", 2 - i); }, calm ? 0 : 1300 + i * 900));

// Buttons that choose one of a set: [data-pick] holds the number, the group keeps it in data-now for the style sheet.
$$("[data-set]").forEach((set) => {
  const buttons = $$("[data-pick]", set), pick = (b) => { set.dataset.now = b.dataset.pick; buttons.forEach((x) => x.setAttribute("aria-pressed", x === b)); };
  buttons.forEach((b) => {
    b.addEventListener("click", () => pick(b));
    if (set.dataset.set === "hover") b.addEventListener("pointermove", (e) => e.pointerType === "mouse" && (e.movementX || e.movementY) && b.ariaPressed !== "true" && pick(b)); // not when the page scrolls under a still mouse
  });
});

// CV Lite: a pile of corrections to try.
const deck = $("[data-deck]");
if (deck) {
  const cards = $$("[data-deck-card]", deck), count = $("[data-deck-count]", deck); let at = 0;
  const show = () => { cards.forEach((el, i) => { el.dataset.at = i < at ? "gone" : Math.min(i - at, 3); el.inert = i !== at; }); count.textContent = at < cards.length - 1 ? count.dataset.text.replace("{n}", at + 1) : count.dataset.end; };
  deck.addEventListener("click", ({ target }) => {
    const b = target.closest("button"); if (!b) return;
    const card = cards[at], again = b.matches("[data-again]");
    if (again) { at = 0; cards.forEach((el) => el.classList.remove("is-applied")); show(); return; }
    if (card.matches(".is-applied")) return;
    card.classList.toggle("is-applied", b.matches("[data-yes]"));
    const go = () => { if (cards[at] !== card) return; at++; show(); cards[at].querySelector("button").focus({ preventScroll: true }); };
    if (b.matches("[data-yes]")) setTimeout(go, 700); else go();
  });
  deck.classList.add("is-live");
  show();
}
// CV Lite: how many boxes are ticked.
const tally = $("[data-tally]");
if (tally) { const boxes = $$("input", tally), bar = $("[data-tally-bar]", tally), text = $("[data-tally-text]", tally); const set = () => { const n = boxes.filter((x) => x.checked).length; bar.style.transform = `scaleX(${n / boxes.length})`; text.textContent = text.dataset.text.replace("{n}", n); }; tally.addEventListener("change", set); set(); }
// CV Elevator: the CV stays in place and follows the step that is being read.
const track = $("[data-track]");
if (track) {
  const steps = $$("[data-at]", track);
  const read = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    const n = +target.dataset.at;
    if (track.dataset.now === String(n)) return;
    track.dataset.now = n;
    clearTimeout(runs.get(track));
    if (n < 2) reset(track); else if (!$(".is-on", track)) play(track, 150, 350);
  }), { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((el) => read.observe(el));
}

// Phones: the bar with the main button shows while neither the hero buttons nor the closing ones are on screen, and not above the hero.
const sticky = $("[data-sticky]"), pairs = $$(".pr-ctas"), visible = new Set();
const bar = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => visible[isIntersecting ? "add" : "delete"](target));
  sticky.classList.toggle("is-on", !visible.size && pairs[0].getBoundingClientRect().bottom < 0);
});
pairs.forEach((el) => bar.observe(el));
