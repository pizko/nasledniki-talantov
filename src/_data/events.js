// Афиша. start/end — даты поездки, contest — конкурсный день. deadline — срок подачи из положения.
// Статус в HTML считается на дату сборки, а /assets/js/status.js пересчитывает его в браузере.
const M = ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
const list = [
  { slug: "ekaterinburg-2027-01-17", oldId: "ekaterinburg-17-01-1794220693719", city: "Екатеринбург", in: "в Екатеринбурге", season: "2026–2027", start: "2027-01-16", end: "2027-01-18", contest: "2027-01-17", tz: "+05:00", deadline: "2026-12-25", deadlineStay: "2026-12-14",
    venue: "Центр культуры «Урал»", street: "ул. Студенческая, 3", stage: "14 × 14 м, профессиональный линолеум", seats: 586, photo: "g04", poster: "ekb-poster", doc: "ekb.pdf", docInfo: "PDF, 15 страниц, 0,5 МБ",
    jury: ["j-smirnov-sergey", "j-mehdiev-ramil", "j-gurvich-ekaterina", "j-kazakov"],
    fees: [["Соло, до 3 минут", "5 000 ₽"], ["Малая форма, до 5 человек", "2 500 ₽ с человека"], ["Ансамбль, 6–10 человек", "1 300 ₽ с человека"], ["Ансамбль, 11–25 человек", "1 000 ₽ с человека"], ["Большая форма, от 26 человек", "800 ₽ с человека"]], calc: true,
    hotels: [["«Маринс Парк Отель» 3*", "ул. Челюскинцев, 106, рядом с вокзалом"], ["«Октябрьская» 4*", "ул. Софьи Ковалевской, 17, в 10 минутах ходьбы от «Урала»"]] },
  { slug: "moskva-2026-12-12", oldId: "moskva-1793097006390", city: "Москва", in: "в Москве", season: "2026–2027", start: "2026-12-11", end: "2026-12-13", contest: "2026-12-12", tz: "+03:00", deadline: "2026-12-05",
    venue: "ММЦ «Планета КВН»", street: "ул. Шереметьевская, 2", stage: "18 × 8,3 м, профессиональный линолеум", seats: 800, photo: "g09", poster: "msk-poster", doc: "msk.docx", docInfo: "DOCX, 0,3 МБ", jury: ["j-mehdiev-ramil", "j-shuk-olga", "j-kazakov"] },
  { oldId: "summer-camp", city: "Летние сборы", season: "2025–2026", start: "2026-07-31", end: "2026-08-09", venue: "Выездной интенсив с проживанием" },
  { oldId: "yaroslavl-1", city: "Ярославль", season: "2025–2026", start: "2026-05-16", venue: "ДК «Нефтяник»" , photo: "g02" },
  { oldId: "volgograd-1", city: "Волгоград", season: "2025–2026", start: "2026-04-24", end: "2026-04-26", venue: "" },
  { oldId: "moscow-2", city: "Москва", season: "2025–2026", start: "2026-03-14", venue: "КЦ «ЗИЛ»" },
  { oldId: "kazan-1", city: "Казань", season: "2025–2026", start: "2026-02-21", end: "2026-02-23", venue: "Детский центр «Экият»", photo: "g10" },
  { oldId: "moscow-1", city: "Москва", season: "2025–2026", start: "2026-02-15", venue: "КЗ «Королевский», Останкино" },
  { oldId: "spb-1", city: "Санкт-Петербург", season: "2025–2026", start: "2026-02-13", end: "2026-02-15", venue: "" },
  { city: "Москва", season: "2025–2026", start: "2025-11-08", venue: "Культурный центр «Строгино»" },
  { city: "Удельная", season: "2025–2026", start: "2025-10-25", venue: "ДК «Победа»" },
  { city: "Москва", season: "Раньше", start: "2025-05-17", venue: "Театр «Золотое кольцо»" },
  { city: "Москва", season: "Раньше", start: "2023-11-16", end: "2023-11-19", venue: "КЗ «Останкино»" },
];
const p = (s) => s.split("-").map(Number);
const range = (a, b) => { const [y, m, d] = p(a); if (!b || a === b) return `${d} ${M[m - 1]} ${y}`; const [Y, N, D] = p(b); return m === N ? `${d}–${D} ${M[m - 1]} ${y}` : `${d} ${M[m - 1]} – ${D} ${M[N - 1]} ${Y}`; };
const today = new Date().toISOString().slice(0, 10);
export default list.map((e) => {
  const end = e.end || e.start, c = e.contest || e.start, [y, m, d] = p(c);
  const st = end < today ? "past" : e.deadline && e.deadline < today ? "late" : e.deadline ? "open" : "soon";
  return { ...e, end, contest: c, day: d, month: M[m - 1], year: y, monthNum: m, dates: range(e.start, e.end), contestText: range(c), deadlineText: e.deadline && range(e.deadline), stayText: e.deadlineStay && range(e.deadlineStay), url: e.slug ? `/events/${e.slug}/` : null, status: st, statusText: { past: "Прошёл", late: "Места уточняйте", open: "Приём открыт", soon: "Скоро" }[st] };
});
