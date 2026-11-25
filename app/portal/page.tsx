import PortalShell from "@/components/portal/PortalShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Portal Login & Project Workspace | Nanhu Interactive",
  description: "Sign in to your private Nanhu Interactive client workspace using Google or registered work email to track project progress, review deliverables, and approve milestones.",
  alternates: {
    canonical: "https://nanhuinteractive.dev/portal",
  },
};

export default function PortalPage() {
  return <PortalShell />;
}
