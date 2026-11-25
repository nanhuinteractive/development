import TestingPortalShell from "@/components/portal/TestingPortalShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Next-Gen Client Workspace Preview | Nanhu Interactive",
  description: "Test version of the new alive, high-credibility Nanhu Interactive Client Portal with live staging viewport inspector, sprint telemetry, and deliverable vault.",
  alternates: {
    canonical: "https://nanhuinteractive.dev/testing-portal",
  },
};

export default function TestingPortalPage() {
  return <TestingPortalShell />;
}
