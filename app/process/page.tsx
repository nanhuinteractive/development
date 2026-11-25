import { pageMetadata } from "@/lib/agency";
import Link from "next/link";
import { PageShell, PageHero, ProcessSection, ContactBlock, FAQSection } from "@/components/studio/Shared";
import ProjectVisual from "@/components/studio/ProjectVisual";
import { projects } from "@/lib/studio-data";
export const metadata = pageMetadata(
  "/process",
  "How a remote website project works",
  "See how Nanhu Interactive takes a remote website project from discovery and design through Next.js development, milestone reviews, launch and handover.",
);
export default function ProcessPage() { return <PageShell><PageHero eyebrow="THOUGHTFUL WORK. A CLEAR PROCESS." title="From what if," accent="to here it is." description="Good collaboration makes good work. Our process gives your ideas room to grow, with clear decisions, shared milestones, and no guessing about what comes next."/><ProcessSection full/><section className="n-section n-wrap n-about-intro"><div data-reveal><span className="n-eyebrow">YOUR PROJECT, IN PERSPECTIVE</span><h2>A clearer view.<br /><em>All the way through.</em></h2><p style={{ margin: "25px 0" }}>Your client workspace keeps progress, feedback, deliverables, and billing together. You can review the work when it suits you, and keep the important conversations in one place.</p><Link className="n-btn n-btn-outline" href="/testing-portal">Explore the demo workspace</Link></div><ProjectVisual project={projects[16]}/></section><FAQSection/><ContactBlock/></PageShell>; }
