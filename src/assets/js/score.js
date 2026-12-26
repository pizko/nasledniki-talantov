// Шкала из положения конкурса (баллы одного члена жюри).
const box = document.querySelector("[data-score]");
const T = [[50, "Претендент на Гран-при"], [45, "Лауреат I степени"], [40, "Лауреат II степени"], [35, "Лауреат III степени"], [30, "Дипломант I степени"], [25, "Дипломант II степени"], [20, "Дипломант III степени"], [0, "Меньше 20 баллов — без звания"]];
box.addEventListener("input", () => {
  let sum = 0; box.querySelectorAll("input").forEach((i) => { sum += +i.value; i.nextElementSibling.value = i.value; });
  box.querySelector("[data-sum]").textContent = sum; box.querySelector("[data-title]").textContent = T.find(([n]) => sum >= n)[1];
});
