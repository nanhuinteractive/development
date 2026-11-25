import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="hu-library hu-music" aria-labelledby="home-library">
        <header>
          <h2 id="home-library">{"Records on rotation"}</h2>
          <p>
            {
              "Each preview begins with a repeating phrase. The difference comes from the voice carrying it, the time between notes and the place where the loop turns over."
            }
          </p>
        </header>
        <div className="hu-cards">
          <article>
            <div className="hu-art" aria-hidden="true">
              {"◒"}
            </div>
            <small>{"104 BPM · Relay Field"}</small>
            <h3>{"Signal Drift"}</h3>
            <p>
              {
                "A triangle-wave lead gives the melody a soft outline. Listen for the octave leap, then follow the lower notes as they pull the phrase back into the beat."
              }
            </p>
          </article>
          <article>
            <div className="hu-art" aria-hidden="true">
              {"◉"}
            </div>
            <small>{"122 BPM · Night Transfer"}</small>
            <h3>{"Last Platform"}</h3>
            <p>
              {
                "A sawtooth voice cuts across a brisk pulse. The pitch climbs before falling back to the opening note, making the restart feel like a small acceleration."
              }
            </p>
          </article>
          <article>
            <div className="hu-art" aria-hidden="true">
              {"◌"}
            </div>
            <small>{"86 BPM · Soft Circuit"}</small>
            <h3>{"Leaf Pattern"}</h3>
            <p>
              {
                "The slower sine-wave figure leaves long spaces between attacks. Try it immediately after Last Platform to hear how a change in pace alters the room."
              }
            </p>
          </article>
        </div>
        <ContentLink href="/side-b/release-catalogue/" className="hu-link">
          {"Read the release notes"}
        </ContentLink>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="side-b"
        data-paper="label"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Let a listener audition a record in context."}
            </h2>
          </div>
          <p>
            {
              "A genre tag is a starting point for a programmer. A playable phrase gives them something to listen for. The label pairs each sleeve with an original synthesised preview and a log for running-order decisions."
            }
          </p>
        </div>
        <ExampleTabs labels={["Opening the room", "Raising the pace"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Set a gentle opening pace."}</h3>
              <p>
                {
                  "Audition Leaf Pattern and listen to the space after its highest note. The 86 BPM pulse and sine-wave voice give a reference for how busy the start of a set should feel."
                }
              </p>
              <p className="handoff">
                <strong>{"For the programmer"}</strong>
                {
                  "The listening log can hold a transition cue in musical terms. “Leave the tail of the phrase audible” is an instruction a second listener can test."
                }
              </p>
              <ContentLink
                href="/side-b/experience/#leaf-pattern"
                className="practice-launch"
              >
                {"Find the Leaf Pattern preview"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Listening cue"}</figcaption>
              <span className="proof-name">{"Leaf Pattern"}</span>
              <div className="case-art notes" aria-hidden="true">
                <i style={{ "--level": "18%" } as CSSProperties}></i>
                <i style={{ "--level": "42%" } as CSSProperties}></i>
                <i style={{ "--level": "60%" } as CSSProperties}></i>
                <i style={{ "--level": "84%" } as CSSProperties}></i>
                <i style={{ "--level": "72%" } as CSSProperties}></i>
                <i style={{ "--level": "60%" } as CSSProperties}></i>
                <i style={{ "--level": "42%" } as CSSProperties}></i>
                <i style={{ "--level": "30%" } as CSSProperties}></i>
              </div>
              <dl>
                <div>
                  <dt>{"Artist"}</dt>
                  <dd>{"Soft Circuit"}</dd>
                </div>
                <div>
                  <dt>{"Pulse"}</dt>
                  <dd>{"86 BPM"}</dd>
                </div>
                <div>
                  <dt>{"Voice"}</dt>
                  <dd>{"Sine · ambient pulses"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Hear where the sharper attack lands."}</h3>
              <p>
                {
                  "Find Last Platform and press play. Its eight-step phrase climbs to the octave before turning back. Compare the leading edge of the sawtooth sound with a softer track."
                }
              </p>
              <p className="handoff">
                <strong>{"For the label"}</strong>
                {
                  "A curator can explain a programming choice using the actual preview. The release catalogue supplies context for a second listen."
                }
              </p>
              <ContentLink
                href="/side-b/experience/#last-platform"
                className="practice-launch"
              >
                {"Find the Last Platform preview"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Listening cue"}</figcaption>
              <span className="proof-name">{"Last Platform"}</span>
              <div className="case-art notes" aria-hidden="true">
                <i style={{ "--level": "18%" } as CSSProperties}></i>
                <i style={{ "--level": "36%" } as CSSProperties}></i>
                <i style={{ "--level": "60%" } as CSSProperties}></i>
                <i style={{ "--level": "78%" } as CSSProperties}></i>
                <i style={{ "--level": "90%" } as CSSProperties}></i>
                <i style={{ "--level": "60%" } as CSSProperties}></i>
                <i style={{ "--level": "36%" } as CSSProperties}></i>
                <i style={{ "--level": "48%" } as CSSProperties}></i>
              </div>
              <dl>
                <div>
                  <dt>{"Artist"}</dt>
                  <dd>{"Night Transfer"}</dd>
                </div>
                <div>
                  <dt>{"Pulse"}</dt>
                  <dd>{"122 BPM"}</dd>
                </div>
                <div>
                  <dt>{"Voice"}</dt>
                  <dd>{"Sawtooth · midnight electro"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section
        className="hu-feature"
        style={{ "--hu-bg": "#eea67c", "--hu-fg": "#382423" } as CSSProperties}
        aria-labelledby="home-feature"
      >
        <div>
          <h2 id="home-feature">{"Programming a small room"}</h2>
          <p>
            {
              "For a Detroit-style listening brief, start with the broken beat of Signal Drift, move into Last Platform and finish with the breathing room of Leaf Pattern. Reverse the first and last choices for a quieter opening. The same three records give the evening a different shape."
            }
          </p>
          <ContentLink href="/side-b/listening-sessions/" className="hu-link">
            {"Explore the listening sessions"}
          </ContentLink>
        </div>
        <div>
          <h3>{"What to keep in your listening log"}</h3>
          <ol>
            <li>{"Pick one phrase you could recognise on a second play."}</li>
            <li>{"Write down where you would bring the next record in."}</li>
            <li>
              {"Change the sequence and compare the opening and closing moods."}
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
