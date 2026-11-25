"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
export function OldHomeLink({
  tool,
  anchors,
}: {
  tool: string;
  anchors: string[];
}) {
  const router = useRouter();
  useEffect(() => {
    const { search, hash } = window.location;
    const q = new URLSearchParams(search);
    if (
      [...q.keys()].some((k) =>
        [
          "class",
          "seats",
          "example",
          "difficulty",
          "distance",
          "subject",
          "roast",
          "recipe",
          "serves",
          "build",
          "edition",
          "load",
          "rhythm",
          "lane",
          "show",
          "day",
          "w",
          "d",
          "light",
        ].includes(k),
      ) ||
      anchors.includes(decodeURIComponent(hash.slice(1)))
    )
      router.replace(tool + search + hash);
  }, [tool, anchors, router]);
  return null;
}
