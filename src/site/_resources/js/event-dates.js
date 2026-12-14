// A scheduled event can end between Cascade releases. Keep the original slide
// and its controls in place, and keep past event descriptions available.
(function () {
  "use strict";
  const now = Date.now();
  document.querySelectorAll("main [data-event-until]").forEach(function (entry) {
    if (!(Date.parse(entry.dataset.eventUntil) <= now)) return;
    if (entry.matches(".event-archive-card")) {
      const past = document.querySelector("#past-events-heading");
      if (!past) return;
      entry.querySelector(".btn")?.closest("p")?.remove();
      past.after(entry);
      return;
    }
    const link = entry.querySelector("[data-module='hero-homepage']");
    const training = document.querySelector(".launch-copy a[href*='/training/harness/']");
    if (!link || !training) return;
    const title = "TritonAI Harness training";
    entry.querySelector(".hero-slide-heading").textContent = title;
    entry.querySelector("p").textContent = "Follow a short lesson and try the task with sample files on your computer.";
    link.dataset.h1 = title;
    link.href = training.href;
    link.textContent = "Start training";
  });
})();
