"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function HeroLaptop() {
  const heroArtRef = useRef<HTMLDivElement>(null);
  const deviceRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMediaChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener("change", handleMediaChange);

    let rafId = 0;
    let targetProgress = 0;
    let currentProgress = 0;
    let lastTime = performance.now();

    const clamp = (val: number, min: number, max: number) => Math.min(Math.max(val, min), max);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const smoothstep = (t: number) => t * t * (3 - 2 * t);

    const readHeroScrollProgress = () => {
      const heroEl = heroArtRef.current?.closest(".hero") as HTMLElement | null;
      if (!heroEl) return 0;
      const rect = heroEl.getBoundingClientRect();
      const travel = Math.max(heroEl.offsetHeight - window.innerHeight * 0.18, 1);
      return clamp((-rect.top + window.innerHeight * 0.08) / travel, 0, 1);
    };

    const updatePose = (progress: number) => {
      if (!deviceRef.current || !heroArtRef.current) return;
      const p = smoothstep(progress);

      const rx = lerp(7.5, 2.0, p);
      const ry = lerp(-12, -3.0, p);
      const ty = lerp(0, 24, p);
      const scale = lerp(0.99, 1.02, Math.sin(p * Math.PI));

      deviceRef.current.style.transform = `translate3d(-50%, calc(-50% + ${ty.toFixed(2)}px), 0) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) scale(${scale.toFixed(4)})`;
      heroArtRef.current.style.setProperty("--progress", p.toFixed(4));
    };

    const animateLoop = (now: number) => {
      if (reduceMotion) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const smoothing = 1 - Math.exp(-9.5 * dt);
      currentProgress = lerp(currentProgress, targetProgress, smoothing);

      if (Math.abs(targetProgress - currentProgress) < 0.00015) {
        currentProgress = targetProgress;
      }

      updatePose(currentProgress);

      if (Math.abs(targetProgress - currentProgress) > 0.00015) {
        rafId = requestAnimationFrame(animateLoop);
      } else {
        rafId = 0;
      }
    };

    const handleScroll = () => {
      if (reduceMotion) return;
      targetProgress = readHeroScrollProgress();
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(animateLoop);
      }
    };

    targetProgress = readHeroScrollProgress();
    currentProgress = targetProgress;
    updatePose(currentProgress);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reduceMotion]);

  return (
    <div className="hero-art reveal delay-1" id="heroArt" ref={heroArtRef} aria-label="Interactive 3D floating screen preview">
      <div className="orb orb-a"></div>
      <div className="orb orb-b"></div>
      <div className="hero-ring ring-a"></div>
      <div className="hero-ring ring-b"></div>

      <div className="device-stage">
        <div className="device" id="device3d" ref={deviceRef}>
          <div className="device-screen">
            <div className="browser-bar">
              <div className="browser-dots"><i></i><i></i><i></i></div>
              <div className="browser-url">nanhuinteractive.dev</div>
              <span className="browser-action">↗</span>
            </div>

            <div className="mock-site">
              <div className="mock-nav">
                <b className="mock-brand">
                  <Image src="/logo.png" alt="Nanhu Logo" width={16} height={16} />
                  <span>NANHU.</span>
                </b>
                <span>Work</span><span>Services</span><span>About</span>
              </div>
              <div className="mock-hero">
                <small>INDEPENDENT DIGITAL STUDIO</small>
                <h2>Designed to be<br /><i>remembered.</i></h2>
                <p>High-calibre digital experiences for brands that care about how they are perceived.</p>
                <button>View selected work ↗</button>
              </div>
              <div className="mock-panels">
                <div><span>01</span><b>Strategy</b></div>
                <div><span>02</span><b>Design</b></div>
                <div><span>03</span><b>Build</b></div>
              </div>
            </div>
            <div className="screen-glass"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
