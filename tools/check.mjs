// Проверка готовой сборки: node tools/check.mjs [PATH_PREFIX]
import fs from "node:fs";
import path from "node:path";
const root = "dist", prefix = process.env.PATH_PREFIX || "/";
const files = fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".html"));
const err = [], titles = new Map(), descs = new Map();
for (const f of files) {
  const s = fs.readFileSync(path.join(root, f), "utf8"), bad = (m) => err.push(`${f}: ${m}`);
  if (/<style[\s>]/i.test(s)) bad("тег <style>");
  if (/\sstyle=/i.test(s)) bad("атрибут style");
  if (/<[^>]+\son[a-z]+=/i.test(s)) bad("обработчик в HTML");
  if (/<script(?![^>]*\ssrc=)/i.test(s)) bad("встроенный скрипт");
  if ((s.match(/<h1[\s>]/g) || []).length !== 1) bad("H1 не один");
  const t = s.match(/<title>([^<]*)/)?.[1], d = s.match(/name="description" content="([^"]*)/)?.[1];
  if (!t) bad("нет title"); if (!d) bad("нет description");
  for (const [m, v, n] of [[titles, t, "title"], [descs, d, "description"]]) { if (m.has(v)) bad(`дубль ${n} с ${m.get(v)}`); m.set(v, f); }
  for (const k of ["canonical", "og:image", "og:title", "twitter:card", 'lang="ru"']) if (!s.includes(k)) bad("нет " + k);
  if (/\{\{|undefined|NaN/.test(s)) bad("незаполненный токен");
  const ids = [...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach((x) => bad("дубль id " + x));
  for (const m of s.matchAll(/<img(?![^>]*\salt=)[^>]*>/g)) bad("img без alt " + m[0].slice(0, 80));
  const urls = [...s.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const m of s.matchAll(/srcset="([^"]+)"/g)) urls.push(...m[1].split(",").map((x) => x.trim().split(" ")[0]));
  for (const u of urls) {
    if (/^(https?:|mailto:|tel:)/.test(u)) continue;
    const [p, hash] = u.split("#"), clean = p.split("?")[0];
    if (!clean) { if (hash && !ids.includes(hash)) bad("нет якоря #" + hash); continue; }
    if (!clean.startsWith(prefix)) { bad("ссылка мимо prefix: " + u); continue; }
    let t = path.join(root, decodeURI(clean.slice(prefix.length)));
    if (clean.endsWith("/")) t = path.join(t, "index.html");
    if (!fs.existsSync(t)) bad("битая ссылка " + u);
    else if (hash && t.endsWith(".html") && !fs.readFileSync(t, "utf8").includes(`id="${hash}"`)) bad("нет якоря " + u);
  }
}
console.log(`Страниц: ${files.length}, ошибок: ${err.length}`);
if (err.length) { console.log(err.slice(0, 60).join("\n")); process.exit(1); }
