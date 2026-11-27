// Reads image files from public/images at build time, so adding a
// photo is just a matter of dropping it in the right folder.
import fs from "node:fs";
import path from "node:path";

const IMAGE_ROOT = path.join(process.cwd(), "public", "images");
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;
const RATIOS = ["3 / 2", "2 / 3", "1 / 1", "4 / 5", "3 / 2", "5 / 4"];

// Reads width/height from the file header (JPEG, PNG, WebP) so the layout
// can respect each photo's shape without loading it first.
function readSize(file) {
  try {
    const fd = fs.openSync(file, "r");
    const buf = Buffer.alloc(65536);
    const len = fs.readSync(fd, buf, 0, buf.length, 0);
    fs.closeSync(fd);
    const b = buf.subarray(0, len);
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) {
          return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
        }
        i += 2 + b.readUInt16BE(i + 2);
      }
    } else if (b.toString("ascii", 1, 4) === "PNG") {
      return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    } else if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
      const t = b.toString("ascii", 12, 16);
      if (t === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
      if (t === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      if (t === "VP8L") {
        const v = b.readUInt32LE(21);
        return { width: (v & 0x3fff) + 1, height: ((v >> 14) & 0x3fff) + 1 };
      }
    }
  } catch {}
  return { width: 1600, height: 1067 };
}

function altFromName(name, context) {
  const base = name
    .replace(IMAGE_EXT, "")
    .replace(/[-_]+/g, " ")
    .replace(/^\d+\s*/, "")
    .trim();
  return base ? `${context}, ${base}` : context;
}

/** List the images in public/images/<segments...>, sorted by file name. */
export function listImages(segments = [], context = "Photograph by Rissa Kwek") {
  const dir = path.join(IMAGE_ROOT, ...segments);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => IMAGE_EXT.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((name) => ({
      name,
      src: "/images/" + [...segments, name].map(encodeURIComponent).join("/"),
      alt: altFromName(name, context),
      ...readSize(path.join(dir, name)),
    }));
}

/** Stand-in tiles shown until real photos are added. */
export function placeholders(count, label = "Your photo goes here") {
  return Array.from({ length: count }, (_, i) => ({
    placeholder: true,
    tone: i % 5,
    ratio: RATIOS[i % RATIOS.length],
    alt: label,
    label,
  }));
}

export function firstNamed(list, prefix) {
  return list.find((i) => i.name.toLowerCase().startsWith(prefix));
}

export function eventCover(category, event) {
  const list = listImages([category.slug, event.slug], event.title);
  return firstNamed(list, "cover") ?? list[0] ?? null;
}

export function categoryCover(category) {
  const own = listImages([category.slug], category.title);
  const direct = firstNamed(own, "cover") ?? own[0];
  if (direct) return direct;
  const featured = listImages([category.slug, "featured"], category.title)[0];
  if (featured) return featured;
  for (const ev of category.events) {
    const c = eventCover(category, ev);
    if (c) return c;
  }
  return null;
}

/** Slides for a category carousel: its "featured" folder, else event covers. */
export function categorySlides(category) {
  const featured = listImages([category.slug, "featured"], category.title);
  if (featured.length) return featured;
  const covers = category.events
    .map((ev) => {
      const c = eventCover(category, ev);
      return c
        ? { ...c, caption: ev.title, href: `/work/${category.slug}/${ev.slug}` }
        : null;
    })
    .filter(Boolean);
  return covers.length ? covers : placeholders(5);
}
