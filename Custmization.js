document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("js");

  document.body.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action]");
    
    if (!target) return;

    const action = target.dataset.action;
    const element = target.dataset.target
      ? document.querySelector(target.dataset.target)
      : null;

    if (action === "toggle" && element) {
      element.classList.toggle("active");
    }

    if (action === "hide" && element) {
      element.hidden = true;
    }

    if (action === "show" && element) {
      element.hidden = false;
    }
  });
});