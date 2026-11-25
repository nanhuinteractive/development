import { pageMetadata } from "./agency";
import { projects, type Project } from "./studio-data";

export function conceptPath(project: Project) {
  return project.demo || "/concepts/" + project.slug;
}

export function conceptMetadata(slug: string) {
  const path = "/concepts/" + slug;
  const project = projects.find(project => !project.label && conceptPath(project) === path);
  if (!project) throw new Error("Unknown concept at " + path);
  return pageMetadata(path, project.name + " interactive website demo",
    "Explore the working " + project.name + " demo, a self-initiated " + project.category.toLowerCase() + " design concept by Nanhu Interactive.");
}
