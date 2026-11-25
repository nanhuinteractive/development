import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content wrap">
        <section className="workspace-intro">
          <h1>{"Proofing desk"}</h1>
          <p>
            {
              "Pair paper stock with ink and foil, preview the stationery and price a print run."
            }
          </p>
        </section>
        <section className="section" id="stocks">
          <span className="label">{"Materials"}</span>
          <h2>{"The stock library"}</h2>
          <div className="stocks">
            <article>
              <div
                className="swatch"
                style={{ "--tone": "#f0e6cc" } as CSSProperties}
              ></div>
              <h3>{"Ivory laid"}</h3>
              <p>
                {
                  "A warm 320 gsm stock with a fine linear grain. Crisp ink lines suit its gently uneven surface."
                }
              </p>
            </article>
            <article>
              <div
                className="swatch"
                style={{ "--tone": "#cbb399" } as CSSProperties}
              ></div>
              <h3>{"Clay cotton"}</h3>
              <p>
                {
                  "A soft, uncoated 400 gsm sheet with a muted terracotta cast. The weight lends a quiet heft to a short run."
                }
              </p>
            </article>
            <article>
              <div
                className="swatch"
                style={{ "--tone": "#cbd7c5" } as CSSProperties}
              ></div>
              <h3>{"Sage felt"}</h3>
              <p>
                {
                  "A green-tinted 350 gsm sheet with a felt finish. Pine ink creates a tone-on-tone impression."
                }
              </p>
            </article>
          </div>
        </section>
        <section className="section" id="workbench">
          <span className="label">{"The workbench"}</span>
          <h2>{"Set your calling card"}</h2>
          <p>
            {
              "One face, one ink, an optional foil mark. All cards are trimmed to 85 × 55 mm."
            }
          </p>
          <div className="bench">
            <div className="fields">
              <label className="full">
                {"Name on card"}
                <input id="name" maxLength={35} defaultValue="Morrow" />
              </label>
              <label className="full">
                {"Descriptor"}
                <input id="line" maxLength={48} defaultValue="Design office" />
              </label>
              <label>
                {"Paper stock"}
                <select id="stock">
                  <option value="ivory">{"Ivory laid"}</option>
                  <option value="clay">{"Clay cotton"}</option>
                  <option value="sage">{"Sage felt"}</option>
                </select>
              </label>
              <label>
                {"Ink"}
                <select id="ink">
                  <option value="pine">{"Pine"}</option>
                  <option value="umber">{"Burnt umber"}</option>
                  <option value="carbon">{"Carbon"}</option>
                </select>
              </label>
              <label>
                {"Foil mark"}
                <select id="foil">
                  <option value="none">{"No foil"}</option>
                  <option value="gold">{"Antique gold"}</option>
                  <option value="copper">{"Copper"}</option>
                </select>
              </label>
              <label>
                {"Print run"}
                <select id="qty" defaultValue="100">
                  <option>{"50"}</option>
                  <option>{"100"}</option>
                  <option>{"250"}</option>
                  <option>{"500"}</option>
                </select>
              </label>
            </div>
            <div className="board">
              <div className="proof" id="proof">
                <span id="symbol" className="foil" aria-hidden="true"></span>
                <strong className="mark" id="previewName"></strong>
                <small id="previewLine"></small>
              </div>
            </div>
          </div>
        </section>
        <section className="section spec">
          <div>
            <span className="label">{"Production sheet"}</span>
            <h2>{"Print specification"}</h2>
            <p id="summary" data-motion-result=""></p>
            <ol className="steps">
              <li>{"Check spelling and the descriptor in your proof."}</li>
              <li>{"Review the materials, run size and single-sided trim."}</li>
              <li>
                {
                  "Print or save your specification using the browser print dialog."
                }
              </li>
            </ol>
          </div>
          <div>
            <h3>{"Run estimate"}</h3>
            <div
              className="quote"
              id="quote"
              aria-live="polite"
              data-motion-result=""
            ></div>
            <button type="button" data-print-action="true">
              {"Print specification"}
            </button>
          </div>
        </section>
        <section
          className="project-guide"
          style={
            {
              "--guide-bg": "#e6d5bf",
              "--guide-fg": "#3d3026",
            } as CSSProperties
          }
          aria-labelledby="guide-heading"
        >
          <div className="guide-head">
            <h2 id="guide-heading">{"At the press bench"}</h2>
            <p>
              {
                "A print specification starts with the job the card has to do. Load a sample below, replace the name with your own, and inspect the paper, plate and finishing costs separately."
              }
            </p>
          </div>
          <div className="guide-grid">
            <article className="guide-item">
              <span className="guide-meta">{"Ivory laid · Pine ink"}</span>
              <h3>{"The studio introduction"}</h3>
              <p>
                {
                  "A quiet two-line calling card leaves the laid grain visible around the name. The single ink keeps the estimate simple and gives fine letterforms room to breathe."
                }
              </p>
              <ContentLink
                href="/press-proof/experience/?guide=0#workbench"
                className="guide-use"
              >
                {"Proof the studio card"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Clay cotton · Copper foil"}</span>
              <h3>{"A small private edition"}</h3>
              <p>
                {
                  "A short run makes the fixed finishing charge visible. Compare this 50-card proof with the same run without foil to isolate what the copper accent adds."
                }
              </p>
              <ContentLink
                href="/press-proof/experience/?guide=1#workbench"
                className="guide-use"
              >
                {"Proof the private edition"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Sage felt · Carbon ink"}</span>
              <h3>{"The launch handout"}</h3>
              <p>
                {
                  "A dark impression gives the name contrast against the green sheet. Use the larger run to compare the total job price with the per-card cost of a short edition."
                }
              </p>
              <ContentLink
                href="/press-proof/experience/?guide=2#workbench"
                className="guide-use"
              >
                {"Proof the launch card"}
              </ContentLink>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
