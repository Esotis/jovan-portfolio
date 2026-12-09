import type { NextConfig } from "next";

const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 828, 1080, 1280, 1920],
    imageSizes: [60, 72, 128, 256, 360, 380, 420],
    minimumCacheTTL: 60 * 60 * 24 * 7,
  },
  experimental: { optimizePackageImports: ["react-icons/fa", "react-icons/si", "framer-motion"] },
  compiler: { removeConsole: { exclude: ["error", "warn"] } },
  async headers() {
    return [{ source: "/img/:path*", headers: cache }, { source: "/docs/:path*", headers: cache }];
  },
  // pdfjs-dist menyebut modul "canvas" khusus Node; di browser tidak dipakai
  webpack: (cfg) => { cfg.resolve.alias.canvas = false; return cfg; },
};
export default config;
