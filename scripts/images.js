/* Image pipeline: downloads the Pexels originals, cuts them to the sizes the
   layout asks for, and writes AVIF + WebP + JPEG at 1x and 2x plus the manifest.
   Run: npm i sharp && node scripts/images.js */
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

/* Credit for each photo, as published on its Pexels page. */
const CREDITS = {
  5737830: "RDNE Stock project", 10445962: "MADEINEGYPT.CA", 13422410: "Mateusz Feliksik",
  33593100: "RDNE Stock project", 9133003: "RDNE Stock project", 37871273: "Yusuf Çelik",
  5191825: "Polina Tankilevitch", 37017244: "Zulfugar Karimov", 22673943: "RDNE Stock project",
  29323231: "İrem Karakaş", 33615818: "RDNE Stock project", 27676439: "RDNE Stock project",
  6653633: "RDNE Stock project", 36430023: "RDNE Stock project", 6223140: "RDNE Stock project",
  15162040: "RDNE Stock project", 38677835: "RDNE Stock project", 29847694: "RDNE Stock project"
};
const meta = {};
for (const id of Object.keys(CREDITS)) {
  meta[id] = { id, title: "", photographer: CREDITS[id], source: `https://www.pexels.com/photo/${id}/`, licence: "Pexels License — free for commercial use, no attribution required" };
}

const jobs = [
  { id: 5737830, name: "hero-chef", widths: [360, 720], ratio: "1:1", alt: { ar: "طاهية ترتدي مريلة بنية واقفة في مطبخها", en: "A chef in a brown apron standing in her kitchen" }, use: "hero" },
  { id: 10445962, name: "hero-dish", widths: [400, 800], ratio: "4:3", alt: { ar: "طبق كشري مصري بالعدس والصلصة", en: "A plate of Egyptian koshari with lentils and tomato sauce" }, use: "hero" },
  { id: 13422410, name: "course-knife", widths: [420, 840], ratio: "4:3", alt: { ar: "يد طاهٍ تقطّع خضاراً على لوح تقطيع", en: "A chef chopping vegetables on a cutting board" }, use: "course:kitchen-basics-knife" },
  { id: 33593100, name: "course-bread", widths: [420, 840], ratio: "4:3", alt: { ar: "يدان تعجنان العجين على سطح مغطى بالدقيق", en: "Hands kneading dough on a floured surface" }, use: "course:baladi-bread" },
  { id: 9133003, name: "course-egyptian", widths: [420, 840], ratio: "4:3", alt: { ar: " bowls of koshari ingredients: lentils, rice, chickpeas and tomato sauce", en: "Bowls of koshari ingredients: lentils, rice, chickpeas and tomato sauce" }, use: "course:egyptian-everyday" },
  { id: 37871273, name: "course-sweets", widths: [420, 840], ratio: "4:3", alt: { ar: "صينية بقلاوة بالفستق بعد الخبز", en: "A tray of freshly baked pistachio baklava" }, use: "course:oriental-sweets" },
  { id: 5191825, name: "course-salad", widths: [420, 840], ratio: "4:3", alt: { ar: "سلطة خضراء طازجة في طبق أبيض", en: "A fresh green salad in a white bowl" }, use: "course:mediterranean-healthy" },
  { id: 37017244, name: "course-grill", widths: [420, 840], ratio: "4:3", alt: { ar: "أسياخ مشاوي على شواية فحم", en: "Meat skewers on a charcoal grill" }, use: "course:grill-mastery" },
  { id: 22673943, name: "course-cake", widths: [420, 840], ratio: "4:3", alt: { ar: "شريحة كيك بطبقات الكريمة على طبق", en: "A slice of layered cake on a plate" }, use: "course:celebration-cakes" },
  { id: 29323231, name: "course-coffee", widths: [420, 840], ratio: "4:3", alt: { ar: "تحضير قهوة مقطّرة بالتقطير اليدوي", en: "Pour-over coffee brewing" }, use: "course:specialty-coffee" },
  { id: 33615818, name: "teacher-mona", widths: [200, 400], ratio: "1:1", alt: { ar: "الشيف منى عبد الرحمن بزي الطهاة الأبيض", en: "Chef Mona Abdelrahman in a white chef uniform" }, use: "instructor:mona-abdelrahman" },
  { id: 27676439, name: "teacher-karim", widths: [200, 400], ratio: "1:1", alt: { ar: "الشيف كريم فتحي في مطعمه", en: "Chef Karim Fathy in his restaurant" }, use: "instructor:karim-fathy" },
  { id: 6653633, name: "teacher-salma", widths: [200, 400], ratio: "1:1", alt: { ar: "الشيف سلمى الحاج تحضّر الطعام في مطبخها", en: "Chef Salma Elhag preparing food in her kitchen" }, use: "instructor:salma-elhag" },
  { id: 36430023, name: "teacher-youssef", widths: [200, 400], ratio: "1:1", alt: { ar: "الشيف يوسف شاكر في مطبخ المطعم", en: "Chef Youssef Shaker in the restaurant kitchen" }, use: "instructor:youssef-shaker" },
  { id: 6223140, name: "about-kitchen", widths: [520, 1040], ratio: "4:3", alt: { ar: "امرأتان تطبخان معاً في مطبخ منزلي", en: "Two women cooking together in a home kitchen" }, use: "about" },
  { id: 15162040, name: "learner-heba", widths: [96, 192], ratio: "1:1", alt: { ar: "هبة مصطفى", en: "Heba Mostafa" }, use: "testimonial:0" },
  { id: 38677835, name: "learner-ahmed", widths: [96, 192], ratio: "1:1", alt: { ar: "أحمد الجندي", en: "Ahmed Elgendy" }, use: "testimonial:1" },
  { id: 29847694, name: "learner-nour", widths: [96, 192], ratio: "1:1", alt: { ar: "نور الشريف", en: "Nour El Sherif" }, use: "testimonial:2" }
];

