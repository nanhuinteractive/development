import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/studio/Shared";
import { StructuredData } from "@/components/studio/StructuredData";
import { agency, agencyUrl, pageMetadata, serviceAreas } from "@/lib/agency";
import { serviceBriefs, servicePath } from "@/lib/service-briefs";
import { projects } from "@/lib/studio-data";

type Props = { params: Promise<{ service: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceBriefs.map(brief => ({ service: brief.slug }));
}

function getBrief(slug: string) {
  const brief = serviceBriefs.find(item => item.slug === slug);
  if (!brief) notFound();
  return brief;
}

export async function generateMetadata({ params }: Props) {
  const brief = getBrief((await params).service);
  return pageMetadata(servicePath(brief), brief.title, brief.description);
}

const studioReferences: Record<string, { path: string; name: string }> = {
  journal: { path: "/blog", name: "Read the studio journal" },
  standards: { path: "/standards", name: "Explore the build standards" },
  services: { path: "/services#project-fit", name: "Read the studio profile" },
};

export default async function ServicePage({ params }: Props) {
  const brief = getBrief((await params).service);
  const url = agencyUrl(servicePath(brief));
  const [reference, example] = brief.example;
  const project = projects.find(item => item.slug === reference);
  const evidenceLink = project
    ? { path: "/case-studies/" + project.slug, name: "Explore " + project.name }
    : studioReferences[reference];
  const related = getBrief(brief.related);
  const contact = { pathname: "/contact", query: { brief: brief.title } };
  const areas = serviceAreas.filter(area => brief.market.includes(area.name));

  return (
    <PageShell>
      <div className="n-wrap n-service-brief">
        <nav className="n-brief-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Studio</Link><span aria-hidden="true">/</span><Link href="/services">Services</Link>
        </nav>
        <header className="n-brief-hero">
          <div>
            <h1>{brief.title}</h1>
            <p>{brief.introduction}</p>
            <Link className="n-btn n-btn-dark" href={contact}>Discuss this project</Link>
          </div>
          <aside aria-label="Project fit">
            <h2>Project fit</h2>
            <dl>
              <dt>Who it serves</dt><dd>{brief.buyer}</dd>
              <dt>When to start</dt><dd>{brief.signal}</dd>
              <dt>Market focus</dt><dd>{brief.market}</dd>
            </dl>
          </aside>
        </header>
        <section className="n-brief-section">
          <h2>What we deliver</h2>
          <div className="n-brief-scope">{brief.scope.map(([title, text]) => (
            <article key={title}><h3>{title}</h3><p>{text}</p></article>
          ))}</div>
        </section>
        <section className="n-brief-example">
          <h2>From the studio</h2>
          <div><p>{example}</p><Link href={evidenceLink.path} className="n-text-link">{evidenceLink.name}</Link></div>
        </section>
        <section className="n-brief-section n-brief-question">
          <h2>{brief.question[0]}</h2><p>{brief.question[1]}</p>
        </section>
        <section className="n-brief-start">
          <div><h2>Start a brief</h2><p>{brief.bring}</p></div>
          <div className="n-brief-actions">
            <Link className="n-btn n-btn-dark" href={contact}>Tell Nitin about your project</Link>
            <Link className="n-text-link" href="/services#pricing">View project pricing</Link>
          </div>
        </section>
        <nav className="n-brief-related" aria-label="Related services">
          <Link className="n-text-link" href={servicePath(related)}>{related.title}</Link>
          <Link className="n-text-link" href="/services#project-types">All project types</Link>
        </nav>
      </div>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Service", "@id": url + "#service", url, name: brief.title,
            serviceType: brief.title, description: brief.description, areaServed: areas,
            provider: { "@type": "Organization", "@id": agencyUrl("/#studio"), name: agency.name, url: agencyUrl("/") },
            audience: { "@type": "BusinessAudience", audienceType: brief.buyer },
          },
          {
            "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: agency.name, item: agencyUrl("/") },
              { "@type": "ListItem", position: 2, name: "Services", item: agencyUrl("/services") },
              { "@type": "ListItem", position: 3, name: brief.title, item: url },
            ],
          },
        ],
      }}/>
    </PageShell>
  );
}
