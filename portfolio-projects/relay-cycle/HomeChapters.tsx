import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="home-feature rc-frame">
        <div className="split">
          <div>
            <h2>{"One frame, two daily routes"}</h2>
            <p>
              {
                "Portland’s market loop and Utrecht’s station run use the same bicycle. Their equipment lists diverge where the weekday changes: cargo on the way home from the market, a light for the last stretch after the train."
              }
            </p>
          </div>
          <div className="technical">
            <dl>
              <dt>{"Platform"}</dt>
              <dd>{"City One · Diamond frame"}</dd>
              <dt>{"Construction"}</dt>
              <dd>{"Chromoly steel · Single speed"}</dd>
              <dt>{"Road contact"}</dt>
              <dd>{"700c city tires"}</dd>
              <dt>{"Available enamel"}</dt>
              <dd>{"Forest · Vermilion · Marine"}</dd>
            </dl>
          </div>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="relay-cycle"
        data-paper="ledger"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Give the workshop a build it can price."}
            </h2>
          </div>
          <p>
            {
              "A photograph of a city bike leaves a rider guessing about extras. Each accessory here changes the illustration and the estimate. The customer can print the exact build they want to discuss with a mechanic."
            }
          </p>
        </div>
        <ExampleTabs labels={["Market run", "Station commute"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Price the weekly grocery run."}</h3>
              <p>
                {
                  "A Portland rider wants to carry a bag and keep road spray off their clothes. Load the forest frame with carrier and fenders. Remove the carrier to see exactly what it contributes."
                }
              </p>
              <p className="handoff">
                <strong>{"At the workshop"}</strong>
                {
                  "The printout names the extras individually. A mechanic can discuss the $95 carrier without repricing the rest of the bike."
                }
              </p>
              <ContentLink
                href="/relay-cycle/experience/?build=portland#builder"
                className="practice-launch"
              >
                {"Load the market build"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Workshop build sheet"}</figcaption>
              <span className="proof-name">{"City One / Forest"}</span>
              <div className="case-art palette" aria-hidden="true">
                <i
                  style={
                    { "--part": "4", "--pigment": "#28583f" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#b69b72" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#4a4f45" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Steel frame"}</dt>
                  <dd>{"$895"}</dd>
                </div>
                <div>
                  <dt>{"Carrier + fenders"}</dt>
                  <dd>{"$95 + $65"}</dd>
                </div>
                <div>
                  <dt>{"Build estimate"}</dt>
                  <dd>{"$1,055"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Decide what a dark return trip needs."}</h3>
              <p>
                {
                  "The Utrecht station build pairs marine enamel with fenders and a dynamo lamp. Toggle the lamp to compare the front of the bicycle and the total on the same screen."
                }
              </p>
              <p className="handoff">
                <strong>{"For the rider"}</strong>
                {
                  "Two printed builds make a useful take-home comparison. The light has a separate price, so the decision is easy to revisit."
                }
              </p>
              <ContentLink
                href="/relay-cycle/experience/?build=utrecht#builder"
                className="practice-launch"
              >
                {"Load the station build"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Workshop build sheet"}</figcaption>
              <span className="proof-name">{"City One / Marine"}</span>
              <div className="case-art palette" aria-hidden="true">
                <i
                  style={
                    { "--part": "4", "--pigment": "#345a83" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#92998b" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#c2ac6a" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Steel frame"}</dt>
                  <dd>{"$895"}</dd>
                </div>
                <div>
                  <dt>{"Fenders + lamp"}</dt>
                  <dd>{"$65 + $140"}</dd>
                </div>
                <div>
                  <dt>{"Build estimate"}</dt>
                  <dd>{"$1,100"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-feature rc-rides">
        <div className="split">
          <article className="sheet">
            <span className="label">{"Portland market loop"}</span>
            <h3>{"Carry the last mile"}</h3>
            <p>
              {
                "Forest enamel, a rear carrier and fenders make up this market-day build. The carrier provides a horizontal platform for bags; the fenders follow the wheel arcs close to the tires."
              }
            </p>
            <ContentLink href="/relay-cycle/experience/?build=portland#builder">
              {"Load the Portland specification"}
            </ContentLink>
          </article>
          <article className="sheet">
            <span className="label">{"Utrecht station run"}</span>
            <h3>{"Return after dark"}</h3>
            <p>
              {
                "Marine enamel, fenders and a dynamo lamp suit a ride at either end of a rail journey. Open the build and remove the lamp to isolate the change in the equipment total."
              }
            </p>
            <ContentLink href="/relay-cycle/experience/?build=utrecht#builder">
              {"Load the Utrecht specification"}
            </ContentLink>
          </article>
        </div>
      </section>
      <section className="home-feature rc-parts">
        <h2>{"Equipment at a glance"}</h2>
        <p>
          {
            "The Portland workshop uses US dollars for both sample ride files. Each option can be turned on independently in the builder."
          }
        </p>
        <div className="columns">
          <article>
            <span className="datum">{"+$95"}</span>
            <h3>{"Rear carrier"}</h3>
            <p>
              {
                "Adds a second line above the back wheel and a place for the load on a grocery run."
              }
            </p>
          </article>
          <article>
            <span className="datum">{"+$65"}</span>
            <h3>{"Fenders"}</h3>
            <p>
              {
                "A close-fitting pair follows the wheel profile. Compare the exposed and covered tire in the side view."
              }
            </p>
          </article>
          <article>
            <span className="datum">{"+$140"}</span>
            <h3>{"Dynamo lamp"}</h3>
            <p>
              {
                "Completes the evening build. Check its position on the front of the bike and its own line on the printed sheet."
              }
            </p>
          </article>
        </div>
        <p>
          <ContentLink href="/relay-cycle/fieldbook/">
            {"Record two builds side by side"}
          </ContentLink>
        </p>
      </section>
    </>
  );
}
