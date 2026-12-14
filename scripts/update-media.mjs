import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = "public";
const details = JSON.parse(await readFile("data/media-details.json", "utf8"));
const directory = "/images/portfolio";
const widths = [240, 400, 640, 960];
const socialImages = {
  "/images/partilha.jpg": "public/images/eventos/floral-26.jpeg",
  "/images/partilha-cenario-dinossauros.jpg": "public/images/cenarios/8.webp",
};
await mkdir(root + directory, { recursive: true });

const all = await readdir(root + "/images", { recursive: true });
const sources = all
  .filter((file) => /\.(webp|jpe?g|png|avif)$/i.test(file) && !file.startsWith("portfolio/"))
  .map((file) => "/images/" + file)
  .sort((a, b) => Number(Boolean(details[b])) - Number(Boolean(details[a])) || a.localeCompare(b, "pt-BR", { numeric: true }));

const used = new Map();
const photos = [];
const inventory = [];
let incomplete = false;

for (const src of sources) {
  const info = details[src];
  const original = info?.original ?? root + src;
  if (socialImages[src]) {
    inventory.push({ original: socialImages[src], src, status: "derivada para compartilhamento" });
    continue;
  }
  if (src.startsWith("/images/logo/")) {
    inventory.push({ original, src, status: "identidade visual" });
    continue;
  }

  try {
    const buffer = await readFile(root + src);
    const digest = createHash("sha256").update(buffer).digest("hex");
    const kept = used.get(digest);
    if (kept) {
      inventory.push({ original, src, status: "duplicata binária", canonical: kept.src, id: kept.id });
      continue;
    }

    if (!info?.alt || !info?.category) {
      inventory.push({ original, src, status: "metadados pendentes" });
      incomplete = true;
      continue;
    }

    const { width, height, orientation } = await sharp(buffer).metadata();
    const rotated = orientation >= 5 && orientation <= 8;
    const naturalWidth = rotated ? height : width;
    const naturalHeight = rotated ? width : height;
    const id = path.basename(path.dirname(src)) + "-" + path.parse(src).name;
    const variants = await Promise.all(widths.filter((size) => size < naturalWidth).map(async (size) => {
      const url = directory + "/" + id + "-" + digest.slice(0, 10) + "-" + size + ".webp";
      await sharp(buffer).rotate().resize({ width: size }).webp({ quality: 82 }).toFile(root + url);
      return { url, width: size };
    }));

    const item = {
      id, type: "photo", src, width: naturalWidth, height: naturalHeight,
      variants: [...variants, { url: src, width: naturalWidth }],
      alt: info.alt, category: info.category, work: info.work ?? null, order: info.order ?? null,
    };
    photos.push(item);
    used.set(digest, item);
    inventory.push({ original, src, status: "galeria", id, variants: variants.map(({ url }) => url) });
  } catch (error) {
    inventory.push({ original, src, status: "inacessível ou incompatível", reason: error.message });
    incomplete = true;
  }
}

const save = (file, value) => writeFile(file, JSON.stringify(value, null, 2) + "\n");
await save("docs/media-inventory.json", inventory);
if (incomplete) {
  console.error("Revise os arquivos apontados em docs/media-inventory.json.");
  process.exitCode = 1;
} else {
  await save("data/portfolio.generated.json", photos);
  console.log(`${photos.length} fotos distintas, ${inventory.filter(({ canonical }) => canonical).length} duplicatas binárias.`);
}
