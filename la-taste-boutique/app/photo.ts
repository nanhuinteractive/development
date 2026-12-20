// Next's basePath applies to links, but public image URLs need an explicit prefix.
export function photoUrl(id: string) {
  return `${process.env.NEXT_PUBLIC_LA_TASTE_BASE || ""}/images/${id}.webp`;
}
