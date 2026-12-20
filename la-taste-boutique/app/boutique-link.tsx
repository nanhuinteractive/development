"use client";

import { usePathname } from "next/navigation";
import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

const base = process.env.NEXT_PUBLIC_LA_TASTE_BASE || "";

export default function BoutiqueLink({ href, ...props }: Props) {
  const pathname = usePathname();
  // The preview host serves HTML directly. Avoid fetching Next router segments
  // that aren't served for these static pages, and preserve native hash scrolling.
  let destination = href;
  if (href.startsWith("/#")) {
    const home = pathname === "/" ? "" : base || "/";
    destination = home + href.slice(1);
  } else if (href.startsWith("/")) {
    destination = base + href;
  }

  return <a href={destination} {...props} />;
}
