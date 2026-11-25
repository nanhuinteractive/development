import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Client proof room"}</h1>
          <p>
            {
              "Explore studio case studies and shortlist frames in a client proofing gallery."
            }
          </p>
        </section>
        <section id="work">
          <h2>{"Commission notes"}</h2>
          <div id="cases" className="casegrid"></div>
        </section>
        <section id="proof" className="proofsection">
          <div className="sectionhead">
            <div>
              <span className="mono">{"CLIENT PROOF ROOM"}</span>
              <h2>{"Edit a contact sheet."}</h2>
            </div>
          </div>
          <p>
            {
              "Compare both compositions from each commission. Select frames for the final edit, then print the shot list. This demo remembers your selections on this device."
            }
          </p>
          <div className="actions">
            <label>
              {"Commission "}
              <select id="filter">
                <option value="all">{"All commissions"}</option>
              </select>
            </label>
          </div>
          <div
            className="proofs"
            id="proofs"
            style={{ marginTop: "18px" } as CSSProperties}
          ></div>
          <section className="sheet" aria-label="Contact sheet">
            <h3>{"Your contact sheet"}</h3>
            <p id="status" aria-live="polite" data-motion-result=""></p>
            <ul id="items" data-motion-result=""></ul>
            <button id="print" className="primary">
              {"Print shot list"}
            </button>
            <button id="clear">{"Clear selection"}</button>
          </section>
        </section>
        <section
          className="project-guide"
          style={
            {
              "--guide-bg": "#e5ded0",
              "--guide-fg": "#282722",
            } as CSSProperties
          }
          aria-labelledby="guide-heading"
        >
          <div className="guide-head">
            <h2 id="guide-heading">{"From brief to final frame"}</h2>
            <p>
              {
                "A useful contact sheet makes the intended use of every selection clear. Inspect each commission as a separate edit before building a printable shortlist."
              }
            </p>
          </div>
          <div className="guide-grid">
            <article className="guide-item">
              <span className="guide-meta">{"Beauty & packaging"}</span>
              <h3>{"Matter / Amber range"}</h3>
              <p>
                {
                  "Compare the hero frame with the travel arrangement. Look at the shoulder of the amber vessel and the clear area around the silhouette. Which frame leaves enough room for campaign typography?"
                }
              </p>
              <ContentLink
                href="/light-table/experience/?example=amber#proof"
                className="guide-use"
              >
                {"Edit the Amber shoot"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Food editorial"}</span>
              <h3>{"Rind / Seasonal forms"}</h3>
              <p>
                {
                  "Read the plinth, fruit and background as three layers of colour. Choose the frame that introduces the feature, then consider whether the second image supplies a different shape or repeats the first."
                }
              </p>
              <ContentLink
                href="/light-table/experience/?example=rind#proof"
                className="guide-use"
              >
                {"Edit the Rind shoot"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Home & fragrance"}</span>
              <h3>{"Tide / Form series"}</h3>
              <p>
                {
                  "Compare the column with its counterweight composition. The images can work as a pair across a spread or as isolated product studies. Shortlist both, then review their titles together on the contact sheet."
                }
              </p>
              <ContentLink
                href="/light-table/experience/?guide=2#proof"
                className="guide-use"
              >
                {"Edit the Tide shoot"}
              </ContentLink>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
