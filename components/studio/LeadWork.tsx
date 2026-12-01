import Image from "next/image";
import Link from "next/link";
import styles from "./LeadWork.module.css";

const selection = [
  { name: "Northstar", href: "/case-studies/northstar", image: "/images/northstar-concept.webp", description: "Trace a cloud alert from the first signal to containment." },
  { name: "Veyra", href: "/case-studies/veyra", image: "/work/veyra/cover.webp", description: "Compare residences and carry a chosen floor plan into a viewing." },
  { name: "Press Proof", href: "/portfolio/press-proof", image: "/work/press-proof/study-1.webp", description: "Specify paper, ink and finish for a short print run." },
];

export function LeadWork({ animate = false }: { animate?: boolean }) {
  return <section className={styles.selection} aria-label="Featured projects">
    {selection.map(project => <Link key={project.name} href={project.href} data-reveal={animate || undefined}>
      <span className={styles.frame}><Image src={project.image} alt="" width={640} height={400} sizes="(max-width: 700px) 94vw, 32vw" /></span>
      <h2>{project.name}</h2><p>{project.description}</p>
    </Link>)}
  </section>;
}
