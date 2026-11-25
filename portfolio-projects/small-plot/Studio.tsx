import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="wrap">
        <div className="studio-content">
          <section className="hero">
            <div className="copy">
              <div className="eyebrow">{"Balcony garden studio"}</div>
              <h1>{"Garden planner"}</h1>
              <p>
                {
                  "Turn a strip of outdoor space into a pocket garden. Start with its shape, follow the light, and find a planting mix to make it yours."
                }
              </p>
              <ContentLink href="#planner" className="button">
                {"Plan my balcony"}
              </ContentLink>
            </div>
            <figure>
              <div className="painting">
                <canvas
                  id="art"
                  width={960}
                  height={660}
                  role="img"
                  aria-label="Botanical illustration of three leafy plants in clay and ochre pots on a sunny balcony"
                ></canvas>
              </div>
              <figcaption className="caption">
                <span>{"Studio sketchbook"}</span>
                <span>{"Balcony studies"}</span>
              </figcaption>
            </figure>
          </section>
          <section
            className="ed-story"
            aria-labelledby="ed-title"
            style={
              {
                "--ed-paper": "#e3ebd9",
                "--ed-ink": "#304a36",
              } as CSSProperties
            }
          >
            <figure>
              <Photo
                src="/media/small-plot/editorial.webp"
                alt="Terracotta herb planters and layered foliage on a compact balcony"
              />
              <figcaption>
                {"A planted balcony in the first light of the day."}
              </figcaption>
            </figure>
            <div className="ed-copy">
              <h2 id="ed-title">{"Notes from a balcony garden"}</h2>
              <p>
                {
                  "Treat the balcony as a narrow room before treating it as a garden. Map the walking line, note where the light actually lands, then place the containers around those two observations."
                }
              </p>
              <details open>
                <summary>{"Measure the usable footprint"}</summary>
                <p>
                  {
                    "Measure the floor remaining after the door swings open. Try those usable dimensions in the planner, then shorten the depth to see which containers still fit in the scheme. Keep the path to the door clear."
                  }
                </p>
              </details>
              <details>
                <summary>{"Read the light over a day"}</summary>
                <p>
                  {
                    "Observe the same spot in the morning, at midday and in the afternoon. A bright parapet and a shelf beneath it can behave differently. Switch the planner’s light setting to compare the suggested mix for those positions."
                  }
                </p>
              </details>
              <details>
                <summary>{"Arrange in layers"}</summary>
                <p>
                  {
                    "Place the broadest container in the plan first. Group smaller pots where they can be reached individually. Use the top-down diagram to check the walking line between the door and the farthest planter."
                  }
                </p>
              </details>
              <ContentLink href="#planner" className="ed-link">
                {"Draw a planting layout"}
              </ContentLink>
            </div>
          </section>
          <section id="planner" className="planner">
            <div className="eyebrow">{"Design table"}</div>
            <h2>{"Draw your garden."}</h2>
            <p>
              {
                "Set the length and depth of your balcony, then choose its typical light. Each circle in the plan represents one container."
              }
            </p>
            <div className="board">
              <div className="inputs">
                <div>
                  <label htmlFor="w" className="label">
                    {"Balcony length "}
                    <output id="wo" htmlFor="w">
                      {"3.0 m"}
                    </output>
                  </label>
                  <input
                    type="range"
                    id="w"
                    min="1"
                    max="6"
                    step=".25"
                    defaultValue="3"
                  />
                </div>
                <div>
                  <label htmlFor="d" className="label">
                    {"Balcony depth "}
                    <output id="do" htmlFor="d">
                      {"1.5 m"}
                    </output>
                  </label>
                  <input
                    type="range"
                    id="d"
                    min="0.75"
                    max="3"
                    step=".25"
                    defaultValue="1.5"
                  />
                </div>
                <div>
                  <label htmlFor="light">{"Typical light"}</label>
                  <select id="light">
                    <option value="sun">{"Sunny most of the day"}</option>
                    <option value="part">{"A few hours of sun"}</option>
                    <option value="shade">{"Bright indirect light"}</option>
                  </select>
                </div>
                <p className="note">
                  {
                    "A concept sketch to explore planting ideas. Check local growing conditions and balcony restrictions before planting."
                  }
                </p>
              </div>
              <div>
                <figure className="plan">
                  <canvas
                    id="layout"
                    width={840}
                    height={390}
                    role="img"
                    aria-label="Top view of your balcony planting plan"
                  ></canvas>
                </figure>
                <div aria-live="polite">
                  <h3>{"Your planting mix"}</h3>
                  <p className="summary" id="summary" data-motion-result=""></p>
                  <ul className="list" id="plants"></ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
