// Метрика и цели. Счётчик грузится только в боевой сборке и только после согласия (localStorage "stat-ok" = "1").
// В цели уходят лишь технические ID — без имён, телефонов и текста форм.
const id = Number(document.documentElement.dataset.metrika || 0);
const ok = () => { try { return localStorage.getItem("stat-ok") === "1"; } catch { return false; } };
export function start() {
  if (!id || !ok() || window.ym) return;
  window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  const s = document.createElement("script");
  s.async = true; s.src = "https://mc.yandex.ru/metrika/tag.js"; document.head.append(s);
  window.ym(id, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false });
}
export function goal(name, params) { if (window.ym && id) window.ym(id, "reachGoal", name, params); }
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-goal]");
  if (a) goal(a.dataset.goal, a.dataset.goalId ? { id: a.dataset.goalId } : undefined);
});
const box = document.querySelector("[data-consent]");
if (box && id) {
  let v = null; try { v = localStorage.getItem("stat-ok"); } catch {}
  if (v === null) box.hidden = false;
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    try { localStorage.setItem("stat-ok", b.value); } catch {}
    box.hidden = true; start();
  });
}
start();
