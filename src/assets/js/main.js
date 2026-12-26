// Меню: Esc закрывает и возвращает фокус
const menu = document.querySelector(".menu");
if (menu) {
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); } });
  document.addEventListener("click", (e) => { if (menu.open && (!menu.contains(e.target) || e.target.closest("nav a"))) menu.open = false; });
}
