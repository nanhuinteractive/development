import Link from "next/link";
import { Activity, BookOpen, Braces, Layers3, RadioTower, ShieldCheck, SquareTerminal, Workflow } from "lucide-react";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import IncidentConsole from "./IncidentConsole";
import PlatformDetails from "./PlatformDetails";
import SignalField from "./SignalField";
import styles from "./Northstar.module.css";

function NorthstarMark() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <path d="m24 0 4.2 16.8L38 10l-6.9 9.8L48 24l-16.9 4.2L38 38l-9.8-6.9L24 48l-4.2-16.9L10 38l6.8-9.8L0 24l16.8-4.2L10 10l9.8 6.8Z" fill="currentColor"/>
      <path d="m24 0 0 24 4.2-7.2ZM48 24H24l7.1 4.2ZM24 48V24l-4.2 7.1ZM0 24h24l-7.2-4.2Z" fill="#565f91"/>
      <path d="m24 17.5 1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5Z" fill="#fff"/>
    </svg>
  );
}

function Wordmark() {
  return <span className={styles.wordmark}><NorthstarMark />Northstar</span>;
}

const capabilities = [
  { label: "Signal detection", value: "<15", unit: "sec", icon: Activity },
  { label: "Containment", value: "1", unit: "click", icon: Workflow },
  { label: "Cloud telemetry", value: "Agentless", icon: RadioTower },
  { label: "Audit evidence", value: "Continuous", icon: Layers3 },
];

export default function NorthstarSecurityPage() {
  return (
    <div id="northstar" className={styles.page}>
      <ConceptBanner conceptName="Northstar Security" industry="Cloud security" />
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href="#northstar" className={styles.home} aria-label="Northstar home">
            <Wordmark />
          </a>
          <nav className={styles.navigation} aria-label="Northstar platform">
            <a href="#dashboard">Threat console</a>
            <a href="#developers">Developers</a>
            <a href="#compliance">Governance</a>
          </nav>
          <a href="#dashboard" className={styles.headerAction}><SquareTerminal />Open demo</a>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="northstar-title">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><span className={styles.signalBars} aria-hidden="true"><i/><i/><i/><i/><i/></span>Cloud detection &amp; response</p>
              <h1 id="northstar-title">See the threat.<br/><em>Trace the impact.</em></h1>
              <p className={styles.intro}>Follow a cloud alert from the first signal to the workloads it touches. Investigate the scope and contain it from one console.</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#dashboard"><SquareTerminal />Launch threat console</a>
                <a className={styles.secondary} href="#developers"><Braces />Explore SDK</a>
              </div>
            </div>
            <figure className={styles.heroFigure}>
              <SignalField />
              <figcaption><span className={styles.keyLine} aria-hidden="true"/>Cloud signal map <span aria-hidden="true">/</span> Simulation</figcaption>
            </figure>
          </div>
          <div className={styles.metrics}>
            <dl className={styles.metricsInner} aria-label="Simulated platform capabilities">
              {capabilities.map(({ label, value, unit, icon: Icon }) => (
                <div key={label} className={styles.metric}>
                  <dt><Icon aria-hidden="true" />{label}</dt>
                  <dd>{value}{unit && <small>{unit}</small>}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <IncidentConsole />
        <PlatformDetails />

        <section className={styles.caseSection} aria-labelledby="northstar-case-title">
          <div className={styles.caseInner}>
            <div className={styles.caseText}>
              <p className={styles.eyebrow}><BookOpen aria-hidden="true"/>Studio case study</p>
              <h2 id="northstar-case-title">Designing <em>Northstar.</em></h2>
              <p>How Nanhu Interactive turned cloud telemetry, incident response, and audit evidence into a working product concept.</p>
              <div className={styles.actions}>
                <Link className={styles.caseButton} href="/case-studies/northstar">Read the case study</Link>
                <Link className={styles.contactLink} href="/contact">Discuss a project</Link>
              </div>
            </div>
            <div className={styles.caseMark} aria-hidden="true"><NorthstarMark /></div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerLead}>
            <div><Wordmark /><p>A cloud security concept by <Link href="/">Nanhu Interactive</Link>.</p></div>
            <nav className={styles.projectNav} aria-label="Explore more concepts">
              <Link href="/concepts/calder-rowe"><span>Previous concept</span>Calder &amp; Rowe</Link>
              <Link href="/concepts/forme45"><span>Next concept</span>Forme 45</Link>
            </nav>
          </div>
          <p className={styles.disclaimer}><ShieldCheck aria-hidden="true"/>Northstar is a fictional platform. Incidents, metrics, and SDK examples are simulated for this design concept.</p>
        </div>
      </footer>
    </div>
  );
}
