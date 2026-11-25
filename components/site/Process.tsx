"use client";

import { useEffect, useRef } from "react";

export default function Process() {
  const processGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);

    const handleScroll = () => {
      if (!processGridRef.current) return;
      const rect = processGridRef.current.getBoundingClientRect();
      const p = clamp((window.innerHeight * 0.72 - rect.top) / (rect.height + window.innerHeight * 0.18), 0, 1);
      processGridRef.current.style.setProperty("--rail-progress", `${(p * 100).toFixed(2)}%`);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="section process-section" id="process">
      <div className="container process-header reveal">
        <div className="section-label">06 / PROCESS</div>
        <h2>
          Structured enough to feel safe.<br />
          <em>Lean enough to move quickly.</em>
        </h2>
      </div>

      <div className="container process-grid" ref={processGridRef}>
        <div className="process-rail" aria-hidden="true">
          <i></i>
        </div>
        <article className="process-step reveal">
          <span className="step-no">01</span>
          <div>
            <h3>Scope</h3>
            <p>We align on goals, pages, features, references and technical requirements before the project starts.</p>
            <small>Output: project brief + scope</small>
          </div>
        </article>
        <article className="process-step reveal delay-1">
          <span className="step-no">02</span>
          <div>
            <h3>Direction</h3>
            <p>We establish visual language, page hierarchy and key interactions before moving into full production.</p>
            <small>Output: approved design direction</small>
          </div>
        </article>
        <article className="process-step reveal delay-2">
          <span className="step-no">03</span>
          <div>
            <h3>Build</h3>
            <p>The website is developed responsively with performance, semantics, animation and content behavior handled in code.</p>
            <small>Output: staging build</small>
          </div>
        </article>
        <article className="process-step reveal delay-3">
          <span className="step-no">04</span>
          <div>
            <h3>Launch</h3>
            <p>We run final checks, connect the required services and hand over a production-ready website.</p>
            <small>Output: live site + documentation</small>
          </div>
        </article>
      </div>
    </section>
  );
}
