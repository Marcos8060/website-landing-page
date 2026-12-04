import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site (`out/`), deployable to Vercel or any static host.
  // cacheComponents / partialPrefetching are not supported with static export.
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // Must match lib/image-widths.ts
    deviceSizes: [640, 828, 1080, 1200, 1920],
    imageSizes: [384],
    qualities: [75],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
