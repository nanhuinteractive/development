import Image from "next/image";
import type { Project } from "@/lib/studio-data";

export default function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  const fit = project.slug === "fit60";
  const src = fit ? "/work/fit60/workflow.webp" : project.slug === "northstar" ? "/images/northstar-concept.webp" : `/work/${project.slug}/cover.webp`;
  return <div className="n-project-visual" style={{background: fit || project.slug === "northstar" ? "#0b0d15" : "#e7e9e7"}}>
    <Image src={src} alt={project.name + (fit ? " native app screens" : " website interface")} fill preload={priority} sizes="(max-width:700px) 94vw, 65vw" style={{objectFit:"contain"}} />
  </div>;
}
