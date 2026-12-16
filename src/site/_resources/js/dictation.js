// TritonAI Dictation page. A scripted example only: no audio input,
// live AI calls or saved data beyond the Mac or Windows choice.
(() => {
  const get = id => document.getElementById(id);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Compact menu
  const menu = get("menu");
  const sections = get("sections");
  const compact = matchMedia("(max-width: 900px)");
  if (menu && sections) {
    function showMenu(open) {
      menu.hidden = !compact.matches;
      sections.hidden = compact.matches && !open;
      menu.setAttribute("aria-expanded", String(open));
    }
    showMenu(false);
    compact.addEventListener("change", () => showMenu(false));
    menu.addEventListener("click", () => showMenu(sections.hidden));
    sections.addEventListener("click", event => {
      if (event.target.closest("a")) showMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !menu.hidden && !sections.hidden) {
        showMenu(false);
        menu.focus();
      }
    });
  }

  function select(group, choice) {
    for (const button of group.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button === choice));
    }
  }

  // One Mac and Windows switch for the whole page. Without JavaScript the
  // page shows both platforms.
  const platform = document.querySelector("header .switch");
  if (platform) {
    function changePlatform(os) {
      const mac = os === "mac";
      select(platform, platform.querySelector(`[data-os="${os}"]`));
      for (const slot of document.querySelectorAll("[data-key]")) {
        const keycap = document.createElement("kbd");
        keycap.textContent = mac ? "Right Option" : "F8";
        slot.replaceChildren(keycap, mac ? " on Mac" : " on Windows");
      }
      for (const item of document.querySelectorAll("[data-mac][data-win]")) {
        item.textContent = mac ? item.dataset.mac : item.dataset.win;
      }
      for (const item of document.querySelectorAll("[data-only]")) item.hidden = item.dataset.only !== os;
      try { localStorage.setItem("dictation-platform", os); } catch {}
    }
    platform.hidden = false;
    for (const button of platform.querySelectorAll("button")) {
      button.addEventListener("click", () => changePlatform(button.dataset.os));
    }
    let saved = null;
    try { saved = localStorage.getItem("dictation-platform"); } catch {}
    changePlatform(saved === "mac" || saved === "win" ? saved : /Windows/i.test(navigator.userAgent) ? "win" : "mac");
  }

  // Each animated WebP plays once. Keep the still image until the mascot
  // is in view.
  function animate(image) {
    if (!image || reduced()) return;
    const still = image.dataset.still || image.src;
    image.dataset.still = still;
    image.addEventListener("error", () => { image.src = still; }, {once:true});
    // Assigning the same URL restarts a finished animation on replay.
    image.src = still.replace(/\.png$/, "-motion.webp");
  }
  const mascot = document.querySelector(".mascot");
  const mascots = document.querySelectorAll(".mascot,.mascot-small");
  if (mascots.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.25) continue;
        observer.unobserve(entry.target);
        animate(entry.target);
      }
    }, {threshold:0.25});
    for (const image of mascots) observer.observe(image);
  }

  // Silent demo
  const play = get("play");
  const letter = get("letter");
  const status = get("demo-status");
  const demo = get("demo");
  if (play && letter && status && demo) {
    const label = play.querySelector("span");
    const sample = letter.innerText;
    let timer;
    function finish() {
      clearInterval(timer);
      timer = undefined;
      letter.textContent = sample;
      demo.classList.remove("playing");
      status.textContent = "Draft ready for review · Nothing sent";
      label.textContent = "Replay the demo";
    }
    play.hidden = false;
    play.addEventListener("click", () => {
      if (timer !== undefined) return finish();
      if (demo.getBoundingClientRect().bottom > innerHeight) demo.scrollIntoView({block:"center"});
      if (letter.textContent) animate(mascot);
      if (reduced()) {
        if (letter.textContent) {
          letter.textContent = "";
          status.textContent = "Holding the shortcut · Say your message";
          label.textContent = "Show the draft";
        } else {
          finish();
        }
        return;
      }
      label.textContent = "Finish the demo";
      status.textContent = "Holding the shortcut";
      demo.classList.add("playing");
      let tick = 0;
      timer = setInterval(() => {
        tick++;
        if (tick === 1) letter.textContent = "";
        if (tick === 15) status.textContent = "Key released · Inserting text";
        if (tick > 15) letter.textContent = sample.slice(0, (tick - 15) * 3);
        if ((tick - 15) * 3 >= sample.length) finish();
      }, 95);
    });
  }

  // Language example
  const choices = document.querySelector(".choices");
  const suggestion = get("suggestion");
  if (choices && suggestion) {
    choices.hidden = false;
    const samples = [
      suggestion.textContent,
      "¿Podrías enviarme las diapositivas antes de nuestra reunión del viernes?",
      "Pourrais-tu m’envoyer les diapositives avant notre réunion de vendredi ?"
    ];
    choices.querySelectorAll("button").forEach((button, index) => {
      button.hidden = false;
      button.addEventListener("click", () => {
        select(choices, button);
        suggestion.lang = ["en", "es", "fr"][index];
        suggestion.textContent = samples[index];
      });
    });
  }

  // Copy the setup prompt
  const copy = get("copy");
  const prompt = get("prompt");
  if (copy && prompt) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(prompt.textContent);
        get("copied").textContent = "Copied. Paste it into TritonAI Harness.";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(prompt);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
        get("copied").textContent = "Use your device’s Copy command on the selected prompt.";
      }
    });
  }
})();
