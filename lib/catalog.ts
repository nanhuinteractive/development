import catalog from "@/content/projects.json";

export type Edition = {
  slug: string;
  label: string;
  title?: string;
  intro?: string;
  photo?: { src: string; alt: string };
  actions?: { href: string; label: string }[];
};
// JSON object unions contain optional keys in TypeScript. Keep only the actual preset entries.
function present<T>(values: Record<string, T | undefined>): Record<string, T> {
  return Object.fromEntries(
    Object.entries(values).filter(
      (entry): entry is [string, T] => entry[1] !== undefined,
    ),
  );
}
export type Project = Omit<
  (typeof catalog)[number],
  "pages" | "guides" | "namedGuides"
> & {
  pages: Edition[];
  guides: Record<string, string | number | boolean>[];
  namedGuides: Record<string, number>;
};
export const projects: Project[] = catalog.map((project) => ({
  ...project,
  toolPath: "/portfolio" + project.toolPath,
  related: project.related.map((r) => ({
    ...r,
    href: "/portfolio" + r.href,
  })),
  pages: project.pages.map((pg) => ({
    ...pg,
    actions: pg.actions?.map((a) => ({
      ...a,
      href: a.href.startsWith("/") ? "/portfolio" + a.href : a.href,
    })),
  })),
  footGroups: project.footGroups.map((g) => ({
    ...g,
    links: g.links.map((link) => ({
      ...link,
      href: link.href.startsWith("/portfolio") ? link.href : "/portfolio" + link.href,
    })),
  })),
  guides: project.guides.map((guide) =>
    present<string | number | boolean>(guide),
  ),
  namedGuides: present<number>(project.namedGuides),
}));
export const findProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
export const projectPath = (slug: string, page?: string) =>
  "/portfolio/" + slug + "/" + (page ? page + "/" : "");
