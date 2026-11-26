import { agency, agencyUrl } from "@/lib/agency";
import { serviceBriefs, servicePath } from "@/lib/service-briefs";
import { plans, studioWhatsApp } from "@/lib/studio-data";

export const dynamic = "force-static";

export function GET() {
  const pages = serviceBriefs.map(brief =>
    `- [${brief.title}](${agencyUrl(servicePath(brief))}) — ${brief.description}`
  );
  const prices = plans.map(plan => `${plan.name} from ${plan.price} USD`).join(", ");
  const profile = [
    "# " + agency.name,
    "> " + agency.offer,
    "## Studio Summary",
    "Nanhu Interactive is an elite digital design and Next.js engineering studio led by founder and engineer Nitin Kumar. We design and build ultra-fast websites, high-converting product landing pages, and interactive web applications for startups, software teams, and ambitious brands across the United States and European Union.",
    "## Clients and Project Fit",
    agency.buyers,
    agency.triggers,
    agency.engagement,
    "## Services & Packages",
    `Starting packages include ${prices}. We offer dedicated 48-Hour UI & Performance Sprints, Full Website Redesigns, and ongoing Engineering Retainers. Every engagement includes full source-code ownership, direct founder-to-client collaboration, and 30 days of post-launch support.`,
    `- [Services, Scopes & Pricing](${agencyUrl("/services")})`,
    `- [Engineering & Delivery Process](${agencyUrl("/process")})`,
    `- [Direct Project Inquiry](${agencyUrl("/contact")}) — Email: ${agency.email}. WhatsApp: [${studioWhatsApp.label}](${studioWhatsApp.href}).`,
    "## Interactive Portfolio",
    `- [20 Interactive Applications & 80 Sections](${agencyUrl("/portfolio")}) — Production-ready web apps with interactive 3D configurators, material libraries, and real Next.js code.`,
    `- [Case Studies & Concepts](${agencyUrl("/case-studies")})`,
    "## Specialized Capabilities",
    pages.join("\n"),
    "## Studio Leadership",
    `- [About Nitin Kumar](${agencyUrl("/about")}) — Founder & Lead Engineer leading strategy, design, and Next.js development.`,
    `- [Audio Voice Note](${agencyUrl("/")}) — 38-second authentic founder voice memo on the homepage.`,
    `- [Commitments & Guarantee](${agencyUrl("/guarantee")})`,
    `- [Public Sitemap](${agencyUrl("/sitemap.xml")})`,
  ].join("\n\n");
  return new Response(profile + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
