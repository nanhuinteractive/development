import { pageMetadata } from "@/lib/agency";
import { PageShell, PageHero, ContactBlock } from "@/components/studio/Shared";
import WorkDirectory from "@/components/studio/WorkDirectory";
export const metadata = pageMetadata(
  "/concepts",
  "Interactive web design concepts",
  "Explore 15 working design concepts created by Nanhu Interactive for fictional software, hospitality, advisory, healthcare and other businesses.",
);
export default function ConceptsPage() { return <PageShell><PageHero eyebrow="THE STUDIO PLAYGROUND" title="Ideas worth" accent="interacting with." description="Fictional businesses. Original design. Working interactions. These self-initiated concepts give you a feel for the thinking and craft we bring to a project."/><WorkDirectory conceptsOnly/><ContactBlock/></PageShell>; }
