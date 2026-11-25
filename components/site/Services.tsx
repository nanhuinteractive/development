"use client";

import { useEffect, useRef } from "react";

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer:fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion || !containerRef.current) return;

    const cards = containerRef.current.querySelectorAll<HTMLElement>("[data-tilt]");
    const handlePointerMove = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--tilt-y", `${(nx * 7).toFixed(2)}deg`);
      card.style.setProperty("--tilt-x", `${(-ny * 6).toFixed(2)}deg`);
      card.style.setProperty("--shine-x", `${((nx + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty("--shine-y", `${((ny + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty("--shine", "0.7");
    };

    const handlePointerLeave = (e: PointerEvent) => {
      const card = e.currentTarget as HTMLElement;
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--shine", "0.22");
    };

    cards.forEach((card) => {
      card.addEventListener("pointermove", handlePointerMove as EventListener);
      card.addEventListener("pointerleave", handlePointerLeave as EventListener);
    });

    return () => {
      cards.forEach((card) => {
        card.removeEventListener("pointermove", handlePointerMove as EventListener);
        card.removeEventListener("pointerleave", handlePointerLeave as EventListener);
      });
    };
  }, []);

  return (
    <section className="section intro-section" id="services">
      <div className="container intro-grid">
        <div className="section-label reveal">01 / SERVICES</div>
        <div className="intro-copy reveal delay-1">
          <p className="eyebrow">A premium site should do more than look expensive.</p>
          <h2>It should make your company feel credible before you say a word.</h2>
        </div>
      </div>

      <div className="container service-grid" ref={containerRef}>
        <article className="service-card tilt-card reveal" data-tilt>
          <div className="service-top">
            <span>01</span>
            <div className="service-icon">⌁</div>
          </div>
          <h3>Brand & marketing sites</h3>
          <p>For studios, consultants and service businesses that need a polished, conversion-aware web presence.</p>
          <ul>
            <li>Positioning & page structure</li>
            <li>Responsive UI system</li>
            <li>CMS-ready architecture</li>
          </ul>
        </article>

        <article className="service-card tilt-card reveal delay-1" data-tilt>
          <div className="service-top">
            <span>02</span>
            <div className="service-icon">◫</div>
          </div>
          <h3>Product & SaaS websites</h3>
          <p>Clear product storytelling for software companies that need buyers to understand value quickly.</p>
          <ul>
            <li>Product narrative</li>
            <li>Feature & pricing UX</li>
            <li>Analytics instrumentation</li>
          </ul>
        </article>

        <article className="service-card tilt-card reveal delay-2" data-tilt>
          <div className="service-top">
            <span>03</span>
            <div className="service-icon">↻</div>
          </div>
          <h3>Redesign & performance</h3>
          <p>For websites that feel dated, slow or inconsistent with the quality of the underlying business.</p>
          <ul>
            <li>UX and visual audit</li>
            <li>Core Web Vitals</li>
            <li>Technical SEO cleanup</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
