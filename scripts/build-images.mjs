// تبدیل عکس‌های اصلی (source-images) به WebP بهینه و ساخت فایل داده‌ی عکس‌ها.
// اجرا:  node scripts/build-images.mjs
//
// ورودی:
//   source-images/<slug>/hero.png     بهترین عکس افقی (بالای صفحه‌ی پروژه)
//   source-images/<slug>/cover.png    اختیاری: عکس کارت پروژه (اگر نباشد، hero)
//   source-images/<slug>/disc.png     اختیاری: عکس عمودی کادر طلایی (اگر نباشد، اولین عمودی)
//   source-images/<slug>/01.png ...   بقیه‌ی عکس‌ها به ترتیب شماره (گالری)
//   source-images/site/*.png          عکس‌های عمومی سایت (hero-01 و ...)
//
// خروجی:
//   public/images/projects/<slug>/*.webp
//   public/images/site/*.webp
//   src/data/project-images.generated.ts

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "source-images";
const OUT_PROJECTS = path.join("public", "images", "projects");
const OUT_SITE = path.join("public", "images", "site");
const GENERATED = path.join("src", "data", "project-images.generated.ts");

const EXT = /\.(jpe?g|png|webp)$/i;
const HERO_MAX = 2000; // حداکثر عرض hero و عکس‌های اسلایدر
const GALLERY_MAX = 1600; // حداکثر عرض بقیه
const QUALITY = 82;

const warnings = [];
const base = (file) => path.parse(file).name;
const isPortrait = (i) => i.height > i.width;

// عکس‌هایی که اسمشان عدد است به ترتیب عددی، بقیه بعد از آن‌ها به ترتیب الفبا
function sortKey(file) {
  const n = base(file);
  return /^\d+$/.test(n) ? [0, Number(n), ""] : [1, 0, n.toLowerCase()];
}
function byName(a, b) {
  const x = sortKey(a);
  const y = sortKey(b);
  return x[0] - y[0] || x[1] - y[1] || x[2].localeCompare(y[2]);
}

// ابعاد واقعی (با درنظر گرفتن چرخش EXIF)
async function dimsOf(file) {
  const m = await sharp(file).metadata();
  const swap = m.orientation && m.orientation >= 5;
  return swap
    ? { width: m.height, height: m.width }
    : { width: m.width, height: m.height };
}

async function convert(file, outFile, maxWidth) {
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const info = await sharp(file)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(outFile);
  return { width: info.width, height: info.height };
}

// چیدمان گالری: افقی‌ها تکی. عمودی‌ها دوتادو‌تا (اگر ۳ تا مانده باشد، یک ردیف ۳تایی).
function buildBlocks(items) {
  const used = new Set();
  const blocks = [];

  for (const item of items) {
    if (used.has(item)) continue;

    if (!isPortrait(item)) {
      used.add(item);
      blocks.push([[item]]);
      continue;
    }

    const left = items.filter((x) => isPortrait(x) && !used.has(x));
    const take = left.length === 3 ? 3 : left.length >= 2 ? 2 : 1;
    const group = left.slice(0, take);
    group.forEach((g) => used.add(g));
    blocks.push(group.map((g) => [g]));
  }

  return blocks;
}

async function processProject(slug) {
  const dir = path.join(SRC, slug);
  const files = fs
    .readdirSync(dir)
    .filter((f) => EXT.test(f))
    .sort(byName);

  const find = (name) => files.find((f) => base(f).toLowerCase() === name);
  let heroFile = find("hero");
  const coverFile = find("cover");
  let discFile = find("disc");
  let rest = files.filter((f) => ![heroFile, coverFile, discFile].includes(f));

  const withDims = async (f) => ({ file: f, ...(await dimsOf(path.join(dir, f))) });
  let items = await Promise.all(rest.map(withDims));

  // hero نبود: اولین عکس افقی
  if (!heroFile) {
    const firstLandscape = items.find((i) => !isPortrait(i));
    if (firstLandscape) {
      heroFile = firstLandscape.file;
      items = items.filter((i) => i !== firstLandscape);
      warnings.push(`${slug}: فایل hero نبود، ${heroFile} به‌جایش استفاده شد`);
    } else {
      warnings.push(`${slug}: فایل hero نیست و عکس افقی هم پیدا نشد`);
    }
  }

  const out = path.join(OUT_PROJECTS, slug);
  const url = (name) => `/images/projects/${slug}/${name}.webp`;
  const result = { hero: null, cover: null, disc: null, gallery: [] };

  if (heroFile) {
    const d = await convert(path.join(dir, heroFile), path.join(out, "hero.webp"), HERO_MAX);
    result.hero = { path: url("hero"), ...d };
    if (d.height > d.width) {
      warnings.push(`${slug}: عکس hero عمودی است و بالای صفحه بریده دیده می‌شود`);
    }
    if (d.width < 1600) {
      warnings.push(`${slug}: عرض hero فقط ${d.width} پیکسل است (برای تمام‌صفحه کم است)`);
    }
  }

  if (coverFile) {
    const d = await convert(path.join(dir, coverFile), path.join(out, "cover.webp"), GALLERY_MAX);
    result.cover = { path: url("cover"), ...d };
  } else {
    result.cover = result.hero;
  }

  // disc: عکس عمودی کادر طلایی
  if (discFile) {
    const d = await convert(path.join(dir, discFile), path.join(out, "disc.webp"), GALLERY_MAX);
    result.disc = { path: url("disc"), ...d };
  } else {
    const firstPortrait = items.find(isPortrait);
    if (firstPortrait) {
      const d = await convert(
        path.join(dir, firstPortrait.file),
        path.join(out, "disc.webp"),
        GALLERY_MAX
      );
      result.disc = { path: url("disc"), ...d };
      items = items.filter((i) => i !== firstPortrait);
    } else if (result.hero && isPortrait(result.hero) && items.length === 0) {
      // پروژه‌ای که فقط یک عکس عمودی دارد: همان عکس در کادر طلایی هم می‌آید
      result.disc = result.hero;
    }
  }

  // گالری
  let counter = 0;
  const placed = new Map();
  for (const item of items) {
    counter += 1;
    const name = `gallery-${String(counter).padStart(2, "0")}`;
    const d = await convert(path.join(dir, item.file), path.join(out, `${name}.webp`), GALLERY_MAX);
    placed.set(item, { name, path: url(name), ...d });
  }

  const blocks = buildBlocks(items).map((columns, index) => ({
    id: `b${index + 1}`,
    columns: columns.map((column) => column.map((item) => placed.get(item))),
  }));

  return { slug, files: files.length, ...result, blocks };
}

