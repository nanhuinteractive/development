import { projects } from "./catalog";
import media from "@/content/media.json";
export const cards = projects.map(
  ({
    slug,
    name,
    sector,
    locations,
    summary,
    business,
    cover,
    group,
    latest,
    tool,
    toolPath,
  }) => ({
    slug,
    name,
    sector,
    locations,
    summary,
    business,
    cover,
    alt: media[cover as keyof typeof media]?.alt || name,
    group,
    latest,
    tool,
    toolPath,
  }),
);
