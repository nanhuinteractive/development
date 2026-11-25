"use client";
import { useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/studio-data";
import { ProjectCard } from "./Shared";
export default function WorkDirectory({ conceptsOnly = false }: { conceptsOnly?: boolean }) {
  const [filter, setFilter] = useState("All work");
  const all = conceptsOnly ? projects.filter(p => !p.label) : projects;
  const categories = ["All work", ...new Set(all.map(p => p.category))];
  const visible = all.filter(project => filter === "All work" || project.category === filter);
  return <section className="n-wrap n-work-directory"><div className="n-filter-bar" aria-label="Filter projects by industry">{categories.map(category => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div><p className="n-work-count" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"} · {conceptsOnly ? "Self-initiated design explorations" : "Studio concepts & products"}</p><div className="n-work-grid">{visible.map(project => <div key={project.slug}><ProjectCard project={project}/><p className="n-project-description">{project.description}</p>{conceptsOnly && <Link href={project.demo || `/concepts/${project.slug}`} className="n-text-link" style={{ marginTop: 15 }}>Explore interactive demo</Link>}</div>)}</div></section>;
}
