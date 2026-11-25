import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="home-feature">
        <header>
          <h2>{"On the studio shelf"}</h2>
          <p>
            {
              "Each pitch starts with a single gesture. Only Comet Courier has reached the playable prototype stage; the two puzzle briefs show what a first build would need to prove."
            }
          </p>
        </header>
        <div className="home-cards">
          <article
            className="home-card"
            style={{ "--tint": "#ceec7b" } as CSSProperties}
          >
            <small>{"Playable arcade"}</small>
            <h3>{"Comet Courier"}</h3>
            <p>
              {
                "Change lanes to catch lime signal beacons worth ten points each. A pink cross ends the run immediately. The interesting choice comes when a tempting beacon and the next threat arrive in neighbouring lanes."
              }
            </p>
            <ContentLink href="/pocket-orbit/experience/#play">
              {"Fly a delivery"}
            </ContentLink>
          </article>
          <article
            className="home-card"
            style={{ "--tint": "#c2a8eb" } as CSSProperties}
          >
            <small>{"Spatial puzzle concept"}</small>
            <h3>{"Fold District"}</h3>
            <p>
              {
                "A tram line crosses a paper map printed with matching rooftops. Fold along a crease to bring two districts together, then undo the move to investigate another route. One compact puzzle fills a session."
              }
            </p>
            <ContentLink href="/pocket-orbit/experience/#pitch-fold">
              {"Inspect the folding mechanic"}
            </ContentLink>
          </article>
          <article
            className="home-card"
            style={{ "--tint": "#85bc9a" } as CSSProperties}
          >
            <small>{"Light puzzle concept"}</small>
            <h3>{"Moss Signal"}</h3>
            <p>
              {
                "A seed sits beyond a patch of moss. Rotate the tiny reflectors until the sunbeam forms an unbroken path across the terrarium. The first garden introduces reflection before moving leaves complicate the route."
              }
            </p>
            <ContentLink href="/pocket-orbit/experience/#pitch-moss">
              {"Inspect the reflector mechanic"}
            </ContentLink>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="pocket-orbit"
        data-paper="label"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Give a publisher something specific to evaluate."}
            </h2>
          </div>
          <p>
            {
              "Is an action readable in the player’s hands? Does a puzzle idea justify its next prototype? The studio gives its playable build and concept pitches different jobs so a reviewer can evaluate each on its own terms."
            }
          </p>
        </div>
        <ExampleTabs labels={["Playable build", "Concept review"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Test whether a first-time player reads the hazard."}</h3>
              <p>
                {
                  "Run Comet Courier once for survival and once for pickups. Compare the scores, then note where the lime beacon and pink debris first competed for your attention."
                }
              </p>
              <p className="handoff">
                <strong>{"For the publisher"}</strong>
                {
                  "The next conversation can centre on an observed input or missed cue. The browser build makes that possible during a pitch meeting."
                }
              </p>
              <ContentLink
                href="/pocket-orbit/experience/#play"
                className="practice-launch"
              >
                {"Play the courier build"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Publisher review"}</figcaption>
              <span className="proof-name">{"Comet Courier"}</span>
              <dl>
                <div>
                  <dt>{"Input"}</dt>
                  <dd>{"Three lanes · tap or keys"}</dd>
                </div>
                <div>
                  <dt>{"Session"}</dt>
                  <dd>{"Up to 30 seconds"}</dd>
                </div>
                <div>
                  <dt>{"Observe"}</dt>
                  <dd>{"Pickup versus collision cue"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Give a puzzle prototype a question to answer."}</h3>
              <p>
                {
                  "Read the Fold District pitch and trace one move in words. Can the player predict which two edges will meet? What feedback would help them undo a mistaken fold?"
                }
              </p>
              <p className="handoff">
                <strong>{"For the studio"}</strong>
                {
                  "A written review distinguishes a question about the mechanic from a request for extra levels. The next prototype has a focused job."
                }
              </p>
              <ContentLink
                href="/pocket-orbit/experience/?example=fold#pitch-fold"
                className="practice-launch"
              >
                {"Read the folding pitch"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Publisher review"}</figcaption>
              <span className="proof-name">{"Fold District"}</span>
              <dl>
                <div>
                  <dt>{"Input idea"}</dt>
                  <dd>{"Fold the street map"}</dd>
                </div>
                <div>
                  <dt>{"Goal"}</dt>
                  <dd>{"Connect the tram line"}</dd>
                </div>
                <div>
                  <dt>{"Observe"}</dt>
                  <dd>{"Can the next edge be predicted?"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-notes">
        <div>
          <h2>{"Two runs, one question"}</h2>
          <p>
            {
              "Start with a fresh player or your own first attempt. The scorecard gives you a place to compare what happened between runs."
            }
          </p>
          <ContentLink href="/pocket-orbit/fieldbook/">
            {"Open the prototype scorecard"}
          </ContentLink>
        </div>
        <div>
          <dl>
            <dt>{"First run · Read the lane"}</dt>
            <dd>
              {
                "Watch the first move. Does the player aim for a lime beacon, avoid a pink cross, or wait to see what happens?"
              }
            </dd>
            <dt>{"Second run · Watch the decision"}</dt>
            <dd>
              {
                "Repeat with the same input method. Look for an earlier lane change or a deliberate decision to skip a risky pickup."
              }
            </dd>
            <dt>{"Publisher review"}</dt>
            <dd>
              {
                "Take one observation to the publisher room and identify the smallest change that could test it in the next build."
              }
            </dd>
          </dl>
        </div>
      </section>
    </>
  );
}
