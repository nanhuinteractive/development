import type { Metadata } from "next";
import "./midnight-spoke.css";

export const metadata: Metadata = {
  title: {
    default: "Midnight Spoke Loop — After Dark in Northbank",
    template: "%s | Midnight Spoke Loop",
  },
  description:
    "A fictional 7.4 km night cycling campaign through Northbank. An independent portfolio project by Nanhu Interactive.",
  robots: { index: false, follow: false },
  icons: { icon: "/midnight-spoke/mark.svg" },
};

export default function MidnightSpokeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="ms-root">{children}</div>;
}
