import Link from "next/link";
import { pageMetadata } from "@/lib/agency";
import { PageShell, PageHero, ContactBlock } from "@/components/studio/Shared";
import WorkDirectory from "@/components/studio/WorkDirectory";

export const metadata = pageMetadata(
  "/case-studies",
  "Web design portfolio and studio products",
  "Explore original Nanhu Interactive design concepts and studio products across software, hospitality, consulting and commerce. Each project identifies its origin.",
);

export default function WorkPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="SELECTED WORK & STUDIO EXPLORATIONS"
        title="A little different."
        accent="By design."
        description="A collection of original concepts and products exploring what thoughtful design and careful engineering can make possible."
      />
      <div className="n-wrap" style={{ margin: "24px auto 36px" }}>
        <div
          style={{
            background: "#0a1020",
            color: "#fff",
            padding: "32px 36px",
            borderRadius: "24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#b8ff72",
                fontWeight: 700,
                display: "block",
                marginBottom: "6px",
              }}
            >
              NEW · THE 2026 INTERACTIVE COLLECTION
            </span>
            <h3
              style={{
                fontSize: "clamp(1.25rem, 2.5vw, 1.65rem)",
                fontWeight: 600,
                margin: "0 0 6px",
                color: "#fff",
              }}
            >
              Explore 20 Bespoke Digital Experiences
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: "#94a3b8",
                margin: 0,
                maxWidth: "580px",
                lineHeight: "1.5",
              }}
            >
              Browse complete client workflows, interactive design tools, custom typography, and editorial photography across 20 distinct industries.
            </p>
          </div>
          <Link href="/portfolio" className="n-btn n-btn-lime">
            Open Interactive Portfolio (20 Projects) <span>+</span>
          </Link>
        </div>
      </div>
      <WorkDirectory />
      <ContactBlock />
    </PageShell>
  );
}
