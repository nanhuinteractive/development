"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export default function AnimatedPortalRibbon() {
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  // Mouse position values for desktop parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics for natural, subtle inertia on mouse movement
  const springConfig = { damping: 30, stiffness: 50, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax transforms: cursor moves right -> ribbon moves slightly left
  const parallaxX = useTransform(smoothX, [-1, 1], [14, -14]);
  const parallaxY = useTransform(smoothY, [-1, 1], [10, -10]);
  const parallaxRotate = useTransform(smoothX, [-1, 1], [0.75, -0.75]);

  // Atmospheric layer parallax with differing depth ratio
  const atmosphereX = useTransform(smoothX, [-1, 1], [8, -8]);
  const atmosphereY = useTransform(smoothY, [-1, 1], [6, -6]);

  useEffect(() => {
    // Check if device is desktop with fine pointer
    const checkDesktop = () => {
      const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const isWideScreen = window.innerWidth >= 1024;
      setIsDesktop(hasFinePointer && isWideScreen);
    };

    checkDesktop();
    window.addEventListener("resize", checkDesktop);

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDesktop || prefersReducedMotion) return;
      // Normalize mouse coordinates from -1 to 1 relative to window center
      const normalizedX = (e.clientX / window.innerWidth) * 2 - 1;
      const normalizedY = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(normalizedX);
      mouseY.set(normalizedY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("resize", checkDesktop);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDesktop, prefersReducedMotion, mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute top-[72px] bottom-[65px] right-0 left-0 overflow-hidden flex items-center justify-end z-0"
    >
      {/* Container positioned to stretch from header to footer along the right visual side */}
      <div className="relative w-full h-full max-w-[1600px] mx-auto flex items-center justify-end pr-0 lg:pr-6 xl:pr-12">
        {/* Layer 1: Atmospheric Background Gradient & Haze */}
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : atmosphereX,
            y: prefersReducedMotion ? 0 : atmosphereY,
          }}
          className="absolute right-[-10%] sm:right-[-5%] lg:right-[0%] top-[5%] bottom-[5%] w-[500px] sm:w-[700px] lg:w-[900px] rounded-full blur-[100px] opacity-45 mix-blend-multiply pointer-events-none"
        >
          <div className="w-full h-full rounded-full bg-radial from-[#38bdf8]/35 via-[#818cf8]/25 to-transparent" />
        </motion.div>

        {/* Master Parallax Container: Fits vertically from header to footer */}
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : parallaxX,
            y: prefersReducedMotion ? 0 : parallaxY,
            rotate: prefersReducedMotion ? 0 : parallaxRotate,
          }}
          className="relative h-[85%] sm:h-[90%] lg:h-[95%] xl:h-[98%] max-h-[920px] aspect-[1024/682] shrink-0 translate-x-[12%] sm:translate-x-[8%] lg:translate-x-[2%] xl:translate-x-0"
        >
          {/* Layer 2: Breathing Ambient Glow */}
          <motion.div
            animate={
              prefersReducedMotion
                ? { opacity: 0.4, scale: 1 }
                : {
                    opacity: [0.35, 0.55, 0.38, 0.52, 0.35],
                    scale: [0.97, 1.03, 0.98, 1.02, 0.97],
                  }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-[5%] rounded-full blur-3xl pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 65% 50%, rgba(14, 165, 233, 0.45) 0%, rgba(99, 102, 241, 0.35) 40%, rgba(168, 85, 247, 0.22) 70%, transparent 100%)",
              willChange: "transform, opacity",
            }}
          />

          {/* Layer 3: Floating 3D Sculpture Image (login-flow.png) */}
          <motion.div
            animate={
              prefersReducedMotion
                ? { x: 0, y: 0, rotate: 0, scale: 1 }
                : {
                    x: [0, 11, -9, 6, 0],
                    y: [0, -10, 8, -6, 0],
                    rotate: [0, 1.1, -1.2, 0.6, 0],
                    scale: [1, 1.012, 0.996, 1.008, 1],
                  }
            }
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-full h-full will-change-transform"
          >
            <Image
              src="/login-flow.png"
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 70vw, 60vw"
              className="object-contain object-right drop-shadow-[0_30px_60px_rgba(30,58,138,0.16)]"
            />

            {/* Layer 4: Moving Internal Light / Translucent Glass Highlight */}
            {!prefersReducedMotion && (
              <motion.div
                animate={{
                  opacity: [0.15, 0.35, 0.18, 0.32, 0.15],
                  x: ["-25%", "25%", "-15%", "20%", "-25%"],
                  y: ["-20%", "20%", "-10%", "15%", "-20%"],
                }}
                transition={{
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                style={{
                  background:
                    "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255, 255, 255, 0.7) 0%, rgba(56, 189, 248, 0.4) 35%, rgba(168, 85, 247, 0.2) 65%, transparent 100%)",
                  filter: "blur(20px)",
                }}
              />
            )}

            {/* Subtle Caustic Shimmer Wave */}
            {!prefersReducedMotion && (
              <motion.div
                animate={{
                  opacity: [0.1, 0.25, 0.12, 0.22, 0.1],
                  rotate: [0, 8, -6, 4, 0],
                }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 pointer-events-none mix-blend-overlay"
                style={{
                  background:
                    "linear-gradient(115deg, transparent 20%, rgba(255, 255, 255, 0.5) 48%, rgba(56, 189, 248, 0.3) 52%, transparent 75%)",
                  filter: "blur(12px)",
                }}
              />
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
