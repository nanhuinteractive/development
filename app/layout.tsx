import type { Metadata } from "next";
import { Manrope, Inter, JetBrains_Mono, DM_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./studio.css";
import "./project-motion.css";
import { PHProvider, PostHogPageview } from "./providers";
import { agency } from "@/lib/agency";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(agency.origin),
  title: { default: agency.name, template: "%s | Nanhu Interactive" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${jetbrainsMono.variable} ${dmSans.variable} ${instrumentSerif.variable} h-full light`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased selection:bg-primary/30 selection:text-foreground">
          <PHProvider>
          <PostHogPageview />
          <div className="page-noise" aria-hidden="true"></div>
          <div className="flex-grow flex flex-col">{children}</div>
          </PHProvider>
        </body>
    </html>
  );
}
