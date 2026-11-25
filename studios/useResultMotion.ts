"use client";
import { useEffect, type RefObject } from "react";
import { animate } from "motion/mini";
import { useMotionSettings } from "@/components/MotionSettings";

// A short change of opacity draws attention to a new quote, score, or selection.
export function useResultMotion(node: RefObject<HTMLElement | null>) {
  const { reduced } = useMotionSettings();
  useEffect(() => {
    if (reduced || !node.current) return;
    const targets = node.current.querySelectorAll<HTMLElement>(
      "[data-motion-result]",
    );
    const values = new Map(
      Array.from(targets, (element) => [element, element.textContent]),
    );
    const last = new WeakMap<HTMLElement, number>();
    const running = new Map<HTMLElement, ReturnType<typeof animate>>();
    const observer = new MutationObserver((records) => {
      const changed = new Set<HTMLElement>();
      for (const record of records) {
        const element =
          record.target instanceof Element
            ? record.target
            : record.target.parentElement;
        const target = element?.closest<HTMLElement>("[data-motion-result]");
        if (target) changed.add(target);
      }
      for (const target of changed) {
        const value = target.textContent;
        if (value === values.get(target)) continue;
        values.set(target, value);
        const now = performance.now(),
          previous = last.get(target) ?? -Infinity;
        last.set(target, now);
        if (!value?.trim() || now - previous < 220 || document.hidden) continue;
        const bounds = target.getBoundingClientRect();
        if (!bounds.height || bounds.bottom < 0 || bounds.top > innerHeight)
          continue;
        running.get(target)?.stop();
        running.set(
          target,
          animate(
            target,
            { opacity: [0.68, 1] },
            { duration: 0.22, ease: "easeOut" },
          ),
        );
      }
    });
    targets.forEach((t) =>
      observer.observe(t, {
        childList: true,
        subtree: true,
        characterData: true,
      }),
    );
    return () => {
      observer.disconnect();
      running.forEach((animation) => animation.stop());
    };
  }, [node, reduced]);
}
