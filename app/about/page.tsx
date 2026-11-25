import { pageMetadata } from "@/lib/agency";
import Image from "next/image";
import Link from "next/link";
import { PageShell, PageHero, ContactBlock } from "@/components/studio/Shared";
import FounderVoiceNote from "@/components/studio/FounderVoiceNote";
export const metadata = pageMetadata(
  "/about",
  "About Nitin Kumar and the studio",
  "Meet Nitin Kumar, the founder and developer who leads Nanhu Interactive web design and Next.js projects remotely from India for clients in the US and EU.",
);
export default function AboutPage() { return <PageShell><PageHero eyebrow="INDEPENDENT BY CHOICE" title="A small studio." accent="A personal commitment." description="Nanhu Interactive brings design and development together under one roof — and puts the person doing the work in the conversation from day one."/><section className="n-section n-wrap"><div className="n-about-intro" id="founder">
      <figure className="n-founder-photo" data-reveal>
        <Image
          src="/founder_v2.jpg"
          alt="Nitin Kumar, founder and developer"
          width={828}
          height={1024}
          sizes="(max-width: 620px) calc(100vw - 40px), (min-width: 1432px) 586px, 48vw"
          preload
        />
        <figcaption>NITIN KUMAR / FOUNDER & DEVELOPER</figcaption>
      </figure>
      <div className="n-about-copy" data-reveal><span className="n-eyebrow">HELLO, I’M NITIN.</span><h2>I care about<br /><em>the details.</em></h2><p>The way a heading sits on a page. How a button responds. Whether a visitor immediately understands what you do. Small decisions add up to the way people experience your business.</p><p>I started Nanhu Interactive to bring that attention to ambitious businesses. I work across design, Next.js development, and native Apple software, connecting how a product looks with how it actually works.</p><p>When we work together, you have a direct line to the person making your website. We talk openly, review the work together, and build something you can confidently call your own.</p><div className="my-6"><FounderVoiceNote /></div><div className="n-tags"><span>Founder-led</span><span>Based in India</span><span>Working globally</span></div><Link href="/contact" className="n-btn n-btn-dark">Let’s get acquainted <span aria-hidden="true">+</span></Link><div className="n-about-signature">Nitin Kumar</div></div></div><div className="n-principles">{[["Craft before convention.","Every business has a different story. The design, content, and interactions should help express yours."],["Clarity at every step.","A defined scope, visible milestones, and honest conversations make the work better for everyone."],["Built to be yours.","Thoughtful code, a clear handover, and full source ownership give your website a life beyond launch."]].map(([title,text]) => <article key={title} data-reveal><h3>{title}</h3><p>{text}</p></article>)}</div></section><ContactBlock/></PageShell>; }
