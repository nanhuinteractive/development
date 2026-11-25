import "./home.css";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="home-feature kc-classes">
        <h2>{"Pick your workbench"}</h2>
        <p>
          {
            "The programme is organised around what you want to do with the clay. Each session link opens the corresponding class in the booking planner."
          }
        </p>
        <div className="columns">
          <article>
            <span className="label">{"2 hours · 4 seats"}</span>
            <h3>{"Wheel Basics"}</h3>
            <p>
              {
                "Centre a ball of clay, open the middle and pull the wall of a breakfast bowl. Compare the rim with the foot to see where the weight of the vessel sits."
              }
            </p>
            <strong>{"€85 per seat"}</strong>
            <ContentLink href="/kiln-club/experience/?class=wheel#book">
              {"Choose the wheel"}
            </ContentLink>
          </article>
          <article>
            <span className="label">{"90 minutes · 6 seats"}</span>
            <h3>{"Pinch & Coil"}</h3>
            <p>
              {
                "Pinch a base and build upwards with rolled coils. Leave one join visible and smooth its neighbour to decide which surface belongs on the finished vessel."
              }
            </p>
            <strong>{"€65 per seat"}</strong>
            <ContentLink href="/kiln-club/experience/?class=pinch#book">
              {"Choose hand-building"}
            </ContentLink>
          </article>
          <article>
            <span className="label">{"75 minutes · 8 seats"}</span>
            <h3>{"Glaze Lab"}</h3>
            <p>
              {
                "Brush or dip a bisque-fired form, then label the tile. After firing, the ridge and the groove show how differently the same glaze can gather."
              }
            </p>
            <strong>{"€50 per seat"}</strong>
            <ContentLink href="/kiln-club/experience/?class=glaze#book">
              {"Choose the glaze bench"}
            </ContentLink>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="kiln-club"
        data-paper="ticket"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Match the group to the right workbench."}
            </h2>
          </div>
          <p>
            {
              "A visitor choosing a ceramics class needs to know what they will make, how long they will be there and what the whole group will pay. The booking desk puts those decisions in the order a visitor makes them."
            }
          </p>
        </div>
        <ExampleTabs labels={["Two at the wheel", "Four at the glaze bench"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Book a shared morning at the wheel."}</h3>
              <p>
                {
                  "Two first-time makers want to form a breakfast bowl. Start with two wheel seats, compare the Saturday sessions and check the group estimate before confirming a demo reservation."
                }
              </p>
              <p className="handoff">
                <strong>{"For the studio"}</strong>
                {
                  "The confirmation brings the class, local session time, seat count and group price into one readable line."
                }
              </p>
              <ContentLink
                href="/kiln-club/experience/?class=wheel&seats=2#book"
                className="practice-launch"
              >
                {"Try the two-seat booking"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Session estimate"}</figcaption>
              <span className="proof-name">{"Wheel Basics"}</span>
              <div className="case-art seats" aria-hidden="true">
                <i></i>
                <i></i>
              </div>
              <dl>
                <div>
                  <dt>{"Bench time"}</dt>
                  <dd>{"2 hours"}</dd>
                </div>
                <div>
                  <dt>{"Seats"}</dt>
                  <dd>{"2 × €85"}</dd>
                </div>
                <div>
                  <dt>{"Group total"}</dt>
                  <dd>{"€170"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Plan a shorter session for four."}</h3>
              <p>
                {
                  "A group has a Wednesday afternoon and wants to work on surface colour. Open four glaze seats and compare the two session times. Changing the group size revises the total."
                }
              </p>
              <p className="handoff">
                <strong>{"For the organiser"}</strong>
                {
                  "One person can check the cost for everyone. The maker’s worksheet gives the group somewhere to record colour tests afterwards."
                }
              </p>
              <ContentLink
                href="/kiln-club/experience/?class=glaze&seats=4#book"
                className="practice-launch"
              >
                {"Try the four-seat booking"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Session estimate"}</figcaption>
              <span className="proof-name">{"Glaze Lab"}</span>
              <div className="case-art seats" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
                <i></i>
              </div>
              <dl>
                <div>
                  <dt>{"Bench time"}</dt>
                  <dd>{"75 minutes"}</dd>
                </div>
                <div>
                  <dt>{"Seats"}</dt>
                  <dd>{"4 × €50"}</dd>
                </div>
                <div>
                  <dt>{"Group total"}</dt>
                  <dd>{"€200"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-feature kc-journal sheet">
        <div className="split">
          <div>
            <span className="label">{"Studio journal · Form study"}</span>
            <h2>{"The travelling breakfast bowl"}</h2>
          </div>
          <div>
            <p>
              {
                "A compact Copenhagen kitchen calls for bowls that nest neatly on a shelf. A Portland breakfast counter calls for a wider opening that shows the contents. Begin both studies with the same amount of clay and change just the profile."
              }
            </p>
            <p>
              {
                "Consider the bowl from the side, from above and in the hand. A subtle shift at the shoulder changes how easily the next bowl sits inside it."
              }
            </p>
            <ContentLink href="/kiln-club/studio-journal/">
              {"Follow the bowl from sketch to sample"}
            </ContentLink>
          </div>
        </div>
      </section>
      <section className="home-feature kc-prep">
        <div className="split">
          <div>
            <h2>{"Bring an idea to the table"}</h2>
            <p>
              {
                "A first session works best with an object you can describe in a sentence. Think about where the hand will meet it, which part will catch the light, and what you would like to try a second time."
              }
            </p>
          </div>
          <div>
            <h3>{"A note for your maker’s sheet"}</h3>
            <p>
              {
                "Sketch the rim in words. Decide whether the wall should rise straight or open outwards, then choose a broad or narrow foot. Keep a space on your worksheet for the part that surprised you at the bench."
              }
            </p>
            <ContentLink href="/kiln-club/fieldbook/">
              {"Start a maker’s worksheet"}
            </ContentLink>
          </div>
        </div>
      </section>
    </>
  );
}
