import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: "/sitemap-images.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/video-sitemap.xml", destination: "https://apps.nanhuinteractive.dev/sitemap.xml", permanent: true },
    ];
  },
};

export default nextConfig;
