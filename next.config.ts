import type { NextConfig } from "next";

/** Set at build time for GitHub Pages, e.g. "/Dev-Folio" */
const basePath = process.env.GITHUB_PAGES_BASE || "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(basePath
    ? {
        output: "export" as const,
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
      }
    : {}),
  images: {
    unoptimized: true,
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
