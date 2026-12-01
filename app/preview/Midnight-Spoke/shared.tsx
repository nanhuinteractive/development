import Link from "next/link";
import type { ReactNode } from "react";
import { BASE_PATH, navigation } from "./campaign";
import { Emblem, Icon, type IconName } from "./icons";

export function Brand() {
  return (
    <Link href={BASE_PATH} aria-label="Midnight Spoke Loop home" className="brand">
      <Emblem />
      <span>
        Midnight
        <br />
        Spoke Loop<span className="brand-period">.</span>
      </span>
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <i aria-hidden="true" />
      {children}
    </p>
  );
}

export function Action({
  href,
  children,
  icon,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  icon?: IconName;
  secondary?: boolean;
}) {
  return (
    <Link href={href} className={"action" + (secondary ? " secondary" : "")}>
      {icon && <Icon name={icon} size={19} />} {children}
    </Link>
  );
}

export function Frame({
  current,
  children,
}: {
  current: string;
  children: ReactNode;
}) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="mast">
        <div className="shell mast-inner">
          <Brand />
          <nav aria-label="Main navigation">
            {navigation.map(([href, label]) => (
              <Link
                className={href === `${BASE_PATH}/guide` ? "guide-link" : ""}
                href={href}
                key={href}
                aria-current={current === href ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer>
        <div className="shell">
          <div className="footer-main">
            <div>
              <Brand />
              <p>
                A fictional cycling campaign set in
                <br />
                Northbank, Luma City.
              </p>
            </div>
            <div>
              <h2>Campaign</h2>
              <Link href={`${BASE_PATH}/ride`}>About the ride</Link>
              <Link href={`${BASE_PATH}/route`}>The route</Link>
              <Link href={`${BASE_PATH}/guide`}>Rider guide</Link>
            </div>
            <div>
              <h2>Information</h2>
              <Link href={`${BASE_PATH}/guide#location`}>Location</Link>
              <Link href={`${BASE_PATH}/guide#address`}>Address</Link>
              <Link href={`${BASE_PATH}/guide#privacy`}>Privacy</Link>
              <Link href={`${BASE_PATH}/guide#contact`}>Contact</Link>
            </div>
          </div>
          <div className="footer-base">
            <span>
              Concept &amp; development by{" "}
              <a href="https://nanhuinteractive.dev/">Nanhu Interactive</a>
            </span>
            <span>Northbank / Luma City</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export function Photo({
  name,
  alt,
  priority = false,
  className = "",
}: {
  name: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/midnight-spoke/media/${name}.webp`}
      srcSet={`/midnight-spoke/media/${name}-small.webp 768w, /midnight-spoke/media/${name}.webp 1536w`}
      sizes="100vw"
      alt={alt}
      className={"photo " + className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

export function Metrics() {
  const metrics: [IconName, string, string, string][] = [
    ["route", "Distance", "7.4", "km"],
    ["clock", "Ride time", "55", "min"],
    ["pin", "Route stops", "3", "stops"],
    ["moon", "Rollout", "19:45", ""],
  ];
  return (
    <dl className="metrics shell">
      {metrics.map(([icon, label, value, unit]) => (
        <div key={label}>
          <dt>
            <Icon name={icon} />
            {label}
          </dt>
          <dd>
            {value} {unit && <small>{unit}</small>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
