// Старые ссылки event.html?id=… → новая страница конкурса.
const id = new URLSearchParams(location.search).get("id"), a = [...document.querySelectorAll("[data-old]")].find((x) => x.dataset.old === id);
if (a) location.replace(a.href);
