// Bookmarks can point to a section containing a disclosure, or to a task inside it.
(function () {
  "use strict";
  function reveal() {
    if (!location.hash) return;
    let target;
    try {
      target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {
      return;
    }
    if (!target?.closest("main.build-guide")) return;
    const inner = target.querySelector(":scope > details.build-fold:only-child, :scope > .container > details.build-fold:only-child");
    let panel = inner || target.closest("details.build-fold");
    if (!panel) return;
    while (panel) {
      panel.open = true;
      panel = panel.parentElement.closest("details.build-fold");
    }
    target.scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", reveal);
  document.querySelector("main.build-guide").addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (link && link.href === location.href) reveal();
  });
  reveal();
})();
