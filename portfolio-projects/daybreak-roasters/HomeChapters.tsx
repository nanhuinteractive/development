import "./home.css";
import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section
        className="home-catalogue roast"
        style={{ "--home-wash": "#efc78e" } as CSSProperties}
        aria-labelledby="home-picks"
      >
        <div className="home-intro">
          <h2 id="home-picks">{"Three cups from the shelf"}</h2>
          <p>
            {
              "Start with a flavour you recognise. Each of these coffees leads to a different roast flight, where a second bag gives you something to compare it with."
            }
          </p>
        </div>
        <div className="home-cards">
          <article className="home-unit">
            <small>{"Light roast · Ethiopia"}</small>
            <h3>{"Cloud Orchard"}</h3>
            <p>
              {
                "Pear, jasmine and lemon sit at the delicate end of the shelf. Compare this washed Yirgacheffe with the mandarin sweetness of Citrus Grove while both cups cool."
              }
            </p>
            <div className="home-end">
              <small>{"$19 per bag"}</small>
              <ContentLink href="/daybreak-roasters/experience/?roast=Light#beans">
                {"Light roast flight"}
              </ContentLink>
            </div>
          </article>
          <article className="home-unit">
            <small>{"Medium roast · Colombia"}</small>
            <h3>{"Riverstone"}</h3>
            <p>
              {
                "A washed Huila coffee with hazelnut, plum and caramel. Its rounded body makes a useful point of comparison with Lantern Blend, the shelf’s cocoa-led espresso option."
              }
            </p>
            <div className="home-end">
              <small>{"$17 per bag"}</small>
              <ContentLink href="/daybreak-roasters/experience/?roast=Medium#beans">
                {"Medium roast flight"}
              </ContentLink>
            </div>
          </article>
          <article className="home-unit">
            <small>{"Dark roast · Brazil"}</small>
            <h3>{"Night Train"}</h3>
            <p>
              {
                "Dark chocolate and walnut lead into a molasses finish. Try it alongside Harbor Window to taste the difference between a rounded sweetness and a drier, spiced finish."
              }
            </p>
            <div className="home-end">
              <small>{"$15 per bag"}</small>
              <ContentLink href="/daybreak-roasters/experience/?roast=Dark#beans">
                {"Dark roast flight"}
              </ContentLink>
            </div>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="daybreak-roasters"
        data-paper="ledger"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Make the cost of the next delivery clear."}
            </h2>
          </div>
          <p>
            {
              "A coffee subscription is easier to choose when a shopper can compare tasting notes, pick a grind for their equipment and see the price per delivery. The box builder puts the shipping threshold beside the bag count."
            }
          </p>
        </div>
        <ExampleTabs labels={["Home French press", "Studio espresso"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Quote two bags for the kitchen shelf."}</h3>
              <p>
                {
                  "Find Riverstone on the medium shelf and add two 250 g bags to an empty box. Choose coarse grind and four weeks. The summary separates the coffee from shipping."
                }
              </p>
              <p className="handoff">
                <strong>{"For the subscriber"}</strong>
                {
                  "They can compare a $39 recurring delivery with their usual coffee spend and change the grind before confirming the demo box."
                }
              </p>
              <ContentLink
                href="/daybreak-roasters/experience/?roast=Medium#beans"
                className="practice-launch"
              >
                {"Find Riverstone on the shelf"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Example delivery"}</figcaption>
              <span className="proof-name">{"Riverstone × 2"}</span>
              <dl>
                <div>
                  <dt>{"Coffee"}</dt>
                  <dd>{"$34 · 500 g"}</dd>
                </div>
                <div>
                  <dt>{"Shipping"}</dt>
                  <dd>{"$5"}</dd>
                </div>
                <div>
                  <dt>{"Every four weeks"}</dt>
                  <dd>{"$39"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Plan a shared shelf for the office."}</h3>
              <p>
                {
                  "Start with three bags of Night Train, espresso grind and a two-week interval. In an empty box the third bag takes shipping to zero. Remove one to see the threshold work in reverse."
                }
              </p>
              <p className="handoff">
                <strong>{"For the roaster"}</strong>
                {
                  "The buyer can test the difference between adding coffee and paying for delivery. Their box stays editable on the device for the next comparison."
                }
              </p>
              <ContentLink
                href="/daybreak-roasters/experience/?roast=Dark#beans"
                className="practice-launch"
              >
                {"Find Night Train on the shelf"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Example delivery"}</figcaption>
              <span className="proof-name">{"Night Train × 3"}</span>
              <dl>
                <div>
                  <dt>{"Coffee"}</dt>
                  <dd>{"$45 · 750 g"}</dd>
                </div>
                <div>
                  <dt>{"Shipping"}</dt>
                  <dd>{"Included"}</dd>
                </div>
                <div>
                  <dt>{"Every two weeks"}</dt>
                  <dd>{"$45"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-feature" aria-labelledby="home-feature-title">
        <div>
          <small>{"At the cupping table"}</small>
          <h2 id="home-feature-title">{"A two-bag starting box"}</h2>
        </div>
        <div>
          <p>
            {
              "Cloud Orchard and Riverstone make a useful first pairing. Both are washed coffees, but the first leans floral and citrusy while the second brings a deeper, nutty sweetness. Keep the brew method the same so the character of each cup comes through."
            }
          </p>
          <p>
            {
              "Choose the grind for your equipment, then set a delivery interval of two, four or six weeks. The box builder itemises the bags and shipping before you confirm a sample subscription."
            }
          </p>
          <ContentLink href="/daybreak-roasters/experience/#club">
            {"Assemble a coffee box"}
          </ContentLink>
        </div>
      </section>
    </>
  );
}
