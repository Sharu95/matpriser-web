// Scroll-enter reveals. Content is visible without JS: .js-reveal is set before first paint
// (BaseLayout) and removed again by a fallback timer if this module never runs.
const root = document.documentElement;

function init() {
  root.dataset.revealReady = "true";
  if (!root.classList.contains("js-reveal")) return;

  document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
    group.querySelectorAll<HTMLElement>(":scope > *").forEach((child, i) => {
      child.dataset.reveal ??= "up";
      child.style.setProperty("--reveal-i", String(Math.min(i, 6)));
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0 },
  );
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => observer.observe(el));
}

init();
