import { pageMetadata } from "@/lib/agency";
import { PageShell, PageHero, ContactBlock } from "@/components/studio/Shared";
import UnifiedPortfolio from "@/components/studio/UnifiedPortfolio";

export const metadata = pageMetadata(
  "/portfolio",
  "Work & Portfolio — SaaS & Studio Concepts",
  "Explore 36 Nanhu Interactive design concepts across B2B SaaS, interactive product workflows, hospitality, commerce, and advisory — starting with Northstar Security and RelayOps.",
);

export default function PortfolioPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="WORK & PORTFOLIO · 36 CONCEPTS"
        title="Work &"
        accent="Portfolio."
        description="SaaS concepts first — followed by interactive web applications and studio explorations across hospitality, commerce, and advisory. Every project is built with real code."
      />
      <UnifiedPortfolio />
      <ContactBlock />
    </PageShell>
  );
}
