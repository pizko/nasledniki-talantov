import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import fs from "node:fs";

const prefix = process.env.PATH_PREFIX || "/";
const preview = process.env.PREVIEW !== "0";
const site = JSON.parse(fs.readFileSync("src/_data/site.json", "utf8"));
const origin = preview ? process.env.SITE_ORIGIN || "http://localhost:8080" : site.origin;
const images = JSON.parse(fs.readFileSync("src/_data/images.json", "utf8"));
const abs = (p) => origin + (prefix + p).replace(/\/{2,}/g, "/");
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default function (cfg) {
  cfg.addPlugin(EleventyHtmlBasePlugin);
  cfg.addPassthroughCopy({ "src/assets": "assets", "src/static": "/" });
  cfg.addGlobalData("preview", preview);
  cfg.addGlobalData("buildDate", () => new Date().toISOString().slice(0, 10));
  cfg.addFilter("abs", abs);
  cfg.addFilter("json", (v) => JSON.stringify(v));
  cfg.addFilter("where", (arr, key, val) => arr.filter((x) => x[key] === val));
  cfg.addFilter("find", (arr, key, val) => arr.find((x) => x[key] === val));
  cfg.addFilter("limit", (arr, n) => arr.slice(0, n));
  cfg.addFilter("skip", (arr, n) => arr.slice(n));
  // Картинка: webp + jpg, ширины и размеры берутся из src/_data/images.json (tools/images.py)
  cfg.addShortcode("pic", (key, alt = "", sizes = "100vw", mode = "", cls = "") => {
    const i = images[key];
    if (!i) throw new Error("Нет картинки: " + key);
    const set = (ext) => i.widths.map((w) => `/assets/img/${key}-${w}.${ext} ${w}w`).join(", ");
    const load = mode === "eager" ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
    return `<picture${cls ? ` class="${cls}"` : ""}><source type="image/webp" srcset="${set("webp")}" sizes="${sizes}"><img src="/assets/img/${key}-${i.widths.at(-1)}.jpg" srcset="${set("jpg")}" sizes="${sizes}" width="${i.w}" height="${i.h}" alt="${esc(alt)}" ${load}></picture>`;
  });
  return { pathPrefix: prefix, dir: { input: "src", output: "dist" }, markdownTemplateEngine: "njk", htmlTemplateEngine: "njk" };
}
