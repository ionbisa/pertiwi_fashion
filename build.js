const fs = require("node:fs");
const path = require("node:path");
const files = ["index.html", "style.css", "script.js", "robots.txt", "sitemap.xml"];
const assets = new Set();
for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  for (const [image] of source.matchAll(/img\/[\w./ -]+\.(?:jpe?g|png|webp|svg)/gi)) {
    if (!fs.existsSync(image)) throw new Error("Gambar tidak ditemukan: " + image);
    assets.add(image);
  }
}
for (const file of [...files, ...assets]) {
  const target = path.join("dist", file);
  fs.mkdirSync(path.dirname(target), {recursive:true});
  fs.copyFileSync(file, target);
}
console.log("Build selesai dengan", assets.size, "gambar.");
