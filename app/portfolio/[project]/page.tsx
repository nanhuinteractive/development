import { notFound } from "next/navigation";
import Link from "next/link";
import { findProject, projectPath } from "@/lib/catalog";
import { editions } from "@/content/editions";
import { Photo } from "@/components/Photo";
import { OldHomeLink } from "@/components/OldHomeLink";

type Props = { params: Promise<{ project: string }> };

export async function generateMetadata({ params }: Props) {
  const p = findProject((await params).project);
  return p ? { title: p.name + " — " + p.sector, description: p.lead } : {};
}

export default async function Page({ params }: Props) {
  const p = findProject((await params).project);
  if (!p) notFound();
  const Chapters = (await editions[p.slug + "/home"]()).default;
  return (
    <main id="main-content">
      <OldHomeLink
        tool={projectPath(p.slug, "experience")}
        anchors={[p.toolPath.split("#")[1], ...p.toolAnchors].filter(Boolean)}
      />
      <section className="project-hero">
        <div className="wrap project-hero-grid">
          <div className="hero-text">
            <p className="eyebrow">
              {p.sector} <span>/</span> {p.locations}
            </p>
            <h1>{p.hero}</h1>
            <p className="deck">{p.lead}</p>
            <div className="hero-actions">
              <Link className="primary" href={p.toolPath}>
                {p.tool}
              </Link>
              <a className="text-action" href="#in-practice">
                {p.jump}
              </a>
            </div>
          </div>
          <figure className="hero-photo">
            <Photo {...p.photo} preload />
            <figcaption>
              {p.name}
              <span>{p.locations}</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <div className="source-home" data-scope={p.slug + "-home"}>
        <Chapters />
      </div>
      <section className="wrap explore">
        <h2>Explore {p.name}</h2>
        <div>
          {p.related.map((a) => (
            <article key={a.href}>
              <h3>
                <Link href={a.href}>{a.name}</Link>
              </h3>
              <p>{a.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
