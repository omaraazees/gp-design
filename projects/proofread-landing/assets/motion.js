// Motion of the sections below the hero. Each part plays once, when it comes into view. The examples of mistakes and the steps play again each time they come back on screen, and a step also when you point at it. Nothing loops.
// Everything is visible without this file. Only parts that are still below the screen wait for their turn, and never with reduced motion.
// Coming back with the browser button does not play it again.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !document.documentElement.classList.contains("is-back")) {
  // The part, its items, and the first gap between them in ms.
  const PLAY = [[".pr-steps ol", "li", 140], [".pr-answer dl", ":scope > div", 110], [".pr-vs table", "tbody tr", 130], [".pr-yours ul", "li", 110], [".pr-faq > div", "details", 70], [".pr-band", ".mk", 110]];
  const below = (el) => el.getBoundingClientRect().top >= innerHeight;
  const delays = (el, items, gap) => el.querySelectorAll(items).forEach((x, i) => x.style.setProperty("--at", `${Math.round(gap * i ** 0.75)}ms`));
  const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting, intersectionRatio, boundingClientRect }) => {
    if (!isIntersecting && target.matches(".pr-steps ol")) return rewind(target);
    if (intersectionRatio < 0.3 && boundingClientRect.top > 0) return; // passed by a jump to the end of the page: show it too
    target.classList.remove("is-waiting");
    if (!target.matches(".pr-steps ol")) seen.unobserve(target);
  }), { threshold: [0, 0.3] });
  for (const [part, items, gap] of PLAY) document.querySelectorAll(part).forEach((el) => {
    delays(el, items, gap);
    if (!below(el) && !el.matches(".pr-steps ol")) return;
    if (below(el)) el.classList.add("is-waiting");
    seen.observe(el);
  });

  // The steps go back to their start when all of them are off screen.
  const steps = document.querySelector(".pr-steps ol");
  function rewind(ol) {
    ol.querySelectorAll("li").forEach((li) => li.classList.remove("is-again"));
    delays(ol, "li", 140);
    ol.classList.add("is-waiting");
  }
  // Pointing at a step plays its own action again, once the last run is over.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) steps.querySelectorAll("li").forEach((li) => li.addEventListener("pointerenter", () => {
    if (steps.classList.contains("is-waiting") || li.getAnimations({ subtree: true }).length) return;
    li.style.setProperty("--at", "0ms");
    li.classList.add("is-again", "is-waiting");
    li.offsetWidth; // the start has to be drawn before the way back to the end
    li.classList.remove("is-waiting");
  }));

  // An example starts when most of it is on screen, and goes back to its start only when all of it is off screen.
  const frames = document.querySelectorAll(".ed-frame"), timers = new Map();
  const again = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting, intersectionRatio, intersectionRect }) => {
    const word = target.querySelector(".mk");
    if (!isIntersecting) {
      clearTimeout(timers.get(target));
      timers.delete(target);
      word.classList.remove("is-fixed");
      target.classList.add("is-waiting");
    } else if (!timers.has(target) && (intersectionRatio >= 0.6 || intersectionRect.height > innerHeight * 0.6)) {
      target.classList.remove("is-waiting");
      timers.set(target, setTimeout(() => word.classList.add("is-fixed"), 2400)); // then the resume takes the correction
    }
  }), { threshold: [0, 0.3, 0.6] });
  frames.forEach((el) => again.observe(el));

  // Paper and keyboard users get everything at once.
  const all = () => document.querySelectorAll(".is-waiting").forEach((el) => el.classList.remove("is-waiting"));
  addEventListener("beforeprint", all);
  addEventListener("focusin", (e) => e.target.closest(".is-waiting")?.classList.remove("is-waiting"));
}

// Phones: the bar with the main button shows while neither the hero buttons nor the closing ones are on screen, and not above the hero.
const sticky = document.querySelector("[data-sticky]"), pairs = [...document.querySelectorAll(".pr-ctas")];
if (sticky && pairs.length) {
  const visible = new Set();
  const bar = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => visible[isIntersecting ? "add" : "delete"](target));
    sticky.classList.toggle("is-on", !visible.size && pairs[0].getBoundingClientRect().bottom < 0);
  });
  pairs.forEach((el) => bar.observe(el));
}
