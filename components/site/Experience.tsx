"use client";

import { useEffect, useRef } from "react";

export default function Experience() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const sectionProgress = (el: HTMLElement, startBias = 0.2, endBias = 0.78) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * (1 - startBias);
      const end = -rect.height * endBias;
      return clamp((start - rect.top) / (start - end), 0, 1);
    };

    const handleScroll = () => {
      if (!sceneRef.current || !cubeRef.current) return;
      const p = sectionProgress(sceneRef.current, 0.2, 0.78);
      const rx = lerp(-26, 22, p);
      const ry = lerp(18, 255, p);
      const rz = Math.sin(p * Math.PI * 2) * 9;
      const scale = 0.86 + Math.sin(p * Math.PI) * 0.18;

      cubeRef.current.style.setProperty("--cube-rx", `${rx.toFixed(2)}deg`);
      cubeRef.current.style.setProperty("--cube-ry", `${ry.toFixed(2)}deg`);
      cubeRef.current.style.setProperty("--cube-rz", `${rz.toFixed(2)}deg`);
      cubeRef.current.style.setProperty("--cube-scale", scale.toFixed(3));

      sceneRef.current.style.setProperty("--orbit-a", `${(p * 230).toFixed(1)}deg`);
      sceneRef.current.style.setProperty("--orbit-b", `${(-p * 300).toFixed(1)}deg`);
      sceneRef.current.style.setProperty("--orbit-c", `${(p * 380).toFixed(1)}deg`);

      const drift = (p - 0.5) * 54;
      sceneRef.current.style.setProperty("--chip1-x", `${(-drift).toFixed(1)}px`);
      sceneRef.current.style.setProperty("--chip1-y", `${(drift * 0.35).toFixed(1)}px`);
      sceneRef.current.style.setProperty("--chip2-x", `${(drift * 0.8).toFixed(1)}px`);
      sceneRef.current.style.setProperty("--chip2-y", `${(-drift * 0.25).toFixed(1)}px`);
      sceneRef.current.style.setProperty("--chip3-x", `${(drift * 0.55).toFixed(1)}px`);
      sceneRef.current.style.setProperty("--chip3-y", `${(drift * 0.28).toFixed(1)}px`);
      sceneRef.current.style.setProperty("--chip4-x", `${(-drift * 0.65).toFixed(1)}px`);
      sceneRef.current.style.setProperty("--chip4-y", `${(-drift * 0.32).toFixed(1)}px`);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="section experience-section" id="experience">
      <div className="container experience-head">
        <div className="section-label reveal">02 / DIGITAL CRAFT</div>
        <div className="experience-copy reveal delay-1">
          <p className="eyebrow">Motion with a reason.</p>
          <h2>3D and interaction should make the story easier to feel — not harder to use.</h2>
          <p>
            We use depth, movement and responsive interactions as part of the narrative. The result feels tactile and memorable while remaining fast, accessible and focused on the business goal.
          </p>
        </div>
      </div>

      <div className="container immersive-wrap" id="immersiveScene" ref={sceneRef}>
        <div className="scene-copy reveal">
          <span className="scene-tag">INTERACTIVE SYSTEM</span>
          <h3>
            One visual language.<br />
            <em>Multiple layers of depth.</em>
          </h3>
          <p>
            Scroll through the page and the scene changes with you — rotating, separating and reassembling into a coherent system.
          </p>
          <div className="scene-metrics">
            <div>
              <strong>01</strong>
              <span>Strategy</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Interface</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Motion</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Engineering</span>
            </div>
          </div>
        </div>

        <div className="scene-stage" aria-hidden="true">
          <div className="scene-orbit orbit-one"></div>
          <div className="scene-orbit orbit-two"></div>
          <div className="scene-orbit orbit-three"></div>

          <div className="core-cube" id="coreCube" ref={cubeRef}>
            <span className="cube-face cube-front">
              <b>DESIGN</b>
              <small>System</small>
            </span>
            <span className="cube-face cube-back">
              <b>BUILD</b>
              <small>Performance</small>
            </span>
            <span className="cube-face cube-right">
              <b>MOTION</b>
              <small>Depth</small>
            </span>
            <span className="cube-face cube-left">
              <b>STRATEGY</b>
              <small>Clarity</small>
            </span>
            <span className="cube-face cube-top">
              <b>SEO</b>
              <small>Structure</small>
            </span>
            <span className="cube-face cube-bottom">
              <b>CMS</b>
              <small>Control</small>
            </span>
          </div>

          <div className="orbit-chip chip-one">Responsive</div>
          <div className="orbit-chip chip-two">Accessible</div>
          <div className="orbit-chip chip-three">Fast</div>
          <div className="orbit-chip chip-four">Ownable</div>
        </div>
      </div>
    </section>
  );
}
