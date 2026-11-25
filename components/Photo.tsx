import Image from "next/image";
import images from "@/content/media.json";

type Props = {
  src: string;
  alt?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
};
export function Photo({
  src,
  alt,
  sizes = "(max-width: 700px) 92vw, 46vw",
  preload = false,
  className,
}: Props) {
  const photo = images[src as keyof typeof images];
  if (!photo) throw new Error("Missing portfolio image: " + src);
  return (
    <Image
      src={src}
      alt={alt ?? photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      preload={preload}
      className={className}
    />
  );
}
