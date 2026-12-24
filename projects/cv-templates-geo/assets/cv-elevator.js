// CV Elevator only, loaded before main.js. Its scenes go up: templates ride past a frame, a note becomes a line, the file rises out of its tray.
// main.js runs them. rest() is the finished picture, play() is one round, `wait` stops when the scene leaves the screen.
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const hero = $("[data-hero-tabs]");

  window.rdScenes = {
    // Hero: a weak line gives way to the good one that is printed on the sheet.
    rewrite(el) {
      const pairs = $$(".ce-pair", el);
      let round = 0, done = true;
      // A new sheet brings its own line and starts with the weak one. The next sheet waits until the good one is in.
      hero.addEventListener("rd:sheet", ({ detail }) => {
        const live = el.classList.contains("is-live");
        round++;
        pairs.forEach((pair, i) => pair.classList.toggle("is-on", i === detail));
        el.classList.remove("is-struck");
        el.classList.toggle("is-weak", live);
        done = !live;
      });
      hero.addEventListener("rd:turn", (e) => { if (!done) e.preventDefault(); });
      return {
        rest: () => { el.classList.remove("is-weak", "is-struck"); done = true; },
        async play(wait) {
          const mine = round, same = async (ms) => { await wait(ms); return mine === round; };
          if (!el.classList.contains("is-weak")) { if (!await same(1600)) return; done = false; el.classList.add("is-weak"); }
          if (!await same(1700)) return;
          el.classList.add("is-struck"); if (!await same(800)) return;
          el.classList.remove("is-weak"); if (!await same(900)) return;
          el.classList.remove("is-struck"); done = true;
          for (let i = 0; i < 32; i++) if (!await same(250)) return;
        },
      };
    },
    // Step 1: up one floor at a time, then all the way down.
    floors(el) {
      const last = $$("img", el).length - 1;
      const go = (n) => { el.style.setProperty("--at", n); el.classList.toggle("is-down", n === 0); };
      return {
        rest: () => { go(1); },
        async play(wait) {
          await wait(1500);
          for (let n = 2; n <= last; n++) { go(n); await wait(1700); }
          go(0); await wait(2300);
          go(1); await wait(400);
        },
      };
    },
    // Step 2: a few words are typed, one press, and they are a full line.
    draft(el) {
      const note = $(".rd-type", el), text = note.textContent;
      return {
        rest: () => { el.classList.remove("is-note", "is-typing", "is-press"); note.textContent = text; },
        async play(wait) {
          await wait(2600);
          note.textContent = ""; el.classList.add("is-note", "is-typing"); await wait(500);
          for (const letter of text) { note.textContent += letter; await wait(38 + Math.random() * 60); }
          el.classList.remove("is-typing"); await wait(600);
          el.classList.add("is-press"); await wait(130);
          el.classList.remove("is-press", "is-note"); await wait(2400);
        },
      };
    },
    // Step 3: the file goes into the tray as a PDF and comes up as a Word file, and back.
    lift(el) {
      return {
        rest: () => el.classList.remove("is-in", "is-doc"),
        async play(wait) {
          for (const doc of [true, false]) {
            await wait(2600);
            el.classList.add("is-in"); await wait(620);
            el.classList.toggle("is-doc", doc); await wait(120);
            el.classList.remove("is-in");
          }
        },
      };
    },
    // Categories: one template at a time rides up, the next one follows from below. After the last one the row starts again out of sight.
    ride(el) {
      const imgs = $$("img", el), set = (at) => imgs.forEach((img, i) => { const o = (i - at + imgs.length) % imgs.length; img.style.setProperty("--n", o === imgs.length - 1 ? -1 : o); });
      return {
        rest: () => set(0),
        async play(wait) { for (let at = 1; at <= imgs.length; at++) { await wait(2600); set(at % imgs.length); } },
      };
    },
    // Word: the file dips into the tray and comes back.
    dip(el) {
      return {
        rest: () => el.classList.remove("is-in"),
        async play(wait) { await wait(3000); el.classList.add("is-in"); await wait(700); el.classList.remove("is-in"); await wait(1200); },
      };
    },
    // ATS: the fields of the form fill from the bottom up.
    portal(el) {
      return {
        rest: () => el.classList.remove("is-empty"),
        async play(wait) { await wait(3400); el.classList.add("is-empty"); await wait(900); el.classList.remove("is-empty"); await wait(1400); },
      };
    },
  };
})();
