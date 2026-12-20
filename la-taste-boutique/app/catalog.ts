export const boutique = {
  email: "info@latasteboutique.com",
  phone: "(713) 520-0027",
  telephone: "tel:+17135200027",
  address: "2417 Rice Boulevard",
  city: "Houston, TX 77005",
  facebook: "https://www.facebook.com/LaTasteBoutique/",
  maps: "https://maps.app.goo.gl/iXG9Yc3kMaZpLX8s8",
};

export const collections = [
  {
    slug: "pottery",
    name: "French Pottery",
    description: "From a little teapot to a bowl made for sharing, see how French potters bring color to the table.",
    alt: "A plate painted with a bouquet, small dishes and a blue oil cruet at La Taste",
    width: 414, height: 414,
  },
  {
    slug: "bath",
    name: "Bath & Body",
    description: "Hand creams, lip balms, and scented soaps from the shelves of our Houston boutique.",
    alt: "Mistral hand care, soaps and diffusers on wooden shelves",
    width: 1008, height: 1344,
  },
  {
    slug: "fragrance",
    name: "Fine Fragrances",
    description: "Explore Fragonard perfumes and scents for the home, from floral bouquets to lemon blossom.",
    alt: "Fragonard fragrances in patterned boxes beside a painted ceramic platter",
    width: 1024, height: 768,
  },
  {
    slug: "home",
    name: "Home & Gifts",
    description: "Colorful candles, glazed oil cruets, and sweets to take to a friend’s table.",
    alt: "Illustrated boxes, candles and home fragrances arranged on La Taste’s gift table",
    width: 414, height: 414,
  },
] as const;

export type Collection = (typeof collections)[number];
export type Piece = {
  id: string;
  name: string;
  collection: Collection["slug"];
  description: string;
  dimensions?: [number, number];
};

// The items below are drawn from La Taste’s posts and visitor photographs.
// They document previous displays. Availability is confirmed by the boutique.
export const pieces: Piece[] = [
  {
    id: "sylvie", name: "Sylvie’s Painted Pottery", collection: "pottery", dimensions: [1254, 1440],
    description: "A blue bird on one pitcher, leafy branches on the next. Sylvie’s pitchers and bowls share a cream glaze and a fine dark line around each rim.",
  },
  {
    id: "teapot", name: "Wildflower Teapot", collection: "pottery",
    description: "A high loop handle arches over the lid of this white ceramic teapot. Little orange flowers climb the sides and continue up the handle.",
  },
  {
    id: "sunburst", name: "Sunburst Serving Bowl", collection: "pottery",
    description: "Bands of terracotta and olive green radiate from a spiral at the center of this wide serving bowl.",
  },
  {
    id: "soaps", name: "Floral Soaps", collection: "bath",
    description: "Choose a simple oval bar or a soap molded into the shape of a rose. Look for the illustrated floral boxes on our bath table.",
  },
  {
    id: "occitane", name: "L’Occitane Gift Sets", collection: "bath",
    description: "Hand creams and bath essentials in the familiar yellow boxes of L’Occitane en Provence. Ask us which sets are on the shelf this season.",
  },
  {
    id: "huxter", name: "Huxter Lip Balms", collection: "bath",
    description: "A row of pastel tubes, each in a different shade. These little lip balms make an easy addition to a gift bag.",
  },
  {
    id: "belle-amour", name: "Belle d’Amour", collection: "fragrance", dimensions: [1110, 1480],
    description: "A cluster of pink flowers runs across the glass and illustrated box of Fragonard’s Belle d’Amour. Visit us to try the fragrance.",
  },
  {
    id: "citronnier", name: "Fleur de Citronnier", collection: "fragrance",
    description: "Fragonard’s lemon blossom collection brings the same citrus theme to personal perfume and a reed diffuser. The boxes are easy to spot among the bottles of perfume.",
  },
  {
    id: "diffuser", name: "Botanical Reed Diffuser", collection: "fragrance",
    description: "Pale reeds fan out from a glass bottle wrapped in a midnight-blue botanical print. Ask about the home fragrances we have to sample.",
  },
  {
    id: "tapers", name: "Colorful Taper Candles", collection: "home",
    description: "Long pairs of candles hang by the wick in rows of honey yellow, red, green, and blue. Choose a pair to match your table linens.",
  },
  {
    id: "cruets", name: "Ceramic Oil Cruets", collection: "home",
    description: "A slim pouring spout and a wide base give these oil bottles their distinctive shape. The display pairs warm orange and red glazes with ivory and green.",
  },
  {
    id: "sweets", name: "Sweets by the Jar", collection: "home", dimensions: [949, 1260],
    description: "Our glass candy jars are filled with individually wrapped sweets. Pick out a little something to tuck into a gift before you leave.",
  },
];

export function collectionName(piece: Piece) {
  return collections.find((group) => group.slug === piece.collection)!.name;
}

export function inquire(selection: Piece[]) {
  const subject = selection.length === 1 ? selection[0].name : "My La Taste favorites";
  const body = [
    "Bonjour La Taste,",
    "",
    "Could you let me know what you have available and the current prices for the following?",
    "",
    ...selection.map((piece) => "• " + piece.name),
    "",
    "Thank you!",
  ].join("\n");
  return `mailto:${boutique.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
