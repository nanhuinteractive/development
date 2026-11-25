import type { Metadata } from "next";

const appsOrigin = "https://apps.nanhuinteractive.dev";
const sections = {
  "/": ["Native iOS apps and codebases", "Explore the Nanhu Apps catalogue of Swift and SwiftUI products, product support and available software assets."],
  "/showcase": ["Interactive app showcase", "Browse the interactive catalogue of Nanhu Apps products and their technology stacks."],
  "/acquisitions": ["App acquisition inquiries", "Request information about an available native iOS app, its source code, technical documentation or a product demo."],
  "/acquisitions/presentation": ["App portfolio presentation", "Explore the Nanhu Apps product lineup in its dark portfolio presentation."],
  "/acquisitions/presentation-v2": ["App portfolio presentation in light mode", "Explore the Nanhu Apps product lineup in its light portfolio presentation."],
} as const;

export function appsSectionMetadata(path: keyof typeof sections): Metadata {
  const [name, description] = sections[path];
  const title = name + " | Nanhu Apps";
  const url = new URL(path, appsOrigin).href;
  const image = appsOrigin + "/portfolio-preview.jpg";
  return {
    metadataBase: new URL(appsOrigin), title: { absolute: title }, description,
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: "Nanhu Apps", images: [{ url: image, width: 1376, height: 768, alt: "Nanhu Apps portfolio" }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
