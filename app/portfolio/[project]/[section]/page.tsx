import { portfolioStudies } from "@/lib/portfolio-studies";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findProject, projectPath } from "@/lib/catalog";
import { editions } from "@/content/editions";
import { studios } from "@/content/studio-components";
import { StudioExperience } from "@/studios/StudioExperience";
import { Photo } from "@/components/Photo";
import { MaterialStudy } from "@/components/MaterialStudy";
import { Notebook } from "@/components/Notebook";

type Route = { project: string; section: string };
export const dynamicParams = false;

export function generateStaticParams({
  params,
}: {
  params: { project: string };
}) {
  return (
    findProject(params.project)?.pages.map((page) => ({
      section: page.slug,
    })) ?? []
  );
}

export async function generateMetadata({ params }: { params: Promise<Route> }) {
  const { project, section } = await params;
  const p = findProject(project);
  const page = p?.pages.find((pg) => pg.slug === section);
  return p && page
    ? {
        title: (page.title || page.label) + " — " + p.name,
        description: page.intro || p.summary,
      }
    : {};
}

export default async function Page({ params }: { params: Promise<Route> }) {
  const { project, section } = await params;
  const p = findProject(project);
  const page = p?.pages.find((pg) => pg.slug === section);
  if (!p || !page) notFound();

  if (section === "experience") {
    const Studio = (await studios[project]()).default;
    return (
      <main id="main-content" className="experience-page">
        <StudioExperience
          slug={project}
          worksheet={p.worksheet.label}
          guides={p.guides}
          names={p.namedGuides}
        >
          <Studio />
        </StudioExperience>
      </main>
    );
  }

  const notebook = section === "fieldbook";
  const study = portfolioStudies[project]?.[p.pages.filter(item => item.title).findIndex(item => item.slug === section)];
  const Article = notebook
    ? null
    : (await editions[project + "/" + section]()).default;

  return (
    <main id="main-content">
      <div className="wrap">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href={projectPath(project)}>{p.name}</Link>
          <span>/</span>
          <span>{page.label}</span>
        </nav>
        <header className={"edition-mast" + (notebook ? " notebook-mast" : "")}>
          <div>
            <p className="eyebrow">
              {p.sector} <span>/</span> {p.locations}
            </p>
            <h1>{notebook ? p.worksheet.label : page.title || page.label}</h1>
            <p className="deck">{notebook ? p.worksheet.intro : page.intro}</p>
            {page.actions?.length ? (
              <div className="hero-actions">
                {page.actions.map((a) => (
                  <Link key={a.href} href={a.href} className="text-action">
                    {a.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          {!notebook && (
            <figure className="edition-photo">
              <Image src={`/work/${project}/${section}.webp`} width={1152} height={787} alt={study?.[0] || p.tool} preload sizes="(max-width: 700px) 92vw, 46vw" />
              <figcaption>
                {study?.[1]}
              </figcaption>
              {study && <Link className="text-action" href={projectPath(project,"experience") + study[2]}>Open {study[0].toLowerCase()}</Link>}
            </figure>
          )}
        </header>
        {notebook ? (
          <section className="fieldbook">
            <div className="notebook-work">
              <Notebook slug={project} questions={p.worksheet.prompts} />
            </div>
            <aside className="notebook-references">
              <Photo {...p.photo} sizes="(max-width: 700px) 92vw, 32vw" />
              <h2>Reference pages</h2>
              <ul>
                {p.pages
                  .filter(
                    (pg) => pg.slug !== "fieldbook" && pg.slug !== "experience",
                  )
                  .map((pg) => (
                    <li key={pg.slug}>
                      <Link href={projectPath(project, pg.slug)}>
                        {pg.label}
                      </Link>
                    </li>
                  ))}
              </ul>
              <Link className="text-action" href={p.toolPath}>
                {p.tool}
              </Link>
            </aside>
          </section>
        ) : (
          <div className="article-body"><MaterialStudy project={project} section={section}/>{Article && <Article />}</div>
        )}
        <nav className="next-reading" aria-label="Continue exploring">
          <Link href={p.toolPath}>
            Open {p.pages[0].label.toLowerCase()}{" "}
            <span className="diagonal-arrow" aria-hidden="true" />
          </Link>
          <Link href={projectPath(project)}>
            Back to {p.name} <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
