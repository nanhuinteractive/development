import type { Metadata, Viewport } from "next";
import Boutique from "./boutique";
import { image } from "./catalog";

const title = "Trendy Gift Shop | Heels & Fragrances in Houston, TX";
const description = "Explore club platforms, dress heels and fragrance gifts at Trendy Gift Shop on Harwin Drive in Houston. Browse the collection, save favorites and plan your visit.";
const origin = "https://preview.nanhuinteractive.dev";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  icons: { icon: image("emblem.webp"), apple: image("emblem.webp"), shortcut: image("emblem.webp") },
  openGraph: {
    title,
    description,
    type: "website",
    url: origin + "/trendygiftshop",
    images: [{ url: origin + image("platforms.webp"), alt: "Trendy Gift Shop’s platform heel collection" }],
  },
};
export const viewport: Viewport = { themeColor: "#90111d" };

export default function TrendyGiftShop() {
  return <Boutique />;
}
