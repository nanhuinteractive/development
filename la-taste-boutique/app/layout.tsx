import type { Metadata } from "next";
import BoutiqueLink from "./boutique-link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import "@fontsource-variable/dm-sans";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { Wordmark } from "./brand";
import { boutique } from "./catalog";
import { Storefront } from "./storefront";

export const metadata: Metadata = {
  title: { default: "La Taste | French Boutique in Rice Village, Houston", template: "%s | La Taste Houston" },
  description: "Visit La Taste in Houston’s Rice Village for French pottery, bath and body, fragrance, and gifts from Provence. Find us at 2417 Rice Boulevard.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        <Storefront>
          <main id="main">{children}</main>
        </Storefront>
        <footer>
          <div className="footer-inner frame">
            <Wordmark />
            <nav aria-label="Footer">
              <BoutiqueLink href="/collections">Collections</BoutiqueLink>
              <BoutiqueLink href="/#story">Our Story</BoutiqueLink>
              <BoutiqueLink href="/#visit">Visit Us</BoutiqueLink>
              <a href={boutique.facebook} target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={15} /></a>
            </nav>
            <a className="top-link" href="#top">Back to top <ArrowUp size={17} /></a>
          </div>
          <div className="footer-base frame">
            <span>© {new Date().getFullYear()} La Taste French Boutique</span>
            <span>Rice Village · Houston, Texas</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
