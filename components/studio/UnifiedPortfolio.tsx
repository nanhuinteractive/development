"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { agency } from "@/lib/agency";
import {
  unifiedCategories,
  unifiedConcepts,
  type ConceptCategory,
} from "@/lib/unified-portfolio";

export default function UnifiedPortfolio() {
  const [filter, setFilter] = useState<"All concepts" | ConceptCategory>("All concepts");
  const [query, setQuery] = useState("");
  const term = useDeferredValue(query).trim().toLowerCase();

  const visible = useMemo(() => {
    return unifiedConcepts.filter((item) => {
      const matchesCategory = filter === "All concepts" || item.category === filter;
      const matchesSearch =
        !term ||
        [item.name, item.category, item.sectorLabel, item.summary, item.locations || ""]
          .join(" ")
          .toLowerCase()
          .includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [filter, term]);

  return (
    <section className="n-wrap n-work-directory" aria-label="Work and Portfolio directory">
      <div className="n-unified-controls">
        <div className="n-filter-bar" role="group" aria-label="Filter concepts by category">
          {unifiedCategories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="n-portfolio-search">
          <span className="n-eyebrow">SEARCH CONCEPTS</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try Northstar, RelayOps, SaaS, hospitality…"
          />
        </label>
      </div>

      <p className="n-work-count" role="status" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "concept" : "concepts"} · SaaS concepts listed first
      </p>

      <div className="n-work-grid">
        {visible.map((concept, index) => {
          const isExternalDemo = concept.demoHref?.startsWith("http");
          const replyHref = `mailto:${agency.email}?subject=${encodeURIComponent(
            `Personalised demo like ${concept.name}`
          )}`;

          return (
            <article className="n-project-card n-unified-card" key={concept.slug}>
              <Link href={concept.href} aria-label={`Explore ${concept.name}`}>
                <div
                  className="n-project-visual"
                  style={{
                    background: concept.darkBg ? "#0b0d15" : "#e7e9e7",
                  }}
                >
                  <Image
                    src={concept.image}
                    alt={concept.imageAlt}
                    width={concept.imageWidth}
                    height={concept.imageHeight}
                    sizes="(max-width: 620px) calc(100vw - 40px), (max-width: 1150px) 46vw, 620px"
                    priority={index < 2}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <div className="n-project-caption">
                  <div>
                    <div className="n-card-badges">
                      <span className="n-concept-badge">{concept.originLabel}</span>
                      <span className="n-card-sector">
                        {concept.category === "SaaS" ? "SaaS" : concept.sectorLabel}
                        {concept.locations ? ` · ${concept.locations}` : ""}
                      </span>
                    </div>
                    <h3>{concept.name}</h3>
                  </div>
                  <span className="n-view-project">
                    View concept <span aria-hidden="true">+</span>
                  </span>
                </div>
              </Link>

              <p className="n-project-description">{concept.summary}</p>

              {concept.demoHref && (
                <div className="n-unified-card-actions">
                  {isExternalDemo ? (
                    <a
                      href={concept.demoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="n-text-link"
                    >
                      {concept.demoLabel} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link href={concept.demoHref} className="n-text-link">
                      {concept.demoLabel} <span aria-hidden="true">+</span>
                    </Link>
                  )}
                </div>
              )}

              <p className="n-concept-cta">
                Want one like this for your company?{" "}
                <a href={replyHref}>Reply and I’ll build a personalised demo.</a>
              </p>
            </article>
          );
        })}
      </div>

      {!visible.length && (
        <div className="n-unified-empty">
          <h3>No concepts match this search.</h3>
          <p>Reset filters to browse all 36 SaaS and studio concepts.</p>
          <button
            type="button"
            className="n-btn n-btn-outline"
            onClick={() => {
              setQuery("");
              setFilter("All concepts");
            }}
          >
            Show all concepts
          </button>
        </div>
      )}
    </section>
  );
}
