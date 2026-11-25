import type { Metadata } from "next";

export const agency = {
  name: "Nanhu Interactive",
  origin: "https://nanhuinteractive.dev",
  founder: "Nitin Kumar",
  email: "hello@nanhuinteractive.dev",
  title: "Web Design & Next.js Development for US and EU Teams",
  offer: "Nanhu Interactive is a founder-led web design and Next.js development studio for businesses in the United States and the European Union.",
  buyers: "We work directly with founders, heads of marketing and product leads at B2B software companies, professional services firms and independent hospitality businesses.",
  triggers: "A product launch, a move into a new European market, a slow mobile site or a CMS that holds up publishing are good reasons to start a conversation.",
  engagement: "Nitin Kumar leads strategy, design and development remotely from India. Website engagements include an agreed scope, milestone reviews, source-code handover and 30 days of post-launch support.",
} as const;

export const serviceAreas = [
  { "@type": "Country", name: "United States" },
  { "@type": "AdministrativeArea", name: "European Union" },
] as const;

export function agencyUrl(path: string) {
  return new URL(path, agency.origin).href;
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
): Metadata {
  const url = agencyUrl(path);
  const fullTitle = `${title} | ${agency.name}`;
  const image = { url: agencyUrl("/logo.png"), width: 702, height: 702, alt: agency.name };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: { type, url, title: fullTitle, description, siteName: agency.name, images: [image] },
    twitter: { card: "summary", title: fullTitle, description, images: [image.url] },
  };
}
