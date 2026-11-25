import { readFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const images = JSON.parse(await readFile("content/media.json", "utf8"));
const widths = [240, 320, 480, 768, 1024, 1440, 1536];
for (const [url, dimensions] of Object.entries(images)) {
  const source = path.join("public", url);
  const original = await stat(source);
  const directory = path.join(
    "public/responsive",
    path.dirname(url).slice("/media/".length),
  );
  await mkdir(directory, { recursive: true });
  await Promise.all(
    widths
      .filter((width) => width < dimensions.width)
      .map(async (width) => {
        const file = path.join(
          directory,
          path.basename(url, ".webp") + "-" + width + ".webp",
        );
        const existing = await stat(file).catch(() => null);
        if (existing && existing.mtimeMs >= original.mtimeMs) return;
        await sharp(source)
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 84, effort: 4 })
          .toFile(file);
      }),
  );
}
console.log(
  "Responsive images ready for " + Object.keys(images).length + " photographs.",
);
