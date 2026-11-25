export const dynamic = "force-static";

export function GET() {
  const rules = [
    "User-agent: *", "Allow: /", "Disallow: /api/", "Disallow: /portal",
    "Disallow: /login", "Disallow: /apps-site/", "",
    "Sitemap: https://apps.nanhuinteractive.dev/sitemap.xml", "",
  ].join("\n");
  return new Response(rules, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
