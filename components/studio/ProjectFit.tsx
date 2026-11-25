import Link from "next/link";
import { agency, agencyUrl } from "@/lib/agency";
import { serviceBriefs, servicePath } from "@/lib/service-briefs";
import { StructuredData } from "./StructuredData";

export default function ProjectFit() {
  return (
    <section className="n-fit-band" id="project-fit" aria-labelledby="fit-heading">
      <div className="n-wrap">
        <div className="n-fit-intro">
          <div>
            <span className="n-eyebrow">PROJECT FIT</span>
            <h2 id="fit-heading">Who we work with</h2>
          </div>
          <div>
            <p>{agency.offer} {agency.buyers}</p>
            <p>{agency.triggers} {agency.engagement}</p>
          </div>
        </div>
        <h3 className="n-fit-list-heading" id="project-types">Find your project</h3>
        <div className="n-fit-list">
          {serviceBriefs.map(brief => (
            <Link href={servicePath(brief)} key={brief.slug}>
              <h4>{brief.title}</h4>
              <p>{brief.description}</p>
            </Link>
          ))}
        </div>
      </div>
      <StructuredData data={{
        "@context": "https://schema.org", "@type": "OfferCatalog",
        "@id": agencyUrl("/services#project-types"), name: "Nanhu Interactive web design and development services",
        itemListElement: serviceBriefs.map(brief => ({
          "@type": "Offer", url: agencyUrl(servicePath(brief)),
          itemOffered: { "@type": "Service", "@id": agencyUrl(servicePath(brief) + "#service"), name: brief.title },
        })),
      }} />
    </section>
  );
}