const outDir = path.join(__dirname, "..", "assets", "img", "photos");
const manifest = [];

function cropSize(w, ratio) {
  if (ratio === "1:1") return { w, h: w };
  if (ratio === "4:3") return { w, h: Math.round((w * 3) / 4) };
  return { w, h: w };
}

async function download(id) {
  const file = `/tmp/kouzina-originals/${id}.jpg`;
  if (fs.existsSync(file)) return file;
  fs.mkdirSync("/tmp/kouzina-originals", { recursive: true });
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download ${id}: ${res.status}`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  return file;
}

(async () => {
  for (const job of jobs) await download(job.id);
  for (const job of jobs) {
    const src = `/tmp/kouzina-originals/${job.id}.jpg`;
    if (!fs.existsSync(src)) { console.log("MISSING", job.id); continue; }
    const info = meta[String(job.id)] || { title: "", photographer: "unknown", source: `https://www.pexels.com/photo/${job.id}/`, licence: "Pexels License" };
    const entry = { name: job.name, use: job.use, source: info.source, photographer: info.photographer, title: info.title, licence: info.licence, alt: job.alt, files: [] };
    for (const w of job.widths) {
      const dim = cropSize(w, job.ratio);
      for (const fmt of ["avif", "webp", "jpeg"]) {
        const ext = fmt === "jpeg" ? "jpg" : fmt;
        const file = `${job.name}-${w}.${ext}`;
        let img = sharp(src).rotate().resize(dim.w, dim.h, { fit: "cover", position: job.use.startsWith("instructor") || job.use.startsWith("testimonial") || job.name === "hero-chef" ? sharp.strategy.attention : "centre" });
        if (fmt === "avif") img = img.avif({ quality: 52, effort: 5 });
        else if (fmt === "webp") img = img.webp({ quality: 74, effort: 5 });
        else img = img.jpeg({ quality: 76, mozjpeg: true, progressive: true });
        await img.toFile(path.join(outDir, file));
        entry.files.push({ file, format: ext, width: dim.w, height: dim.h, bytes: fs.statSync(path.join(outDir, file)).size });
      }
    }
    manifest.push(entry);
  }
  fs.writeFileSync(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 1));
  const total = manifest.reduce((n, m) => n + m.files.reduce((a, f) => a + f.bytes, 0), 0);
  console.log("images:", manifest.length, "files:", manifest.reduce((n, m) => n + m.files.length, 0), "total MB:", (total / 1048576).toFixed(2));
  for (const m of manifest.slice(0, 4)) console.log(m.name, m.files.map((f) => f.file + " " + Math.round(f.bytes / 1024) + "K").join(", "));
})();
