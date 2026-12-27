// The sample resume is in the page once, in the demo. The pictures of it below the demo are copies, made here before the other scripts start.
// data-copy lists the issues that a copy shows. All others are corrected in it.
const sheet = document.querySelector("[data-pan] .bp");
document.querySelectorAll("[data-copy]").forEach((el) => {
  const page = sheet.cloneNode(true), shown = el.dataset.copy.split(" ");
  page.querySelectorAll("[data-mark]").forEach((mark) => {
    const [was, now] = mark.children, i = mark.dataset.mark;
    if (!shown.includes(i)) return mark.replaceWith(now.textContent || was.textContent);
    delete mark.dataset.mark;
    mark.dataset.m = i;
    if ("fixed" in el.dataset) mark.classList.add("is-fixed");
    if (el.matches(".c-cv")) { // both words share one place there
      const word = document.createElement("span"), old = document.createElement("span"), next = document.createElement("b");
      word.className = "c-word";
      [old.textContent, next.textContent] = [was.textContent, now.textContent];
      word.append(old, next);
      mark.replaceWith(word);
    }
  });
  page.querySelectorAll("img").forEach((x) => (x.loading = "lazy"));
  el.append(page);
});
