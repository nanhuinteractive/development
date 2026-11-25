import { pageMetadata } from "@/lib/agency";
import Link from "next/link";
import { PageShell, PageHero, PricingSection, FAQSection, ContactBlock } from "@/components/studio/Shared";
import ProjectFit from "@/components/studio/ProjectFit";
import { services } from "@/lib/studio-data";
export const metadata = pageMetadata(
  "/services",
  "Web design services, project scopes and USD pricing",
  "Compare website design, Next.js development, CMS migration and technical SEO for US and EU businesses. See project fit, deliverables and USD package prices.",
);
const outcomes = ["A clear story, a purposeful structure, and a shared direction.", "A distinctive visual language that feels unmistakably yours.", "A fast, responsive website you can confidently build on.", "A memorable experience that feels effortless to use."];
export default function ServicesPage() { return <PageShell><PageHero eyebrow="FROM THE FIRST IDEA TO THE FINAL DETAIL" title="Good thinking." accent="Beautiful execution." description="One studio for the strategy, design, development, and interactions that make your business feel exceptional online."/><ProjectFit/><section className="n-wrap">{services.map((service, i) => <article className="n-service-detail" id={["strategy","design","development","motion"][i]} key={service.title} data-reveal><div><span className="n-eyebrow">OUR CAPABILITIES</span><h2>{service.title}</h2></div><div><p>{service.text}</p><div className="n-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="n-service-detail-visual"><span aria-hidden="true">{["◎","✳","⌘","◌"][i]}</span>{outcomes[i]}</div><Link href={`/contact?service=${encodeURIComponent(service.title)}`} className="n-text-link">Let’s discuss your project</Link></div></article>)}</section><PricingSection/><FAQSection/><ContactBlock/></PageShell>; }
