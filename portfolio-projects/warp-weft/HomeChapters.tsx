import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="hu-library hu-cloth" aria-labelledby="home-library">
        <header>
          <h2 id="home-library">{"From the cloth library"}</h2>
          <p>
            {
              "Start with the movement of the weave. Hold the palette steady while comparing an intersection, a diagonal and a stepped motif; then change colour to see which part comes forward."
            }
          </p>
        </header>
        <div className="hu-cards">
          <article>
            <div className="hu-art" aria-hidden="true"></div>
            <small>{"Crossed bands · Field Check"}</small>
            <h3>{"Field Check"}</h3>
            <p>
              {
                "Broad bands meet narrow pinstripes. A small repeat can read as an even field from the doorway, then separate into clear intersections as you sit down."
              }
            </p>
          </article>
          <article>
            <div className="hu-art" aria-hidden="true"></div>
            <small>{"Reversing rib · Broken Tide"}</small>
            <h3>{"Broken Tide"}</h3>
            <p>
              {
                "A diagonal line changes direction at intervals. A broad repeat gives the turn space on a long bench, while a finer repeat compresses it into surface texture."
              }
            </p>
          </article>
          <article>
            <div className="hu-art" aria-hidden="true"></div>
            <small>{"Stepped blocks · Terrace"}</small>
            <h3>{"Terrace"}</h3>
            <p>
              {
                "Small blocks climb between horizontal bands. Compare a cushion-sized crop with a longer seat panel to see where the step ends at the seam."
              }
            </p>
          </article>
        </div>
        <ContentLink href="/warp-weft/experience/#sampling" className="hu-link">
          {"Compare the weaves"}
        </ContentLink>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="warp-weft"
        data-paper="proof"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Make a sample request the mill can reproduce."}
            </h2>
          </div>
          <p>
            {
              "A swatch photograph leaves questions about repeat and colour. The swatch table lets a designer compare settings on screen and write down a reproducible specification before requesting a physical cutting."
            }
          </p>
        </div>
        <ExampleTabs labels={["Reading chair", "Lobby bench"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Check a small repeat on a close-up surface."}</h3>
              <p>
                {
                  "Load Field Check in Madder with a small repeat. Increase the scale while keeping the colours fixed and imagine the edge of a seat cutting through the pattern. Record the repeat that holds together."
                }
              </p>
              <p className="handoff">
                <strong>{"For the textile studio"}</strong>
                {
                  "The request can name the weave, palette and repeat. The studio has enough detail to discuss which physical swatch the designer needs."
                }
              </p>
              <ContentLink
                href="/warp-weft/experience/?example=chair#sampling"
                className="practice-launch"
              >
                {"Load the chair swatch"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Sample specification"}</figcaption>
              <span className="proof-name">{"Field Check"}</span>
              <div className="case-art palette" aria-hidden="true">
                <i
                  style={
                    { "--part": "4", "--pigment": "#99412b" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "2", "--pigment": "#e1ba96" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#503028" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#f5deb6" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Palette"}</dt>
                  <dd>{"Madder"}</dd>
                </div>
                <div>
                  <dt>{"Repeat"}</dt>
                  <dd>{"Small"}</dd>
                </div>
                <div>
                  <dt>{"Placement"}</dt>
                  <dd>{"Reading-chair seat"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Let a diagonal carry across a longer surface."}</h3>
              <p>
                {
                  "Load Broken Tide in Indigo at a broad repeat. Move down one setting and watch the direction changes move closer together. Note where a seam would cross a change of direction."
                }
              </p>
              <p className="handoff">
                <strong>{"For the interiors team"}</strong>
                {
                  "The sample specification keeps the placement beside the colour and scale. A physical cutting can then answer the question about the seam."
                }
              </p>
              <ContentLink
                href="/warp-weft/experience/?example=bench#sampling"
                className="practice-launch"
              >
                {"Load the bench swatch"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Sample specification"}</figcaption>
              <span className="proof-name">{"Broken Tide"}</span>
              <div className="case-art palette" aria-hidden="true">
                <i
                  style={
                    { "--part": "4", "--pigment": "#334f63" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "2", "--pigment": "#a9bbbb" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#2b3a45" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "1", "--pigment": "#ded8c1" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Palette"}</dt>
                  <dd>{"Indigo"}</dd>
                </div>
                <div>
                  <dt>{"Repeat"}</dt>
                  <dd>{"Broad"}</dd>
                </div>
                <div>
                  <dt>{"Placement"}</dt>
                  <dd>{"Long lobby bench"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section
        className="hu-feature"
        style={{ "--hu-bg": "#efe0cc", "--hu-fg": "#4b2d35" } as CSSProperties}
        aria-labelledby="home-feature"
      >
        <div>
          <h2 id="home-feature">{"Across a Copenhagen banquette"}</h2>
          <p>
            {
              "A long breakfast bench can accommodate a change of direction that disappears on a small cushion. Begin with Broken Tide at a broad repeat. Look at the middle of the proposed seat, then at both ends. A slight change in repeat can move the turning point away from an awkward cut."
            }
          </p>
          <ContentLink
            href="/warp-weft/interior-commissions/"
            className="hu-link"
          >
            {"Explore the interior briefs"}
          </ContentLink>
        </div>
        <div>
          <h3>{"Record a reproducible swatch"}</h3>
          <ol>
            <li>{"Name the weave and the selected dye palette."}</li>
            <li>{"Write down the repeat size and intended placement."}</li>
            <li>
              {"Describe the part of the motif that should meet the edge."}
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
