"use client";
import type { ImageLoaderProps } from "next/image";
import images from "@/content/media.json";

export default function imageLoader({ src, width }: ImageLoaderProps) {
  const base = process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH || "";
  const photo = images[src as keyof typeof images];
  if (!photo || width >= photo.width) return base + src;
  return (
    base +
    src
      .replace("/media/", "/responsive/")
      .replace(/\.webp$/, "-" + width + ".webp")
  );
}
