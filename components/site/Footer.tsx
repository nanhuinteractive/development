import Link from "next/link";
import { studioWhatsApp } from "@/lib/studio-data";
import { Wordmark } from "./Header";

export default function Footer() {
  return (
    <footer className="n-footer">
      <div className="n-wrap n-footer-top">
        <div>
          <Link href="/" aria-label="Nanhu Interactive home">
            <Wordmark />
          </Link>
          <p>
            Independent by choice.<br />
            Extraordinary by design.
          </p>
        </div>
        <div className="n-footer-links">
          <span>EXPLORE</span>
          <Link href="/case-studies">Selected work</Link>
          <Link href="/portfolio">Interactive portfolio (20 concepts)</Link>
          <Link href="/services">Services &amp; pricing</Link>
          <Link href="/concepts">Studio concepts</Link>
          <Link href="/about">The studio</Link>
          <Link href="/blog">Journal</Link>
        </div>
        <div className="n-footer-links">
          <span>WORK TOGETHER</span>
          <Link href="/contact">Start a project</Link>
          <Link href="/services#project-types">Project types</Link>
          <Link href="/process">Our process</Link>
          <Link href="/payments">Payments &amp; Invoicing</Link>
          <Link href="/guarantee">Our commitments</Link>
          <Link href="/standards">Build standards</Link>
        </div>
        <div className="n-footer-links">
          <span>SAY HELLO</span>
          <a href="mailto:hello@nanhuinteractive.dev">hello@nanhuinteractive.dev</a>
          <a href={studioWhatsApp.href}>{studioWhatsApp.label}</a>
          <a href="https://x.com/nitin_ghss" target="_blank" rel="noopener noreferrer">
            X / Twitter
          </a>
          <Link href="/support">Support desk</Link>
        </div>
      </div>
    </footer>
  );
}
