import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="home-feature">
        <header>
          <h2>{"First words in context"}</h2>
          <p>
            {
              "Read the prompt, say the line aloud, then reveal its meaning. In the lesson studio, the next two exchanges take the scene from the first request to a polite close."
            }
          </p>
        </header>
        <div className="home-cards">
          <article
            className="home-card script"
            style={{ "--sheet": "#f2dcc3" } as CSSProperties}
          >
            <small>{"Spanish · Café"}</small>
            <h3>{"At the counter"}</h3>
            <p>{"The barista turns to take your order."}</p>
            <p className="utterance" lang="es">
              {"Un café, por favor."}
            </p>
            <details>
              <summary>{"Reveal the meaning"}</summary>
              <p>
                {
                  "One coffee, please. Follow it with “¿Cuánto cuesta?” when you need to ask the price."
                }
              </p>
            </details>
          </article>
          <article
            className="home-card script"
            style={{ "--sheet": "#dae5e5" } as CSSProperties}
          >
            <small>{"French · Station"}</small>
            <h3>{"At the ticket window"}</h3>
            <p>{"You want to travel one way today."}</p>
            <p className="utterance" lang="fr">
              {"Un aller simple, s’il vous plaît."}
            </p>
            <details>
              <summary>{"Reveal the meaning"}</summary>
              <p>
                {
                  "A one-way ticket, please. To ask where platform three is, use “Où est le quai trois ?”"
                }
              </p>
            </details>
          </article>
          <article
            className="home-card script"
            style={{ "--sheet": "#e5e6c6" } as CSSProperties}
          >
            <small>{"Italian · Market"}</small>
            <h3>{"Beside the fruit stall"}</h3>
            <p>{"The vendor asks what you would like."}</p>
            <p className="utterance" lang="it">
              {"Due mele, per favore."}
            </p>
            <details>
              <summary>{"Reveal the meaning"}</summary>
              <p>
                {
                  "Two apples, please. Practise changing the quantity before using the closing phrase “Arrivederci.”"
                }
              </p>
            </details>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="lexicon-lab"
        data-paper="proof"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {
                "Let a learner experience the teaching before choosing a course."
              }
            </h2>
          </div>
          <p>
            {
              "Short exchanges give a prospective student a sense of the lesson’s pace. They can try the questions, read the feedback and decide how often that kind of practice fits into their week."
            }
          </p>
        </div>
        <ExampleTabs labels={["French station", "Italian market"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Rehearse a day trip at the station."}</h3>
              <p>
                {
                  "Enter the French lesson and choose how to request a one-way ticket. Check the explanation after each decision. If the platform question trips you up, use it as the opening line for a second attempt."
                }
              </p>
              <p className="handoff">
                <strong>{"For the learner"}</strong>
                {
                  "Feedback identifies the part of the exchange that needs another pass. A saved 15-minute plan on two days sets aside half an hour a week."
                }
              </p>
              <ContentLink
                href="/lexicon-lab/experience/?example=station#practice"
                className="practice-launch"
              >
                {"Start the station lesson"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Conversation card"}</figcaption>
              <span className="proof-name">{"Au guichet"}</span>
              <dl>
                <div>
                  <dt>{"Setting"}</dt>
                  <dd>{"French · A1"}</dd>
                </div>
                <div>
                  <dt>{"Sequence"}</dt>
                  <dd>{"Ticket, platform, thanks"}</dd>
                </div>
                <div>
                  <dt>{"Suggested rhythm"}</dt>
                  <dd>{"2 × 15 min a week"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Practise asking for a quantity."}</h3>
              <p>
                {
                  "In the market lesson, distinguish the name of a fruit from the quantity you want. Complete the exchange, then use the rehearsal page to write a version you could say from memory."
                }
              </p>
              <p className="handoff">
                <strong>{"For the school"}</strong>
                {
                  "A prospective student gets to try the format and see how correction works before deciding on a practice schedule."
                }
              </p>
              <ContentLink
                href="/lexicon-lab/experience/?example=market#practice"
                className="practice-launch"
              >
                {"Start the market lesson"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Conversation card"}</figcaption>
              <span className="proof-name">{"Al mercato"}</span>
              <dl>
                <div>
                  <dt>{"Setting"}</dt>
                  <dd>{"Italian · A1"}</dd>
                </div>
                <div>
                  <dt>{"Sequence"}</dt>
                  <dd>{"Fruit, quantity, farewell"}</dd>
                </div>
                <div>
                  <dt>{"Suggested rhythm"}</dt>
                  <dd>{"3 × 10 min a week"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-notes">
        <div>
          <h2>{"Take it off the page"}</h2>
          <p>
            {
              "Pick one scene and rehearse it in a short session. Choose your minutes and practice days in the planner so the next session starts with a familiar exchange."
            }
          </p>
          <ContentLink href="/lexicon-lab/experience/#study">
            {"Set a weekly study plan"}
          </ContentLink>
        </div>
        <div>
          <details open>
            <summary>{"Read, cover, recall"}</summary>
            <p>
              {
                "Read one exchange in the phrasebook and cover the translation. Ask the question aloud as though the person at the counter were waiting."
              }
            </p>
          </details>
          <details>
            <summary>{"Change one detail"}</summary>
            <p>
              {
                "Try another quantity, destination or drink. Keep the greeting and the polite close steady while you change the middle of the exchange."
              }
            </p>
          </details>
          <details>
            <summary>{"Check the second attempt"}</summary>
            <p>
              {
                "Use the conversation rehearsal sheet to keep your first wording. After the lesson, write a second version and underline the part you can now say from memory."
              }
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
