(function () {
  "use strict";
  if (!navigator.clipboard?.writeText) return;
  document.querySelectorAll("main#main-content blockquote").forEach(function (quote) {
    // A prompt with its own markup Copy prompt button already handles itself.
    if (quote.nextElementSibling?.querySelector?.("button.copy-prompt")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-default";
    button.textContent = "Copy prompt";
    const status = document.createElement("span");
    status.setAttribute("role", "status");
    button.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(quote.innerText.trim());
        status.textContent = " Prompt copied.";
      } catch {
        status.textContent = " Select the prompt text and copy it manually.";
      }
    });
    quote.after(button, status);
  });
})();
