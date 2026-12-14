(function () {
  "use strict";

  function promptText(blockquote) {
    var lines = [];
    Array.prototype.forEach.call(blockquote.children, function (node) {
      var tag = node.tagName;
      if (tag === "UL" || tag === "OL") {
        var index = 0;
        Array.prototype.forEach.call(node.children, function (item) {
          index += 1;
          lines.push((tag === "OL" ? index + ". " : "- ") + item.textContent.trim());
        });
        lines.push("");
      } else if (tag === "HR") {
        lines.push("---");
        lines.push("");
      } else {
        lines.push(node.textContent.trim());
        lines.push("");
      }
    });
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
    return lines.join("\n");
  }

  function selectTarget(target) {
    var range = document.createRange();
    range.selectNodeContents(target);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function bind(button) {
    if (button.dataset.tritonaiCopyBound === "true") return;
    button.dataset.tritonaiCopyBound = "true";
    button.addEventListener("click", function () {
      var target = document.getElementById(button.getAttribute("data-copy-target"));
      if (!target) return;
      var announce = function (message) {
        button.textContent = message;
        window.setTimeout(function () {
          button.textContent = "Copy prompt";
        }, 1600);
      };
      var fallback = function () {
        selectTarget(target);
        announce("Selected. Press Cmd+C");
      };
      try {
        navigator.clipboard.writeText(promptText(target)).then(function () {
          announce("Copied");
        }, fallback);
      } catch (error) {
        fallback();
      }
    });
  }

  function initialize() {
    Array.prototype.forEach.call(document.querySelectorAll("button.copy-prompt"), bind);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
