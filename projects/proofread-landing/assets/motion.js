// Motion of the sections below the hero. Each part plays once, when it comes into view: the mistake is marked, then the correction appears.
// Everything is visible without this file. Only parts that are still below the screen wait for their turn, and never with reduced motion.
// Coming back with the browser button does not play it again.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !document.documentElement.classList.contains("is-back")) {
  const PLAY = { ".ed-frame": "", ".pr-steps ol": "li", ".pr-answer dl": ":scope > div", ".pr-vs table": "tbody tr", ".pr-yours ul": "li", ".pr-faq > div": "details", ".pr-band": ".mk" };
  const shown = () => document.hidden && new Promise((ok) => document.addEventListener("visibilitychange", ok, { once: true }));
  const seen = new IntersectionObserver((entries) => entries.forEach(({ target, intersectionRatio, boundingClientRect }) => {
    const frame = target.matches(".ed-frame");
    if (intersectionRatio < (frame ? 0.6 : 0.3) && boundingClientRect.top > 0) return; // passed by a jump to the end of the page: show it too
    target.classList.remove("is-waiting");
    seen.unobserve(target);
    if (frame) setTimeout(async () => { await shown(); target.querySelector(".mk")?.classList.add("is-fixed"); }, 2000); // then the resume takes the correction
  }), { threshold: [0, 0.3, 0.6] });
  for (const [part, items] of Object.entries(PLAY)) document.querySelectorAll(part).forEach((el) => {
    if (items) el.querySelectorAll(items).forEach((x, i) => x.style.setProperty("--at", `${Math.round(90 * i ** 0.75)}ms`));
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add("is-waiting");
    seen.observe(el);
  });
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
