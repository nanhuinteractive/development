import type { ReactNode } from "react";

export type IconName = "route" | "clock" | "pin" | "moon" | "book";

const paths: Record<IconName, ReactNode> = {
  route: (
    <>
      <circle cx="5" cy="17" r="2.5" />
      <circle cx="19" cy="7" r="2.5" />
      <path d="M7.5 17H14a3 3 0 0 0 0-6H9a2 2 0 0 1 0-4h7.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7v5l3.4 2" />
    </>
  ),
  pin: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  moon: <path d="M19.8 14.3A8.3 8.3 0 0 1 9.7 4.2a8.5 8.5 0 1 0 10.1 10.1Z" />,
  book: (
    <>
      <path d="M3 5c3-1 6.5-.5 9 1.5 2.5-2 6-2.5 9-1.5v13c-3-1-6.5-.5-9 1.5-2.5-2-6-2.5-9-1.5zM12 6.5v13" />
    </>
  ),
};

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function Emblem() {
  return (
    <svg className="emblem" viewBox="0 0 50 45" fill="none" aria-hidden="true">
      <g transform="translate(7 0) skewX(-14)" stroke="currentColor">
        <circle cx="20" cy="22" r="17" strokeWidth="3.5" />
        <circle cx="20" cy="22" r="11.5" strokeWidth="1" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M20 6 22 20"
            transform={`rotate(${i * 30} 20 22)`}
            strokeWidth="2"
          />
        ))}
        <circle cx="20" cy="22" r="3.1" fill="currentColor" />
      </g>
    </svg>
  );
}
