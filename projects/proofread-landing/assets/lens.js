// The magnifier over the resume. It goes to a mistake, makes it large and corrects it. A mouse can move it freely, and it goes back when the mouse leaves.
// All places are measured on the page, so any language, text length and direction works. It has no text of its own.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-lens]").forEach((el) => {
  const [view, page, glass, inner] = [".l-view", ".l-page", ".l-glass", ".l-in"].map((x) => el.querySelector(x));
  const buttons = [...el.querySelectorAll("[data-issue]")], marks = [...view.querySelectorAll(".mk")];
  const box = (x) => x.getBoundingClientRect();
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  let on = buttons[0].dataset.issue, seen = false, timer;

  // Shows the point (x, y) of the view in the middle of a glass that is at (gx, gy). A word that is too long for the glass is made smaller.
  function put(x, y, gx = x, gy = y, fit = 1) {
    const v = box(view), p = box(page), r = glass.offsetWidth / 2, edge = glass.clientLeft, k = (inner.offsetWidth / p.width) * fit;
    glass.style.transform = `translate(${gx - r}px, ${gy - r}px)`;
    inner.style.transform = `translate(${r - edge - (x - p.left + v.left) * k}px, ${r - edge - (y - p.top + v.top) * k}px) scale(${fit})`;
  }
  // Near an edge the glass stays whole and only its content is on the word.
  function aim() {
    const v = box(view), m = box(page.querySelector(`[data-m="${on}"]`)), r = glass.offsetWidth / 2;
    const x = m.left - v.left + m.width / 2, y = m.top - v.top + m.height / 2, large = m.width * (inner.offsetWidth / box(page).width);
    put(x, y, clamp(x, r + 8, v.width - r - 8), clamp(y, r + 8, v.height - r - 8), Math.min(1, (glass.clientWidth * 0.86) / large));
    return m.top;
  }
  function go() {
    clearTimeout(timer);
    marks.forEach((x) => x.classList.remove("is-fixed"));
    view.classList.remove("is-free");
    const top = aim();
    timer = setTimeout(() => {
      marks.forEach((x) => x.classList.toggle("is-fixed", x.dataset.m === on));
      if (Math.abs(box(page.querySelector(`[data-m="${on}"]`)).top - top) > 2 && !view.classList.contains("is-free")) aim(); // the shorter word moved to another line
    }, calm ? 0 : 1200);
  }
  // Without the movement: for the first place, and after a change of the size.
  function jump(move) {
    view.classList.add("is-still");
    move();
    glass.offsetWidth;
    view.classList.remove("is-still");
  }
  const start = () => { const v = box(view); put(v.width * 0.3, v.height * 0.75); };

  buttons.forEach((b) => b.addEventListener("click", () => {
    on = b.dataset.issue;
    buttons.forEach((x) => x.setAttribute("aria-pressed", x === b));
    go();
  }));
  view.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const v = box(view);
    view.classList.add("is-free");
    put(e.clientX - v.left, e.clientY - v.top);
  });
  view.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && go());
  new ResizeObserver(() => jump(seen ? go : start)).observe(view);
  document.fonts.ready.then(() => jump(seen ? go : start)); // other fonts give other places
  new IntersectionObserver(([{ isIntersecting, intersectionRatio }]) => {
    if (!isIntersecting) { seen = false; clearTimeout(timer); }
    else if (!seen && intersectionRatio >= 0.5) { seen = true; jump(start); go(); }
  }, { threshold: [0, 0.5] }).observe(view);
  view.classList.add("is-ready");
});
