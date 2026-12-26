// Пересчёт статуса в браузере: сайт статический, а сроки идут. Даты — ГГГГ-ММ-ДД по московскому времени.
import "./flap.js";
export const today = () => new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
const TEXT = { past: "Прошёл", late: "Места уточняйте", open: "Приём открыт", soon: "Скоро" };
export const status = (end, deadline, now = today()) => (end < now ? "past" : deadline ? (deadline < now ? "late" : "open") : "soon");
document.querySelectorAll("[data-status]").forEach((el) => {
  const src = el.closest("[data-end]"); if (!src) return;
  const s = status(src.dataset.end, src.dataset.deadline);
  src.classList.remove("row-past", "row-late", "row-open", "row-soon"); src.classList.add("row-" + s); el.textContent = TEXT[s];
  if (s === "past") document.querySelector("[data-live]")?.toggleAttribute("hidden", true);
});
