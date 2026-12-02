import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="wrap">
        <div id="top" className="studio-content">
          <section className="workspace-intro">
            <h1>{"Film programme"}</h1>
            <p>
              {"Browse festival screenings and build your own film shortlist."}
            </p>
          </section>
          <section
            className="ed-story"
            aria-labelledby="ed-title"
            style={
              {
                "--ed-paper": "#322334",
                "--ed-ink": "#ffe0b3",
              } as CSSProperties
            }
          >
            <figure>
              <Photo
                src="/media/night-frame/editorial.webp"
                alt="Velvet seats and aisle lights in an intimate independent cinema"
              />
              <figcaption>{"Between screenings."}</figcaption>
            </figure>
            <div className="ed-copy">
              <h2 id="ed-title">{"From the projection booth"}</h2>
              <p>
                {
                  "One weekend programme can offer several ways of looking. These viewing notes pair films across the two days so you can build a shortlist around a particular interest."
                }
              </p>
              <details open>
                <summary>
                  {"Sound as a subject · The Glass Choir + Relay Station"}
                </summary>
                <p>
                  {
                    "Start with glassblowers preparing an instrument that is also a room. In Relay Station, a radio signal passes through separate apartments. Listen for how sound can join people even when the camera keeps them apart."
                  }
                </p>
              </details>
              <details>
                <summary>
                  {"Working spaces · After the Tollbooth + Violet Hour"}
                </summary>
                <p>
                  {
                    "A toll booth and a flower stall frame two different kinds of waiting. Watch how routine gestures change as the night wears on, then compare which objects each character chooses to leave behind."
                  }
                </p>
              </details>
              <details>
                <summary>
                  {"Changing landscapes · A Map of Water + Paper Moons"}
                </summary>
                <p>
                  {
                    "A ferry pilot retraces crossings that have vanished. A child follows the moon through a hand-cut city. Pair them to compare how a documentary and a paper animation make a familiar place feel uncertain."
                  }
                </p>
              </details>
              <ContentLink href="#programme" className="ed-link">
                {"Build a screening shortlist"}
              </ContentLink>
            </div>
          </section>
          <section className="programme" id="programme">
            <div className="schedule-title">
              <div>
                <div className="kicker">{"Screening times · Local time"}</div>
                <h2>{"The programme"}</h2>
              </div>
              <div
                className="filters"
                role="group"
                aria-label="Filter screenings"
              >
                <button data-filter="All" aria-pressed="true">
                  {"All films"}
                </button>
                <button data-filter="Sat" aria-pressed="false">
                  {"Saturday"}
                </button>
                <button data-filter="Sun" aria-pressed="false">
                  {"Sunday"}
                </button>
                <button data-filter="Saved" aria-pressed="false">
                  {"My shortlist ("}
                  <span id="count">{"0"}</span>
                  {")"}
                </button>
              </div>
            </div>
            <p
              className="status"
              aria-live="polite"
              id="status"
              data-motion-result=""
            ></p>
            <label className="screening-choice">The Glass Choir showing <select id="glass-showing" defaultValue="19:00"><option value="19:00">19:00 · Main screen</option><option value="17:45">17:45 · Second screen</option></select></label>
            <a className="save" id="download-itinerary" hidden download="night-frame-itinerary.txt">Download screening itinerary</a>
            <div className="list" id="list"></div>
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
                "A fictional transatlantic weekend programme pairing independent film with conversations in US and European screening rooms."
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
              <ContentLink href="/night-frame/curators-notebook/">
                {"Curator’s notebook"}
              </ContentLink>
              <ContentLink href="/night-frame/audience-guide/">
                {"Audience guide"}
              </ContentLink>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
