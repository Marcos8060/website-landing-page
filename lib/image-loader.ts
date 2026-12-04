"use client";

import { IMAGE_WIDTHS } from "./image-widths";

// Static export has no image server, so next/image asks this loader for a URL and
// we point it at the WebP variant pre-built by scripts/optimize-images.mjs.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const match = src.match(/^\/photos\/([^/]+)\.(jpe?g|png|webp)$/i);
  if (!match) return src;
  const w = IMAGE_WIDTHS.find((size) => size >= width) ?? IMAGE_WIDTHS[IMAGE_WIDTHS.length - 1];
  return `/photos/_opt/${match[1]}-${w}.webp`;
}
