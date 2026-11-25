import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Room configurator"}</h1>
          <p>
            {
              "Compare lamp silhouettes, finishes and light temperatures in a room preview, then save the specification."
            }
          </p>
        </section>
        <section className="config" id="room">
          <figure
            className="scene"
            id="scene"
            role="img"
            aria-label="Lighting study"
          >
            <div className="roomglow"></div>
            <div className="roomline"></div>
            <div className="wire"></div>
            <div className="bulb"></div>
            <div className="lamp" id="lamp"></div>
            <div className="bowl"></div>
            <div className="table"></div>
            <figcaption id="scenecap" data-motion-result=""></figcaption>
          </figure>
          <div className="control">
            <h2>{"Room study"}</h2>
            <label>
              {"Fixture"}
              <select id="model"></select>
            </label>
            <label>
              {"Metal finish"}
              <select id="finish">
                <option>{"Brushed brass"}</option>
                <option>{"Graphite"}</option>
                <option>{"Chalk"}</option>
              </select>
            </label>
            <label>
              {"Light temperature"}
              <select id="warm">
                <option value="2400">{"2400 K · Candle"}</option>
                <option value="2700">{"2700 K · Warm"}</option>
                <option value="3000">{"3000 K · Soft white"}</option>
              </select>
            </label>
            <label>
              {"Dimmer "}
              <output id="dimval" htmlFor="dim"></output>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                id="dim"
                defaultValue="80"
              />
            </label>
            <button className="primary" id="save">
              {"Save to spec sheet"}
            </button>
            <p id="announce" role="status" data-motion-result=""></p>
          </div>
        </section>
        <section className="section" id="collection">
          <small>{"FORM LIBRARY"}</small>
          <h2>{"The pendant collection"}</h2>
          <p>
            {
              "Compare shade geometry and output before saving a finish study. Dimensions and output are illustrative specifications for this fictional collection."
            }
          </p>
          <div id="catalog" className="catalog"></div>
        </section>
        <section className="samples">
          <small>{"PROJECT NOTES"}</small>
          <h2>{"Your spec sheet"}</h2>
          <p id="count" aria-live="polite" data-motion-result=""></p>
          <div id="saved"></div>
          <div className="actions">
            <button id="print">{"Print saved studies"}</button>
          </div>
        </section>
        <section
          className="project-guide"
          style={
            {
              "--guide-bg": "#eae2d4",
              "--guide-fg": "#362e26",
            } as CSSProperties
          }
          aria-labelledby="guide-heading"
        >
          <div className="guide-head">
            <h2 id="guide-heading">{"A lamp for the table"}</h2>
            <p>
              {
                "Three starting points from the lighting bench. Load a study to see how shade geometry, surface finish and colour temperature work together before saving the specification."
              }
            </p>
          </div>
          <div className="guide-grid">
            <article className="guide-item">
              <span className="guide-meta">{"Arc 46 · Brushed brass"}</span>
              <h3>{"Long table at dusk"}</h3>
              <p>
                {
                  "The broad 460 mm dome gathers light along the dining surface. Start at 60% output and 2400 K to keep the wall quiet, then raise the dimmer to judge the edge of the pool."
                }
              </p>
              <ContentLink
                href="/lumen-form/experience/?example=dinner#room"
                className="guide-use"
              >
                {"Preview dinner setting"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Spire 32 · Chalk"}</span>
              <h3>{"Breakfast for two"}</h3>
              <p>
                {
                  "The narrow cone holds the brightest area directly beneath the shade. A chalk finish and 3000 K study make the fixture easier to read against a pale wall."
                }
              </p>
              <ContentLink
                href="/lumen-form/experience/?example=breakfast#room"
                className="guide-use"
              >
                {"Preview breakfast setting"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Reed 38 · Graphite"}</span>
              <h3>{"A compact dining nook"}</h3>
              <p>
                {
                  "The drum’s vertical flutes break its silhouette into alternating bands. A mid-level dimmer setting lets you compare that surface detail with the light reaching the table."
                }
              </p>
              <ContentLink
                href="/lumen-form/experience/?guide=2#room"
                className="guide-use"
              >
                {"Preview fluted pendant"}
              </ContentLink>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
