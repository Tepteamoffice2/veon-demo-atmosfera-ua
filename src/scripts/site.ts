// Small islands of behaviour: menu, sticky call, situation tabs (home), Дім / Бізнес switch (finance).
// Everything works as plain anchors and visible content without JS.

// ---- Menu (390–1179) ----
const menu = document.querySelector<HTMLElement>("[data-menu]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");
function setMenu(open: boolean): void {
  if (!menu || !openBtn) return;
  menu.hidden = !open;
  openBtn.setAttribute("aria-expanded", String(open));
  document.documentElement.style.overflow = open ? "hidden" : "";
  if (open) closeBtn?.focus(); else openBtn.focus({ preventScroll: true });
}
openBtn?.addEventListener("click", () => setMenu(true));
closeBtn?.addEventListener("click", () => setMenu(false));
menu?.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
menu?.querySelectorAll<HTMLAnchorElement>("[data-menu-link]").forEach((a) =>
  a.addEventListener("click", () => { if (menu) menu.hidden = true; openBtn?.setAttribute("aria-expanded", "false"); document.documentElement.style.overflow = ""; }),
);

// ---- Sticky call: visible after the first screen ----
const sticky = document.querySelector<HTMLElement>("[data-sticky-call]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
if (sticky && hero && "IntersectionObserver" in window) {
  let heroIn = true;
  let contactsIn = false;
  const update = () => sticky.classList.toggle("is-on", !heroIn && !contactsIn);
  new IntersectionObserver(([e]) => { heroIn = e.isIntersecting; update(); }, { threshold: 0.15 }).observe(hero);
  if (contacts) new IntersectionObserver(([e]) => { contactsIn = e.isIntersecting; update(); }, { threshold: 0.2 }).observe(contacts);
} else if (sticky) {
  sticky.classList.add("is-on");
}

// ---- Tabs (WAI-ARIA tabs with arrow keys) ----
function initTabs(root: HTMLElement, onChange?: (tab: HTMLElement) => void): void {
  const tabs = Array.from(root.querySelectorAll<HTMLElement>("[role=tab]"));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") ?? ""));
  root.classList.add("is-tabs");
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j]?.toggleAttribute("data-inactive", !on);
    });
    if (focus) tabs[i].focus();
    onChange?.(tabs[i]);
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const k = (e as KeyboardEvent).key;
      let n = -1;
      if (k === "ArrowDown" || k === "ArrowRight") n = (i + 1) % tabs.length;
      if (k === "ArrowUp" || k === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (k === "Home") n = 0;
      if (k === "End") n = tabs.length - 1;
      if (n >= 0) { e.preventDefault(); select(n, true); }
    });
  });
  const start = Math.max(0, tabs.findIndex((t) => t.getAttribute("aria-selected") === "true"));
  select(start);
}

const situations = document.querySelector<HTMLElement>("[data-situations]");
if (situations) {
  const wire = situations.querySelector<HTMLElement>("[data-wire]");
  const list = situations.querySelector<HTMLElement>("[role=tablist]");
  const move = (tab: HTMLElement) => {
    if (!wire || !list) return;
    const y = tab.offsetTop + tab.offsetHeight / 2;
    wire.style.setProperty("--wire-y", `${y}px`);
  };
  initTabs(situations, move);
  window.addEventListener("resize", () => {
    const cur = situations.querySelector<HTMLElement>("[role=tab][aria-selected=true]");
    if (cur) move(cur);
  });
}
document.querySelectorAll<HTMLElement>("[data-switch]").forEach((el) => initTabs(el));
