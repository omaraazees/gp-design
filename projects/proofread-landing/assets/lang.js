// Opens the list of languages. The list is a <dialog>, so the browser keeps the focus in it, closes it with Escape and gives the focus back.
const list = document.querySelector("[data-langs]");
document.querySelector("[data-langs-open]").addEventListener("click", () => {
  list.showModal();
  list.querySelector("[aria-current]").focus();
});
list.querySelector("[data-langs-close]").addEventListener("click", () => list.close());
let inside = false; // a press that starts in the list never closes it
list.addEventListener("pointerdown", (e) => (inside = e.target !== list));
list.addEventListener("click", (e) => e.target === list && !inside && list.close());
