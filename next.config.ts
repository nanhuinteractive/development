import type { NextConfig } from "next";

const PORTFOLIO_SLUGS = [
  "lumen-form", "pocket-orbit", "press-proof", "velvet-seat", "daybreak-roasters",
  "light-table", "lexicon-lab", "pawprint-house", "supper-script", "parcel-pilot",
  "kiln-club", "relay-cycle", "paper-moon", "room-to-room", "small-plot",
  "counterform", "side-b", "ridgeline", "night-frame", "warp-weft"
].join("|");

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: "/sitemap-images.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/video-sitemap.xml", destination: "https://apps.nanhuinteractive.dev/sitemap.xml", permanent: true },
      // Redirect legacy app marketplace paths
      { source: "/apps-site/:path*", destination: "/portfolio", permanent: true },
      { source: "/apps-site", destination: "/portfolio", permanent: true },
      { source: "/apps/:path*", destination: "/portfolio", permanent: true },
      { source: "/apps", destination: "/portfolio", permanent: true },
      { source: "/acquisitions/:path*", destination: "/services", permanent: true },
      { source: "/acquisitions", destination: "/services", permanent: true },
      { source: "/acquire", destination: "/services", permanent: true },
      { source: "/apps-studio", destination: "/portfolio", permanent: true },
      // Redirect portfolio projects to /portfolio/:slug
      {
        source: `/:slug(${PORTFOLIO_SLUGS})/:path*`,
        destination: "/portfolio/:slug/:path*",
        permanent: false,
      },
      {
        source: `/:slug(${PORTFOLIO_SLUGS})`,
        destination: "/portfolio/:slug",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
