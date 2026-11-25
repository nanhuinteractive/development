import "./home.css";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="vh-primary">
        <div className="vh-head">
          <div>
            <small>{"Dublin · December 2026"}</small>
            <h2>{"This winter on stage"}</h2>
          </div>
          <p>
            {
              "One company, three productions and six performances. Take a closer look at the stories before choosing a Friday evening or Saturday matinee."
            }
          </p>
        </div>
        <div className="vh-grid">
          <article>
            <small>{"4–5 December · Chamber mystery"}</small>
            <h3>{"The Last Lantern"}</h3>
            <p>
              {
                "The harbour beacon is failing. A keeper and a stranger reconstruct a missing ferry’s last crossing with a single lamp. Mira Vale’s mystery runs 85 minutes straight through."
              }
            </p>
            <ContentLink
              href="/velvet-seat/experience/?show=0#tickets"
              className="vh-link"
            >
              {"Choose a Lantern performance"}
            </ContentLink>
          </article>
          <article>
            <small>{"11–12 December · Family comedy"}</small>
            <h3>{"The Orchard Clock"}</h3>
            <p>
              {
                "Three siblings meet to divide an orchard and find their grandfather’s clock running backwards. Arin Field’s two-act comedy runs 105 minutes, including a 15-minute interval."
              }
            </p>
            <ContentLink
              href="/velvet-seat/experience/?show=1#tickets"
              className="vh-link"
            >
              {"Choose an Orchard performance"}
            </ContentLink>
          </article>
          <article>
            <small>{"18–19 December · Solo performance"}</small>
            <h3>{"Letters to the Ceiling"}</h3>
            <p>
              {
                "An apprentice discovers unsent letters under a theatre roof. Isha Wren switches between six neighbours through live sound and brushwork in a 65-minute performance."
              }
            </p>
            <ContentLink
              href="/velvet-seat/experience/?show=2#tickets"
              className="vh-link"
            >
              {"Choose a Letters performance"}
            </ContentLink>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="velvet-seat"
        data-paper="ticket"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Let the audience choose where the evening happens."}
            </h2>
          </div>
          <p>
            {
              "Seating is part of the decision in a twenty-four-seat theatre. Visitors can compare the view, check performance times and see the total for their party before reviewing a sample booking."
            }
          </p>
        </div>
        <ExampleTabs labels={["Close to the stage", "A wider view"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Compare two front-stalls seats."}</h3>
              <p>
                {
                  "For The Last Lantern, start with the 85-minute running time. Open the seating plan and choose two available places in rows A or B. Review the row letters, performance and total together."
                }
              </p>
              <p className="handoff">
                <strong>{"At the box office"}</strong>
                {
                  "The review gives the visitor a chance to catch a wrong row or date before confirming a demo booking."
                }
              </p>
              <ContentLink
                href="/velvet-seat/experience/?show=0#tickets"
                className="practice-launch"
              >
                {"Explore Lantern performances"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Example ticket review"}</figcaption>
              <span className="proof-name">{"The Last Lantern"}</span>
              <div className="case-art tiers" aria-hidden="true">
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
              <dl>
                <div>
                  <dt>{"View"}</dt>
                  <dd>{"Front stalls · rows A–B"}</dd>
                </div>
                <div>
                  <dt>{"Party"}</dt>
                  <dd>{"2 seats × €38"}</dd>
                </div>
                <div>
                  <dt>{"Ticket total"}</dt>
                  <dd>{"€76"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Price a group in the rear stalls."}</h3>
              <p>
                {
                  "For The Orchard Clock, three rear seats cost €78. Check the map for a run of three together in rows C or D before opening the review."
                }
              </p>
              <p className="handoff">
                <strong>{"For the organiser"}</strong>
                {
                  "The full-stage view and party cost are both clear. The 105-minute running time includes the interval, which helps the group plan the trip home."
                }
              </p>
              <ContentLink
                href="/velvet-seat/experience/?show=1#tickets"
                className="practice-launch"
              >
                {"Explore Orchard performances"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Example ticket review"}</figcaption>
              <span className="proof-name">{"The Orchard Clock"}</span>
              <div className="case-art tiers" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
                <i className="tier"></i>
              </div>
              <dl>
                <div>
                  <dt>{"View"}</dt>
                  <dd>{"Rear stalls · rows C–D"}</dd>
                </div>
                <div>
                  <dt>{"Party"}</dt>
                  <dd>{"3 seats × €26"}</dd>
                </div>
                <div>
                  <dt>{"Ticket total"}</dt>
                  <dd>{"€78"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="vh-feature">
        <div>
          <small>{"The house"}</small>
          <h2>{"Four rows, two perspectives"}</h2>
          <p>
            {
              "A pair of seats changes the way a scene reads. Choose your view on the house map and review the price and start time together."
            }
          </p>
          <ContentLink href="/velvet-seat/visit/" className="vh-link">
            {"Read the visitor guide"}
          </ContentLink>
        </div>
        <ul>
          <li>
            <span>{"A–B"}</span>
            <div>
              <h3>{"Close to the action"}</h3>
              <p>
                {
                  "Front stalls are €38 per seat. Choose these rows to follow a shift of expression or a detail on the sign painter’s brush."
                }
              </p>
            </div>
          </li>
          <li>
            <span>{"C–D"}</span>
            <div>
              <h3>{"Take in the full stage"}</h3>
              <p>
                {
                  "Rear stalls are €26 per seat. The wider view makes the shifting group scenes in The Orchard Clock easier to follow."
                }
              </p>
            </div>
          </li>
          <li>
            <span>{"Doors"}</span>
            <div>
              <h3>{"Leave time for the foyer"}</h3>
              <p>
                {
                  "Doors open 30 minutes before curtain. Friday performances start at 19:00 and Saturday matinees at 15:00, Dublin time."
                }
              </p>
            </div>
          </li>
        </ul>
      </section>
    </>
  );
}
