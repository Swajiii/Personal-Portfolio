import fs from "node:fs";
import path from "node:path";

const IMAGE_PATTERN = /\.(avif|gif|jpe?g|png|webp)$/i;

export function getGalleryPhotos() {
  const directory = path.join(process.cwd(), "public", "gallery");

  if (!fs.existsSync(directory)) {
    return [];
  }

  return fs
    .readdirSync(directory)
    .filter((file) => IMAGE_PATTERN.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => ({
      src: `/gallery/${encodeURIComponent(file)}`,
      alt: file.replace(IMAGE_PATTERN, "").replace(/[-_]+/g, " "),
    }));
}
