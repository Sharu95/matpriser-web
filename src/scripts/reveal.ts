// Scroll-enter reveals. Content is visible without JS; .js-reveal is set before first paint
// (see BaseLayout) and only when the user has not asked for reduced motion.
const root = document.documentElement;

function splitChars(el: HTMLElement) {
  if (el.dataset.split) return;
  const text = el.textContent?.trim() ?? "";
  const label = document.createElement("span");
  label.className = "visually-hidden";
  label.textContent = text;

  const visual = document.createElement("span");
  visual.setAttribute("aria-hidden", "true");
  let c = 0;
  text.split(/\s+/).forEach((word, wi, words) => {
    const w = document.createElement("span");
    w.className = "reveal-word";
    for (const ch of word) {
      const s = document.createElement("span");
      s.className = "reveal-char";
      s.style.setProperty("--reveal-c", String(c++));
      s.textContent = ch;
      w.append(s);
    }
    visual.append(w);
    if (wi < words.length - 1) visual.append(" ");
  });

  el.replaceChildren(label, visual);
  el.dataset.split = "true";
}

function init() {
  if (!root.classList.contains("js-reveal")) return;

  document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
    group.querySelectorAll<HTMLElement>(":scope > *").forEach((child, i) => {
      child.dataset.reveal ??= "up";
      child.style.setProperty("--reveal-i", String(Math.min(i, 6)));
    });
  });

  const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
  targets.forEach((el) => el.dataset.reveal === "chars" && splitChars(el));

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
  );
  targets.forEach((el) => observer.observe(el));
}

init();
