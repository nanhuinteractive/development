import { APPS_DATA } from "@/lib/apps-data";

export const dynamic = "force-static";

export function GET() {
  const origin = "https://apps.nanhuinteractive.dev";
  const products = APPS_DATA.map(app => `- [${app.name}](${origin}/${app.slug}) — ${app.tagline}`);
  const content = [
    "# Nanhu Apps",
    "> Native iOS applications and available software assets from Nanhu Interactive.",
    "## Product catalogue",
    products.join("\n"),
    `- [App acquisition inquiries](${origin}/acquisitions)`,
    `- [Apps sitemap](${origin}/sitemap.xml)`,
    "## Website projects",
    "- [Nanhu Interactive](https://nanhuinteractive.dev/services) handles custom web design and Next.js development for US and EU teams.",
  ].join("\n\n");
  return new Response(content + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
