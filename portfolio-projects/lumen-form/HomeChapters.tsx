import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="home-feature lf-collection">
        <h2>{"The pendant collection"}</h2>
        <p>
          {
            "Start with the shape of the surface beneath the light. These three illustrative fixtures share a finish palette, so their proportions and output can be compared on equal terms."
          }
        </p>
        <div className="columns">
          <article>
            <div className="pendant-art">
              <i className="arc"></i>
            </div>
            <h3>{"Arc 46"}</h3>
            <span className="datum">{"460 × 180 mm · 12 W · 920 lm"}</span>
            <p>
              {
                "The wide, shallow dome keeps a shared dining table visually connected. Its rolled lip catches a fine band of light even when the room is dim."
              }
            </p>
          </article>
          <article>
            <div className="pendant-art">
              <i className="spire"></i>
            </div>
            <h3>{"Spire 32"}</h3>
            <span className="datum">{"320 × 260 mm · 9 W · 620 lm"}</span>
            <p>
              {
                "A tapered cone draws the attention downwards. Try it above a breakfast table where the fixture’s outline matters as much as the pool directly beneath it."
              }
            </p>
          </article>
          <article>
            <div className="pendant-art">
              <i className="reed"></i>
            </div>
            <h3>{"Reed 38"}</h3>
            <span className="datum">{"380 × 220 mm · 11 W · 790 lm"}</span>
            <p>
              {
                "Fluting divides the cylindrical shell into strips of highlight and shadow. Turn the output down in the preview and observe how the ridges continue to define the shape."
              }
            </p>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="lumen-form"
        data-paper="folio"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Specify the light before the room is built."}
            </h2>
          </div>
          <p>
            {
              "A client asking for a warmer room might mean a different shade, a softer colour temperature or simply less brightness. The showroom lets a designer change one choice at a time and print the studies that belong in the project brief."
            }
          </p>
        </div>
        <ExampleTabs labels={["Dinner table", "Breakfast nook"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Keep the light close to the table."}</h3>
              <p>
                {
                  "Start with the brass Arc above a walnut table. Raise the dimmer from 60% while keeping the shade and metal fixed. Save the setting you would discuss with the client."
                }
              </p>
              <p className="handoff">
                <strong>{"For the showroom"}</strong>
                {
                  "A saved study records four choices together. A follow-up conversation can start with a particular fixture and setting."
                }
              </p>
              <ContentLink
                href="/lumen-form/experience/?example=dinner#room"
                className="practice-launch"
              >
                {"Load the dinner study"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Fixture study"}</figcaption>
              <span className="proof-name">{"Arc 46"}</span>
              <div className="case-art palette" aria-hidden="true">
                <i
                  style={
                    { "--part": "3", "--pigment": "#b99a63" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#745437" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "2", "--pigment": "#ffba67" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Shade"}</dt>
                  <dd>{"460 × 180 mm"}</dd>
                </div>
                <div>
                  <dt>{"Finish"}</dt>
                  <dd>{"Brushed brass"}</dd>
                </div>
                <div>
                  <dt>{"Light setting"}</dt>
                  <dd>{"2400 K · 60%"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Keep the shade readable against a pale wall."}</h3>
              <p>
                {
                  "Try the narrower chalk cone at 3000 K. Lower the output while keeping the finish fixed. Save a second study if the client likes the silhouette but wants a gentler light."
                }
              </p>
              <p className="handoff">
                <strong>{"For the designer"}</strong>
                {
                  "The spec sheet keeps the alternate beside the preferred study so a client can see which choice is still open."
                }
              </p>
              <ContentLink
                href="/lumen-form/experience/?example=breakfast#room"
                className="practice-launch"
              >
                {"Load the breakfast study"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Fixture study"}</figcaption>
              <span className="proof-name">{"Spire 32"}</span>
              <div className="case-art palette" aria-hidden="true">
                <i
                  style={
                    { "--part": "3", "--pigment": "#e8e4d7" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#9b9b8e" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "2", "--pigment": "#ffead3" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Shade"}</dt>
                  <dd>{"320 × 260 mm"}</dd>
                </div>
                <div>
                  <dt>{"Finish"}</dt>
                  <dd>{"Chalk"}</dd>
                </div>
                <div>
                  <dt>{"Light setting"}</dt>
                  <dd>{"3000 K · 90%"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-feature lf-brief sheet">
        <div className="split">
          <div>
            <span className="label">{"Portland · Dining room study"}</span>
            <h2>{"A long table after dark"}</h2>
            <p>
              {
                "An 84 × 38 inch walnut table sets the scale for this six-place supper room. The first study uses the Arc 46 in brushed brass, with the room at 2400 K and the dimmer at 60%."
              }
            </p>
            <ContentLink href="/lumen-form/room-briefs/">
              {"Read the Portland and Lyon room briefs"}
            </ContentLink>
          </div>
          <div>
            <h3>{"What to compare in the preview"}</h3>
            <dl>
              <dt>{"The edge of the table"}</dt>
              <dd>
                {
                  "Watch where the brightest area falls relative to the last place setting. A modest change in dimming can change the impression of intimacy."
                }
              </dd>
              <dt>{"The edge of the shade"}</dt>
              <dd>
                {
                  "Hold the temperature constant and switch from brass to graphite. Judge the outline from across the room before comparing the close-up finish."
                }
              </dd>
            </dl>
            <ContentLink href="/lumen-form/experience/#room">
              {"Make a room study"}
            </ContentLink>
          </div>
        </div>
      </section>
      <section className="home-feature lf-materials">
        <div className="split">
          <div>
            <h2>{"Choosing the surface"}</h2>
            <p>
              {
                "Brushed brass scatters a highlight along the direction of its grain. Graphite turns the profile into a darker outline. Chalk brings a pale shade closer to a light wall, leaving the underside to define its shape."
              }
            </p>
          </div>
          <div className="sheet">
            <h3>{"From screen to schedule"}</h3>
            <p>
              {
                "Save two room studies with one setting changed. Copy the preferred fixture, finish, temperature and dimmer level into your schedule, alongside the detail you want to inspect on a physical sample."
              }
            </p>
            <ContentLink href="/lumen-form/fieldbook/">
              {"Prepare a lighting schedule"}
            </ContentLink>
          </div>
        </div>
      </section>
    </>
  );
}
