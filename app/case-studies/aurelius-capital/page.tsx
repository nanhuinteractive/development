import { pageMetadata } from "@/lib/agency";
import CaseStudy from "@/components/studio/CaseStudy";
import { projects } from "@/lib/studio-data";
const project = projects.find(p => p.slug === "aurelius-capital")!;
export const metadata = pageMetadata(
  "/case-studies/" + project.slug,
  project.name + (project.label ? " studio product" : " design concept"),
  project.description,
);
export default function Page() { return <CaseStudy slug="aurelius-capital"/>; }
