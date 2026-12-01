import { LeadWork } from "@/components/studio/LeadWork";
import Link from "next/link";
import { pageMetadata } from "@/lib/agency";
import { PageShell, PageHero, ContactBlock } from "@/components/studio/Shared";
import WorkDirectory from "@/components/studio/WorkDirectory";

export const metadata = pageMetadata(
  "/case-studies",
  "Web design portfolio and studio products",
  "Explore original Nanhu Interactive design concepts and studio products across software, hospitality, consulting and commerce. Each project identifies its origin.",
);

export default function WorkPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="SELECTED WORK & STUDIO EXPLORATIONS"
        title="A little different."
        accent="By design."
        description="A collection of original concepts and products exploring what thoughtful design and careful engineering can make possible."
      />
      <div className="n-wrap"><LeadWork /></div>
      <WorkDirectory />
      <div className="n-wrap" style={{paddingBottom:48}}><Link className="n-text-link" href="/portfolio">Explore all twenty interactive portfolio projects</Link></div>
      <ContactBlock />
    </PageShell>
  );
}
