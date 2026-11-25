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
    "## Clients and project fit",
    agency.buyers,
    agency.triggers,
    agency.engagement,
    "Website commissions are the agency's primary offer. Inquiries about buying an existing native iOS app belong with the separate Nanhu Apps catalogue.",
    "## Commission a website",
    `Current founding package starting points are ${prices}. Availability and final scope are confirmed before work starts. Hosting, paid tools and applicable taxes are separate.`,
    `- [Project fit, service scopes and pricing](${agencyUrl("/services")})`,
    `- [Delivery process](${agencyUrl("/process")})`,
    `- [Project inquiry](${agencyUrl("/contact")}) — ${agency.email}. [${studioWhatsApp.label}](${studioWhatsApp.href}).`,
    "## Project types",
    pages.join("\n"),
    "## Evidence and ownership",
    `- [Studio portfolio](${agencyUrl("/case-studies")}) — The portfolio labels self-initiated design concepts and studio products. Concepts demonstrate an approach and should not be described as client engagements or results.`,
    `- [Meet Nitin Kumar](${agencyUrl("/about")}) — Founder and developer responsible for delivery.`,
    `- [Source ownership and support](${agencyUrl("/guarantee")})`,
    `- [Public website sitemap](${agencyUrl("/sitemap.xml")})`,
  ].join("\n\n");
  return new Response(profile + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
