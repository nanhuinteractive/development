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
            <small>{"Portland, Oregon · Sample local moves"}</small>
            <h2>{"Start with a household"}</h2>
          </div>
          <p>
            {
              "Both sample moves use a 12-mile local service radius and US-dollar pricing. Load a comparable household, or start the estimator with your own inventory."
            }
          </p>
        </div>
        <div className="vh-grid">
          <article>
            <small>{"Sellwood to Richmond · Studio"}</small>
            <h3>{"Fifteen pieces, one van"}</h3>
            <p>
              {
                "Twelve packed boxes, one armchair, a two-seat sofa and a bed frame. Item handling is $146 and the van and crew add $165, giving a $311 starting estimate."
              }
            </p>
            <ContentLink
              href="/room-to-room/experience/?load=studio#estimate"
              className="vh-link"
            >
              {"Load the studio inventory"}
            </ContentLink>
          </article>
          <article>
            <small>{"Alberta Arts to Rose City Park · Two bedrooms"}</small>
            <h3>{"A larger family move"}</h3>
            <p>
              {
                "Thirty cartons and six furniture or appliance pieces bring this load to 36 items. The starting estimate is $476. Switch packing on to see how the extra handling scales."
              }
            </p>
            <ContentLink
              href="/room-to-room/experience/?load=family#estimate"
              className="vh-link"
            >
              {"Load the household inventory"}
            </ContentLink>
          </article>
          <article>
            <small>{"Custom inventory · Your own list"}</small>
            <h3>{"A room at a time"}</h3>
            <p>
              {
                "Count cartons separately from large furniture. Boxes are $4 each to handle, an armchair is $18, and a two-seat sofa is $45. The estimator itemises handling and optional services."
              }
            </p>
            <ContentLink
              href="/room-to-room/experience/#estimate"
              className="vh-link"
            >
              {"Build a custom estimate"}
            </ContentLink>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="room-to-room"
        data-paper="ledger"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">{"Show what changes a moving quote."}</h2>
          </div>
          <p>
            {
              "Two households can travel the same distance and need very different amounts of handling. The estimator starts with an inventory, then shows packing and stair carry separately before the customer speaks to a dispatcher."
            }
          </p>
        </div>
        <ExampleTabs labels={["Studio flat", "Two-bedroom move"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Find the cost of one flight of stairs."}</h3>
              <p>
                {
                  "Start with 12 cartons, an armchair, a sofa and a bed frame. The estimate opens with no extras. Switch on stair carry to move the total from $311 to $346."
                }
              </p>
              <p className="handoff">
                <strong>{"At the dispatch desk"}</strong>
                {
                  "The coordinator can identify the access issue separately from the item count and ask which end of the move has stairs."
                }
              </p>
              <ContentLink
                href="/room-to-room/experience/?load=studio#estimate"
                className="practice-launch"
              >
                {"Open the studio estimate"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Local move estimate"}</figcaption>
              <span className="proof-name">{"Studio inventory"}</span>
              <div className="case-art timing" aria-hidden="true">
                <i
                  style={
                    { "--part": "165", "--pigment": "#714337" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "146", "--pigment": "#c3ab87" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Van and crew"}</dt>
                  <dd>{"$165"}</dd>
                </div>
                <div>
                  <dt>{"Item handling"}</dt>
                  <dd>{"$146 · 15 pieces"}</dd>
                </div>
                <div>
                  <dt>{"Before extras"}</dt>
                  <dd>{"$311"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Separate packing labour from transport."}</h3>
              <p>
                {
                  "The family inventory includes 30 cartons and six larger pieces. Add packing to the base estimate and the extra line becomes $216. Clear it again to compare a self-packed move."
                }
              </p>
              <p className="handoff">
                <strong>{"For the household"}</strong>
                {
                  "A household can discuss a specific labour choice and use the handover manifest to record where the cartons go."
                }
              </p>
              <ContentLink
                href="/room-to-room/experience/?load=family#estimate"
                className="practice-launch"
              >
                {"Open the family estimate"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Local move estimate"}</figcaption>
              <span className="proof-name">{"Family inventory"}</span>
              <div className="case-art timing" aria-hidden="true">
                <i
                  style={
                    { "--part": "165", "--pigment": "#714337" } as CSSProperties
                  }
                ></i>
                <i
                  style={
                    { "--part": "311", "--pigment": "#c3ab87" } as CSSProperties
                  }
                ></i>
              </div>
              <dl>
                <div>
                  <dt>{"Van and crew"}</dt>
                  <dd>{"$165"}</dd>
                </div>
                <div>
                  <dt>{"Item handling"}</dt>
                  <dd>{"$311 · 36 pieces"}</dd>
                </div>
                <div>
                  <dt>{"Before extras"}</dt>
                  <dd>{"$476"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="vh-feature">
        <div>
          <small>{"From collection to delivery"}</small>
          <h2>{"What goes on the handover?"}</h2>
          <p>
            {
              "A quote answers how much. A handover tells the crew which cartons belong together, what needs to arrive first and how to reconcile the delivery."
            }
          </p>
          <ContentLink href="/room-to-room/fieldbook/" className="vh-link">
            {"Prepare the handover manifest"}
          </ContentLink>
        </div>
        <ul>
          <li>
            <span>{"Count"}</span>
            <div>
              <h3>{"Walk clockwise"}</h3>
              <p>
                {
                  "Start at the entrance to each room and count around it once. Add a separate row for the bed frame or sofa so it is never buried in a carton count."
                }
              </p>
            </div>
          </li>
          <li>
            <span>{"Access"}</span>
            <div>
              <h3>{"Mark the carry"}</h3>
              <p>
                {
                  "The sample stair option adds $35 to a nonempty move. Packing adds $6 per counted item. Compare the optional lines individually before agreeing the scope."
                }
              </p>
            </div>
          </li>
          <li>
            <span>{"Unload"}</span>
            <div>
              <h3>{"Name the destination"}</h3>
              <p>
                {
                  "Put the destination room on each carton. Keep one clearly marked arrival box accessible, and check the delivered count against the manifest before closing the move."
                }
              </p>
            </div>
          </li>
        </ul>
      </section>
    </>
  );
}
