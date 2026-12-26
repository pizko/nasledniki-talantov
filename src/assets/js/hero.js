// Обложка-билет: ручное переключение конкурсов. Цифры сдвигаются вверх, фото закрывает шторка.
import { status } from "./status.js";
const root = document.querySelector("[data-bill]"), slides = [...root.querySelectorAll("[data-slide]")], nav = root.querySelector(".bill-nav");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches; let now = 0;
const TEXT = { past: "Прошёл", late: "Места уточняйте", open: "Приём открыт", soon: "Скоро" };
nav.hidden = slides.length < 2;
function set(name, value, dir) {
  const el = root.querySelector(`[data-b="${name}"]`); if (el.textContent === String(value)) return;
  if (calm) return void (el.textContent = value);
  el.animate([{ transform: "none", opacity: 1 }, { transform: `translateY(${-40 * dir}%)`, opacity: 0 }], { duration: 120, easing: "ease-in" }).onfinish = () => {
    el.textContent = value; el.animate([{ transform: `translateY(${40 * dir}%)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 120, easing: "ease-out" });
  };
}
function go(dir) {
  const old = slides[now]; now = (now + dir + slides.length) % slides.length; const el = slides[now], d = JSON.parse(el.dataset.slide);
  slides.forEach((s) => s.classList.remove("is-in", "is-out", "is-on")); old.classList.add("is-out"); el.classList.add("is-on", "is-in");
  for (const k of ["day", "month", "year", "city", "venue"]) set(k, d[k], dir);
  const st = root.querySelector('[data-b="status"]'), s = status(d.end, d.deadline); st.className = "st bill-st row-" + s; st.textContent = TEXT[s];
  const a = root.querySelector('[data-b="link"]'), base = document.querySelector(".logo").getAttribute("href").replace(/\/$/, "");
  a.setAttribute("href", base + d.url); a.textContent = s === "past" ? (d.url.includes("/events/") ? "О конкурсе" : "В календаре") : "Условия и взносы";
}
nav.querySelector("[data-next]").addEventListener("click", () => go(1));
nav.querySelector("[data-prev]").addEventListener("click", () => go(-1));
