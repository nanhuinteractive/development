import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Client Portal — Nanhu Interactive",
  description: "Nanhu Interactive client workspace — track project milestones, review deliverables, manage change requests, and view billing status.",
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-[#f2f4f6] text-[#111821]">{children}</div>;
}
