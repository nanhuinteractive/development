import type { Metadata } from "next";
import "@/components/apps/nanhunights/nanhunights.css";
import { SoftwareApplicationJsonLd } from "@/components/json-ld";
import NanhuNightsMarketing from "@/components/apps/nanhunights/NanhuNightsMarketing";

const canonicalUrl = "https://apps.nanhuinteractive.dev/nanhunights";
const iconUrl = "https://apps.nanhuinteractive.dev/apps/nanhunights/icon.webp";

export const metadata: Metadata = {
  title: { absolute: "Nanhu Nights — Illustrated Bedtime Stories for iPhone & iPad" },
  description:
    "100 illustrated bedtime stories for children ages 3–8 with two offline narrators, word highlighting, private iCloud reader shelves, and sleep sounds. No subscriptions or ads.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Nanhu Nights — Little stories. Sweet dreams.",
    description:
      "A sleepy fox watches the moon. A little star can’t fall asleep. Discover 100 offline illustrated bedtime stories and calming sleep sounds for iOS & iPadOS.",
    url: canonicalUrl,
    siteName: "Nanhu Apps",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://apps.nanhuinteractive.dev/apps/nanhunights/ipad-screen1.jpg",
        width: 1024,
        height: 768,
        alt: "Nanhu Nights iPad bedtime story shelf",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nanhu Nights — Illustrated Bedtime Stories for iOS & iPadOS",
    description:
      "100 illustrated bedtime stories for ages 3–8 with two narrators, word highlighting, and sleep sounds. Offline-ready, no ads or subscriptions.",
    images: ["https://apps.nanhuinteractive.dev/apps/nanhunights/ipad-screen1.jpg"],
  },
};

export default function NanhuNightsMarketingPage() {
  return (
    <>
      <SoftwareApplicationJsonLd
        name="Nanhu Nights"
        description="100 illustrated bedtime stories for children ages 3–8 on iPhone and iPad, with dual offline narrators, word highlighting, private iCloud shelf sync, and ambient sleep sounds."
        image={iconUrl}
        operatingSystem="iOS, iPadOS"
        applicationCategory="BooksApplication"
      />
      <NanhuNightsMarketing />
    </>
  );
}
