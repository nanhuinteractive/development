import Image from "next/image";
import Link from "next/link";
import { agency } from "@/lib/agency";
import styles from "./LeadWork.module.css";

const selection = [
  { name: "Northstar Security", sector: "SaaS · Cloud Security", href: "/case-studies/northstar", image: "/images/northstar-concept.webp", description: "Trace a cloud alert from the first signal to containment." },
  { name: "RelayOps", sector: "SaaS · Workflow Automation", href: "/case-studies/relayops", image: "/work/relayops/cover.webp", description: "Model an operations workflow and ROI impact in real time." },
  { name: "Press Proof", sector: "Interactive Commerce", href: "/portfolio/press-proof", image: "/work/press-proof/study-1.webp", description: "Specify paper, ink and finish for a short print run." },
];

export function LeadWork({ animate = false }: { animate?: boolean }) {
  return <section className={styles.selection} aria-label="Featured concepts">
    {selection.map(project => <article key={project.name} className={styles.card} data-reveal={animate || undefined}>
      <Link href={project.href} className={styles.cardLink}>
        <span className={styles.frame}><Image src={project.image} alt={`${project.name} concept interface`} width={640} height={400} sizes="(max-width: 700px) 94vw, 32vw" /></span>
        <div className="n-card-badges" style={{ marginTop: 14 }}>
          <span className="n-concept-badge">Concept</span>
          <span className="n-card-sector">{project.sector}</span>
        </div>
        <h2>{project.name}</h2>
        <p>{project.description}</p>
      </Link>
      <p className="n-concept-cta">
        Want one like this for your company?{" "}
        <a href={`mailto:${agency.email}?subject=${encodeURIComponent(`Personalised demo like ${project.name}`)}`}>
          Reply and I’ll build a personalised demo.
        </a>
      </p>
    </article>)}
  </section>;
}
