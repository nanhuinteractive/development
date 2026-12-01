import { LeadWork } from "@/components/studio/LeadWork";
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
              What should your website <em>help someone do?</em>
            </h1>
            <p className={styles.lead}>
              Explore three studio selections, then browse twenty interactive portfolio projects.
            </p>
            <LeadWork />
          </div>
        </header>
        <WorkGrid cards={cards} directory />
      </main>
      <Footer />
    </div>
  );
}
