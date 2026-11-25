import type { CSSProperties } from "react";
import Link from "next/link";
import { ProjectNav } from "./ProjectNav";
import { MotionToggle } from "./MotionSettings";
import type { Project } from "@/lib/catalog";
import { projectPath } from "@/lib/catalog";
export function ProjectLayout({
  project: p,
  children,
}: {
  project: Project;
  children: React.ReactNode;
}) {
  const home = projectPath(p.slug);
  return (
    <div
      className="project-site"
      data-design={p.design}
      data-project={p.slug}
      style={
        {
          "--brand": p.brand,
          "--accent": p.accent,
          "--route-ink": p.brand,
          "--ink": p.brand,
        } as CSSProperties
      }
    >
      <ProjectNav
        name={p.name}
        home={home}
        pages={[
          { label: "Home", href: home },
          ...p.pages.map((pg) => ({
            label: pg.label,
            href: projectPath(p.slug, pg.slug),
          })),
        ]}
      />
      {children}
      <footer className="project-footer">
        <div className="wrap foot-grid">
          <div>
            <p className="eyebrow">{p.note}</p>
            <Link className="foot-name" href={home}>
              {p.name}
            </Link>
            <p>{p.strap}</p>
            <Link href={home + "#in-practice"}>{p.jump}</Link>
          </div>
          {p.footGroups.map((g) => (
            <div className="foot-column" key={g.title}>
              <h2>{g.title}</h2>
              {g.links.map((a) => (
                <Link href={a.href} key={a.href}>
                  {a.label}
                </Link>
              ))}
            </div>
          ))}
          <div className="foot-bottom">
            <span>{p.footnote}</span>
            <Link href="/portfolio">Nanhu Interactive · Concept portfolio</Link>
            <MotionToggle />
          </div>
        </div>
      </footer>
    </div>
  );
}
