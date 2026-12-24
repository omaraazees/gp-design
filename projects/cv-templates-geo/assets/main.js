// CV templates landing. The page reads fine without this file; it adds the gallery filter, the hero tabs, the step loops and the phone sticky bar.
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // Gallery: every card is in the HTML, a filter only reorders and hides them.
  const PER_VIEW = 8;
  const grid = $("#rd-gal-list");
  const chips = $$(".rd-chip");
  const cards = new Map($$("[data-template]", grid).map((li) => [li.dataset.template, li]));
  const more = $("[data-gallery-more]");
  const moreButton = $("button", more);
  let active = chips[0];
  let expanded = false;

  function drawGallery() {
    const list = active.dataset.list.split(" ");
    const shown = expanded ? list : list.slice(0, PER_VIEW);
    chips.forEach((chip) => chip.setAttribute("aria-pressed", chip === active));
    cards.forEach((li, slug) => { li.hidden = !shown.includes(slug); });
    grid.prepend(...list.map((slug) => cards.get(slug)));
    $("[data-gallery-hint]").textContent = active.dataset.hint;
    more.hidden = list.length <= PER_VIEW;
    $("[data-gallery-status]").textContent = expanded ? `Showing all ${list.length}.` : `Showing ${PER_VIEW} of ${list.length}.`;
    $("[data-gallery-action]").textContent = expanded ? "Show fewer" : `See all ${list.length} templates`;
    moreButton.setAttribute("aria-expanded", expanded);
  }
  chips.forEach((chip) => chip.addEventListener("click", () => { active = chip; expanded = false; drawGallery(); }));
  moreButton.addEventListener("click", () => { expanded = !expanded; drawGallery(); });
  drawGallery();

  // Hero: the tabs loop in CSS. A click stops the loop on that template.
  const hero = $("[data-hero-tabs]");
  const tabs = $$(".rd-tab", hero);
  const previews = $$(".rd-sync", hero);
  tabs.forEach((tab, picked) => tab.addEventListener("click", () => {
    hero.classList.add("rd-pk");
    hero.style.setProperty("--picked", picked);
    tabs.forEach((el, i) => el.setAttribute("aria-pressed", i === picked));
    previews.forEach((el, i) => el.classList.toggle("is-on", i === picked));
  }));

  if (!("IntersectionObserver" in window)) return;

  // Phone sticky bar: visible once the hero buttons have scrolled out above the viewport.
  const sticky = $("[data-sticky]");
  new IntersectionObserver(([entry]) => {
    const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    sticky.classList.toggle("is-visible", show);
    sticky.inert = !show;
  }).observe($("[data-hero-ctas]"));

  // Loops run only on screen, with the tab visible and motion allowed.
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const visible = new Set();
  const loops = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    visible[isIntersecting ? "add" : "delete"](target);
    target.getAnimations({ subtree: true }).forEach((a) => (isIntersecting ? a.play() : a.pause()));
  }));
  $$(".rd-loop").forEach((el) => loops.observe(el));

  const stepArt = $$(".rd-st");
  let beat = 0;
  setInterval(() => {
    if (document.hidden || still.matches) return;
    beat += 1;
    const on = beat % 2 === 1;
    // Each card starts 900ms after the one before it, so the row never moves in lockstep.
    stepArt.forEach((el, i) => visible.has(el) && setTimeout(() => {
      el.classList.toggle("rd-s1", on);
      el.classList.toggle("rd-s0", !on);
    }, i * 900));
  }, 3200);
})();
