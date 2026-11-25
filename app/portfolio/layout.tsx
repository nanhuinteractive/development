import localFont from "next/font/local";
import { MotionSettings } from "@/components/MotionSettings";
import "@/components/projects.css";
import "@/components/examples.css";
import "@/studios/studios.css";

const sans = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--sans",
  display: "swap",
  weight: "100 1000",
});

const serif = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--serif",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Portfolio — 20 Interactive Case Studies | Nanhu Interactive",
    template: "%s · Nanhu Interactive",
  },
  description:
    "Explore 20 independent web design concepts for US and European businesses. Try complete booking, product configuration, learning and planning experiences.",
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${sans.variable} ${serif.variable} portfolio-root min-h-screen bg-[#f8f7f1] text-[#202d25]`}>
      <MotionSettings>{children}</MotionSettings>
    </div>
  );
}
