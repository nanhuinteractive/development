import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

export function ContentLink({
  href,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const finalHref =
    href.startsWith("/") &&
    !href.startsWith("/portfolio") &&
    !href.startsWith("/case-studies") &&
    !href.startsWith("/services") &&
    !href.startsWith("/contact") &&
    !href.startsWith("/about") &&
    !href.startsWith("/process") &&
    !href.startsWith("/standards") &&
    !href.startsWith("/privacy") &&
    !href.startsWith("/terms")
      ? "/portfolio" + href
      : href;

  if (finalHref.startsWith("/"))
    return (
      <Link href={finalHref} {...props}>
        {children}
      </Link>
    );
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
