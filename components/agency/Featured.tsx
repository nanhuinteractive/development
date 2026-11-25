"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Photo } from "@/components/Photo";
import { useMotionSettings } from "@/components/MotionSettings";
import styles from "./Agency.module.css";
export type Feature = {
  slug: string;
  name: string;
  sector: string;
  photo: { src: string; alt: string };
};
export function Featured({ features }: { features: Feature[] }) {
  const [index, setIndex] = useState(0);
  const { reduced } = useMotionSettings();
  const item = features[index];
  function move(n: number) {
    setIndex((i) => (i + n + features.length) % features.length);
  }
  return (
    <div className={styles.feature} aria-label="Featured projects">
      <div className={styles.featureMedia}>
        <AnimatePresence initial={false} mode="wait">
          <m.div
            key={item.slug}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.16 }}
          >
            <Link
              href={"/portfolio/" + item.slug}
              aria-label={"Explore " + item.name}
            >
              <Photo
                {...item.photo}
                preload={index === 0}
                sizes="(max-width:800px) 92vw, 52vw"
              />
            </Link>
          </m.div>
        </AnimatePresence>
      </div>
      <div className={styles.featureBar}>
        <div aria-live="polite">
          <span>
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(features.length).padStart(2, "0")}
          </span>
          <Link href={"/portfolio/" + item.slug}>{item.name}</Link>
          <small>{item.sector}</small>
        </div>
        <div className={styles.featureArrows}>
          <button
            type="button"
            aria-label="Previous featured project"
            onClick={() => move(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next featured project"
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
