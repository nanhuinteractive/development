import type { Metadata } from "next";
import "@/components/apps/nanhunights/nanhunights.css";
import { FAQJsonLd } from "@/components/json-ld";
import NanhuNightsSupport from "@/components/apps/nanhunights/NanhuNightsSupport";
import { NANHU_NIGHTS_FAQS } from "@/components/apps/nanhunights/nanhunights-data";

const canonicalUrl = "https://apps.nanhuinteractive.dev/nanhunights/support";

export const metadata: Metadata = {
  title: { absolute: "Nanhu Nights Support — Help Center & Family FAQs" },
  description:
    "Official support for Nanhu Nights on iPhone and iPad. Help with restoring Full Bookshelf purchases, parent gate, private iCloud sync, offline narration, and sleep sounds.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Nanhu Nights Support — Parent & Family Help Center",
    description:
      "Troubleshooting, FAQs, and direct developer support for Nanhu Nights on iOS and iPadOS.",
    url: canonicalUrl,
    siteName: "Nanhu Apps",
    type: "website",
    images: [
      {
        url: "https://apps.nanhuinteractive.dev/apps/nanhunights/ipad-screen1.jpg",
        width: 1024,
        height: 768,
        alt: "Nanhu Nights Support",
      },
    ],
  },
};

export default function NanhuNightsSupportPage() {
  const faqSchema = NANHU_NIGHTS_FAQS.map((item) => ({
    question: item.q,
    answer: item.a,
  }));

  return (
    <>
      <FAQJsonLd mainEntity={faqSchema} />
      <NanhuNightsSupport />
    </>
  );
}
