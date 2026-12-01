import { LeadWork } from "@/components/studio/LeadWork";
import Link from "next/link";
import Image from "next/image";
import { PageShell, ContactBlock, PricingSection, ProcessSection, FAQSection } from "@/components/studio/Shared";
import FounderVoiceNote from "@/components/studio/FounderVoiceNote";
import { services } from "@/lib/studio-data";
import { agency, pageMetadata } from "@/lib/agency";
import { AgencyIdentity } from "@/components/studio/StructuredData";

export const metadata = pageMetadata("/", agency.title, agency.offer);

export default function HomePage() {
  return <PageShell><section className="n-home-hero n-wrap"><div className="n-hero-meta"><span className="n-eyebrow">INDEPENDENT DIGITAL DESIGN & DEVELOPMENT STUDIO</span></div><h1><span className="n-title-line">Good businesses.</span>{" "}<span className="n-title-line"><span className="n-hero-second"><em>Extraordinary</em><span className="n-spark" aria-hidden="true">✳</span></span></span>{" "}<span className="n-title-line">websites.</span></h1><div className="n-hero-bottom"><span className="n-hero-note">THOUGHTFULLY DESIGNED.<br />BEAUTIFULLY ENGINEERED.</span><div><p>We design and build Next.js websites for US and EU software teams, professional services firms and independent hospitality brands. Work directly with the founder from the first brief through launch.</p><div className="n-actions"><Link href="/contact" className="n-btn n-btn-dark">Let’s build something great <span aria-hidden="true">+</span></Link><Link href="/case-studies" className="n-text-link">Explore our work</Link></div></div></div></section>
  <section className="n-selected n-wrap" id="work"><div className="n-section-kicker"><span className="n-eyebrow">A FEW POSSIBILITIES, MADE TANGIBLE</span><span>SELECTED WORK & STUDIO CONCEPTS</span></div><LeadWork animate /><div className="n-work-foot"><p>Original studio concepts and products. Real design. Real code.</p><Link href="/case-studies" className="n-text-link">See all projects <span aria-hidden="true">+</span></Link></div></section>
  <div className="n-marquee" aria-label="Strategy, design, development, and motion"><div aria-hidden="true">{[0,1,2,3].map(i => <span key={i}>Strategy <b>✳</b> Design <b>✳</b> Development <b>✳</b> Motion <b>✳</b></span>)}</div></div>
  <section className="n-section n-services" id="services"><div className="n-wrap n-services-layout"><div className="n-services-intro" data-reveal><span className="n-eyebrow">THE RIGHT MIX OF THINKING & MAKING</span><h2>More than a site.<br /><em>Your next chapter.</em></h2><p>Launching a product, entering a new market or replacing a website that has become hard to maintain? Explore the work we can take on and what your team would receive.</p><Link href="/services#project-fit" className="n-btn n-btn-outline">Find your project fit</Link></div><div className="n-service-list">{services.map((service, i) => <Link href={`/services#${["strategy","design","development","motion"][i]}`} key={service.title} data-reveal><div className="n-service-title"><h3>{service.title}</h3><span aria-hidden="true">+</span></div><p>{service.text}</p><div className="n-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div></Link>)}</div></div></section>
  <section className="n-studio-note"><div className="n-wrap n-studio-note-inner">
      <figure className="n-founder-photo" data-reveal>
        <Image
          src="/founder_v2.jpg"
          alt="Nitin Kumar, founder of Nanhu Interactive"
          width={828}
          height={1024}
          sizes="(max-width: 620px) calc(100vw - 40px), (min-width: 1432px) 492px, 40vw"
        />
        <figcaption>NITIN KUMAR · FOUNDER & DEVELOPER</figcaption>
      </figure>
      <div data-reveal><span className="n-eyebrow">SMALL STUDIO. PERSONAL INVESTMENT.</span><h2>You bring the vision.<br /><em>I bring it to life.</em></h2><p>When we work together, you work directly with me — from the first conversation to the final detail. A clear point of contact, a shared ambition, and a website built with care.</p><div className="my-6"><FounderVoiceNote /></div><Link href="/about" className="n-text-link">Meet the studio <span aria-hidden="true">+</span></Link><div className="n-studio-promises"><span>Founder-led delivery</span><span>Full source ownership</span><span>30-day launch support</span></div></div></div></section>
  <AgencyIdentity/><ProcessSection/><PricingSection/><FAQSection/><ContactBlock/></PageShell>;
}
