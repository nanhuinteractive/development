"use client";

import { useEffect } from "react";

export default function RevealObserver() {
  useEffect(() => {
    // Immediately make visible elements that are in viewport or observe them
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "50px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => {
      // Force initial top elements to be visible immediately if close to top
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add("visible");
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
