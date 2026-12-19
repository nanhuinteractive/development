import Link from "next/link";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Motion from "./Motion";
import ProjectVisual from "./ProjectVisual";
import { plans, processSteps, faqs, type Project } from "@/lib/studio-data";
export function PageShell({ children }: { children: React.ReactNode }) {
  return <><Header /><Motion /><main id="main-content" className="n-site">{children}</main><Footer /></>;
}
export function PageHero({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent?: string; description: string }) {
  return <section className="n-page-hero n-wrap"><span className="n-eyebrow">{eyebrow}</span><h1>{title} {accent && <em>{accent}</em>}</h1><p>{description}</p></section>;
}
export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return <article className="n-project-card" data-reveal><Link href={`/case-studies/${project.slug}`} aria-label={`Explore ${project.name}`}><ProjectVisual project={project} priority={priority}/><div className="n-project-caption"><div><div className="n-card-badges"><span className="n-concept-badge">Concept</span><span className="n-card-sector">{project.category}</span></div><h3>{project.name}</h3></div><span className="n-view-project">View concept <span aria-hidden="true">+</span></span></div></Link></article>;
}
export function ContactBlock() {
  return <section className="n-contact-block" id="contact"><div className="n-wrap n-contact-inner" data-reveal><span className="n-eyebrow">GOOD THINGS START WITH A CONVERSATION</span><h2>Let’s make<br />something <em>matter.</em></h2><div><p>Your ambition. Our attention to detail.<br />A website you’re proud to put your name on.</p><Link className="n-btn n-btn-lime" href="/contact">Tell us about your project <span aria-hidden="true">+</span></Link><a className="n-email" href="mailto:hello@nanhuinteractive.dev">hello@nanhuinteractive.dev</a></div></div></section>;
}
export function PricingSection() {
  return <section className="n-section n-pricing" id="pricing"><div className="n-wrap"><div className="n-section-heading" data-reveal><div><span className="n-eyebrow">THE INVESTMENT</span><h2>Great work.<br /><em>Clear starting points.</em></h2></div><p>Choose a starting point. We’ll shape the scope together.<br /><span className="n-offer">Founding client rates · Subject to availability</span></p></div><div className="n-pricing-grid">{plans.map((plan, i) => <article data-reveal className={`n-price ${i === 1 ? "n-price-featured" : ""}`} key={plan.name}><div className="n-price-top"><h3>{plan.name}</h3>{i === 1 && <span>FOR GROWING BRANDS</span>}</div><p>{plan.description}</p><div className="n-price-value">{plan.price}<span>Starting price · USD / project</span></div><p className="n-price-standard">Standard rate {plan.standard}</p><Link href={`/contact?package=${plan.name}`} className={`n-btn ${i === 1 ? "n-btn-lime" : "n-btn-outline"}`}>Discuss {plan.name}</Link><ul>{plan.features.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul><div className="n-timeline">Typical timeline <b>{plan.timeline}</b></div></article>)}</div><div className="n-pricing-notes"><span>40% / 40% / 20% milestone payments</span><span>Hosting, paid tools & taxes separate</span></div>
    <aside className="n-aftercare"><div><h3>After launch</h3><p>Every website includes 30 days of support and one free revision during the first month after launch.</p><p>The optional <strong>$149/month care plan</strong> includes two revisions per month. All project and care plan communication takes place via email or WhatsApp.</p></div><a className="n-btn n-btn-outline" href="/brochures/Nanhu-Interactive-Studio-Brochure.pdf" download>Download studio brochure (PDF)</a></aside></div></section>;
}
export function ProcessSection({ full = false }: { full?: boolean }) {
  return <section className="n-section n-process"><div className="n-wrap"><div className="n-section-heading" data-reveal><div><span className="n-eyebrow">A CLEAR WAY FORWARD</span><h2>Big ambition.<br /><em>Considered steps.</em></h2></div><p>You always know what’s happening, what’s next, and where your input matters.</p></div><div className="n-process-grid">{processSteps.map(step => <article key={step.label} data-reveal><span className="n-process-label">{step.label}</span><h3>{step.title}</h3><p>{step.text}</p>{full && <div className="n-step-output"><span>WHAT YOU RECEIVE</span>{step.output}</div>}</article>)}</div>{!full && <Link href="/process" className="n-text-link">Explore the way we work <span aria-hidden="true">+</span></Link>}</div></section>;
}
export function FAQSection() {
  return <section className="n-section"><div className="n-wrap n-faq-grid"><div data-reveal><span className="n-eyebrow">A FEW THINGS YOU MIGHT WONDER</span><h2>Good questions.<br /><em>Straight answers.</em></h2><div className="n-faq-links"><Link className="n-text-link" href="/contact">Ask us something else</Link><Link className="n-text-link" href="/payments">Payments &amp; Invoicing</Link></div></div><div>{faqs.map(([question, answer]) => <details className="n-faq" key={question} data-reveal><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>;
}
