// Dream Resume only. The hero page fills up by itself (dream-resume.css). A click on a leaf opens that section and shows what goes in it.
(() => {
  const guide = document.querySelector("[data-guide]");
  if (!guide) return;
  const parts = [...guide.querySelectorAll(".dr-part")], steps = parts.map((li) => li.querySelector(".dr-step")), tips = [...guide.querySelectorAll(".dr-tips p")];
  const done = tips.length - 1;
  let open = done;
  const show = (i) => {
    guide.classList.add("is-used"); // the page is full from here on, also when the click comes while it still fills
    guide.classList.toggle("is-open", i !== done);
    parts.forEach((li, n) => li.classList.toggle("is-on", n === i));
    steps.forEach((b, n) => b.setAttribute("aria-pressed", n === i));
    tips.forEach((p, n) => { p.hidden = n !== i; p.classList.toggle("is-on", n === i); });
    open = i;
  };
  steps.forEach((b, i) => b.addEventListener("click", () => show(i === open ? done : i)));
})();
