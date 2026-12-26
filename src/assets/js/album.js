const links = [...document.querySelectorAll("[data-album] a")], box = document.querySelector(".light"), img = box.querySelector("img"), cap = box.querySelector("p"); let i = 0;
const show = (n) => { i = (n + links.length) % links.length; img.src = links[i].href; img.alt = links[i].querySelector("img").alt; cap.textContent = `${i + 1} из ${links.length}. ${img.alt}`; };
links.forEach((a, n) => a.addEventListener("click", (e) => { e.preventDefault(); show(n); box.showModal(); }));
box.querySelector("[data-close]").addEventListener("click", () => box.close());
box.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => show(i + Number(b.dataset.step))));
box.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") show(i + 1); if (e.key === "ArrowLeft") show(i - 1); });
box.addEventListener("close", () => links[i].focus());
