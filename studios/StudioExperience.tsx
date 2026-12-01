"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useResultMotion } from "./useResultMotion";
import Link from "next/link";
import { readStudioResult } from "./handoffs";
import { engines } from "./engines";
import { createStudioContext } from "./scope";

type Props = {
  slug: string;
  worksheet: string;
  guides: Record<string, string | number | boolean>[];
  names: Record<string, number>;
  children: React.ReactNode;
};

function applyGuide(root: HTMLElement, values: Props["guides"][number]) {
  const change = (id: string, value: string | number | boolean) => {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement>(
      "#" + CSS.escape(id),
    );
    if (!field) return;
    if (field instanceof HTMLInputElement && field.type === "checkbox")
      field.checked = Boolean(value);
    else field.value = String(value);
    for (const event of ["input", "change"])
      field.dispatchEvent(new Event(event, { bubbles: true }));
  };
  if ("!recipe" in values) {
    change("time", "all");
    change("ingredient", "all");
    root
      .querySelector<HTMLElement>(
        '[data-recipe="' + CSS.escape(String(values["!recipe"])) + '"]',
      )
      ?.click();
  }
  for (const [id, value] of Object.entries(values))
    if (id !== "@" && id !== "!recipe") change(id, value);
}
function StudioIsland({ slug, worksheet, guides, names, children }: Props) {
  const node = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);
  const [feedback, setFeedback] = useState("");
  function recordResult(baseline = false) {
    if (!node.current) return;
    const value = readStudioResult(slug, node.current);
    const key = "studio-result:" + slug;
    try {
      const previous = sessionStorage.getItem(key);
      if (baseline) {
        sessionStorage.setItem(key + ":previous", value);
        setFeedback("Reference saved. Change a setting to compare the two results in your worksheet.");
      } else if (previous && previous !== value && !sessionStorage.getItem(key + ":previous")) {
        sessionStorage.setItem(key + ":previous", previous);
      }
      sessionStorage.setItem(key, value);
    } catch {
      setFeedback("Your browser could not save this result. Print this page to keep it.");
    }
  }
  useResultMotion(node);
  useEffect(() => {
    const root = node.current;
    if (!root) return;
    const { context, stop } = createStudioContext(root);
    let mounted = true;
    engines[slug]()
      .then(({ mount }) => {
        if (!mounted) return;
        mount(context);
        const params = new URLSearchParams(location.search);
        const id = params.get("example");
        const guide = params.get("guide");
        const index = id
          ? names[id]
          : guide !== null && /^\d+$/.test(guide)
            ? Number(guide)
            : undefined;
        if (index !== undefined && guides[index])
          applyGuide(root, guides[index]);
        const hash = decodeURIComponent(location.hash.slice(1));
        const target = hash ? context.document.getElementById(hash) : null;
        const panel = target?.matches(".pitch")
          ? target.querySelector("details")
          : null;
        if (panel) panel.open = true;
        if (target)
          requestAnimationFrame(() => {
            if (mounted) target.scrollIntoView({ behavior: "instant" });
          });
        root.dataset.ready = "true";
        setReady(true);
      })
      .catch((reason) => {
        if (mounted) {
          console.error("Could not initialize " + slug, reason);
          setError(true);
        }
      });
    return () => {
      mounted = false;
      stop();
    };
  }, [slug, guides, names]);
  return (
    <div
      data-tool={slug}
      className="studio-island"
      ref={node}
      onClick={(e) => {
        if ((e.target as Element).closest("[data-compare-route]")) recordResult(true);
        if ((e.target as Element).closest("[data-print-action]"))
          window.print();
      }}
    >
      {error && (
        <p role="alert" className="studio-error">
          The studio couldn’t open.{" "}
          <button onClick={() => window.location.reload()}>
            Reload studio
          </button>
        </p>
      )}
      {children}
      {ready && (
        <section className="wrap studio-handoff" aria-label={worksheet}>
          <h2>{worksheet}</h2>
          <div>
            <Link className="primary" href={`/portfolio/${slug}/fieldbook`} onClick={() => recordResult()}>Open worksheet with this result</Link>
            <button className="text-action" type="button" onClick={() => recordResult(true)}>Save a comparison</button>
          </div>
          <p role="status">{feedback}</p>
        </section>
      )}
    </div>
  );
}
function QuerySignal({ change }: { change: () => void }) {
  const query = useSearchParams().toString();
  const previous = useRef(query);
  useEffect(() => {
    if (previous.current !== query) {
      previous.current = query;
      change();
    }
  }, [query, change]);
  return null;
}
export function StudioExperience(props: Props) {
  const [version, setVersion] = useState(0);
  return (
    <>
      <Suspense fallback={null}>
        <QuerySignal change={() => setVersion((v) => v + 1)} />
      </Suspense>
      <StudioIsland key={props.slug + version} {...props} />
    </>
  );
}
