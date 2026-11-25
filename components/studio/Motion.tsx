"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
export default function Motion() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (reduced.matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    elements.forEach(el => { if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add("will-reveal"); observer.observe(el); });
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
      });
    };
    window.addEventListener("scroll", update, { passive: true }); update();
    return () => { observer.disconnect(); window.removeEventListener("scroll", update); cancelAnimationFrame(frame); elements.forEach(el => el.classList.remove("will-reveal")); };
  }, [pathname]);
  return <div ref={bar} className="n-scroll-progress" aria-hidden="true" />;
}
