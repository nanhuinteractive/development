"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
type PageLink = { label: string; href: string };
export function ProjectNav({
  name,
  home,
  pages,
}: {
  name: string;
  home: string;
  pages: PageLink[];
}) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [path]);
  return (
    <header className="project-header">
      <div className="project-header-inner">
        <Link className="project-wordmark" href={home}>
          {name}
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="project-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close menu" : "Menu"}
        </button>
        <nav id="project-nav" aria-label={name + " pages"} data-open={open}>
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              aria-current={
                path.replace(/\/$/, "") === p.href.replace(/\/$/, "")
                  ? "page"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {p.label}
            </Link>
          ))}
        </nav>
        <Link className="index-link" href="/portfolio">
          Portfolio directory
        </Link>
      </div>
    </header>
  );
}
