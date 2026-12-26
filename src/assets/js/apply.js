// Заявка собирается в текст письма прямо в браузере. Сайт ничего не отправляет и не хранит.
const form = document.querySelector("[data-apply]"), pre = document.querySelector(".letter-out pre"), out = document.querySelector("[data-out]"), said = document.querySelector("[data-copied]");
const good = (f) => (f.type === "tel" ? /^[78]?\d{10}$/.test(f.value.replace(/\D/g, "")) : f.type === "email" ? /^\S+@\S+\.\S+$/.test(f.value.trim()) : f.value.trim().length > 1);
const req = [...form.querySelectorAll("[required]")];
const test = (f) => { const ok = good(f); f.setAttribute("aria-invalid", !ok); document.getElementById("x-" + f.name).hidden = ok; return ok; };
const want = new URLSearchParams(location.search).get("event"); if (want && [...form.elements.event.options].some((o) => o.value === want)) form.elements.event.value = want;
req.forEach((f) => f.addEventListener("change", () => { if (f.hasAttribute("aria-invalid")) test(f); }));
form.addEventListener("submit", (e) => {
  e.preventDefault(); const bad = req.filter((f) => !test(f)); if (bad.length) return bad[0].focus();
  const lines = [...form.querySelectorAll("[data-label]")].filter((f) => f.value.trim()).map((f) => `${f.dataset.label}: ${f.tagName === "SELECT" ? f.selectedOptions[0].text : f.value.trim()}`);
  pre.textContent = "Заявка на конкурс «Наследники талантов»\n\n" + lines.join("\n"); pre.hidden = false; out.hidden = false; document.querySelector("[data-hint]").textContent = "Проверьте текст и отправьте письмо. Заявка принята, когда оргкомитет ответит вам на почту.";
  out.querySelector("a").href = `mailto:${form.dataset.to}?subject=${encodeURIComponent("Заявка: " + form.elements.team.value.trim())}&body=${encodeURIComponent(pre.textContent)}`;
  pre.focus();
});
document.querySelector("[data-copy]").addEventListener("click", async () => { try { await navigator.clipboard.writeText(pre.textContent); said.textContent = "Скопировано."; } catch { said.textContent = "Не получилось скопировать. Выделите текст вручную."; } });
