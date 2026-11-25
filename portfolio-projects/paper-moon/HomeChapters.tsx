import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="vh-primary">
        <div className="vh-head">
          <div>
            <small>{"On the museum floor"}</small>
            <h2>{"Pick a question"}</h2>
          </div>
          <p>
            {
              "Each of these routes pairs two hands-on exhibits. Allow around 35 minutes at the tables, and add extra time for moving between stops or trying a new idea."
            }
          </p>
        </div>
        <div className="vh-grid">
          <article>
            <small>{"Space · 20 + 15 minutes"}</small>
            <h3>{"What changes an orbit?"}</h3>
            <p>
              {
                "Start at Orbit Table and send the same marble down two different paths. At Crater Kitchen, switch the size of the falling sphere and compare the shapes it leaves in the tray."
              }
            </p>
            <ContentLink
              href="/paper-moon/experience/?subject=Space#exhibits"
              className="vh-link"
            >
              {"Explore space exhibits"}
            </ContentLink>
          </article>
          <article>
            <small>{"Light · 25 + 10 minutes"}</small>
            <h3>{"Where does a shadow go?"}</h3>
            <p>
              {
                "At Rainbow Factory, bend a beam through a prism and steer it with mirrors. Carry the question to Shadow Theatre, where moving a paper puppet changes the outline on screen."
              }
            </p>
            <ContentLink
              href="/paper-moon/experience/?subject=Light#exhibits"
              className="vh-link"
            >
              {"Explore light exhibits"}
            </ContentLink>
          </article>
          <article>
            <small>{"Motion · 15 + 20 minutes"}</small>
            <h3>{"Can you follow a pattern?"}</h3>
            <p>
              {
                "Listen along the winding tubes at Echo Alcove. At Gear Garden, choose one cog and predict which way its neighbour will turn when you lift the paper flower."
              }
            </p>
            <ContentLink
              href="/paper-moon/experience/?subject=Motion#exhibits"
              className="vh-link"
            >
              {"Explore motion exhibits"}
            </ContentLink>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="paper-moon"
        data-paper="ticket"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Build a museum visit around the time available."}
            </h2>
          </div>
          <p>
            {
              "Families often arrive with a question and a fixed departure time. Exhibit durations help them decide where to linger. Teachers can use the same stops to organise a small investigation."
            }
          </p>
        </div>
        <ExampleTabs labels={["Follow the light", "A short school stop"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Leave room for a second experiment."}</h3>
              <p>
                {
                  "Set a one-hour visit and add Rainbow Factory and Shadow Theatre to an empty plan. The two stops use 35 minutes. Spend the remaining 25 on a second prism experiment."
                }
              </p>
              <p className="handoff">
                <strong>{"For the family"}</strong>
                {
                  "A parent can agree on two stops and leave time for another attempt. The discovery notebook holds the prediction and what changed."
                }
              </p>
              <ContentLink
                href="/paper-moon/experience/?subject=Light#exhibits"
                className="practice-launch"
              >
                {"Explore the light exhibits"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Sample visit plan"}</figcaption>
              <span className="proof-name">{"An hour with light"}</span>
              <div className="case-art timing" aria-hidden="true">
                <i
                  style={
                    { "--part": "25", "--pigment": "#8759a1" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "10", "--pigment": "#e3a16e" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "25", "--pigment": "#e2dfc9" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Rainbow Factory"}</dt>
                  <dd>{"25 min"}</dd>
                </div>
                <div>
                  <dt>{"Shadow Theatre"}</dt>
                  <dd>{"10 min"}</dd>
                </div>
                <div>
                  <dt>{"Time left"}</dt>
                  <dd>{"25 of 60 min"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"See what fits in half an hour."}</h3>
              <p>
                {
                  "Set a 30-minute budget and try Orbit Table and Crater Kitchen. Together they run five minutes over. Keep one experiment and leave time for the class to compare observations."
                }
              </p>
              <p className="handoff">
                <strong>{"For the teacher"}</strong>
                {
                  "The time check turns a list of attractive exhibits into a feasible lesson. Pupils can take one precise question back to the classroom."
                }
              </p>
              <ContentLink
                href="/paper-moon/experience/?subject=Space#exhibits"
                className="practice-launch"
              >
                {"Explore the space exhibits"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Sample visit plan"}</figcaption>
              <span className="proof-name">{"Half an hour in space"}</span>
              <div className="case-art timing" aria-hidden="true">
                <i
                  style={
                    { "--part": "20", "--pigment": "#5e6989" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "10", "--pigment": "#adbc7e" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "5", "--pigment": "#bd6552" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Orbit Table"}</dt>
                  <dd>{"20 min"}</dd>
                </div>
                <div>
                  <dt>{"Crater Kitchen"}</dt>
                  <dd>{"15 min"}</dd>
                </div>
                <div>
                  <dt>{"Against budget"}</dt>
                  <dd>{"35 min / 30 min"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="vh-feature">
        <div>
          <small>{"Group visits"}</small>
          <h2>{"An hour for a field trip"}</h2>
          <p>
            {
              "Give a Copenhagen class and a visiting Rotterdam group the same small challenge. A drawing or a gesture can make a prediction easy to share across languages."
            }
          </p>
          <ContentLink href="/paper-moon/school-studio/" className="vh-link">
            {"Open the school studio"}
          </ContentLink>
        </div>
        <ul>
          <li>
            <span>{"20 min"}</span>
            <div>
              <h3>{"Orbit Table"}</h3>
              <p>
                {
                  "Work in pairs. One visitor predicts a path and the other releases the marble. Swap roles on the second attempt."
                }
              </p>
            </div>
          </li>
          <li>
            <span>{"10 min"}</span>
            <div>
              <h3>{"Shadow Theatre"}</h3>
              <p>
                {
                  "Keep the lamp in place and move one puppet. Sketch its first and second shadows on the same page."
                }
              </p>
            </div>
          </li>
          <li>
            <span>{"20 min"}</span>
            <div>
              <h3>{"Gear Garden"}</h3>
              <p>
                {
                  "Test a chain of cogs, then change one wheel. With ten minutes left in the hour, compare the sketches and observations."
                }
              </p>
            </div>
          </li>
        </ul>
      </section>
    </>
  );
}
