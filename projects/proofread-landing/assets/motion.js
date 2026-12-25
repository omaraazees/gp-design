// Motion of the sections below the hero. Each part plays once, when it comes into view. The examples of mistakes, the steps and the comparison play again each time they come back on screen, the last two also when you point at them. Nothing loops.
// Everything is visible without this file. Only parts that are still below the screen wait for their turn, and never with reduced motion.
// Coming back with the browser button does not play it again.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !document.documentElement.classList.contains("is-back")) {
  // The part, its items, and the first gap between them in ms.
  const PLAY = [[".pr-steps ol", "li", 140], [".pr-answer dl", ":scope > div", 110], [".c-shot", null], [".y-page", "mark", 90], [".pr-faq > div", "details", 70], [".pr-band", ".mk", 110]];
  const below = (el) => el.getBoundingClientRect().top >= innerHeight;
  const AGAIN = ".pr-steps ol, .c-shot";
  const delays = (el, items, gap) => items && el.querySelectorAll(items).forEach((x, i) => x.style.setProperty("--at", `${Math.round(gap * i ** 0.75)}ms`));
  const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting, intersectionRatio, boundingClientRect }) => {
    if (!isIntersecting && target.matches(AGAIN)) return rewind(target);
    if (intersectionRatio < (target.matches(".c-shot") ? 0.6 : 0.3) && boundingClientRect.top > 0) return; // passed by a jump to the end of the page: show it too
    target.classList.remove("is-waiting");
    if (!target.matches(AGAIN)) seen.unobserve(target);
  }), { threshold: [0, 0.3, 0.6] });
  for (const [part, items, gap] of PLAY) document.querySelectorAll(part).forEach((el) => {
    delays(el, items, gap);
    if (!below(el) && !el.matches(AGAIN)) return;
    if (below(el)) el.classList.add("is-waiting");
    seen.observe(el);
  });

  // Back to the start, once all of it is off screen.
  const tools = [...document.querySelectorAll(".c-shot")], steps = document.querySelector(".pr-steps ol");
  const line = () => tools.forEach((el, i) => el.style.setProperty("--at", `${Math.round(110 * i ** 0.75)}ms`));
  function rewind(el) {
    [el, ...el.children].forEach((x) => x.classList.remove("is-again"));
    if (el === steps) delays(el, "li", 140); else line();
    el.classList.add("is-waiting");
  }
  line();
  // Pointing at a card plays its own action again, once the last run is over.
  const replay = (card, el) => card.addEventListener("pointerenter", () => {
    if (el.closest(".is-waiting") || el.getAnimations({ subtree: true }).length) return;
    el.style.setProperty("--at", "0ms");
    el.classList.add("is-again", "is-waiting");
    el.offsetWidth; // the start has to be drawn before the way back to the end
    el.classList.remove("is-waiting");
  });
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    steps.querySelectorAll("li").forEach((li) => replay(li, li));
    tools.forEach((el) => replay(el.closest("li"), el));
  }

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
