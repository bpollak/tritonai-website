// A scripted example. No audio input, live AI calls or saved preferences.
(() => {
  const get = id => document.getElementById(id);
  const menu = get("menu");
  const sections = get("sections");
  const compact = matchMedia("(max-width: 860px)");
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

  // Each animated WebP plays once for four seconds. Keep the PNG until
  // the mascot is in view, especially for the FAQ below the fold.
  const listener = document.querySelector(".friend");
  function animateTriton(image) {
    const still = image.src;
    if (still.endsWith(".png")) {
      image.addEventListener("error", () => { image.src = still; }, {once:true});
    }
    // Assigning the same image URL restarts a finished animation on replay.
    image.src = still.replace(/\.png$/, "-motion.webp");
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.25) continue;
        observer.unobserve(entry.target);
        animateTriton(entry.target);
      }
    }, {threshold:0.25});
    observer.observe(listener);
    observer.observe(document.querySelector(".writing"));
  }

  const play = get("play");
  const letter = get("letter");
  const sample = letter.innerText;
  const status = get("demo-status");
  let timer;
  function finish() {
    clearInterval(timer);
    timer = undefined;
    letter.textContent = sample;
    get("demo").classList.remove("playing");
    status.textContent = "Draft ready for review · Nothing sent";
    play.querySelector("span").textContent = "Replay demo";
  }
  play.hidden = false;
  play.addEventListener("click", () => {
    if (timer !== undefined) return finish();
    const demo = get("demo");
    if (demo.getBoundingClientRect().bottom > innerHeight) {
      demo.scrollIntoView({block:"center"});
    }
    if (letter.textContent) animateTriton(listener);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      if (letter.textContent) {
        letter.textContent = "";
        status.textContent = "Holding the shortcut · Say your message";
        play.querySelector("span").textContent = "Show draft";
      } else {
        finish();
      }
      return;
    }
    play.querySelector("span").textContent = "Finish demo";
    status.textContent = "Example · Holding the shortcut";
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

  function select(group, choice) {
    for (const button of group.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button === choice));
    }
  }
  // Every Mac and Windows switch on the page stays in step. Without
  // JavaScript the page shows both platforms.
  const platforms = [...document.querySelectorAll(".switch.platform")];
  function changePlatform(os) {
    const mac = os === "mac";
    for (const group of platforms) select(group, group.querySelector(`[data-os="${os}"]`));
    for (const slot of document.querySelectorAll("[data-key]")) {
      const keycap = document.createElement("kbd");
      keycap.textContent = mac ? "Right Option" : "F8";
      slot.replaceChildren(keycap, mac ? " on Mac" : " on Windows");
    }
    try { localStorage.setItem("dictation-platform", os); } catch {}
    for (const item of document.querySelectorAll("[data-mac][data-win]")) {
      item.textContent = mac ? item.dataset.mac : item.dataset.win;
    }
    for (const item of document.querySelectorAll("[data-only]")) item.hidden = item.dataset.only !== os;
    const systems = document.querySelector("#setup .systems");
    if (systems) systems.dataset.os = os;
  }
  for (const group of platforms) {
    group.hidden = false;
    for (const button of group.querySelectorAll("button")) {
      button.addEventListener("click", () => changePlatform(button.dataset.os));
    }
  }
  let saved = null;
  try { saved = localStorage.getItem("dictation-platform"); } catch {}
  changePlatform(saved === "mac" || saved === "win" ? saved : /Windows/i.test(navigator.userAgent) ? "win" : "mac");

  const requests = document.querySelector(".requests");
  requests.hidden = false;
  const samples = [
    get("suggestion").textContent,
    "¿Podrías enviarme las diapositivas antes de nuestra reunión del viernes?",
    "Pourrais-tu m’envoyer les diapositives avant notre réunion de vendredi ?"
  ];
  requests.querySelectorAll("button").forEach((button, index) => {
    button.hidden = false;
    button.addEventListener("click", () => {
      select(requests, button);
      get("suggestion").lang = ["en", "es", "fr"][index];
      get("suggestion").textContent = samples[index];
    });
  });

  get("copy").hidden = false;
  get("copy").addEventListener("click", async () => {
    const prompt = get("prompt");
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      get("copied").textContent = "Copied. Paste it into the TritonAI Harness.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(prompt);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      get("copied").textContent = "Use your device’s Copy command on the selected prompt.";
    }
  });
})();
