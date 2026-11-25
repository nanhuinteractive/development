import Link from "next/link";
import styles from "./Agency.module.css";
import { MotionToggle } from "@/components/MotionSettings";
export function Wordmark() {
  return (
    <Link
      href="/"
      className={styles.wordmark}
      aria-label="Nanhu Interactive home"
    >
      Nanhu<span>.</span>
      <small>Interactive</small>
    </Link>
  );
}
export function AgencyHeader() {
  return (
    <header className={styles.header} id="top">
      <div className={styles.headerInner}>
        <Wordmark />
        <nav aria-label="Agency navigation">
          <Link href="/#work">Work</Link>
          <Link href="/#approach" className={styles.approachLink}>
            Approach
          </Link>
          <Link href="/projects/" className={styles.directoryLink}>
            Project directory{" "}
            <span className="diagonal-arrow" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function AgencyFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.bound}>
        <div className={styles.footerMain}>
          <div>
            <Wordmark />
            <p>
              Independent web design and development for businesses in the US
              and Europe.
            </p>
          </div>
          <div>
            <Link href="/#work">Selected work</Link>
            <Link href="/projects/">Project directory</Link>
            <Link href="/#approach">Studio approach</Link>
          </div>
        </div>
        <div className={styles.footerBase}>
          <span>Nanhu Interactive · Concept portfolio</span>
          <MotionToggle />
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
