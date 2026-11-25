import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="hu-library hu-film" aria-labelledby="home-library">
        <header>
          <h2 id="home-library">{"Across the weekend"}</h2>
          <p>
            {
              "The six screenings run on festival local time. These three entry points move from an isolated booth to an open river and, finally, a city made of cut paper."
            }
          </p>
        </header>
        <div className="hu-cards">
          <article>
            <div className="hu-art" aria-hidden="true">
              {"SAT"}
            </div>
            <small>{"Saturday · 17:00 · 83 min"}</small>
            <h3>{"After the Tollbooth"}</h3>
            <p>
              {
                "A night-shift attendant follows the only driver to pass her booth in twelve hours. The repetitive business of a working night sets up the moment the routine breaks."
              }
            </p>
          </article>
          <article>
            <div className="hu-art" aria-hidden="true">
              {"SUN"}
            </div>
            <small>{"Sunday · 16:00 · 74 min"}</small>
            <h3>{"A Map of Water"}</h3>
            <p>
              {
                "A retired ferry pilot traces former crossings on a river that keeps changing course. Look for the landmarks that hold each memory in place."
              }
            </p>
          </article>
          <article>
            <div className="hu-art" aria-hidden="true">
              {"SUN"}
            </div>
            <small>{"Sunday · 20:00 · 66 min"}</small>
            <h3>{"Paper Moons"}</h3>
            <p>
              {
                "A hand-cut city folds around a child searching for the moon. Follow the folds, shadows and changing street shapes as closely as the story."
              }
            </p>
          </article>
        </div>
        <ContentLink
          href="/night-frame/experience/#programme"
          className="hu-link"
        >
          {"See all six screenings"}
        </ContentLink>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="night-frame"
        data-paper="ticket"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Make a personal programme from a festival weekend."}
            </h2>
          </div>
          <p>
            {
              "A festival serves people with different arrival times. Pairing start times with runtimes lets visitors judge a double bill, save the screenings on their device and return to their own shortlist."
            }
          </p>
        </div>
        <ExampleTabs labels={["Saturday double bill", "Sunday late arrival"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Finish two films by 20:11."}</h3>
              <p>
                {
                  "Begin with After the Tollbooth at 17:00. Its 83 minutes leave 37 minutes before The Glass Choir. Open Saturday’s programme and save both films to check the pairing."
                }
              </p>
              <p className="handoff">
                <strong>{"For the programmer"}</strong>
                {
                  "The early drama can introduce a visitor to a documentary they might pass over when browsing by genre alone."
                }
              </p>
              <ContentLink
                href="/night-frame/experience/?day=Sat#programme"
                className="practice-launch"
              >
                {"Open Saturday’s programme"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Sample running order"}</figcaption>
              <span className="proof-name">{"Saturday evening"}</span>
              <dl>
                <div>
                  <dt>{"17:00 · Drama"}</dt>
                  <dd>{"After the Tollbooth"}</dd>
                </div>
                <div>
                  <dt>{"19:00 · Documentary"}</dt>
                  <dd>{"The Glass Choir"}</dd>
                </div>
                <div>
                  <dt>{"Last frame"}</dt>
                  <dd>{"20:11"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Arrive at six and stay for the animation."}</h3>
              <p>
                {
                  "Violet Hour ends at 19:28, leaving 32 minutes before Paper Moons. Save one or both from the Sunday list. The screening diary can hold a note about how each film treats its setting."
                }
              </p>
              <p className="handoff">
                <strong>{"For the visitor"}</strong>
                {
                  "Someone arriving late can see a complete evening at a glance and recover their choices from the shortlist during a return visit."
                }
              </p>
              <ContentLink
                href="/night-frame/experience/?day=Sun#programme"
                className="practice-launch"
              >
                {"Open Sunday’s programme"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Sample running order"}</figcaption>
              <span className="proof-name">{"Sunday evening"}</span>
              <dl>
                <div>
                  <dt>{"18:00 · Drama"}</dt>
                  <dd>{"Violet Hour"}</dd>
                </div>
                <div>
                  <dt>{"20:00 · Animation"}</dt>
                  <dd>{"Paper Moons"}</dd>
                </div>
                <div>
                  <dt>{"Last frame"}</dt>
                  <dd>{"21:06"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section
        className="hu-feature"
        style={{ "--hu-bg": "#3c2a3a", "--hu-fg": "#fff0ca" } as CSSProperties}
        aria-labelledby="home-feature"
      >
        <div>
          <h2 id="home-feature">{"A double bill about waiting"}</h2>
          <p>
            {
              "Pair After the Tollbooth with Violet Hour. One film takes place around a booth, the other around a flower stall. Watch what each person does with their hands as the work comes to an end. Compare the last ordinary gesture you remember from each film."
            }
          </p>
          <ContentLink
            href="/night-frame/curators-notebook/"
            className="hu-link"
          >
            {"Read the curatorial pairings"}
          </ContentLink>
        </div>
        <div>
          <h3>{"Before you take your seat"}</h3>
          <ol>
            <li>
              {"Check the screening day and local start time in the programme."}
            </li>
            <li>{"Save the titles you want to see to your shortlist."}</li>
            <li>
              {
                "Open the screening diary afterwards and begin with one image or sound."
              }
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
