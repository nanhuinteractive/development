import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Resident finder"}</h1>
          <p>
            {
              "Compare pet profiles, shortlist a match and plan a sample meet-and-greet."
            }
          </p>
        </section>
        <div className="frame">
          <section id="adopt">
            <div className="title">
              <h2>{"Meet the residents"}</h2>
              <p>
                {
                  "Start with the rhythm of your home. Open a care note to learn what helps each resident settle in."
                }
              </p>
            </div>
            <div className="filters">
              <label>
                {"Species"}
                <select id="species">
                  <option value="">{"All animals"}</option>
                  <option>{"Dog"}</option>
                  <option>{"Cat"}</option>
                </select>
              </label>
              <label>
                {"Daily rhythm"}
                <select id="rhythm">
                  <option value="">{"Any rhythm"}</option>
                  <option>{"Quiet"}</option>
                  <option>{"Balanced"}</option>
                  <option>{"Active"}</option>
                </select>
              </label>
              <label>
                <input id="only" type="checkbox" />
                {" Shortlist only"}
              </label>
              <button className="smallbtn" id="clear">
                {"Clear filters"}
              </button>
            </div>
            <p
              className="result"
              id="count"
              aria-live="polite"
              data-motion-result=""
            ></p>
            <div id="grid" className="grid"></div>
          </section>
          <section className="planner" id="visit">
            <div>
              <span className="eyebrow">{"First introductions"}</span>
              <h2>{"Plan a hello."}</h2>
              <p>
                {
                  "Save a resident to your shortlist, then choose a sample visit window. The team’s fictional schedule allows thirty minutes for each introduction."
                }
              </p>
              <p className="result" id="saved" data-motion-result=""></p>
            </div>
            <div>
              <label>
                {"Shortlisted resident"}
                <select id="pet"></select>
                <img id="visit-portrait" className="resident-photo" style={{maxWidth:200}} alt="" hidden/>
              </label>
              <label>
                {"Sample visit window"}
                <select id="slot">
                  <option>{"Tuesday · 11:00"}</option>
                  <option>{"Thursday · 15:00"}</option>
                  <option>{"Saturday · 10:30"}</option>
                </select>
              </label>
              <button className="btn" id="plan">
                {"Create demo visit plan"}
              </button>
              <p
                id="confirmation"
                aria-live="polite"
                className="result"
                data-motion-result=""
              ></p>
            </div>
          </section>
          <section>
            <div className="title">
              <h2>{"Your first visit"}</h2>
            </div>
            <div className="notes">
              <article>
                <h3>{"Tell us your routine"}</h3>
                <p>
                  {
                    "Bring a quick outline of a usual weekday, including busy periods and who else shares your home. It gives the introduction a practical starting point."
                  }
                </p>
              </article>
              <article>
                <h3>{"Let them set the pace"}</h3>
                <p>
                  {
                    "Observe what a resident chooses to do in the meeting room. Some want to play straight away, while others prefer a little quiet company."
                  }
                </p>
              </article>
              <article>
                <h3>{"Ask for their story"}</h3>
                <p>
                  {
                    "Use the resident’s care note to ask about favourite games, settling-in rituals and the kind of company they seek."
                  }
                </p>
              </article>
            </div>
          </section>
        </div>
        <section
          className="project-guide"
          style={
            {
              "--guide-bg": "#eceddb",
              "--guide-fg": "#304533",
            } as CSSProperties
          }
          aria-labelledby="guide-heading"
        >
          <div className="guide-head">
            <h2 id="guide-heading">{"A match for your routine"}</h2>
            <p>
              {
                "A good first visit begins with an ordinary day: when the home wakes up, how noisy it gets, and how much time there is for company. Explore three starting points and read the individual care notes."
              }
            </p>
          </div>
          <div className="guide-grid">
            <article className="guide-item">
              <span className="guide-meta">{"Quiet rhythm"}</span>
              <h3>{"A quieter home"}</h3>
              <p>
                {
                  "Picture the part of the day when everyone settles. A resident like Fig may prefer a sheltered spot nearby and the freedom to approach at their own pace. Read the resident’s habits before planning a visit."
                }
              </p>
              <ContentLink
                href="/pawprint-house/experience/?guide=0#adopt"
                className="guide-use"
              >
                {"Meet quiet residents"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Balanced rhythm"}</span>
              <h3>{"Company through the day"}</h3>
              <p>
                {
                  "A balanced routine can include a walk, quiet company and time apart. Maple’s steady morning walk and predictable evening make her profile a useful starting point for this conversation."
                }
              </p>
              <ContentLink
                href="/pawprint-house/experience/?guide=1#adopt"
                className="guide-use"
              >
                {"Meet balanced residents"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Active rhythm"}</span>
              <h3>{"An active household"}</h3>
              <p>
                {
                  "Consider where play and downtime fit on a busy weekday. An energetic resident like Pip may love a favourite toy; use a first meeting to ask what helps them settle afterwards."
                }
              </p>
              <ContentLink
                href="/pawprint-house/experience/?guide=2#adopt"
                className="guide-use"
              >
                {"Meet active residents"}
              </ContentLink>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
