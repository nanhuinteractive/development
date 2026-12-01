import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <header className="hero" id="top">
        <div>
          <div className="tag">{"Independent type foundry concept"}</div>
          <h1>{"Type tester"}</h1>
          <p>
            {
              "Look closely at the space inside a letter. Set a line of your own and see how its voice changes."
            }
          </p>
          <ContentLink href="#tester" className="cta">
            {"Try the type"}
          </ContentLink>
        </div>
        <div className="plate" aria-hidden="true">
          <span className="glyph">{"g"}</span>
          <small>{"LOWERCASE / DOUBLE-STOREY"}</small>
        </div>
      </header>
      <div className="studio-content">
        <section className="section" id="tester" aria-labelledby="tester-title">
          <div className="heading">
            <h2 id="tester-title">{"Type tester"}</h2>
            <span className="meta">{"Live specimen"}</span>
          </div>
          <div className="controls">
            <label>
              {"Your text"}
              <input
                id="words"
                maxLength={130}
                placeholder="Type a few words"
                defaultValue="Room to breathe."
              />
            </label>
            <label>
              {"Typeface"}
              <select id="family">
                <option value="serif">{"Folio Serif"}</option>
                <option value="sans">{"Transit Grotesk"}</option>
                <option value="mono">{"Ledger Mono"}</option>
              </select>
            </label>
            <label>
              {"Style"}
              <select id="style">
                <option>{"Regular"}</option>
                <option>{"Italic"}</option>
                <option>{"Bold"}</option>
              </select>
            </label>
            <label>
              <span>
                {"Size "}
                <output htmlFor="size" id="amount" data-motion-result="">
                  {"68 px"}
                </output>
              </span>
              <input
                type="range"
                id="size"
                min="20"
                max="130"
                defaultValue="68"
              />
            </label>
          </div>
          <div
            id="sample"
            className="serif"
            style={{ fontSize: "68px" } as CSSProperties}
            aria-label="Type preview"
            data-motion-result=""
          >
            {"Room to breathe."}
          </div>
        <div className="specimen-applications"><figure><figcaption>Opening spread</figcaption><strong id="spread-sample">Room to breathe.</strong><hr/><p>Set the opening line against the measure of the page.</p></figure><figure><figcaption>Station sign · distance study</figcaption><strong id="sign-sample">Room to breathe.</strong></figure></div>
        </section>
        <section
          className="ed-story"
          aria-labelledby="ed-title"
          style={
            { "--ed-paper": "#eae8fd", "--ed-ink": "#22245e" } as CSSProperties
          }
        >
          <figure>
            <Photo
              src="/media/counterform/editorial.webp"
              alt="Cobalt and chartreuse specimen sheets with embossed books and metal letterpress sorts"
            />
            <figcaption>{"Paper, ink and the shape of a counter."}</figcaption>
          </figure>
          <div className="ed-copy">
            <h2 id="ed-title">{"At the proofing table"}</h2>
            <p>
              {
                "The same word can feel like a title, a direction, or a label. The foundry’s three specimens let you compare those jobs using a line of your own."
              }
            </p>
            <details open>
              <summary>{"Folio Serif · A book opening"}</summary>
              <p>
                {
                  "Set “The last light” at a large size. Compare the hairlines in the double t with the heavier strokes in the h. Then use the italic for a short dedication and see how the line changes rhythm."
                }
              </p>
            </details>
            <details>
              <summary>{"Transit Grotesk · A wayfinding sign"}</summary>
              <p>
                {
                  "Try “Platform 04 / North Hall” in regular and bold. The mixed letters and numbers make it easier to judge the shapes at a glance. Reduce the size to see what you would keep for a secondary sign."
                }
              </p>
            </details>
            <details>
              <summary>{"Ledger Mono · An edition label"}</summary>
              <p>
                {
                  "Type “RUN 008 / PROOF 014”. Each character takes the same width, so replacing one digit leaves the rest of the label in position. Compare the same line in Folio to see the spacing change."
                }
              </p>
            </details>
            <ContentLink href="#tester" className="ed-link">
              {"Set your own specimen"}
            </ContentLink>
          </div>
        </section>
        <section className="section" id="specimens">
          <div className="heading">
            <h2>{"Specimen shelf"}</h2>
            <span className="meta">{"Three studies"}</span>
          </div>
          <div className="cards">
            <article className="card">
              <div className="swatch serif">{"Ag"}</div>
              <h3>{"Folio Serif"}</h3>
              <p>
                {
                  "A looping ear and a strong baseline give long-form titles a measured rhythm."
                }
              </p>
              <button
                type="button"
                data-face="serif"
                data-phrase="The Sunday edition."
              >
                {"Try Folio Serif"}
              </button>
            </article>
            <article className="card">
              <div className="swatch sans">{"Rr"}</div>
              <h3>{"Transit Grotesk"}</h3>
              <p>
                {
                  "Clean terminals and open shapes lend a direct voice to signs and short headlines."
                }
              </p>
              <button
                type="button"
                data-face="sans"
                data-phrase="Eastbound platform"
              >
                {"Try Transit Grotesk"}
              </button>
            </article>
            <article className="card">
              <div className="swatch mono">{"01"}</div>
              <h3>{"Ledger Mono"}</h3>
              <p>
                {
                  "Even character widths bring order to columns, captions and tightly set numbers."
                }
              </p>
              <button
                type="button"
                data-face="mono"
                data-phrase="Archive 09:42"
              >
                {"Try Ledger Mono"}
              </button>
            </article>
          </div>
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
              "A specimen studio exploring editorial voices and civic lettering through US and European design briefs."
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
            <ContentLink href="/counterform/editorial-editions/">
              {"Editorial editions"}
            </ContentLink>
            <ContentLink href="/counterform/wayfinding/">
              {"Wayfinding studies"}
            </ContentLink>
          </div>
        </aside>
      </div>
    </>
  );
}
