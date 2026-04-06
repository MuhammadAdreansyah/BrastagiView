import type { NextConfig } from "next";

const basePath = "/BrastagiView";

const nextConfig: NextConfig = {
  basePath,
  assetPrefix: basePath,
  output: "export",
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      {
        protocol: "https",
        hostname: "source.unsplash.com",
      },
    ],
    qualities: [75, 100],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
