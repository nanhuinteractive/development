"use client";

import Image from "next/image";
import BoutiqueLink from "./boutique-link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { BoutiqueGallery } from "./gallery";
import { photoUrl } from "./photo";

const slides = [
  {
    image: "boutique",
    alt: "La Taste’s shelves of perfume and French pottery, with dried flowers hanging from the rafters",
    line: "A little piece",
    lead: "of ",
    accent: "Provence",
    description: "Hand-painted pottery, fine fragrances, and gifts from the South of France.",
    action: "Explore Collections",
    href: "#collections",
  },
  {
    image: "sylvie",
    alt: "Cream pitchers and bowls painted with birds and leafy branches by Sylvie",
    line: "At the",
    lead: "French ",
    accent: "table",
    description: "Discover the pitchers, serving bowls, and hand-painted details of our French pottery.",
    action: "Explore Pottery",
    href: "/collections/pottery",
  },
  {
    image: "belle-amour",
    alt: "A bottle of Belle d’Amour perfume and its floral box on display at La Taste",
    line: "The scents",
    lead: "of ",
    accent: "France",
    description: "Find Fragonard perfumes, floral reed diffusers, and a touch of lemon blossom.",
    action: "Explore Fragrances",
    href: "/collections/fragrance",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const start = useRef<{x: number; y: number} | null>(null);
  const slide = slides[current];

  function step(delta: number) {
    setCurrent((index) => (index + delta + slides.length) % slides.length);
  }

  return (
    <section
      className="hero"
      aria-label="Boutique highlights"
      aria-roledescription="carousel"
      onTouchStart={({ touches, target }) => {
        if ((target as Element).closest("dialog")) return;
        start.current = touches.length === 1 ? {x: touches[0].clientX, y: touches[0].clientY} : null;
      }}
      onTouchEnd={({ changedTouches, target }) => {
        if ((target as Element).closest("dialog")) return;
        if (!start.current) return;
        const dx = changedTouches[0].clientX - start.current.x;
        const dy = changedTouches[0].clientY - start.current.y;
        if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy)) step(dx > 0 ? -1 : 1);
        start.current = null;
      }}
      onTouchCancel={() => { start.current = null; }}
      onKeyDown={(event) => {
        if ((event.target as HTMLElement).closest("dialog")) return;
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
    >
      {slides.map((entry, index) => (
        <div key={entry.image} data-image={entry.image} className={`hero-art ${current === index ? "active" : ""}`} aria-hidden={index !== current}>
          <Image src={photoUrl(entry.image)} alt={entry.alt} fill unoptimized preload={index === 0} />
        </div>
      ))}
      <div className="hero-content frame">
        <div className="hero-copy">
          <p className="eyebrow origin">Rice Village, Houston <span /> Est. 1985</p>
          <div aria-live="polite" aria-atomic="true">
            <div key={current} className="hero-message">
              <h1>{slide.line}<br />{slide.lead}<em>{slide.accent}</em></h1>
              <p>{slide.description}</p>
            </div>
            <BoutiqueLink className="action light" href={slide.href}>{slide.action}<ArrowRight aria-hidden="true" /></BoutiqueLink>
          </div>
        </div>
        <div className="slider-controls">
          <button aria-label="Previous slide" onClick={() => step(-1)}><ArrowLeft /></button>
          <button aria-label="Next slide" onClick={() => step(1)}><ArrowRight /></button>
          <div className="progress" aria-hidden="true">
            0{current + 1}
            <span><i style={{ transform: `translateX(${current * 100}%)`, width: `${100 / slides.length}%` }} /></span>
            <span>0{slides.length}</span>
          </div>
        </div>
      </div>
      <BoutiqueGallery feature={slide.image} />
    </section>
  );
}
