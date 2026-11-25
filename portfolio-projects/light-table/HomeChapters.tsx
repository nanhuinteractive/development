import "./home.css";
import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="home-feature">
        <header>
          <h2>{"Selected commissions"}</h2>
          <p>
            {
              "Three imagined commissions use different surfaces, light directions and camera heights. Open the commission book for each brief, then select the frames that belong together."
            }
          </p>
        </header>
        <div className="home-cards">
          <article
            className="home-card"
            style={{ "--tint": "#aa6941" } as CSSProperties}
          >
            <Photo
              src="/media/light-table/still-01.webp"
              alt="Amber bottle beside warm stone studio props"
            />
            <small>{"Beauty & packaging"}</small>
            <h3>{"Matter / Amber range"}</h3>
            <p>
              {
                "A high side light draws the shoulder of the amber vessel against a quiet set. The wider arrangement leaves a place for campaign copy; the companion travel jar gives the product page a second scale."
              }
            </p>
            <ContentLink href="/light-table/commission-book/">
              {"Read the commission"}
            </ContentLink>
          </article>
          <article
            className="home-card"
            style={{ "--tint": "#73895e" } as CSSProperties}
          >
            <Photo
              src="/media/light-table/still-03.webp"
              alt="Citrus-coloured form on soft green display blocks"
            />
            <small>{"Food editorial"}</small>
            <h3>{"Rind / Seasonal forms"}</h3>
            <p>
              {
                "The low viewpoint turns citrus and shallow platforms into a small landscape. A shared green plane connects the two frames across a spread while the height of each form gives the eye a different route."
              }
            </p>
            <ContentLink href="/light-table/experience/#proof">
              {"Review the proof gallery"}
            </ContentLink>
          </article>
          <article
            className="home-card"
            style={{ "--tint": "#44717a" } as CSSProperties}
          >
            <Photo
              src="/media/light-table/still-05.webp"
              alt="Dark teal fragrance vessel on a blue-grey set"
            />
            <small>{"Home & fragrance"}</small>
            <h3>{"Tide / Form series"}</h3>
            <p>
              {
                "A strong column silhouette anchors the first frame. In the companion composition, a pale counterweight separates the dark jar from its surroundings and introduces a warmer note to the coastal palette."
              }
            </p>
            <ContentLink href="/light-table/experience/#work">
              {"Explore the set notes"}
            </ContentLink>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="light-table"
        data-paper="folio"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Turn “that one” into a frame both sides can identify."}
            </h2>
          </div>
          <p>
            {
              "Vague image feedback can create another round of correspondence. The proof room groups frames by shoot and lets clients print a shortlist with the image titles. Both sides can refer to the same edit."
            }
          </p>
        </div>
        <ExampleTabs labels={["Packaging launch", "Food journal"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Choose space for the campaign headline."}</h3>
              <p>
                {
                  "Compare the tall amber vessel with the travel jar. Look for the composition that gives the headline clear space. Shortlist the frame you would lead with and print the contact sheet."
                }
              </p>
              <p className="handoff">
                <strong>{"For the art director"}</strong>
                {
                  "“Amber range hero” gives a clearer instruction than “the bottle on the left.” The shot-list builder can record where the headline will sit."
                }
              </p>
              <ContentLink
                href="/light-table/experience/?example=amber#proof"
                className="practice-launch"
              >
                {"Open the Amber proofs"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Client contact sheet"}</figcaption>
              <span className="proof-name">{"Matter / Amber range"}</span>
              <div className="case-art photos">
                <Photo
                  src="/media/light-table/still-01.webp"
                  alt="Amber vessel on warm stone"
                />
                <Photo
                  src="/media/light-table/still-02.webp"
                  alt="Travel jar and cream forms"
                />
              </div>
              <dl>
                <div>
                  <dt>{"Lead candidate"}</dt>
                  <dd>{"Amber range hero"}</dd>
                </div>
                <div>
                  <dt>{"Second frame"}</dt>
                  <dd>{"Travel jar arrangement"}</dd>
                </div>
                <div>
                  <dt>{"Decision"}</dt>
                  <dd>{"Space for campaign type"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Decide whether a pair earns a spread."}</h3>
              <p>
                {
                  "Compare the low arrangement of the Garden colour study with the higher Citrus platform. Select both if the change of level gives the second page a purpose, then review their titles together."
                }
              </p>
              <p className="handoff">
                <strong>{"For the photographer"}</strong>
                {
                  "A named selection defines the edit. Notes about the plinth height or the order of frames can go in the shot-list worksheet."
                }
              </p>
              <ContentLink
                href="/light-table/experience/?example=rind#proof"
                className="practice-launch"
              >
                {"Open the Rind proofs"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Client contact sheet"}</figcaption>
              <span className="proof-name">{"Rind / Seasonal forms"}</span>
              <div className="case-art photos">
                <Photo
                  src="/media/light-table/still-03.webp"
                  alt="Low garden colour study"
                />
                <Photo
                  src="/media/light-table/still-04.webp"
                  alt="Citrus on stepped platforms"
                />
              </div>
              <dl>
                <div>
                  <dt>{"Opening candidate"}</dt>
                  <dd>{"Garden colour study"}</dd>
                </div>
                <div>
                  <dt>{"Facing frame"}</dt>
                  <dd>{"Citrus platform"}</dd>
                </div>
                <div>
                  <dt>{"Decision"}</dt>
                  <dd>{"Contrast across a spread"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-notes">
        <div>
          <h2>{"Build a useful shot list"}</h2>
          <p>
            {
              "Describe the destination of each frame before choosing props. A simple, specific brief makes it easier to judge which image earns the lead position."
            }
          </p>
          <ContentLink href="/light-table/fieldbook/">
            {"Draft a shot list"}
          </ContentLink>
        </div>
        <div>
          <dl>
            <dt>{"Lead frame"}</dt>
            <dd>
              {
                "Record the intended use and the area reserved for type. A product page and a magazine opener ask different things of the same object."
              }
            </dd>
            <dt>{"Detail frame"}</dt>
            <dd>
              {
                "Name the surface, closure or edge that deserves a closer look. Keep one visual connection to the wider view."
              }
            </dd>
            <dt>{"Client proof"}</dt>
            <dd>
              {
                "Shortlist frames by name, review them as a group and print the contact sheet when every selected image has a clear job."
              }
            </dd>
          </dl>
        </div>
      </section>
    </>
  );
}
