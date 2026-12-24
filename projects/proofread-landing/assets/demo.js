// Hero demo: the same moves as the product. Apply one fix, apply all, undo. Issues never change place.
// Without JavaScript the sheet shows every mistake, the panel shows the first issue, and the buttons stay hidden.
const demo = document.querySelector("[data-demo]");
if (demo) {
  const all = (sel) => [...demo.querySelectorAll(sel)];
  const marks = all("[data-issue]").sort((a, b) => a.dataset.issue - b.dataset.issue), cards = all("[data-card]"), types = all("[data-type]");
  const [apply, every, count] = ["apply", "all", "count"].map((x) => demo.querySelector(`[data-${x}]`));
  const typeOf = cards.map((card) => card.dataset.of);
  const fixed = marks.map(() => false);
  let at = 0;

  const draw = () => {
    const left = fixed.filter((x) => !x).length;
    marks.forEach((m, i) => { m.classList.toggle("is-fixed", fixed[i]); m.classList.toggle("is-at", i === at); m.setAttribute("aria-pressed", i === at); });
    cards.forEach((card, i) => { card.hidden = i !== at; card.classList.toggle("is-fixed", fixed[i]); });
    types.forEach((t) => {
      const n = fixed.filter((x, i) => !x && typeOf[i] === t.dataset.type).length;
      t.classList.toggle("is-clear", !n);
      t.querySelector("[data-num]").textContent = n || "No issues";
    });
    count.textContent = left ? `${left} ${left === 1 ? "issue" : "issues"} left` : "No issues left";
    apply.textContent = fixed[at] ? "Undo" : "Apply fix";
    apply.classList.toggle("is-undo", fixed[at]);
    every.textContent = left ? "Apply all" : "Undo all";
  };

  marks.forEach((m, i) => m.addEventListener("click", () => { at = i; draw(); }));
  apply.addEventListener("click", () => {
    fixed[at] = !fixed[at];
    // After a fix, go to the next open issue. After an undo, stay on it.
    if (fixed[at]) { const next = fixed.findIndex((x, i) => !x && i > at), first = fixed.indexOf(false); if (first >= 0) at = next >= 0 ? next : first; }
    draw();
  });
  every.addEventListener("click", () => { const undo = !fixed.includes(false); fixed.fill(!undo); if (undo) at = 0; draw(); });

  demo.querySelector("[data-actions]").hidden = false;
  demo.classList.add("is-live");
  draw();
}
