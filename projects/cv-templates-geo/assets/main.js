// CV templates landing. The page reads fine without this file; it adds the gallery filter, the hero pile, the step scenes and the phone sticky bar.
// The movement itself is described in motion.css.
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const css = getComputedStyle(document.documentElement);
  const spring = css.getPropertyValue("--spring-soft").trim();
  const SPRING = CSS.supports("transition-timing-function", spring) ? spring : "cubic-bezier(0.23, 1, 0.32, 1)";
  const EASE_OUT = css.getPropertyValue("--ease-out").trim();
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  // Gallery: every card is in the HTML. "See all" shows the ones past the first rows, each a little after the one before.
  const more = $("[data-gallery-more]");
  if (more) {
    const cards = $$("#rd-gal-list > li"), button = $("button", more);
    const PER_VIEW = cards.filter((li) => !li.hidden).length;
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", open);
      cards.slice(PER_VIEW).forEach((li, i) => {
        li.hidden = !open;
        if (!open) return;
        const start = still.matches ? { opacity: 0 } : { opacity: 0, transform: "translateY(12px) scale(0.97)" };
        li.animate([start, {}], { duration: still.matches ? 150 : 280, delay: still.matches ? 0 : 30 * Math.min(i, 7), easing: EASE_OUT, fill: "backwards" });
      });
      $("[data-gallery-status]").textContent = open ? `Showing all ${cards.length}.` : `Showing ${PER_VIEW} of ${cards.length}.`;
      $("[data-gallery-action]").textContent = open ? "Show fewer" : `See all ${cards.length} templates`;
      if (!open) button.scrollIntoView({ block: "center", behavior: "instant" });
    });
  }

  // Filters: each one is a page. The browser moves the cards both pages share, see "Between filter pages" in motion.css.
  // Cards that are off screen stay out of it, otherwise they would fly in from far away.
  const strip = $(".rd-filters ul"), here = $("[aria-current]", strip);
  strip.scrollLeft = here.offsetLeft - (strip.clientWidth - here.offsetWidth) / 2;
  addEventListener("pageswap", (e) => {
    if (!e.viewTransition) return;
    $$("#rd-gal-list > li").forEach((li) => {
      const box = li.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) li.style.viewTransitionName = "none";
    });
  });

  // Hero: each template lands on the pile like a sheet of paper. The pile turns every few seconds until someone picks a tab.
  // The filter pages have no pile.
  const hero = $("[data-hero-tabs]");
  let nextSheet = () => {};
  if (hero) {
    const deck = $(".rd-deck", hero);
    const tabs = $$(".rd-tab", hero);
    const sheets = $$(".rd-sheet", hero);
    let current = 0;
    let top = 1;
    let auto = true;
    let pointerOver = false;

    function deal(next, side) {
      if (next === current) return;
      const under = sheets[current], sheet = sheets[next];
      current = next;
      tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", i === next));
      hero.style.setProperty("--picked", next);
      hero.dispatchEvent(new CustomEvent("rd:sheet", { detail: next }));
      under.classList.add("is-under");
      sheets.forEach((el) => el.classList.toggle("is-on", el === sheet));
      sheet.style.zIndex = ++top;
      sheet.getAnimations().forEach((a) => a.cancel());
      const land = still.matches
        ? sheet.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" })
        : sheet.animate([
          { transform: `translate(${38 * side}%, -5%) rotate(${7 * side}deg) scale(1.04)`, opacity: 0 },
          { opacity: 1, offset: 0.12 },
          { transform: "none", opacity: 1 },
        ], { duration: 760, easing: SPRING });
      // The sheet below gives a little as the new one touches it.
      if (!still.matches) under.animate([{ transform: "none" }, { transform: `translate(${-1.2 * side}%, 0.6%) rotate(${-0.9 * side}deg)`, offset: 0.35 }, { transform: "none" }], { duration: 620, easing: "ease-out" });
      land.finished.then(() => {
        if (current !== next) return;
        sheets.forEach((el) => { el.classList.remove("is-under"); el.style.zIndex = ""; });
        top = 1;
      }, () => {});
    }
    tabs.forEach((tab, i) => tab.addEventListener("click", () => { auto = false; deal(i, Math.sign(i - current)); }));

    hero.addEventListener("rd:hold", () => { auto = false; });

    // The pile leans toward a mouse. A small spring follows the pointer, so it never snaps.
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const area = hero.parentElement;
      const axes = { x: { at: 0, v: 0, to: 0 }, y: { at: 0, v: 0, to: 0 } };
      const floating = $("[data-float]", hero); // what lies above the paper moves a little more than the paper
      let frame = 0, last = 0;
      const step = (now) => {
        const dt = Math.min((now - last) / 1000, 1 / 30);
        last = now;
        for (const a of Object.values(axes)) { a.v += ((a.to - a.at) * 130 - a.v * 17) * dt; a.at += a.v * dt; }
        const { x, y } = axes;
        const resting = Object.values(axes).every((a) => Math.abs(a.to - a.at) < 0.002 && Math.abs(a.v) < 0.002);
        deck.style.transform = resting && !x.to && !y.to ? "" : `rotateX(${(-y.at * 5).toFixed(3)}deg) rotateY(${(x.at * 7).toFixed(3)}deg)`;
        deck.lastElementChild.style.setProperty("--sx", `${(-x.at * 18).toFixed(2)}%`);
        deck.lastElementChild.style.setProperty("--sy", `${(-y.at * 14).toFixed(2)}%`);
        if (floating) floating.style.translate = `${(x.at * 5).toFixed(2)}px ${(y.at * 4).toFixed(2)}px`;
        frame = resting ? 0 : requestAnimationFrame(step);
      };
      const lean = (x, y) => {
        axes.x.to = x; axes.y.to = y;
        if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
      };
      area.addEventListener("pointermove", (e) => {
        pointerOver = true;
        if (still.matches) return;
        const box = area.getBoundingClientRect();
        deck.classList.add("is-tilting");
        lean(((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1);
      });
      area.addEventListener("pointerleave", () => { pointerOver = false; deck.classList.remove("is-tilting"); lean(0, 0); });
    }
    // A brand can use the turn for something else, see cv-lite.js.
    nextSheet = () => { if (auto && !pointerOver && !hero.contains(document.activeElement) && hero.dispatchEvent(new CustomEvent("rd:turn", { cancelable: true }))) deal((current + 1) % sheets.length, 1); };
  }

  if (!("IntersectionObserver" in window)) return;

  // Phone sticky bar: visible once the hero buttons have scrolled out above the viewport.
  const sticky = $("[data-sticky]");
  new IntersectionObserver(([entry]) => {
    const show = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    sticky.classList.toggle("is-visible", show);
    sticky.inert = !show;
  }).observe($("[data-hero-ctas]"));

  // Files and closing pages: wait below the fold, then settle once. Anything already on screen just sits there.
  const enter = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    target.classList.remove("rd-wait");
    enter.unobserve(target);
  }), { threshold: 0.35 });
  $$("[data-enter]").forEach((el) => {
    if (still.matches || el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add("rd-wait");
    enter.observe(el);
  });

  // Section icons: play once when the card arrives, cards of the same row follow each other. A mouse plays its card again, never on top of a running one.
  const play = (card, delay, hover) => {
    if (still.matches || card.getAnimations({ subtree: true }).length) return;
    card.classList.remove("rd-wait", "is-play");
    card.classList.toggle("is-hover", hover);
    card.style.setProperty("--at", `${delay}ms`);
    void card.offsetWidth; // restarts the keyframes
    card.classList.add("is-play");
  };
  const arrive = new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
    arrive.unobserve(target);
    target.classList.remove("rd-wait");
    play(target, i * 110, false);
  }), { threshold: 0.5 });
  $$("[data-play]").forEach((card) => {
    card.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !card.classList.contains("rd-wait")) play(card, 0, true); });
    if (still.matches || card.getBoundingClientRect().top < innerHeight) return;
    card.classList.add("rd-wait");
    arrive.observe(card);
  });

  // Step scenes. Each one is a short script; `wait` stops it as soon as the mockup leaves the screen.
  const type = async (field, text, wait) => {
    const value = $(".rd-type", field);
    field.classList.add("is-typing");
    for (let i = 1; i <= text.length; i++) {
      value.textContent = text.slice(0, i);
      await wait(42 + Math.random() * 70 + (text[i - 1] === " " ? 70 : 0));
    }
    field.classList.remove("is-typing");
  };
  const SCENES = {
    ...window.rdScenes,
    pick(el) {
      const press = async (wait, then) => { el.classList.add("is-press"); await wait(110); then(); el.classList.remove("is-press"); };
      return {
        rest: () => el.classList.remove("to-b", "is-b", "is-press"),
        async play(wait) {
          await wait(1100);
          el.classList.add("to-b"); await wait(720);
          await press(wait, () => el.classList.add("is-b")); await wait(2100);
          el.classList.remove("to-b"); await wait(720);
          await press(wait, () => el.classList.remove("is-b")); await wait(1200);
        },
      };
    },
    form(el) {
      const [first, second] = $$(".rd-fld", el), texts = [first, second].map((f) => $(".rd-type", f).textContent);
      const set = (values) => [first, second].forEach((f, i) => { $(".rd-type", f).textContent = values[i]; f.classList.remove("is-typing"); });
      const rest = () => {
        set(texts); el.classList.remove("is-clear");
        first.classList.remove("is-focus"); first.classList.add("is-ok");
        second.classList.remove("is-ok"); second.classList.add("is-focus");
      };
      return {
        rest,
        async play(wait) {
          await wait(1300);
          el.classList.add("is-clear"); await wait(180);
          set(["", ""]); el.classList.remove("is-clear");
          first.classList.remove("is-ok"); second.classList.remove("is-focus", "is-ok"); first.classList.add("is-focus");
          await wait(500);
          await type(first, texts[0], wait); await wait(260);
          first.classList.add("is-ok"); await wait(420);
          first.classList.remove("is-focus"); second.classList.add("is-focus"); await wait(380);
          await type(second, texts[1], wait); await wait(260);
          second.classList.add("is-ok"); await wait(1500);
        },
      };
    },
    download(el) {
      return {
        rest: () => el.classList.remove("is-press", "is-loading", "is-done"),
        async play(wait) {
          await wait(1500);
          el.classList.add("is-press"); await wait(120);
          el.classList.remove("is-press", "is-done"); el.classList.add("is-loading"); await wait(2450);
          el.classList.remove("is-loading"); el.classList.add("is-done"); await wait(2200);
        },
      };
    },
  };
  const waiter = (signal) => (ms) => new Promise((resolve, reject) => {
    const stop = () => { clearTimeout(timer); reject(signal.reason); };
    const timer = setTimeout(() => { signal.removeEventListener("abort", stop); resolve(); }, ms);
    signal.addEventListener("abort", stop, { once: true });
  });
  const scenes = new Map($$("[data-scene]").map((el) => [el, { ...SCENES[el.dataset.scene](el), run: null }]));

  // Everything that loops runs only on screen, in a visible tab, with motion allowed.
  const visible = new Set();
  function update() {
    const allowed = !document.hidden && !still.matches;
    scenes.forEach((scene, el) => {
      const on = allowed && visible.has(el);
      el.classList.toggle("is-live", on);
      if (on && !scene.run) {
        scene.run = new AbortController();
        const { signal } = scene.run, wait = waiter(signal);
        (async () => { while (!signal.aborted) await scene.play(wait); })().catch((error) => { if (!signal.aborted) throw error; });
      } else if (!on && scene.run) {
        scene.run.abort(); scene.run = null; scene.rest();
      }
    });
  }
  const loops = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      visible[isIntersecting ? "add" : "delete"](target);
      target.classList.toggle("rd-off", !isIntersecting);
    });
    update();
  });
  $$(".rd-loop").forEach((el) => loops.observe(el));
  document.addEventListener("visibilitychange", update);
  still.addEventListener("change", update);

  setInterval(() => {
    if (!document.hidden && !still.matches && visible.has(hero)) nextSheet();
  }, 3400);
})();
