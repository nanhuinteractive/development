import type { MetadataRoute } from "next";
import { agencyUrl } from "@/lib/agency";
import { getBlogPosts } from "@/lib/blog";
import { conceptPath } from "@/lib/concept-metadata";
import { serviceBriefs, servicePath } from "@/lib/service-briefs";
import { projects } from "@/lib/studio-data";
import { projects as portfolioProjects } from "@/lib/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const portfolioPaths = [
    "/portfolio",
    ...portfolioProjects.flatMap(project => [
      `/portfolio/${project.slug}`,
      ...project.pages.map(page => `/portfolio/${project.slug}/${page.slug}`),
    ]),
  ];

  const paths = [
    "/services", "/process", "/payments", "/standards", "/guarantee", "/contact",
    "/case-studies", "/concepts", "/blog", "/privacy", "/terms", "/refund-policy",
    ...portfolioPaths,
    ...serviceBriefs.map(servicePath),
    ...projects.map(project => "/case-studies/" + project.slug),
    ...projects.filter(project => !project.label).map(conceptPath),
  ];
  return [
    { url: agencyUrl("/"), images: [agencyUrl("/founder_v2.jpg"), agencyUrl("/images/architecture-concept.webp")] },
    { url: agencyUrl("/about"), images: [agencyUrl("/founder_v2.jpg")] },
    ...paths.map(path => ({ url: agencyUrl(path) })),
    ...getBlogPosts().map(post => ({ url: agencyUrl("/blog/" + post.slug), lastModified: post.date || undefined })),
  ];
}
