import { projectRationale } from "@/lib/project-rationale";
import { notFound } from "next/navigation";
import Image from "next/image";
import { portfolioStudies } from "@/lib/portfolio-studies";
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
  const story = projectRationale[p.slug];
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
      <section className="wrap paired-studies" aria-label={p.tool + " examples"}>
        <h2>{story.question}</h2>
        <p style={{ maxWidth: "68ch", marginBottom: "1.5rem" }}>{story.rationale}</p>
        <div>{p.pages.filter(page => page.title).map((page, index) => {
          const [title, detail, query] = portfolioStudies[p.slug][index];
          return <article key={page.slug}><Link href={projectPath(p.slug,"experience") + query}>
            <Image src={`/work/${p.slug}/${page.slug}.webp`} width={650} height={390} sizes="(max-width:700px) 94vw, 45vw" alt={title + " in the " + p.tool.toLowerCase()}/>
            <h3>{title}</h3></Link><p>{detail}</p></article>;
        })}</div>
      </section>
      <div className="source-home" data-scope={p.slug + "-home"}>
        <Chapters />
      </div>
      <section className="wrap explore">
        <p className="eyebrow">{p.business}</p>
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
        <Link className="text-action" href={"/contact?project="+p.slug+"&brief="+encodeURIComponent("A project like "+p.name)}>Discuss a similar project</Link>
      </section>
    </main>
  );
}
