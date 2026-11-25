import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="hu-library hu-type" aria-labelledby="home-library">
        <header>
          <h2 id="home-library">{"The specimen cabinet"}</h2>
          <p>
            {
              "Read the samples first at a glance, then letter by letter. A flowing title, a compact sign and a fixed-width identifier place different demands on the space around each character."
            }
          </p>
        </header>
        <div className="hu-cards">
          <article>
            <div className="hu-art" aria-hidden="true">
              {"Aa"}
            </div>
            <small>{"Editorial titles · Folio Serif"}</small>
            <h3>{"Wind off the lake"}</h3>
            <p>
              {
                "A short title leaves room for the ascenders and fine strokes to carry the tone. Change the same words to italic and notice how the rhythm of the opening line shifts."
              }
            </p>
          </article>
          <article>
            <div className="hu-art" aria-hidden="true">
              {"Nn"}
            </div>
            <small>{"Directional copy · Transit Grotesk"}</small>
            <h3>{"North Hall"}</h3>
            <p>
              {
                "A destination should remain recognisable as the reader approaches a junction. Compare a mixed-case place name with a short platform number, then reduce the size."
              }
            </p>
          </article>
          <article>
            <div className="hu-art" aria-hidden="true">
              {"08"}
            </div>
            <small>{"Production marks · Ledger Mono"}</small>
            <h3>{"RUN 008"}</h3>
            <p>
              {
                "Fixed-width characters keep a sequence aligned as the digits change. Use a real edition number to inspect ambiguous forms, punctuation and the gaps around a slash."
              }
            </p>
          </article>
        </div>
        <ContentLink href="/counterform/experience/#tester" className="hu-link">
          {"Test your own specimen"}
        </ContentLink>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="counterform"
        data-paper="proof"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Test a typeface on the words it has to carry."}
            </h2>
          </div>
          <p>
            {
              "A foundry can show a beautiful alphabet and still leave a buyer unsure about a real headline or station sign. Entering the actual words makes the conversation about letter shapes, space and hierarchy more precise."
            }
          </p>
        </div>
        <ExampleTabs labels={["Essay opener", "Concourse sign"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Give a short title room to breathe."}</h3>
              <p>
                {
                  "Set “Night ferry” in Folio Serif at 72 px. Look at the descenders on the g and y, then replace the title with a cover line of your own. Try the italic to judge the shift in pace."
                }
              </p>
              <p className="handoff">
                <strong>{"For an editorial designer"}</strong>
                {
                  "The specimen worksheet records the display line and the smallest text the design must carry. A colleague can reproduce the test."
                }
              </p>
              <ContentLink
                href="/counterform/experience/?example=essay#tester"
                className="practice-launch"
              >
                {"Open the editorial proof"}
              </ContentLink>
            </div>
            <figure
              className="proof-sheet"
              style={{ "--sample": "#eeeae1" } as CSSProperties}
            >
              <figcaption>{"Type specimen"}</figcaption>
              <span className="proof-name">{"Night ferry"}</span>
              <dl>
                <div>
                  <dt>{"Family"}</dt>
                  <dd>{"Folio Serif"}</dd>
                </div>
                <div>
                  <dt>{"Style"}</dt>
                  <dd>{"Regular"}</dd>
                </div>
                <div>
                  <dt>{"Test size"}</dt>
                  <dd>{"72 px"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Read letters and a number in one glance."}</h3>
              <p>
                {
                  "Load “Gate B / 07” in bold Transit Grotesk at 42 px. Substitute a longer destination and reduce the size until the secondary information starts to compete with the number."
                }
              </p>
              <p className="handoff">
                <strong>{"For the foundry"}</strong>
                {
                  "An enquiry can name a family, a weight and a troublesome string. That gives the foundry something concrete to demonstrate."
                }
              </p>
              <ContentLink
                href="/counterform/experience/?example=gate#tester"
                className="practice-launch"
              >
                {"Open the signage proof"}
              </ContentLink>
            </div>
            <figure
              className="proof-sheet"
              style={{ "--sample": "#e0e3eb" } as CSSProperties}
            >
              <figcaption>{"Type specimen"}</figcaption>
              <span className="proof-name">{"Gate B / 07"}</span>
              <dl>
                <div>
                  <dt>{"Family"}</dt>
                  <dd>{"Transit Grotesk"}</dd>
                </div>
                <div>
                  <dt>{"Style"}</dt>
                  <dd>{"Bold"}</dd>
                </div>
                <div>
                  <dt>{"Test size"}</dt>
                  <dd>{"42 px"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section
        className="hu-feature"
        style={{ "--hu-bg": "#2636ab", "--hu-fg": "#fffbdc" } as CSSProperties}
        aria-labelledby="home-feature"
      >
        <div>
          <h2 id="home-feature">{"Two languages on one spread"}</h2>
          <p>
            {
              "For an imagined Antwerp studio journal, “Werkplaats / Workshop” runs beneath an image alongside a longer studio transcription. Set the headings first, then give the two caption languages equal visual weight. Narrow the line until you can see which words break and which labels stay together."
            }
          </p>
          <ContentLink
            href="/counterform/editorial-editions/"
            className="hu-link"
          >
            {"Read the editorial studies"}
          </ContentLink>
        </div>
        <div>
          <h3>{"A useful proof sheet"}</h3>
          <ol>
            <li>{"Bring the longest heading you expect to publish."}</li>
            <li>{"Include a short caption, a date and an accented word."}</li>
            <li>
              {
                "Record which combination still reads clearly at the smallest size."
              }
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
