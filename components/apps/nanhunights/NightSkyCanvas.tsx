"use client";

import React from "react";

const STARS = [
  { top: "6%", left: "8%", size: 2, dur: "4.2s", delay: "0.2s", gold: true },
  { top: "11%", left: "22%", size: 1.5, dur: "5.4s", delay: "1.1s", gold: false },
  { top: "8%", left: "41%", size: 2.5, dur: "3.8s", delay: "0.5s", gold: true },
  { top: "14%", left: "63%", size: 1.5, dur: "6.1s", delay: "1.7s", gold: false },
  { top: "7%", left: "78%", size: 2, dur: "4.6s", delay: "0.9s", gold: true },
  { top: "17%", left: "91%", size: 2, dur: "5.1s", delay: "2.1s", gold: false },
  { top: "24%", left: "14%", size: 1.5, dur: "4.8s", delay: "1.4s", gold: false },
  { top: "29%", left: "34%", size: 2, dur: "5.8s", delay: "0.3s", gold: true },
  { top: "22%", left: "54%", size: 1.5, dur: "4.1s", delay: "2.4s", gold: false },
  { top: "27%", left: "84%", size: 2.5, dur: "3.9s", delay: "0.8s", gold: true },
  { top: "38%", left: "6%", size: 2, dur: "5.5s", delay: "1.6s", gold: false },
  { top: "43%", left: "47%", size: 1.5, dur: "4.7s", delay: "0.4s", gold: false },
  { top: "41%", left: "72%", size: 2, dur: "6.2s", delay: "2.0s", gold: true },
  { top: "53%", left: "19%", size: 2.5, dur: "4.3s", delay: "1.2s", gold: true },
  { top: "58%", left: "61%", size: 1.5, dur: "5.3s", delay: "0.6s", gold: false },
  { top: "63%", left: "89%", size: 2, dur: "4.9s", delay: "1.9s", gold: false },
  { top: "71%", left: "11%", size: 1.5, dur: "5.7s", delay: "0.7s", gold: false },
  { top: "74%", left: "37%", size: 2, dur: "4.4s", delay: "2.2s", gold: true },
  { top: "82%", left: "69%", size: 2, dur: "5.2s", delay: "1.0s", gold: true },
  { top: "87%", left: "26%", size: 1.5, dur: "4.0s", delay: "1.5s", gold: false },
];

const FIREFLIES = [
  { top: "22%", left: "18%", dur: "7.5s", delay: "0s" },
  { top: "36%", left: "82%", dur: "8.4s", delay: "1.8s" },
  { top: "52%", left: "12%", dur: "6.9s", delay: "3.1s" },
  { top: "64%", left: "74%", dur: "8.0s", delay: "0.9s" },
  { top: "78%", left: "44%", dur: "7.2s", delay: "2.4s" },
];

export default function NightSkyCanvas() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Soft twilight nebula glows */}
      <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[#3955a8]/20 blur-[130px]" />
      <div className="absolute top-[36%] -left-32 w-[480px] h-[480px] rounded-full bg-[#6f57c9]/15 blur-[130px]" />
      <div className="absolute top-[62%] -right-28 w-[520px] h-[520px] rounded-full bg-[#e9ba56]/10 blur-[140px]" />

      {/* Twinkling starfield */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="nn-twinkle absolute rounded-full"
          style={
            {
              top: star.top,
              left: star.left,
              width: `${star.size * 2}px`,
              height: `${star.size * 2}px`,
              backgroundColor: star.gold ? "#f8df93" : "#dce6ff",
              boxShadow: star.gold
                ? "0 0 10px rgba(248, 223, 147, 0.8)"
                : "0 0 8px rgba(220, 230, 255, 0.65)",
              "--twinkle-dur": star.dur,
              "--twinkle-delay": star.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Four-point sparkle accents matching the app's screenshots */}
      <svg
        className="nn-twinkle absolute top-[9%] right-[14%] w-5 h-5 text-[#f6d277]"
        style={{ "--twinkle-dur": "5.2s", "--twinkle-delay": "0.4s" } as React.CSSProperties}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
      </svg>
      <svg
        className="nn-twinkle absolute top-[18%] left-[10%] w-4 h-4 text-[#f6d277]/80"
        style={{ "--twinkle-dur": "6.0s", "--twinkle-delay": "1.6s" } as React.CSSProperties}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
      </svg>
      <svg
        className="nn-twinkle absolute top-[48%] right-[9%] w-3.5 h-3.5 text-[#a798f8]/80"
        style={{ "--twinkle-dur": "4.8s", "--twinkle-delay": "1.0s" } as React.CSSProperties}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
      </svg>

      {/* Drifting firefly motes */}
      {FIREFLIES.map((ff, idx) => (
        <span
          key={idx}
          className="nn-firefly absolute w-2 h-2 rounded-full bg-[#f6d277]/75 blur-[1px]"
          style={
            {
              top: ff.top,
              left: ff.left,
              boxShadow: "0 0 12px rgba(246, 210, 119, 0.75)",
              "--ff-dur": ff.dur,
              "--ff-delay": ff.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
