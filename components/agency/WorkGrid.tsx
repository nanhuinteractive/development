"use client";
import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import { Photo } from "@/components/Photo";
import { useMotionSettings } from "@/components/MotionSettings";
import styles from "./Agency.module.css";
export type Card = {
  slug: string;
  name: string;
  sector: string;
  locations: string;
  cover: string;
  alt: string;
  summary: string;
  business: string;
  group: string;
  latest: boolean;
  tool: string;
  toolPath: string;
};
const groups = [
  "All types",
  "Book & plan",
  "Configure & shop",
  "Play & learn",
  "Workspaces",
];
export function WorkGrid({
  cards,
  directory = false,
}: {
  cards: Card[];
  directory?: boolean;
}) {
  const [collection, setCollection] = useState("Latest work");
  const [filter, setFilter] = useState("All types");
  const [query, setQuery] = useState("");
  const term = useDeferredValue(query).trim().toLowerCase();
  const { reduced } = useMotionSettings();
  const results = useMemo(
    () =>
      cards.filter(
        (c) =>
          (directory ||
            (collection === "Latest work" ? c.latest : !c.latest)) &&
          (filter === "All types" || c.group === filter) &&
          (!term ||
            [
              c.name,
              c.sector,
              c.locations,
              c.summary,
              c.business,
              c.group,
              c.tool,
            ]
              .join(" ")
              .toLowerCase()
              .includes(term)),
      ),
    [term, filter, collection, directory, cards],
  );
  return (
    <section id="work" className={styles.work}>
      <div className={styles.bound}>
        {directory ? (
          <div className={styles.directoryControls}>
            <label className={styles.search}>
              <span>Search projects</span>
              <input
                type="search"
                value={query}
                placeholder="Try booking, Copenhagen, lighting…"
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div
              className={styles.filterGroup}
              role="group"
              aria-label="Filter projects by website purpose"
            >
              {groups.map((g) => (
                <button
                  type="button"
                  key={g}
                  aria-pressed={g === filter}
                  onClick={() => setFilter(g)}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.workHead}>
            <div>
              <p className={styles.kicker}>Portfolio</p>
              <h2>
                Selected <em>work.</em>
              </h2>
            </div>
            <div
              className={styles.collection}
              role="group"
              aria-label="Choose a collection"
            >
              {["Latest work", "Earlier work"].map((c) => (
                <button
                  type="button"
                  aria-pressed={collection === c}
                  key={c}
                  onClick={() => setCollection(c)}
                >
                  {c}
                  <sup>10</sup>
                </button>
              ))}
            </div>
          </div>
        )}
        <div className={styles.resultLine} aria-live="polite">
          <span>{directory ? "Project directory" : collection}</span>
          <span>
            {results.length} {results.length === 1 ? "project" : "projects"}
          </span>
        </div>
        <div className={styles.grid}>
          {results.map((c) => (
            <m.article
              key={c.slug}
              className={styles.card}
              initial={false}
              layout={reduced ? false : "position"}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <Link
                href={"/portfolio/" + c.slug}
                className={styles.photoLink}
                aria-label={"Explore " + c.name}
              >
                <Photo
                  src={c.cover}
                  alt={c.alt}
                  sizes="(max-width:640px) 92vw, (max-width:1050px) 45vw, 31vw"
                />
              </Link>
              <div className={styles.cardInfo}>
                <div className={styles.cardMeta}>
                  <span>{c.sector}</span>
                  <span>{c.locations}</span>
                </div>
                <h3>
                  <Link href={"/portfolio/" + c.slug}>{c.name}</Link>
                </h3>
                <p>{c.summary}</p>
                <Link href={c.toolPath} className={styles.studioLink}>
                  Try {c.tool.toLowerCase()}{" "}
                  <span className="diagonal-arrow" aria-hidden="true" />
                </Link>
              </div>
            </m.article>
          ))}
        </div>
        {!results.length && (
          <div className={styles.empty}>
            <h3>No projects match this search.</h3>
            <p>Try another industry or browse the complete directory.</p>
            <button
              className={styles.outline}
              onClick={() => {
                setQuery("");
                setFilter("All types");
              }}
            >
              Show all projects
            </button>
          </div>
        )}
        {!directory && (
          <div className={styles.browse}>
            <Link className={styles.outline} href="/portfolio">
              Browse all 20 projects{" "}
              <span className="diagonal-arrow" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
