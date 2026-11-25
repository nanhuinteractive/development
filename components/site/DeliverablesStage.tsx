"use client";

import { useEffect, useRef } from "react";

export default function DeliverablesStage() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);

    const sectionProgress = (el: HTMLElement, startBias = 0.18, endBias = 0.72) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * (1 - startBias);
      const end = -rect.height * endBias;
      return clamp((start - rect.top) / (start - end), 0, 1);
    };

    const handleScroll = () => {
      if (!stageRef.current) return;
      const p = sectionProgress(stageRef.current, 0.18, 0.72);
      const open = Math.sin(p * Math.PI);
      const settle = p;

      const sheets = [
        ["a", -38, -110, 62, -44],
        ["b", -14, -55, 57, -16],
        ["c", 14, 0, 51, 16],
        ["d", 38, 55, 45, 44]
      ] as const;

      sheets.forEach(([key, y, z, rx, spread]) => {
        stageRef.current?.style.setProperty(`--s${key}-y`, `${(y + spread * open * 0.7 - settle * 8).toFixed(1)}px`);
        stageRef.current?.style.setProperty(`--s${key}-z`, `${(z + spread * open * 1.25).toFixed(1)}px`);
        stageRef.current?.style.setProperty(`--s${key}-rx`, `${(rx - open * 15).toFixed(1)}deg`);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="section build-section">
      <div className="container">
        <div className="build-header reveal">
          <div>
            <div className="section-label">04 / WHAT YOU GET</div>
            <h2>A complete launch package — not just a set of screens.</h2>
          </div>
          <p>Everything needed to move from “we need a better website” to a production-ready launch with clear ownership.</p>
        </div>

        <div className="deliverable-stage" id="deliverableStage" ref={stageRef}>
          <div className="deliverable-stack" aria-hidden="true">
            <div className="stack-sheet sheet-a">
              <span>01</span>
              <b>STRATEGY</b>
            </div>
            <div className="stack-sheet sheet-b">
              <span>02</span>
              <b>DESIGN SYSTEM</b>
            </div>
            <div className="stack-sheet sheet-c">
              <span>03</span>
              <b>PRODUCTION</b>
            </div>
            <div className="stack-sheet sheet-d">
              <span>04</span>
              <b>LAUNCH</b>
            </div>
          </div>

          <div className="deliverable-grid">
            <article className="deliverable tilt-card reveal" data-tilt>
              <span>Strategy</span>
              <h3>Page architecture</h3>
              <p>Messaging hierarchy, content flow and conversion paths defined before visual execution begins.</p>
            </article>
            <article className="deliverable tilt-card reveal delay-1" data-tilt>
              <span>Design</span>
              <h3>Responsive design system</h3>
              <p>Typography, spacing, components and interaction states designed for desktop through mobile.</p>
            </article>
            <article className="deliverable tilt-card reveal delay-2" data-tilt>
              <span>Development</span>
              <h3>Production codebase</h3>
              <p>Clean implementation with semantic structure, performance optimizations and accessible patterns.</p>
            </article>
            <article className="deliverable tilt-card reveal delay-3" data-tilt>
              <span>Launch</span>
              <h3>Handover & support</h3>
              <p>Deployment guidance, source ownership, documentation and a focused post-launch support window.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
