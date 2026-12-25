// CV Lite only, loaded before main.js. Adds the colors: the swatches of the hero the three step scenes and the category cards.
// main.js owns the pile of paper. It tells this file when a sheet lands (rd:sheet) and asks before it turns the pile (rd:turn).
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const hero = $("[data-hero-tabs]"), art = hero?.parentElement, title = $("#rd-h1.lt-pick");
  if (hero) {
    const sheets = $$(".rd-sheet", hero), rails = $$(".lt-rail", hero);
    const state = sheets.map((_, i) => ({ at: Number(rails[i].style.getPropertyValue("--at")), shown: 0, auto: JSON.parse(rails[i].dataset.auto) }));
    let current = 0;

    const tone = () => {
      const dot = rails[current].children[state[current].at];
      for (const el of [art, title]) {
        el?.style.setProperty("--tone", dot.style.getPropertyValue("--c"));
        el?.classList.toggle("is-pale", "pale" in rails[current].dataset);
      }
    };
    const load = (dot) => { const img = new Image(); img.src = dot.dataset.src; return img.decode().then(() => img, () => null); };
    const warm = (rail) => $$("[data-src]", rail).forEach((dot) => { new Image().src = dot.dataset.src; });

    // Ink runs from the swatch over the paper. Both pictures have the same text in the same place, so only the colored parts change.
    async function recolor(i) {
      const n = current, sheet = sheets[n], rail = rails[n], dot = rail.children[i];
      if (state[n].at === i) return;
      state[n].at = i;
      $$("button", rail).forEach((b, j) => b.setAttribute("aria-pressed", i === j));
      rail.style.setProperty("--at", i);
      const img = await load(dot);
      if (!img || state[n].at !== i) return;
      if (n === current) tone();
      const old = $$("img", sheet);
      img.alt = old[0].alt;
      const from = dot.getBoundingClientRect(), box = sheet.getBoundingClientRect(), k = sheet.offsetWidth / box.width;
      const x = (from.left + from.width / 2 - box.left) * k, y = (from.top + from.height / 2 - box.top) * k;
      sheet.append(img);
      let run;
      if (still.matches) run = img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
      else {
        const far = Math.hypot(Math.max(x, sheet.offsetWidth - x), Math.max(y, sheet.offsetHeight - y)) + 60;
        img.classList.add("lt-ink");
        img.style.setProperty("--x", `${x}px`);
        img.style.setProperty("--y", `${y}px`);
        // Fast at the drop, slower as it runs out.
        run = img.animate([{ "--ink": "0px" }, { "--ink": `${far}px` }], { duration: 1350, easing: "cubic-bezier(0.38, 0.3, 0.3, 1)", fill: "forwards" });
        // The paper gives where the drop lands.
        sheet.animate([{ transform: "none" }, { transform: "translate(-0.5%, 0.2%) rotate(-0.4deg)", offset: 0.22 }, { transform: "none" }], { duration: 700, easing: "ease-out" });
      }
      await run.finished.catch(() => {});
      // A later color may already be running above this one. Everything below a finished sheet of color can go.
      img.classList.remove("lt-ink");
      run.cancel();
      for (let el = img.previousElementSibling; el;) { const before = el.previousElementSibling; el.remove(); el = before; }
    }

    rails.forEach((rail, n) => {
      rail.addEventListener("click", (e) => {
        const dot = e.target.closest("button");
        if (!dot || n !== current) return;
        hero.dispatchEvent(new CustomEvent("rd:hold"));
        recolor([...rail.children].indexOf(dot));
      });
      for (const type of ["pointerenter", "focusin"]) rail.addEventListener(type, () => warm(rail), { once: true });
    });
    hero.addEventListener("rd:sheet", ({ detail }) => {
      rails.forEach((rail, i) => { rail.classList.toggle("is-on", i === detail); rail.inert = i !== detail; });
      current = detail;
      state[current].shown = 0;
      tone();
    });
    // On its own the hero shows two colors of a sheet, then the pile turns.
    hero.addEventListener("rd:turn", (e) => {
      const own = state[current], next = own.auto[own.shown];
      if (next === undefined) return;
      e.preventDefault();
      own.shown++;
      if (next === own.at) return;
      const dot = rails[current].children[next];
      dot.classList.add("is-press");
      load(dot).then(() => pause(130)).then(() => { dot.classList.remove("is-press"); if (rails[current].contains(dot)) recolor(next); });
    });
  }

  // Step scenes, same contract as the ones in main.js: rest() is the finished picture, play() is one round.
  window.rdScenes = {
    shuffle(el) {
      const start = $$("img", el);
      let order = [...start];
      const set = () => order.forEach((img, i) => { img.dataset.slot = i; });
      return {
        rest() { start.forEach((img) => img.classList.remove("is-out")); order = [...start]; set(); },
        async play(wait) {
          await wait(1700);
          const card = order[2];
          card.classList.add("is-out"); await wait(300);
          order = [order[1], card, order[0]]; set(); card.classList.remove("is-out");
          await wait(900);
        },
      };
    },
    name(el) {
      const value = $(".rd-type", el), text = value.textContent;
      const show = (i) => { value.textContent = text.slice(0, i); el.style.setProperty("--typed", i / text.length); };
      const rest = () => { el.classList.remove("is-picked", "is-typing"); show(text.length); };
      return {
        rest,
        async play(wait) {
          await wait(1600);
          el.classList.add("is-picked"); await wait(420);
          el.classList.remove("is-picked"); show(0); await wait(520);
          el.classList.add("is-typing");
          for (let i = 1; i <= text.length; i++) { show(i); await wait(60 + Math.random() * 85 + (text[i - 1] === " " ? 90 : 0)); }
          el.classList.remove("is-typing"); await wait(1500);
        },
      };
    },
    // ATS: the line reads down the page, each field lands as the line passes its row.
    read(el) {
      const rows = $$(".lt-got", el), marks = $$(".lt-sheet > i", el);
      const show = (n) => [rows, marks].forEach((list) => list.forEach((item, i) => item.classList.toggle("is-in", i >= n)) /* is-in: still in the page */);
      return {
        rest() { el.classList.remove("is-reading", "is-reset"); show(3); },
        async play(wait) {
          await wait(2600);
          show(0); el.classList.add("is-reset"); await wait(360);
          el.classList.remove("is-reset"); el.classList.add("is-reading");
          let at = 0;
          for (const [i, y] of [0.07, 0.36, 0.78].entries()) { await wait((y - at) * 2600); at = y; show(i + 1); }
          await wait(700); el.classList.remove("is-reading"); await wait(2200);
        },
      };
    },
    // Modern: the color moves from the side to the top and back, the text makes room.
    turn(el) {
      return {
        rest: () => el.classList.remove("is-top"),
        async play(wait) { await wait(2800); el.classList.add("is-top"); await wait(3800); el.classList.remove("is-top"); await wait(1000); },
      };
    },
    // Simple: the color leaves the page, the text stays.
    plain(el) {
      return {
        rest: () => el.classList.remove("is-inked"),
        async play(wait) { await wait(2400); el.classList.add("is-inked"); await wait(2600); el.classList.remove("is-inked"); await wait(1200); },
      };
    },
    // Word: somebody opens the file and changes one word.
    retype(el) {
      const value = $(".rd-type", el), first = value.textContent;
      let next = "director";
      const rest = () => { el.classList.remove("is-picked", "is-typing", "is-dirty"); value.textContent = first; next = "director"; };
      return {
        rest,
        async play(wait) {
          await wait(2400);
          el.classList.add("is-picked"); await wait(620);
          el.classList.remove("is-picked"); el.classList.add("is-typing", "is-dirty"); value.textContent = "";
          for (const letter of next) { await wait(70 + Math.random() * 95); value.textContent += letter; }
          next = next === first ? "director" : first;
          el.classList.remove("is-typing"); await wait(900);
          el.classList.remove("is-dirty"); await wait(1600);
        },
      };
    },
    save(el) {
      const tags = $$(".lt-tag", el);
      return {
        rest: () => { el.classList.remove("is-press"); tags.forEach((tag) => tag.classList.remove("is-in")); },
        async play(wait) {
          await wait(2600);
          tags.forEach((tag) => tag.classList.add("is-in")); await wait(700);
          for (const tag of tags) { el.classList.add("is-press"); await wait(120); el.classList.remove("is-press"); tag.classList.remove("is-in"); await wait(420); }
        },
      };
    },
  };
})();
