import { agency, agencyUrl, serviceAreas } from "@/lib/agency";
import { studioWhatsApp } from "@/lib/studio-data";

export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function AgencyIdentity() {
  const studio = { "@id": agencyUrl("/#studio") };
  const founder = { "@id": agencyUrl("/about#founder") };
  return <StructuredData data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        ...studio, "@type": "Organization", name: agency.name, url: agencyUrl("/"),
        description: agency.offer, founder, logo: agencyUrl("/logo.png"),
        email: agency.email, areaServed: serviceAreas,
        contactPoint: { "@type": "ContactPoint", contactType: "Project inquiries", email: agency.email, url: studioWhatsApp.href },
        hasOfferCatalog: { "@id": agencyUrl("/services#project-types") },
      },
      {
        ...founder, "@type": "Person", name: agency.founder, jobTitle: "Founder and developer",
        url: agencyUrl("/about"), image: agencyUrl("/founder_v2.jpg"), worksFor: studio,
      },
      {
        "@id": agencyUrl("/#website"), "@type": "WebSite", url: agencyUrl("/"),
        name: agency.name, inLanguage: "en", publisher: studio,
      },
    ],
  }}/>;
}
