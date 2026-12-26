// Взнос за один номер — ставки из положения конкурса в Екатеринбурге 17.01.2027.
const box = document.querySelector("[data-calc]");
export const fee = (n) => (n === 1 ? 5000 : n <= 5 ? 2500 * n : n <= 10 ? 1300 * n : n <= 25 ? 1000 * n : 800 * n);
if (box) {
  const inp = box.querySelector("input"), out = box.querySelector("[data-fee]");
  const run = () => { const n = parseInt(inp.value, 10); out.textContent = n > 0 && n <= 200 ? fee(n).toLocaleString("ru-RU") + " ₽" : "укажите от 1 до 200"; };
  inp.addEventListener("input", run); box.addEventListener("submit", (e) => e.preventDefault());
}
