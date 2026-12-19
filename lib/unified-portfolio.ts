import { projects as studioProjects } from "@/lib/studio-data";
import { cards as portfolioCards } from "@/lib/cards";
import media from "@/content/media.json";

export type ConceptCategory =
  | "SaaS"
  | "Hospitality & Property"
  | "Commerce & Craft"
  | "Advisory & Services"
  | "Health & Wellness"
  | "Culture & Learning";

export interface UnifiedConcept {
  slug: string;
  name: string;
  category: ConceptCategory;
  sectorLabel: string;
  summary: string;
  href: string;
  demoHref?: string;
  demoLabel?: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  darkBg?: boolean;
  locations?: string;
  originLabel: "Concept";
}

const STUDIO_CATEGORY_MAP: Record<string, ConceptCategory> = {
  northstar: "SaaS",
  relayops: "SaaS",
  strata: "SaaS",
  veyra: "Hospitality & Property",
  "maison-verre": "Hospitality & Property",
  "casa-aurea": "Hospitality & Property",
  rove: "Commerce & Craft",
  northline: "Advisory & Services",
  "aurelius-capital": "Advisory & Services",
  harrington: "Advisory & Services",
  "calder-rowe": "Advisory & Services",
  fit60: "Health & Wellness",
  meridian: "Health & Wellness",
  forme45: "Health & Wellness",
  apex: "Health & Wellness",
  solis: "Health & Wellness",
};

const PORTFOLIO_CATEGORY_MAP: Record<string, ConceptCategory> = {
  "parcel-pilot": "SaaS",
  "room-to-room": "Hospitality & Property",
  "press-proof": "Commerce & Craft",
  "lumen-form": "Commerce & Craft",
  "daybreak-roasters": "Commerce & Craft",
  "relay-cycle": "Commerce & Craft",
  counterform: "Commerce & Craft",
  "warp-weft": "Commerce & Craft",
  "light-table": "Advisory & Services",
  "pocket-orbit": "Culture & Learning",
  "velvet-seat": "Culture & Learning",
  "lexicon-lab": "Culture & Learning",
  "pawprint-house": "Culture & Learning",
  "supper-script": "Culture & Learning",
  "kiln-club": "Culture & Learning",
  "paper-moon": "Culture & Learning",
  "small-plot": "Culture & Learning",
  "side-b": "Culture & Learning",
  ridgeline: "Culture & Learning",
  "night-frame": "Culture & Learning",
};

// Keep SaaS concepts strictly first (Northstar, RelayOps, Strata, Parcel Pilot), then flagship concepts
const PRIORITY_ORDER = [
  "northstar",
  "relayops",
  "strata",
  "parcel-pilot",
  "veyra",
  "press-proof",
  "maison-verre",
  "lumen-form",
  "rove",
  "northline",
];

function getStudioImage(slug: string): string {
  if (slug === "fit60") return "/work/fit60/workflow.webp";
  if (slug === "northstar") return "/images/northstar-concept.webp";
  return `/work/${slug}/cover.webp`;
}

const studioItems: UnifiedConcept[] = studioProjects.map((project) => ({
  slug: project.slug,
  name: project.name,
  category: STUDIO_CATEGORY_MAP[project.slug] || "Advisory & Services",
  sectorLabel: project.category,
  summary: project.description,
  href: `/case-studies/${project.slug}`,
  demoHref: project.demo || `/concepts/${project.slug}`,
  demoLabel: project.demo?.startsWith("http") ? "Explore product" : "Open interactive concept",
  image: getStudioImage(project.slug),
  imageAlt: `${project.name} website interface concept`,
  imageWidth: 1200,
  imageHeight: 750,
  darkBg: project.slug === "fit60" || project.slug === "northstar",
  originLabel: "Concept",
}));

const portfolioItems: UnifiedConcept[] = portfolioCards.map((card) => {
  const imgMeta = media[card.cover as keyof typeof media];
  return {
    slug: card.slug,
    name: card.name,
    category: PORTFOLIO_CATEGORY_MAP[card.slug] || "Culture & Learning",
    sectorLabel: card.sector,
    summary: card.summary,
    href: `/portfolio/${card.slug}`,
    demoHref: card.toolPath,
    demoLabel: `Try ${card.tool.toLowerCase()}`,
    image: card.cover,
    imageAlt: card.alt,
    imageWidth: imgMeta?.width || 1200,
    imageHeight: imgMeta?.height || 800,
    locations: card.locations,
    originLabel: "Concept",
  };
});

function sortPriority(a: UnifiedConcept, b: UnifiedConcept): number {
  const ia = PRIORITY_ORDER.indexOf(a.slug);
  const ib = PRIORITY_ORDER.indexOf(b.slug);
  if (ia !== -1 && ib !== -1) return ia - ib;
  if (ia !== -1) return -1;
  if (ib !== -1) return 1;
  return 0;
}

export const unifiedConcepts: UnifiedConcept[] = [
  ...studioItems,
  ...portfolioItems,
].sort(sortPriority);

export const unifiedCategories: ("All concepts" | ConceptCategory)[] = [
  "All concepts",
  "SaaS",
  "Hospitality & Property",
  "Commerce & Craft",
  "Advisory & Services",
  "Health & Wellness",
  "Culture & Learning",
];
