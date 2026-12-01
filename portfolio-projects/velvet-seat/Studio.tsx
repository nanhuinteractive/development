import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="shell">
        <div className="studio-content">
          <section className="workspace-intro">
            <h1>{"Box office"}</h1>
            <p>
              {
                "Read the playbill, choose a performance and select seats together on the theatre map."
              }
            </p>
          </section>
          <section id="season">
            <div className="sectionHead">
              <h2>{"The playbill"}</h2>
              <span className="label">{"Winter 2026 · Dublin local time"}</span>
            </div>
            <div className="shows" id="shows"></div>
          </section>
          <section id="tickets">
            <div className="sectionHead">
              <h2>{"Box office"}</h2>
              <span className="label">{"Demo booking"}</span>
            </div>
            <div className="booking">
              <div>
                <label>
                  {"Production"}
                  <select id="production"></select>
                </label>
                <label>
                  {"Performance"}
                  <select id="performance"></select>
                </label>
                <p className="credits">
                  {"Front stalls A–B · €38 per seat"}
                  <br />
                  {"Rear stalls C–D · €26 per seat"}
                  <br />
                  {"Striped seats are unavailable. Select up to six seats."}
                </p>
                <p
                  className="notice"
                  id="total"
                  aria-live="polite"
                  data-motion-result=""
                ></p>
                <button className="btn" id="review">
                  {"Review seats"}
                </button>
                <p id="receipt" aria-live="polite" data-motion-result=""></p>
              </div>
              <div>
                <div className="screen">{"STAGE"}</div>
                <div className="seat-perspectives">{[["Front stalls","€38","A closer view of the performers."],["Rear stalls","€26","A wider view of the entire stage."]].map(([name,price,view],i)=><figure key={name}><svg viewBox="0 0 120 55" aria-hidden="true"><path d={i ? "M60 53 7 8h106Z" : "M60 43 25 8h70Z"} fill={i ? "#a58eae" : "#c69c75"}/><path d="M9 7h102" stroke="currentColor" strokeWidth="4"/></svg><figcaption><strong>{name} · {price}</strong><br/>{view}</figcaption></figure>)}</div>
                <div id="seats" className="seats" aria-label="Seat map"></div>
              </div>
            </div>
          </section>
          <section>
            <div className="sectionHead">
              <h2>{"Before the curtain"}</h2>
            </div>
            <div className="info">
              <article>
                <h3>{"Arrival"}</h3>
                <p>
                  {
                    "The house opens thirty minutes before curtain. The foyer programme introduces the ensemble and includes a director’s note."
                  }
                </p>
              </article>
              <article>
                <h3>{"Choosing a seat"}</h3>
                <p>
                  {
                    "Rows A and B are closest to the action. Rows C and D give a wider view of the whole set. Seats are numbered left to right as you face the stage."
                  }
                </p>
              </article>
              <article>
                <h3>{"Intervals"}</h3>
                <p>
                  {
                    "Running times in the playbill include any interval. The longest production has a fifteen-minute break between acts."
                  }
                </p>
              </article>
            </div>
          </section>
          <section
            className="project-guide"
            style={
              {
                "--guide-bg": "#392128",
                "--guide-fg": "#f4dfc8",
              } as CSSProperties
            }
            aria-labelledby="guide-heading"
          >
            <div className="guide-head">
              <h2 id="guide-heading">{"Choose an evening"}</h2>
              <p>
                {
                  "Each production uses the same intimate house differently. Open its box office to compare performances and see exactly which seats are available together."
                }
              </p>
            </div>
            <div className="guide-grid">
              <article className="guide-item">
                <span className="guide-meta">
                  {"Chamber mystery · 85 minutes"}
                </span>
                <h3>{"The Last Lantern"}</h3>
                <p>
                  {
                    "Light does much of the storytelling here. A keeper and a stranger reconstruct a missing ferry’s final voyage as the shadows of a single lantern redraw the harbour. The performance runs straight through."
                  }
                </p>
                <ContentLink
                  href="/velvet-seat/experience/?guide=0#tickets"
                  className="guide-use"
                >
                  {"Find Lantern seats"}
                </ContentLink>
              </article>
              <article className="guide-item">
                <span className="guide-meta">
                  {"Family comedy · 105 minutes"}
                </span>
                <h3>{"The Orchard Clock"}</h3>
                <p>
                  {
                    "The family inheritance comes with an orchard, three competing recollections and a clock running backwards. This two-act evening includes an interval, making it a good choice for visitors who prefer a break."
                  }
                </p>
                <ContentLink
                  href="/velvet-seat/experience/?guide=1#tickets"
                  className="guide-use"
                >
                  {"Find Orchard seats"}
                </ContentLink>
              </article>
              <article className="guide-item">
                <span className="guide-meta">
                  {"Solo performance · 65 minutes"}
                </span>
                <h3>{"Letters to the Ceiling"}</h3>
                <p>
                  {
                    "A shorter, uninterrupted programme puts a single performer at its centre. When comparing the map, think about whether you prefer the closeness of a front row or a little distance to take in the stage."
                  }
                </p>
                <ContentLink
                  href="/velvet-seat/experience/?guide=2#tickets"
                  className="guide-use"
                >
                  {"Find Letters seats"}
                </ContentLink>
              </article>
            </div>
          </section>
        </div>
      </div>
      <dialog id="dialog">
        <h2>{"Review your seats"}</h2>
        <p id="summary"></p>
        <div className="actions">
          <button className="btn" id="confirm">
            {"Confirm demo booking"}
          </button>
          <button className="btn secondary" id="edit">
            {"Edit selection"}
          </button>
        </div>
      </dialog>
    </>
  );
}
