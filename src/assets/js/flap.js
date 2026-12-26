// Перекидное табло: названия городов «перелистываются» один раз при появлении.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, ABC = "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ";
export function flap(el) {
  if (calm || el.dataset.busy) return; const text = el.textContent, t0 = performance.now(); el.dataset.busy = 1; el.setAttribute("aria-label", text);
  (function go(t) {
    const n = Math.floor((t - t0) / 38);
    el.textContent = [...text].map((c, i) => (n > i + 3 || !/[а-яё]/i.test(c) ? c : i > n ? " " : ABC[(n * 7 + i * 5) % ABC.length][i ? "toLowerCase" : "toString"]())).join("");
    if (n < text.length + 4) requestAnimationFrame(go); else { el.textContent = text; el.removeAttribute("aria-label"); delete el.dataset.busy; }
  })(t0);
}
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); flap(e.target); } }), { threshold: 0.6 });
document.querySelectorAll("[data-flap]").forEach((el) => io.observe(el));
