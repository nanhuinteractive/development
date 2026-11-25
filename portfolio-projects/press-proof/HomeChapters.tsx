import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="home-feature pp-stock">
        <h2>{"On the stock shelf"}</h2>
        <p>
          {
            "Read the paper first. Its colour sits underneath every printed letter, and its texture changes how fine detail reads in the hand."
          }
        </p>
        <div className="columns">
          <article className="ivory sheet">
            <span className="label">{"320 gsm · Laid finish"}</span>
            <h3>{"Ivory laid"}</h3>
            <p>
              {
                "A warm sheet with a fine linear grain. Leave open space around a pine or carbon imprint to let those lines register."
              }
            </p>
          </article>
          <article className="clay sheet">
            <span className="label">{"400 gsm · Cotton"}</span>
            <h3>{"Clay cotton"}</h3>
            <p>
              {
                "The heaviest sheet in the collection. Its terracotta cast brings a copper foil mark closer to the paper colour."
              }
            </p>
          </article>
          <article className="sage sheet">
            <span className="label">{"350 gsm · Felt finish"}</span>
            <h3>{"Sage felt"}</h3>
            <p>
              {
                "The green-tinted surface suits a tonal ink impression. Try carbon for a stronger contrast and pine for a quieter face."
              }
            </p>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="press-proof"
        data-paper="proof"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Put the finish and the price on the same proof."}
            </h2>
          </div>
          <p>
            {
              "A flat price per card can hide what makes a short print run expensive. The proofing desk lets a buyer see the copy on the stock and identify which production step changes the estimate."
            }
          </p>
        </div>
        <ExampleTabs labels={["Portland studio", "Antwerp exhibition"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Approve a straightforward studio card."}</h3>
              <p>
                {
                  "Oak & Tide needs 100 cards for a new practice. Open its ivory proof, replace the studio name and check the pine ink against the paper. The plate fee appears separately from the run."
                }
              </p>
              <p className="handoff">
                <strong>{"For the printer"}</strong>
                {
                  "The specification gives the conversation a starting quantity, stock and ink. Those decisions can travel with the request for a physical proof."
                }
              </p>
              <ContentLink
                href="/press-proof/experience/?edition=portland#workbench"
                className="practice-launch"
              >
                {"Open the Portland proof"}
              </ContentLink>
            </div>
            <figure
              className="proof-sheet"
              style={
                {
                  "--sample": "#f0e6cc",
                  "--impression": "#294734",
                } as CSSProperties
              }
            >
              <figcaption>{"Calling-card proof"}</figcaption>
              <span className="proof-name">{"Oak & Tide"}</span>
              <dl>
                <div>
                  <dt>{"Stock + ink"}</dt>
                  <dd>{"Ivory laid · Pine"}</dd>
                </div>
                <div>
                  <dt>{"Print run"}</dt>
                  <dd>{"100 cards · no foil"}</dd>
                </div>
                <div>
                  <dt>{"Sample estimate"}</dt>
                  <dd>{"€142.00"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Decide whether a foil pass earns its place."}</h3>
              <p>
                {
                  "Atelier Vogel is printing 50 exhibition cards. Open the copper edition and switch the foil off. Its €51 contribution is easy to isolate because the stock, ink and quantity stay fixed."
                }
              </p>
              <p className="handoff">
                <strong>{"For the buyer"}</strong>
                {
                  "The budget discussion can focus on one finishing choice. The buyer can print the final specification when they settle on the run."
                }
              </p>
              <ContentLink
                href="/press-proof/experience/?edition=antwerp#workbench"
                className="practice-launch"
              >
                {"Open the Antwerp proof"}
              </ContentLink>
            </div>
            <figure
              className="proof-sheet"
              style={
                {
                  "--sample": "#cbb399",
                  "--impression": "#703421",
                } as CSSProperties
              }
            >
              <figcaption>{"Calling-card proof"}</figcaption>
              <span className="proof-name">{"Atelier Vogel"}</span>
              <dl>
                <div>
                  <dt>{"Stock + ink"}</dt>
                  <dd>{"Clay cotton · Burnt umber"}</dd>
                </div>
                <div>
                  <dt>{"Print run"}</dt>
                  <dd>{"50 cards · copper foil"}</dd>
                </div>
                <div>
                  <dt>{"Sample estimate"}</dt>
                  <dd>{"€157.50"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-feature pp-runs">
        <h2>{"Two editions on the press"}</h2>
        <div className="split">
          <article>
            <span className="label">{"Portland, Oregon · 100 cards"}</span>
            <h3>{"Oak & Tide"}</h3>
            <p>
              {
                "A two-person studio needs a first introduction that reads quickly. Pine ink on ivory laid gives the name enough contrast while preserving a clear margin around the descriptor."
              }
            </p>
            <ContentLink href="/press-proof/experience/?edition=portland#workbench">
              {"Open the Portland proof"}
            </ContentLink>
          </article>
          <article>
            <span className="label">{"Antwerp, Belgium · 50 cards"}</span>
            <h3>{"Atelier Vogel"}</h3>
            <p>
              {
                "An exhibition invitation condensed into a calling card. Burnt umber holds the name; a copper stamp picks up the light when the card turns. Compare the short-run foil charge in the estimate."
              }
            </p>
            <ContentLink href="/press-proof/experience/?edition=antwerp#workbench">
              {"Open the Antwerp proof"}
            </ContentLink>
          </article>
        </div>
      </section>
      <section className="home-feature pp-handoff sheet">
        <div className="split">
          <div>
            <h2>{"Before the first impression"}</h2>
            <p>
              {
                "Read the name and descriptor at actual size. Accents and punctuation carry more weight at this scale than they appear to on a large screen."
              }
            </p>
          </div>
          <div>
            <h3>{"What belongs on the job sheet?"}</h3>
            <p>
              {
                "Record the trim, stock, ink, finish and quantity together. Ask for a physical proof if the depth of the impression or the way foil meets the grain is central to the design."
              }
            </p>
            <ContentLink href="/press-proof/press-notes/">
              {"Read the production notes"}
            </ContentLink>
          </div>
        </div>
      </section>
    </>
  );
}
