import "./home.css";
import type { CSSProperties } from "react";
import Image from "next/image";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section
        className="home-catalogue portraits"
        style={{ "--home-wash": "#eddbb9" } as CSSProperties}
        aria-labelledby="home-picks"
      >
        <div className="home-intro">
          <h2 id="home-picks">{"A few familiar faces"}</h2>
          <p>
            {
              "These three residents share the house with Saffron, Otis and Clover. Each profile opens a selection of companions with a similar daily rhythm."
            }
          </p>
        </div>
        <div className="home-cards">
          <article className="home-unit">
            <small>{"Dog · 4 years · Balanced"}</small>
            <Image className="resident-photo" src="/work/pawprint-house/maple.webp" width={512} height={340} alt="Maple"/><h3>{"Maple"}</h3>
            <p>
              {
                "Maple carries a rope from room to room and welcomes familiar people with a slow, full-body wag. Her day starts with a steady walk and winds down with a predictable evening."
              }
            </p>
            <div className="home-end">
              <small>{"Apricot mixed breed"}</small>
              <ContentLink href="/pawprint-house/experience/?rhythm=Balanced#adopt">
                {"Meet balanced residents"}
              </ContentLink>
            </div>
          </article>
          <article className="home-unit">
            <small>{"Cat · 6 years · Quiet"}</small>
            <Image className="resident-photo" src="/work/pawprint-house/fig.webp" width={512} height={340} alt="Fig"/><h3>{"Fig"}</h3>
            <p>
              {
                "A smoke-grey window watcher, Fig will settle beside an open book once the room is still. A sheltered nook leaves him free to decide when to join the company."
              }
            </p>
            <div className="home-end">
              <small>{"Smoke-grey shorthair"}</small>
              <ContentLink href="/pawprint-house/experience/?rhythm=Quiet#adopt">
                {"Meet quiet residents"}
              </ContentLink>
            </div>
          </article>
          <article className="home-unit">
            <small>{"Dog · 2 years · Active"}</small>
            <Image className="resident-photo" src="/work/pawprint-house/pip.webp" width={512} height={340} alt="Pip"/><h3>{"Pip"}</h3>
            <p>
              {
                "A tennis ball is a treasure worth showing you. Pip enjoys short playful sessions and sniffing games, followed by time for the busy day to settle."
              }
            </p>
            <div className="home-end">
              <small>{"Black-and-tan mixed breed"}</small>
              <ContentLink href="/pawprint-house/experience/?rhythm=Active#adopt">
                {"Meet active residents"}
              </ContentLink>
            </div>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="pawprint-house"
        data-paper="folio"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Start a shelter visit with a question about daily life."}
            </h2>
          </div>
          <p>
            {
              "A photograph can spark interest but tells a family little about an ordinary Tuesday. The finder pairs a household rhythm with individual care notes, a shortlist and a sample plan for a first meeting."
            }
          </p>
        </div>
        <ExampleTabs labels={["A quiet reading room", "A walking household"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Meet Fig on her own terms."}</h3>
              <p>
                {
                  "Filter for quiet residents, open Fig’s care note and look for the sheltered nook she seeks out. Shortlist her and choose a demo visit window. Bring a question about how she approaches a new person."
                }
              </p>
              <p className="handoff">
                <strong>{"For the shelter team"}</strong>
                {
                  "Talking about hiding places and company gives the team a clearer picture of the home than a request based on coat colour alone."
                }
              </p>
              <ContentLink
                href="/pawprint-house/experience/?rhythm=Quiet#adopt"
                className="practice-launch"
              >
                {"Meet the quiet residents"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"First meeting brief"}</figcaption>
              <span className="proof-name">{"Fig"}</span>
              <dl>
                <div>
                  <dt>{"Resident"}</dt>
                  <dd>{"Cat · 6 years"}</dd>
                </div>
                <div>
                  <dt>{"Daily rhythm"}</dt>
                  <dd>{"Quiet"}</dd>
                </div>
                <div>
                  <dt>{"Ask about"}</dt>
                  <dd>{"Choosing when to approach"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Test a routine against Maple’s profile."}</h3>
              <p>
                {
                  "Choose balanced residents and read Maple’s note about steady walks and predictable evenings. Put her on the shortlist and plan a sample introduction around the household’s usual weekday."
                }
              </p>
              <p className="handoff">
                <strong>{"For the family"}</strong>
                {
                  "Meeting notes give everyone one place to record a question before the visit and an observation afterwards."
                }
              </p>
              <ContentLink
                href="/pawprint-house/experience/?rhythm=Balanced#adopt"
                className="practice-launch"
              >
                {"Meet the balanced residents"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"First meeting brief"}</figcaption>
              <span className="proof-name">{"Maple"}</span>
              <dl>
                <div>
                  <dt>{"Resident"}</dt>
                  <dd>{"Dog · 4 years"}</dd>
                </div>
                <div>
                  <dt>{"Daily rhythm"}</dt>
                  <dd>{"Balanced"}</dd>
                </div>
                <div>
                  <dt>{"Ask about"}</dt>
                  <dd>{"Settling after an evening walk"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-feature" aria-labelledby="home-feature-title">
        <div>
          <small>{"The first visit"}</small>
          <h2 id="home-feature-title">{"Start with an ordinary Tuesday"}</h2>
        </div>
        <div>
          <p>
            {
              "Picture who is home before breakfast, how busy the afternoon gets and what the house sounds like in the evening. Those small details give a first conversation more substance than a list of favourite colours or breeds."
            }
          </p>
          <p>
            {
              "Shortlist a resident, choose a sample visit window and bring one specific question from the profile. The visit companion helps you separate what you noticed from what you still want to learn."
            }
          </p>
          <ContentLink href="/pawprint-house/visit-companion/">
            {"Prepare a first meeting"}
          </ContentLink>
        </div>
      </section>
    </>
  );
}
