// Adds .is-visible to [data-reveal] and .is-on to [data-line] (bus segments) when they enter the viewport.
// Content stays visible without JS and with prefers-reduced-motion.
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
const lines = document.querySelectorAll<HTMLElement>("[data-line]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
  lines.forEach((el) => el.classList.add("is-on"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add(e.target.hasAttribute("data-line") ? "is-on" : "is-visible");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });
  items.forEach((el) => io.observe(el));
  lines.forEach((el) => io.observe(el));
}
