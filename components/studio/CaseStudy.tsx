import { CaseSample } from "./CaseSample";
import { projectRationale } from "@/lib/project-rationale";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { walkthroughs } from "@/lib/case-walkthroughs";
import { projects } from "@/lib/studio-data";
import content from "@/lib/case-content.json";
import { PageShell, ContactBlock } from "./Shared";
import ProjectVisual from "./ProjectVisual";

export default function CaseStudy({ slug }: { slug: string }) {
  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const flow = walkthroughs[slug];
  const story = projectRationale[slug];
  const demo = project.demo || "/concepts/" + slug;
  const sections = (content as Record<string, { title: string; paragraphs: string[] }[]>)[slug] || [];

  return <PageShell>
    <section className="n-case-hero n-wrap" data-project={slug}>
      <Link href="/case-studies" className="n-text-link">All selected work</Link>
      <span className="n-eyebrow">{project.category.toUpperCase()} · {project.label?.toUpperCase() || "SELF-INITIATED CONCEPT"}</span>
      <h1>{project.name}</h1>
      <div className="n-case-intro"><p>{project.description}</p><Link href={demo} className="n-btn n-btn-dark">{project.label ? "Explore the product" : "Explore interactive concept"}</Link></div>
      <div className="n-case-preview"><ProjectVisual project={project} priority/></div>
      <div className="n-case-meta">
        <div><span>DISCIPLINE</span>Strategy · Design · Development</div><div><span>INDUSTRY</span>{project.category}</div>
        <div><span>TECHNOLOGY</span>{slug === "fit60" ? "Swift · SwiftUI · HealthKit" : "Next.js · React · TypeScript"}</div>
        <div><span>PROJECT TYPE</span>{project.label || "Self-initiated concept"}</div>
      </div>
      {!project.label && <p className="n-case-note">An original studio concept for a fictional business.</p>}
    </section>
    <div className="n-wrap" data-project={slug}>
      <section className="case-walk">
        <div><span className="n-eyebrow">INSIDE THE PRODUCT</span><h2>{story.question}</h2>
          <p>{story.rationale}</p>
          <Link className="n-text-link" href={flow ? demo + "#" + flow[2] : demo}>{flow ? "Try this workflow" : "Explore the Fit60 product"}</Link>
        </div>
        <figure className="case-device-study" data-reveal>
          <Image src={`/work/${slug}/workflow.webp`} width={1152} height={787} sizes="(max-width:750px) 94vw, 50vw" alt={flow?.[0] || "Fit60 training split, session and progress screens"}/>
          {flow && <Image className="case-phone" src={`/work/${slug}/mobile.webp`} width={414} height={800} sizes="(max-width:750px) 26vw, 15vw" alt={project.name + " workflow on a phone"} />}
        </figure>
      </section>
      {slug === "northstar" && <section className="case-sequence"><h2>One incident, three decisions</h2><div>{[
        ["alert","Choose the AWS alert","The queue keeps its severity and cloud provider in view."],
        ["path","Trace the exposure","The service account, admin role and bucket explain the reach of the alert."],
        ["containment","Review the outcome","The playbook revokes the simulated session and isolates workload egress."]
      ].map(([file,title,detail]) => <figure key={file} data-reveal><Image src={`/work/northstar/${file}.webp`} width={600} height={390} sizes="(max-width:700px) 92vw, 30vw" alt={title}/><figcaption><strong>{title}</strong><p>{detail}</p></figcaption></figure>)}</div></section>}
      <CaseSample slug={slug} />
      {sections.map(section => <section key={section.title} className="n-case-content" data-reveal>
        <h2>{section.title.replace(/^\d+\.\s*/, "")}</h2><div>{section.paragraphs.map(p => <p key={p} style={{marginBottom:20}}>{p}</p>)}</div>
      </section>)}
      <Link className="n-text-link" href={"/contact?project="+slug+"&brief="+encodeURIComponent("A project like "+project.name)}>Discuss a similar project</Link>
      <section className="n-next-project"><div><span className="n-eyebrow">KEEP EXPLORING</span><h2>{next.name}</h2></div><Link href={`/case-studies/${next.slug}`} className="n-btn n-btn-outline">Next project</Link></section>
    </div><ContactBlock/>
  </PageShell>;
}