// ---------- اجرا ----------

if (!fs.existsSync(SRC)) {
  console.error(`پوشه‌ی ${SRC} پیدا نشد. این دستور را داخل پوشه‌ی پروژه اجرا کن.`);
  process.exit(1);
}

fs.rmSync(OUT_PROJECTS, { recursive: true, force: true });

const slugs = fs
  .readdirSync(SRC, { withFileTypes: true })
  .filter((e) => e.isDirectory() && e.name !== "site")
  .map((e) => e.name)
  .sort();

const projects = [];
for (const slug of slugs) projects.push(await processProject(slug));

// عکس‌های عمومی سایت (همان اسم، فقط WebP می‌شوند)
const siteDir = path.join(SRC, "site");
const siteOut = [];
if (fs.existsSync(siteDir)) {
  const walk = (dir, prefix = "") =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory()
        ? walk(path.join(dir, e.name), `${prefix}${e.name}/`)
        : EXT.test(e.name)
          ? [`${prefix}${e.name}`]
          : []
    );
  for (const rel of walk(siteDir).sort(byName)) {
    const name = rel.replace(/\.[^.]+$/, "");
    const d = await convert(
      path.join(siteDir, rel),
      path.join(OUT_SITE, `${name}.webp`),
      HERO_MAX
    );
    siteOut.push({ name, ...d });
  }
}

// ---------- فایل داده ----------

const img = (i) => (i ? `i("${i.path}", ${i.width}, ${i.height})` : "null");
const gimg = (i) =>
  `{ name: "${i.name}", ...i("${i.path}", ${i.width}, ${i.height}) }`;

const body = projects
  .map((p) => {
    const gallery = p.blocks
      .map(
        (b) =>
          `      { id: "${b.id}", columns: [${b.columns
            .map((c) => `[${c.map(gimg).join(", ")}]`)
            .join(", ")}] },`
      )
      .join("\n");
    return `  "${p.slug}": {
    hero: ${img(p.hero)},
    cover: ${img(p.cover)},
    disc: ${img(p.disc)},
    plan: null,
    home: [],
    gallery: [
${gallery}
    ],
  },`;
  })
  .join("\n");

fs.mkdirSync(path.dirname(GENERATED), { recursive: true });
fs.writeFileSync(
  GENERATED,
  `// این فایل را اسکریپت scripts/build-images.mjs می‌سازد. دستی ویرایشش نکن.
import { asset } from "@/lib/asset";
import type { GalleryBlock, Img } from "./projects";

export interface ProjectImages {
  hero: Img | null;
  cover: Img | null;
  disc: Img | null;
  plan: Img | null;
  home: Img[];
  gallery: GalleryBlock[];
}

const i = (path: string, width: number, height: number): Img => ({
  src: asset(path),
  width,
  height,
});

export const projectImages: Record<string, ProjectImages> = {
${body}
};
`
);

// ---------- گزارش ----------

console.log("\nپروژه‌ها:");
for (const p of projects) {
  const portraits = p.blocks.flatMap((b) => b.columns.flat()).filter(isPortrait).length;
  const total = p.blocks.flatMap((b) => b.columns.flat()).length;
  console.log(
    `  ${p.slug.padEnd(18)} hero ${p.hero ? `${p.hero.width}x${p.hero.height}` : "—"}  ` +
      `disc ${p.disc ? "بله" : "خیر"}  گالری ${total} عکس (${portraits} عمودی)  بلوک‌ها: ${p.blocks.length}`
  );
}
console.log("\nعکس‌های سایت:");
for (const s of siteOut) console.log(`  ${s.name}.webp  ${s.width}x${s.height}`);

if (warnings.length) {
  console.log("\nهشدارها:");
  for (const w of warnings) console.log("  - " + w);
}
console.log("\nتمام شد. فایل داده: " + GENERATED);