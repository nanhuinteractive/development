import { NextResponse } from "next/server";
import { APPS_DATA } from "@/lib/apps-data";
import { SEO_LANDINGS } from "@/lib/seo-landing-data";

export async function GET() {
  const baseUrl = "https://apps.nanhuinteractive.dev";
  const now = new Date().toISOString();

  const staticUrls = [
    { loc: `${baseUrl}/`, priority: "1.0", changefreq: "weekly" },
    { loc: `${baseUrl}/showcase`, priority: "0.9", changefreq: "weekly" },
    { loc: `${baseUrl}/acquisitions`, priority: "0.9", changefreq: "weekly" },
    { loc: `${baseUrl}/acquisitions/presentation`, priority: "0.8", changefreq: "monthly" },
    { loc: `${baseUrl}/acquisitions/presentation-v2`, priority: "0.8", changefreq: "monthly" },
  ];

  const appUrls = APPS_DATA.flatMap((app) => [
    { loc: `${baseUrl}/${app.slug}`, priority: "0.9", changefreq: "weekly" },
    { loc: `${baseUrl}/${app.slug}/privacy`, priority: "0.5", changefreq: "monthly" },
    { loc: `${baseUrl}/${app.slug}/support`, priority: "0.6", changefreq: "monthly" },
  ]);

  const seoUrls = Object.keys(SEO_LANDINGS).map((slug) => ({
    loc: `${baseUrl}/${slug}`,
    priority: "0.8",
    changefreq: "weekly",
  }));

  const allUrls = [...staticUrls, ...appUrls, ...seoUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=43200",
    },
  });
}
