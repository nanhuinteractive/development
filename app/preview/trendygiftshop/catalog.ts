export const instagram = "https://www.instagram.com/trendygiftshop.houston/";
export const facebook = "https://www.facebook.com/profile.php?id=61572647595204";
export const maps = "https://maps.app.goo.gl/b9SJEad4bgbzYTSz5";
export const phone = "tel:+17139757300";
const mobileDigits = "13468719422";
export const mobile = `tel:+${mobileDigits}`;
export function whatsapp(itemName?: string) {
  const message = itemName
    ? `Hi Trendy Gift Shop! I'm interested in ${itemName}. Could you let me know the price and availability?`
    : "Hi Trendy Gift Shop! I have a question about your collection.";
  return `https://wa.me/${mobileDigits}?text=${encodeURIComponent(message)}`;
}
export const image = (file: string) => `/trendygiftshop/${file}`;

export const categories = ["All", "Club heels", "Dress heels", "Fragrances"] as const;
export type Category = (typeof categories)[number];

export type Item = {
  name: string;
  file: string;
  category: Exclude<Category, "All">;
  detail: string;
  alt: string;
  position?: string;
};

// Product portraits from the shop's Facebook album, display photos from its Maps listing.
const metallic: Item = {
  name: "Metallic Platforms",
  category: "Dress heels",
  file: "metallic.avif",
  alt: "Silver and gold platform sandals with crossover straps and block heels",
  detail: "Silver or gold? Both have wide crossover straps, a buckled ankle strap and a chunky platform that catches the light.",
};
const knot: Item = {
  name: "Crystal Knot Sandals",
  category: "Dress heels",
  file: "knot.avif",
  alt: "Two sparkling ankle-strap sandals in champagne and silver",
  detail: "Fine rows of rhinestones meet in a knot across the toe. A low block heel keeps the silhouette simple.",
};
const bow: Item = {
  name: "Ivory Bow Heels",
  category: "Dress heels",
  file: "bow.avif",
  alt: "Ivory open-toe platform heel with a small bow at the front",
  detail: "An ivory platform with an open toe, ankle strap and a little bow. Try it with a short dress for a bridal shower or graduation.",
};

export const featured = [metallic, knot, bow];
export const collection: Item[] = [
  {
    name: "Sky-High Platforms",
    category: "Club heels",
    file: "platforms.webp",
    alt: "Wall of tall club platforms in red, black, silver and clear finishes",
    detail: "Compare clear platforms, glossy patent finishes and vivid reds side by side on our heel wall.",
    position: "50% 67%",
  },
  knot,
  {
    name: "Fragrance Gift Sets",
    category: "Fragrances",
    file: "sets.webp",
    alt: "Boxed fragrance sets on the shelves at Trendy Gift Shop",
    detail: "Explore boxed sets that pair a fragrance with matching extras. Ask us which scents and sizes are on the shelf this week.",
  },
  bow,
  metallic,
  {
    name: "Glitter & Fringe Boots",
    category: "Club heels",
    file: "boots.webp",
    alt: "Gold, black and silver platform boots with glitter and metallic fringe",
    detail: "Choose a glitter finish for all-over shine or a fringe that swings when you move. Compare the different heel heights in person.",
    position: "left center",
  },
  {
    name: "Rhinestone Stilettos",
    category: "Dress heels",
    file: "crystal.avif",
    alt: "Strappy stiletto sandals in black, white, silver and gold",
    detail: "Slender heels and sparkling straps leave the ankle in focus. The shop’s photo shows black, white, silver and gold finishes.",
  },
  {
    name: "Perfumes & Colognes",
    category: "Fragrances",
    file: "perfume.webp",
    alt: "Perfume and cologne displays inside the Harwin Drive shop",
    detail: "Bring the name of a favorite scent or a few notes you like. Ask us about the bottles and gift options in store.",
  },
];

// Covers from @trendygiftshop.houston reels, in order:
// Dfav9Z5Ko73, DdZi9f7qmGS, Dgyc7aKoqMw, DepOe6OqwyE, DdR1UGWKdmO.
export const looks = [
  { file: "studded.webp", name: "Studded Platforms", alt: "Black platform and stiletto heel dotted with crystals", position: "50% 23%" },
  { file: "clear.webp", name: "Clear & Silver", alt: "Clear sandals with tall silver platforms", position: "50% 17%" },
  { file: "fringe.webp", name: "Silver Fringe", alt: "Silver fringe cascading over black platform boots", position: "50% 36%" },
  { file: "rose-gold.webp", name: "Rose Gold Glitter", alt: "Black ankle-strap heels on rose gold glitter platforms", position: "50% 3%" },
  { file: "patent.webp", name: "Black Patent", alt: "Glossy black open-toe heels seen from the front", position: "50% 5%" },
];
