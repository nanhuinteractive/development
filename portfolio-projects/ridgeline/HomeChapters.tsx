import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="vh-primary">
        <div className="vh-head">
          <div>
            <small>{"Excerpts from the atlas"}</small>
            <h2>{"Three walks in profile"}</h2>
          </div>
          <p>
            {
              "These fictional landscapes range from shaded woodland to exposed fell. Distance and climb sit side by side so you can compare the character of each route."
            }
          </p>
        </div>
        <div className="vh-grid">
          <article>
            <small>{"Easy · Loop · 3.4 km / 2.1 mi"}</small>
            <h3>{"Fern Hollow"}</h3>
            <p>
              {
                "Alder Brook leads through a low canopy to a meadow before the trail returns to the water. An 80 m (262 ft) total ascent gives this short loop one small lift late in its profile."
              }
            </p>
            <ContentLink
              href="/ridgeline/experience/?difficulty=Easy#atlas"
              className="vh-link"
            >
              {"Browse easy routes"}
            </ContentLink>
          </article>
          <article>
            <small>{"Moderate · Out and back · 8.2 km / 5.1 mi"}</small>
            <h3>{"Larch Pass"}</h3>
            <p>
              {
                "A single climb through larch woodland opens onto a saddle. The 370 m (1,214 ft) ascent is concentrated on the outward leg, with views across the basin on the return."
              }
            </p>
            <ContentLink
              href="/ridgeline/experience/?difficulty=Moderate#atlas"
              className="vh-link"
            >
              {"Browse moderate routes"}
            </ContentLink>
          </article>
          <article>
            <small>{"Hard · Loop · 14.6 km / 9.1 mi"}</small>
            <h3>{"Copper Edge"}</h3>
            <p>
              {
                "Three distinct rises carry the path along a rust-coloured ridge. With 860 m (2,822 ft) of ascent, the long uphill approach and broad grassy descent bookend the traverse."
              }
            </p>
            <ContentLink
              href="/ridgeline/experience/?distance=long#atlas"
              className="vh-link"
            >
              {"Browse the longer routes"}
            </ContentLink>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="ridgeline"
        data-paper="folio"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Help a visitor read the walk behind the mileage."}
            </h2>
          </div>
          <p>
            {
              "Distance, climb and route shape answer different questions. These fictional walks open into an atlas with the profile and narrative side by side so a visitor can compare an outing before writing it into a plan."
            }
          </p>
        </div>
        <ExampleTabs labels={["Woodland loop", "Open ridge"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Locate the rise in a shorter walk."}</h3>
              <p>
                {
                  "Open easy routes and inspect Fern Hollow. The 3.4 km loop follows a brook and returns across a meadow. Find the late crest on the profile and compare it with the cumulative ascent."
                }
              </p>
              <p className="handoff">
                <strong>{"For the visitor"}</strong>
                {
                  "The route card helps them decide whether the distance and the amount of climbing both suit the outing they have in mind."
                }
              </p>
              <ContentLink
                href="/ridgeline/experience/?difficulty=Easy#atlas"
                className="practice-launch"
              >
                {"Find Fern Hollow in the atlas"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Atlas route card"}</figcaption>
              <span className="proof-name">{"Fern Hollow"}</span>
              <div
                className="case-art profile"
                aria-hidden="true"
                style={
                  {
                    "--shape":
                      "0 100%,0.0% 93.0%,10.0% 76.4%,20.0% 68.1%,30.0% 51.5%,40.0% 68.1%,50.0% 51.5%,60.0% 26.6%,70.0% 10.0%,80.0% 34.9%,90.0% 68.1%,100.0% 93.0%,100% 100%",
                  } as CSSProperties
                }
              ></div>
              <dl>
                <div>
                  <dt>{"Distance"}</dt>
                  <dd>{"3.4 km · 2.1 mi"}</dd>
                </div>
                <div>
                  <dt>{"Ascent"}</dt>
                  <dd>{"80 m"}</dd>
                </div>
                <div>
                  <dt>{"Route shape"}</dt>
                  <dd>{"Woodland loop"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Read the repeated rises on a longer loop."}</h3>
              <p>
                {
                  "Open long routes and inspect Copper Edge. Its 860 m of ascent is distributed across the approach and three rises. Set it beside a second long route on the comparison worksheet."
                }
              </p>
              <p className="handoff">
                <strong>{"For the publisher"}</strong>
                {
                  "The editorial notes and profile support the same decision. Readers can move from a landscape story to two comparable route records."
                }
              </p>
              <ContentLink
                href="/ridgeline/experience/?distance=long#atlas"
                className="practice-launch"
              >
                {"Find Copper Edge in the atlas"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Atlas route card"}</figcaption>
              <span className="proof-name">{"Copper Edge"}</span>
              <div
                className="case-art profile"
                aria-hidden="true"
                style={
                  {
                    "--shape":
                      "0 100%,0.0% 93.0%,8.3% 81.9%,16.7% 65.3%,25.0% 48.7%,33.3% 21.1%,41.7% 37.7%,50.0% 10.0%,58.3% 32.1%,66.7% 15.5%,75.0% 43.2%,83.3% 59.8%,91.7% 76.4%,100.0% 93.0%,100% 100%",
                  } as CSSProperties
                }
              ></div>
              <dl>
                <div>
                  <dt>{"Distance"}</dt>
                  <dd>{"14.6 km · 9.1 mi"}</dd>
                </div>
                <div>
                  <dt>{"Ascent"}</dt>
                  <dd>{"860 m"}</dd>
                </div>
                <div>
                  <dt>{"Route shape"}</dt>
                  <dd>{"Ridge loop"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="vh-feature">
        <div>
          <small>{"From the map room"}</small>
          <h2>{"How to compare two walks"}</h2>
          <p>
            {
              "Begin with a pair you might otherwise treat as similar. A route profile can reveal where a walk changes pace long before the notes describe a saddle or a shore."
            }
          </p>
          <ContentLink href="/ridgeline/landscape-studies/" className="vh-link">
            {"See both landscape studies"}
          </ContentLink>
        </div>
        <ul>
          <li>
            <span>{"Distance"}</span>
            <div>
              <h3>{"Find the scale"}</h3>
              <p>
                {
                  "In the Portland woodland brief, compare Fern Hollow with the 5.7 km (3.5 mi) Reedwater Bend. Both loop back, but the second spends more time at the lakeside."
                }
              </p>
            </div>
          </li>
          <li>
            <span>{"Ascent"}</span>
            <div>
              <h3>{"Read the distribution"}</h3>
              <p>
                {
                  "The Innsbruck ridge study sets one sustained climb beside several shorter rises. Follow the shape along the horizontal axis before comparing the highest point."
                }
              </p>
            </div>
          </li>
          <li>
            <span>{"Notes"}</span>
            <div>
              <h3>{"Choose a landscape"}</h3>
              <p>
                {
                  "Record the scene you want from each route, then use the comparison sheet to explain your choice. The studies describe fictional terrain."
                }
              </p>
            </div>
          </li>
        </ul>
      </section>
    </>
  );
}
