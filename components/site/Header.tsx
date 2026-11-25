"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
export function Wordmark({ apps = false }: { apps?: boolean }) {
  return (
    <span className="n-wordmark">
      nanhu
      <span className="n-wordmark-sub">{apps ? "apps studio" : "INTERACTIVE"}</span>
    </span>
  );
}
export default function Header({ apps = false }: { apps?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const links = apps ? [["Apps", "/apps-site"], ["Showcase", "/apps-site/showcase"], ["Acquisitions", "/apps-site/acquisitions"], ["Agency", "/"]] : [["Work", "/case-studies"], ["Services", "/services"], ["Studio", "/about"], ["Process", "/process"]];
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); menuButton.current?.focus(); }
      if (event.key === "Tab") {
        const items = [menuButton.current, ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a,button") || [])].filter(Boolean) as HTMLElement[];
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = original; window.removeEventListener("keydown", handleKey); };
  }, [open]);
  return <header className="n-header"><a className="n-skip" href="#main-content">Skip to content</a><div className="n-wrap n-nav"><Link href={apps ? "/apps-site" : "/"} aria-label={apps ? "Nanhu Apps home" : "Nanhu Interactive home"} onClick={() => setOpen(false)}><Wordmark apps={apps}/></Link><nav className="n-desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href} aria-current={(href === "/" ? pathname === href : pathname.startsWith(href)) ? "page" : undefined}>{label}</Link>)}</nav><div className="n-nav-actions"><Link href="/portal" className="n-portal-link">Client portal</Link><Link className="n-btn n-btn-dark n-nav-cta" href="/contact">Let’s talk <span aria-hidden="true">+</span></Link><button ref={menuButton} className="n-menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}><span className={open ? "is-open" : ""}/><span className={open ? "is-open" : ""}/></button></div></div>{open && <nav ref={menuRef} id="mobile-navigation" className="n-mobile-nav" aria-label="Mobile navigation">{[...links, ["Journal", "/blog"], ["Apps studio", "/apps-site"], ["Client portal", "/portal"], ["Start a project", "/contact"]].map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}<a href="mailto:hello@nanhuinteractive.dev">hello@nanhuinteractive.dev</a></nav>}</header>;
}
