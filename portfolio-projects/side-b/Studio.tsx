import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div id="top" className="studio-content">
        <section className="hero wrap">
          <div>
            <div className="kicker">{"Independent electronic label"}</div>
            <h1>{"Listening room"}</h1>
            <p>
              {
                "Three records from the space between the dance floor and the last train home. Pick a sleeve and take a listen."
              }
            </p>
            <ContentLink href="#releases" className="jump">
              {"Browse releases"}
            </ContentLink>
          </div>
          <div className="shelf" aria-hidden="true">
            <div className="vinyl"></div>
            <div className="cover" data-id="0">
              <div className="art"></div>
              <div className="over">{"SIDE B RECORDS"}</div>
              <p className="sleeve-title">{"Signal Drift"}</p>
              <div className="artfoot">
                <span id="artartist" data-motion-result="">
                  {"Relay Field"}
                </span>
                <span id="catalog">{"SB–001"}</span>
              </div>
            </div>
          </div>
        </section>
        <section className="room" id="releases">
          <div className="wrap">
            <h2>{"On rotation"}</h2>
            <div className="tracks"></div>
            <p role="status" className="status">
              {"Choose a record to play its preview."}
            </p>
          </div>
        </section>
        <section
          className="ed-story"
          aria-labelledby="ed-title"
          style={
            { "--ed-paper": "#efac86", "--ed-ink": "#291d20" } as CSSProperties
          }
        >
          <figure>
            <Photo
              src="/media/side-b/editorial.webp"
              alt="An amber-label vinyl record turning in a warmly lit listening room"
            />
            <figcaption>{"From the listening room."}</figcaption>
          </figure>
          <div className="ed-copy">
            <h2 id="ed-title">{"Inside the pressing"}</h2>
            <p>
              {
                "Three short electronic pieces share an eight-step vocabulary. Listen to one pass for the pulse, then play it again for the relationship between the bass and the upper line."
              }
            </p>
            <details open>
              <summary>{"Signal Drift · Relay Field / 104 BPM"}</summary>
              <p>
                {
                  "A triangle-wave voice gives the broken beat a rounded edge. Listen for the octave leap near the beginning of the phrase. When the motif comes back down, the beat seems to lean forward."
                }
              </p>
            </details>
            <details>
              <summary>{"Last Platform · Night Transfer / 122 BPM"}</summary>
              <p>
                {
                  "The sawtooth voice gives this cut its grit. Its phrase climbs in small steps before hitting the octave. Listen once for that peak and again for how quickly the line returns to the lower register."
                }
              </p>
            </details>
            <details>
              <summary>{"Leaf Pattern · Soft Circuit / 86 BPM"}</summary>
              <p>
                {
                  "The slower pulse leaves air between the notes. A sine-wave melody climbs through a major shape and folds back on itself. Compare its soft attack with the sharper edges of Last Platform."
                }
              </p>
            </details>
            <ContentLink href="#releases" className="ed-link">
              {"Cue a release"}
            </ContentLink>
          </div>
        </section>
        <section className="note wrap">
          <h2>{"Label notes"}</h2>
          <p>
            {
              "Side B pairs each record with a sleeve built around its rhythm. Tight concentric grooves, slanted bands and a green sunburst give each of the three electronic sketches its own face."
            }
          </p>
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
              "An independent electronic label concept connecting listening rooms in the US and Europe."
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
            <ContentLink href="/side-b/release-catalogue/">
              {"Release catalogue"}
            </ContentLink>
            <ContentLink href="/side-b/listening-sessions/">
              {"Listening sessions"}
            </ContentLink>
          </div>
        </aside>
      </div>
    </>
  );
}
