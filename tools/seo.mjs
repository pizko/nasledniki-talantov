// Собирает docs/seo.csv из готовой боевой сборки: npm run build:prod && node tools/seo.mjs
import fs from "node:fs"; import path from "node:path";
const q = (s) => `"${String(s ?? "").replace(/&nbsp;| /g, " ").replace(/"/g, '""').trim()}"`, out = ["URL,Title,Description,H1,Canonical,Индексация,Schema.org"];
for (const f of fs.readdirSync("dist", { recursive: true }).filter((f) => f.endsWith(".html")).sort()) {
  const s = fs.readFileSync(path.join("dist", f), "utf8"), m = (r) => s.match(r)?.[1];
  out.push(["/" + f.replace(/index\.html$/, (x, i) => (i || f === "index.html" ? "" : x)), m(/<title>([^<]*)/), m(/name="description" content="([^"]*)/), m(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "), m(/canonical" href="([^"]*)/), m(/name="robots" content="([^"]*)/), [...new Set([...s.matchAll(/schema\.org\/(\w+)/g)].map((x) => x[1]))].join(" ")].map(q).join(","));
}
fs.writeFileSync("docs/seo.csv", "﻿" + out.join("\n")); console.log("Строк:", out.length - 1);
