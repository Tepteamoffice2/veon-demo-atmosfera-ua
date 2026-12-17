// Real client channels only (veon/client.json → company.contacts, socials with status "confirmed").
export const NOTE = "Розділ у розробці";

export const phoneFree = { label: "0 800 35 26 42", href: "tel:+380800352642" } as const;
export const phoneCity = { label: "044 545 71 04", href: "tel:+380445457104" } as const;
export const email = { label: "info@atmosfera.ua", href: "mailto:info@atmosfera.ua" } as const;
export const address = {
  label: "Київ, Берестейський проспект, 41А",
  full: "03057, Україна, м. Київ, Берестейський проспект, 41А",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Київ, Берестейський проспект, 41А"),
} as const;
export const legalName = "ТОВ «Атмосфера Інжиніринг»";

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/atmosfera.kyiv/" },
  { label: "Facebook", href: "https://www.facebook.com/AtmosferaUA" },
  { label: "YouTube", href: "https://www.youtube.com/@AtmosferaUasocial" },
] as const;

export const anchors = [
  { label: "Для дому", href: "#home" },
  { label: "Для бізнесу", href: "#business" },
  { label: "Накопичення", href: "#storage" },
  { label: "Фінансування", href: "#finance" },
  { label: "Контакти", href: "#contacts" },
] as const;

// Future pages of the full site: rendered as FutureLink, never as links to the current site.
export const futurePages = [
  "Калькулятор вартості",
  "Про компанію",
  "Відгуки",
  "Медіа",
  "Партнерам",
  "Atmosfera Academy",
  "Сервіс",
  "Політика конфіденційності",
] as const;
