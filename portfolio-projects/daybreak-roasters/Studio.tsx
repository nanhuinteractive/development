import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Coffee club"}</h1>
          <p>
            {
              "Compare tasting notes and assemble a recurring coffee delivery around your preferences."
            }
          </p>
        </section>
        <section className="band" id="beans">
          <div className="heading">
            <div>
              <span className="tag">{"The current line-up"}</span>
              <h2>{"Bean shelf"}</h2>
            </div>
            <label>
              {"Roast profile"}
              <select id="filter">
                <option>{"All roasts"}</option>
                <option>{"Light"}</option>
                <option>{"Medium"}</option>
                <option>{"Dark"}</option>
              </select>
            </label>
          </div>
          <div className="heading"><label>How do you brew?<select id="brew-match"><option value="0">Filter · floral and bright</option><option value="2">French press · mellow and rounded</option><option value="3">Espresso · cocoa and citrus</option><option value="4">With milk · full-bodied</option></select></label><div><p id="match-note" aria-live="polite"></p><button type="button" id="add-match">Add recommended bag</button></div></div>
          <div className="catalog" id="catalog"></div>
          <p
            className="status"
            role="status"
            id="feedback"
            data-motion-result=""
          ></p>
        </section>
        <section className="band build" id="club">
          <div>
            <span className="tag">{"The coffee club"}</span>
            <h2>{"Pack your box."}</h2>
            <p>
              {
                "Mix bags from the shelf, choose a grind for the whole box, and review the cost per delivery. Shipping is included for three or more bags."
              }
            </p>
            <p className="muted">
              {
                "This is a subscription demo. Confirming a box creates an editable preview on this device."
              }
            </p>
          </div>
          <div className="manifest">
            <h3>{"Your recurring box"}</h3>
            <div id="items"></div>
            <div className="settings">
              <label>
                {"Grind"}
                <select id="grind">
                  <option>{"Whole bean"}</option>
                  <option>{"Filter grind"}</option>
                  <option>{"Espresso grind"}</option>
                  <option>{"Coarse grind"}</option>
                </select>
              </label>
              <label>
                {"Delivery interval"}
                <select id="interval" defaultValue="4">
                  <option value="2">{"Every 2 weeks"}</option>
                  <option value="4">{"Every 4 weeks"}</option>
                  <option value="6">{"Every 6 weeks"}</option>
                </select>
              </label>
            </div>
            <div id="bill" aria-live="polite" data-motion-result=""></div>
            <button id="confirm">{"Confirm demo box"}</button>
            <p role="status" id="confirmation" data-motion-result=""></p>
          </div>
        </section>
        <section className="band">
          <span className="tag">{"Roaster’s notebook"}</span>
          <h2>{"Choose your first cup"}</h2>
          <div className="guides">
            <div>
              <h3>{"For a bright filter"}</h3>
              <p>
                {
                  "Start with Cloud Orchard or Citrus Grove. Their lighter roasts keep floral and fruit notes in focus. We like a paper-filter pour-over for both."
                }
              </p>
            </div>
            <div>
              <h3>{"For milk drinks"}</h3>
              <p>
                {
                  "Try the cocoa-led Lantern Blend or Night Train. A short espresso base keeps the roast character present once the milk goes in."
                }
              </p>
            </div>
            <div>
              <h3>{"For slow mornings"}</h3>
              <p>
                {
                  "Choose Riverstone with a coarse grind for the French press. Its round, nutty profile makes a gentle first cup."
                }
              </p>
            </div>
          </div>
        </section>
        <section
          className="project-guide"
          style={
            {
              "--guide-bg": "#ffe5b1",
              "--guide-fg": "#402d20",
            } as CSSProperties
          }
          aria-labelledby="guide-heading"
        >
          <div className="guide-head">
            <h2 id="guide-heading">{"Cup by cup"}</h2>
            <p>
              {
                "Start with the flavour you want in the cup. These tasting flights open a matched roast shelf so you can compare the individual lots before adding a bag."
              }
            </p>
          </div>
          <div className="guide-grid">
            <article className="guide-item">
              <span className="guide-meta">
                {"Light roasts · Filter flight"}
              </span>
              <h3>{"Pear, jasmine and mandarin"}</h3>
              <p>
                {
                  "Cloud Orchard opens with pear and jasmine; Citrus Grove moves towards mandarin and cane sugar. Taste them side by side as they cool and notice which sweetness lingers."
                }
              </p>
              <ContentLink
                href="/daybreak-roasters/experience/?guide=0#beans"
                className="guide-use"
              >
                {"Compare light roasts"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">
                {"Medium roasts · Everyday flight"}
              </span>
              <h3>{"Caramel, plum and cocoa"}</h3>
              <p>
                {
                  "Riverstone pairs nutty sweetness with plum. Lantern Blend adds cocoa and orange peel. Compare the two in the same grind before deciding which belongs in a recurring box."
                }
              </p>
              <ContentLink
                href="/daybreak-roasters/experience/?guide=1#beans"
                className="guide-use"
              >
                {"Compare medium roasts"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">
                {"Dark roasts · After-dinner flight"}
              </span>
              <h3>{"Molasses, cedar and spice"}</h3>
              <p>
                {
                  "Night Train brings dark chocolate and walnut. Harbor Window leans towards cedar and baking spice. Try each on its own first, then decide which cup you would like with milk."
                }
              </p>
              <ContentLink
                href="/daybreak-roasters/experience/?guide=2#beans"
                className="guide-use"
              >
                {"Compare dark roasts"}
              </ContentLink>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
