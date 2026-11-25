import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import { WorkGrid } from "@/components/agency/WorkGrid";
import styles from "@/components/agency/Agency.module.css";
import { cards } from "@/lib/cards";

export const metadata = {
  title: "Interactive Project Portfolio — 20 Concepts | Nanhu Interactive",
  description:
    "Explore twenty independently branded, interactive web applications by industry, city, or business need. Try complete booking, product configuration, and studio workflows.",
};

export default function Directory() {
  return (
    <div className={styles.agency}>
      <Header />
      <main id="main-content">
        <header className={styles.directoryIntro}>
          <div className={styles.bound}>
            <p className={styles.kicker}>NANHU INTERACTIVE · THE STUDIO PORTFOLIO</p>
            <h1>
              Twenty distinct <em>possibilities.</em>
            </h1>
            <p className={styles.lead}>
              Explore twenty independently branded web applications. Each includes an interactive design studio, deep strategic briefs, custom photography, and working client features.
            </p>
          </div>
        </header>
        <WorkGrid cards={cards} directory />
      </main>
      <Footer />
    </div>
  );
}
