import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section
        className="home-catalogue garden"
        style={{ "--home-wash": "#d1dcc5" } as CSSProperties}
        aria-labelledby="home-picks"
      >
        <div className="home-intro">
          <h2 id="home-picks">{"Rooms at the edge of the apartment"}</h2>
          <p>
            {
              "Two apartment studies establish different starting shapes. Open a measured plan, then adjust it to see what a little more or less depth changes."
            }
          </p>
        </div>
        <div className="home-cards">
          <article className="home-unit">
            <small>{"Brooklyn · Part sun"}</small>
            <h3>{"The kitchen-side strip"}</h3>
            <p>
              {
                "A 3 × 1.25 m footprint (about 9.8 × 4.1 ft) keeps mint, parsley and viola in a single row. A line of pots along one side leaves a direct route from the door to the far end."
              }
            </p>
            <div className="home-end">
              <small>{"3 × 1.25 m"}</small>
              <ContentLink href="/small-plot/experience/?w=3&d=1.25&light=part#planner">
                {"Try the Brooklyn plan"}
              </ContentLink>
            </div>
          </article>
          <article className="home-unit">
            <small>{"Lyon · Full sun"}</small>
            <h3>{"An open corner terrace"}</h3>
            <p>
              {
                "A 4 × 2.5 m terrace (about 13.1 × 8.2 ft) has enough depth for two pots to come forward. Rosemary, lavender and trailing nasturtium frame a clear centre."
              }
            </p>
            <div className="home-end">
              <small>{"4 × 2.5 m"}</small>
              <ContentLink href="/small-plot/experience/?w=4&d=2.5&light=sun#planner">
                {"Try the Lyon plan"}
              </ContentLink>
            </div>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="small-plot"
        data-paper="folio"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Bring a measured balcony to the first design conversation."}
            </h2>
          </div>
          <p>
            {
              "A studio can do more with a measured strip of floor and a light observation than with a request for “a few pots.” The planner turns those inputs into a container sketch and a plant list a visitor can revise."
            }
          </p>
        </div>
        <ExampleTabs labels={["Brooklyn balcony", "Lyon terrace"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Keep a narrow walking line open."}</h3>
              <p>
                {
                  "Load the 3 × 1.25 m balcony in partial sun. Four containers line the far edge. Compare the plan with the door swing on your own balcony, then record the clear dimensions in the survey."
                }
              </p>
              <p className="handoff">
                <strong>{"For the garden studio"}</strong>
                {
                  "The designer can ask whether 1.25 m is the clear depth after the door opens. The plan can change while the visitor measures."
                }
              </p>
              <ContentLink
                href="/small-plot/experience/?w=3&d=1.25&light=part#planner"
                className="practice-launch"
              >
                {"Open the Brooklyn plan"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Container layout"}</figcaption>
              <span className="proof-name">{"Brooklyn balcony"}</span>
              <div
                aria-hidden="true"
                className="case-art floor"
                style={
                  {
                    "--ratio": "2.4",
                    "--pot": "14.666666666666666%",
                  } as CSSProperties
                }
              >
                <i
                  style={
                    {
                      "--x": "12.50%",
                      "--y": "22.40%",
                      "--pigment": "#4c7451",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "37.50%",
                      "--y": "22.40%",
                      "--pigment": "#6b843d",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "62.50%",
                      "--y": "22.40%",
                      "--pigment": "#8a6490",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "87.50%",
                      "--y": "22.40%",
                      "--pigment": "#4c7451",
                    } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Usable floor"}</dt>
                  <dd>{"3.75 m²"}</dd>
                </div>
                <div>
                  <dt>{"Arrangement"}</dt>
                  <dd>{"4 pots · single row"}</dd>
                </div>
                <div>
                  <dt>{"Light"}</dt>
                  <dd>{"A few hours of sun"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"See what the extra depth permits."}</h3>
              <p>
                {
                  "Load the 4 × 2.5 m sunny terrace. Six pots follow the far edge and two sit forward. Reduce the depth until the forward pots drop out of the sketch."
                }
              </p>
              <p className="handoff">
                <strong>{"For the homeowner"}</strong>
                {
                  "They can see which part of the idea depends on the terrace dimensions and bring a precise question to a consultation."
                }
              </p>
              <ContentLink
                href="/small-plot/experience/?w=4&d=2.5&light=sun#planner"
                className="practice-launch"
              >
                {"Open the Lyon plan"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Container layout"}</figcaption>
              <span className="proof-name">{"Lyon terrace"}</span>
              <div
                aria-hidden="true"
                className="case-art floor"
                style={{ "--ratio": "1.6", "--pot": "11.0%" } as CSSProperties}
              >
                <i
                  style={
                    {
                      "--x": "8.33%",
                      "--y": "11.20%",
                      "--pigment": "#536a4a",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "25.00%",
                      "--y": "11.20%",
                      "--pigment": "#776e93",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "41.67%",
                      "--y": "11.20%",
                      "--pigment": "#a4633d",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "58.33%",
                      "--y": "11.20%",
                      "--pigment": "#536a4a",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "75.00%",
                      "--y": "11.20%",
                      "--pigment": "#776e93",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "91.67%",
                      "--y": "11.20%",
                      "--pigment": "#a4633d",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "7.25%",
                      "--y": "87.20%",
                      "--pigment": "#536a4a",
                    } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    {
                      "--x": "92.75%",
                      "--y": "87.20%",
                      "--pigment": "#776e93",
                    } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Usable floor"}</dt>
                  <dd>{"10 m²"}</dd>
                </div>
                <div>
                  <dt>{"Arrangement"}</dt>
                  <dd>{"8 pots · open centre"}</dd>
                </div>
                <div>
                  <dt>{"Light"}</dt>
                  <dd>{"Sunny most of the day"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-feature" aria-labelledby="home-feature-title">
        <div>
          <small>{"Planting palette"}</small>
          <h2 id="home-feature-title">{"The shelf beneath the sill"}</h2>
        </div>
        <div>
          <p>
            {
              "The space below a deep sill can have different light from the top of the parapet. In the shade study, aspidistra brings broad leaves, bird’s nest fern offers an upright accent, and spider plant gives the front edge a lighter outline."
            }
          </p>
          <p>
            {
              "Note the light at morning, midday and afternoon before selecting a palette. In the planner, keep the dimensions fixed and switch between light settings to compare the proposed mix."
            }
          </p>
          <ContentLink href="/small-plot/experience/?w=3&d=1.5&light=shade#planner">
            {"See a shaded layout"}
          </ContentLink>
        </div>
      </section>
    </>
  );
}
