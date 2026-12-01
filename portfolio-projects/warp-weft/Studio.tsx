import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div id="main" className="studio-content">
        <div className="hero">
          <div>
            <span className="label">{"Textile design studio"}</span>
            <h1>{"Swatch table"}</h1>
            <p>
              {
                "A portfolio of woven studies in rhythm, interruption and the meeting of two threads."
              }
            </p>
            <ContentLink href="#collections">
              {"Browse the cloth library"}
            </ContentLink>
          </div>
          <figure>
            <canvas
              className="swatch"
              id="cover"
              width={720}
              height={500}
              role="img"
              aria-label="Rust and oat cloth with wide intersecting stripes"
            ></canvas>
            <figcaption>
              <small>{"Field Check"}</small>
              <small>{"Madder / woven study"}</small>
            </figcaption>
          </figure>
        </div>
        <section id="collections">
          <span className="label">{"The cloth library"}</span>
          <h2>{"Three collections"}</h2>
          <div className="collections">
            <article>
              <canvas
                className="swatch sample"
                width={440}
                height={266}
                data-pattern="check"
                data-palette="Madder"
                role="img"
                aria-label="Madder check textile"
              ></canvas>
              <h3>{"Field Check"}</h3>
              <p>
                {
                  "Wide bands of colour cross narrow pinstripes, like boundaries seen from above."
                }
              </p>
              <button type="button" data-sample="0">
                {"Sample Field Check"}
              </button>
            </article>
            <article>
              <canvas
                className="swatch sample"
                width={440}
                height={266}
                data-pattern="twill"
                data-palette="Indigo"
                role="img"
                aria-label="Indigo and pale blue broken twill textile"
              ></canvas>
              <h3>{"Broken Tide"}</h3>
              <p>
                {
                  "A diagonal rib reverses direction at regular intervals, tracing a quiet, tidal zigzag."
                }
              </p>
              <button type="button" data-sample="1">
                {"Sample Broken Tide"}
              </button>
            </article>
            <article>
              <canvas
                className="swatch sample"
                width={440}
                height={266}
                data-pattern="step"
                data-palette="Moss"
                role="img"
                aria-label="Moss and cream textile with stepped blocks"
              ></canvas>
              <h3>{"Terrace"}</h3>
              <p>
                {
                  "Small stepped blocks climb between bands of colour, borrowing their cadence from hillside paths."
                }
              </p>
              <button type="button" data-sample="2">
                {"Sample Terrace"}
              </button>
            </article>
          </div>
        </section>
        <section
          className="ed-story"
          aria-labelledby="ed-title"
          style={
            { "--ed-paper": "#eedccd", "--ed-ink": "#502f3f" } as CSSProperties
          }
        >
          <figure>
            <Photo
              src="/media/warp-weft/editorial.webp"
              alt="Wooden handloom with rust, cream and plum threads in a geometric textile"
            />
            <figcaption>
              {"At the loom, between passes of the shuttle."}
            </figcaption>
          </figure>
          <div className="ed-copy">
            <h2 id="ed-title">{"A closer look at the weave"}</h2>
            <p>
              {
                "Follow a single thread through a repeat. These studies show how colour, scale and direction change the apparent weight of a cloth before it reaches a room."
              }
            </p>
            <details open>
              <summary>{"Field Check · Study the intersections"}</summary>
              <p>
                {
                  "Look first at the places where the warp and weft cross. A strong contrast makes each small square distinct. A closer pair of colours lets the same repeat read as a single textured field."
                }
              </p>
            </details>
            <details>
              <summary>{"Broken Tide · Follow the diagonal"}</summary>
              <p>
                {
                  "Track one diagonal across the swatch until it changes direction. Small repeats give the line a fine grain. Increase the repeat and the change of direction becomes the main motif."
                }
              </p>
            </details>
            <details>
              <summary>{"Terrace · Work at room scale"}</summary>
              <p>
                {
                  "Imagine a crop from the swatch as the face of a cushion. Use a larger repeat to keep a single step visible, then reduce it until several steps fit inside the same area. Compare the balance of ground and figure."
                }
              </p>
            </details>
            <ContentLink href="#sampling" className="ed-link">
              {"Compose a swatch"}
            </ContentLink>
          </div>
        </section>
        <section id="sampling" className="lab">
          <div>
            <span className="label">{"Sampling room"}</span>
            <h2 tabIndex={-1} id="lab-heading">
              {"The swatch table"}
            </h2>
            <p>
              {
                "Choose a weave and a dye palette. Change the repeat to see how the same threads alter the cloth."
              }
            </p>
            <div className="controls">
              <label htmlFor="sample-placement">Intended placement</label>
              <select id="sample-placement" defaultValue="Dining chair"><option>Dining chair</option><option>Upholstered bench</option><option>Curtain panel</option></select>
              <label className="control">
                <span className="label">{"Weave"}</span>
                <select id="pattern">
                  <option value="check">{"Field Check"}</option>
                  <option value="twill">{"Broken Tide"}</option>
                  <option value="step">{"Terrace"}</option>
                </select>
              </label>
              <fieldset>
                <legend>{"Dye palette"}</legend>
                <div className="palettes">
                  <label>
                    <input
                      type="radio"
                      name="palette"
                      defaultValue="Madder"
                      defaultChecked
                    />
                    <span style={{ "--chip": "#ac4c32" } as CSSProperties}>
                      {"Madder"}
                    </span>
                  </label>
                  <label>
                    <input type="radio" name="palette" defaultValue="Indigo" />
                    <span style={{ "--chip": "#405e72" } as CSSProperties}>
                      {"Indigo"}
                    </span>
                  </label>
                  <label>
                    <input type="radio" name="palette" defaultValue="Moss" />
                    <span style={{ "--chip": "#65744c" } as CSSProperties}>
                      {"Moss"}
                    </span>
                  </label>
                </div>
              </fieldset>
              <label className="control">
                <span className="label">
                  {"Repeat size · "}
                  <output
                    id="repeat-value"
                    htmlFor="repeat"
                    data-motion-result=""
                  >
                    {"Medium"}
                  </output>
                </span>
                <input
                  id="repeat"
                  type="range"
                  min="0"
                  max="4"
                  step="1"
                  defaultValue="2"
                />
              </label>
              <button type="button" className="reset" id="reset">
                {"Reset swatch"}
              </button>
            </div>
          </div>
          <figure>
            <canvas
              className="swatch"
              id="live"
              width={700}
              height={505}
              role="img"
              aria-label="Configured woven sample"
            ></canvas>
            <figcaption className="caption" aria-live="polite">
              <small id="caption" data-motion-result="">
                {"Field Check / Madder"}
              </small>
              <small>{"Digital swatch"}</small>
            </figcaption>
          </figure>
        </section>
        <aside
          style={
            {
              padding: "clamp(24px,4vw,48px)",
              borderTop: "1px solid",
              marginTop: "22px",
            } as CSSProperties
          }
        >
          <p style={{ maxWidth: "65ch" } as CSSProperties}>
            {
              "A textile portfolio shaped around residential and hospitality briefs from the US and Europe."
            }
          </p>
          <div
            style={
              {
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
              } as CSSProperties
            }
          >
            <ContentLink href="/warp-weft/interior-commissions/">
              {"Interior commissions"}
            </ContentLink>
            <ContentLink href="/warp-weft/materials-journal/">
              {"Materials journal"}
            </ContentLink>
          </div>
        </aside>
      </div>
    </>
  );
}
