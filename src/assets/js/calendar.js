// Фильтры календаря. Выбор хранится в адресе, поэтому не теряется при возврате.
import { flap } from "./flap.js";
import { goal } from "./analytics.js";
const form = document.querySelector("[data-filters]"), rows = [...document.querySelectorAll("[data-row]")];
function apply(user) {
  const c = form.elements.city.value, m = form.elements.month.value; let n = 0;
  rows.forEach((r) => { const ok = (!c || r.dataset.city === c) && (!m || r.dataset.month === m); r.hidden = !ok; if (ok) { n++; if (user) flap(r.querySelector("[data-flap]")); } });
  document.querySelectorAll("[data-season]").forEach((s) => (s.hidden = !s.querySelector("[data-row]:not([hidden])")));
  document.querySelector("[data-empty]").hidden = n > 0; form.querySelector("[data-found]").textContent = c || m ? `Найдено: ${n}` : "";
  if (user) { const q = new URLSearchParams(); if (c) q.set("city", c); if (m) q.set("month", m); history.replaceState(null, "", location.pathname + (q.size ? "?" + q : "")); goal("calendar_filter"); }
}
const q = new URLSearchParams(location.search);
for (const k of ["city", "month"]) if (q.get(k)) form.elements[k].value = q.get(k);
if (form.elements.city.selectedIndex < 0) form.elements.city.value = ""; if (form.elements.month.selectedIndex < 0) form.elements.month.value = "";
form.addEventListener("change", () => apply(true)); form.addEventListener("submit", (e) => e.preventDefault()); form.addEventListener("reset", () => setTimeout(() => apply(true)));
apply(false);
