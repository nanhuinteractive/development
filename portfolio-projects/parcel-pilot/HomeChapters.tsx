import "./home.css";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section className="home-feature">
        <header>
          <h2>{"Three lanes from the network"}</h2>
          <p>
            {
              "These sample consignments use the demo’s euro tariff. Select a lane to load its origin, destination, weight and service into the estimator."
            }
          </p>
        </header>
        <div className="scroll-table">
          <table>
            <thead>
              <tr>
                <th scope="col">{"Origin and destination"}</th>
                <th scope="col">{"Weight"}</th>
                <th scope="col">{"Service"}</th>
                <th scope="col">{"Sample fare"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <ContentLink href="/parcel-pilot/experience/?lane=local#estimate">
                    {"Amsterdam to Rotterdam"}
                  </ContentLink>
                </td>
                <td>{"2 kg"}</td>
                <td>{"Road standard"}</td>
                <td>{"€11.00"}</td>
              </tr>
              <tr>
                <td>
                  <ContentLink href="/parcel-pilot/experience/?lane=crossborder#estimate">
                    {"Brussels to Cologne"}
                  </ContentLink>
                </td>
                <td>{"3.5 kg"}</td>
                <td>{"Priority air"}</td>
                <td>{"€30.50"}</td>
              </tr>
              <tr>
                <td>
                  <ContentLink href="/parcel-pilot/experience/?lane=longhaul#estimate">
                    {"Paris to Amsterdam"}
                  </ContentLink>
                </td>
                <td>{"12 kg"}</td>
                <td>{"Road standard"}</td>
                <td>{"€33.00"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="parcel-pilot"
        data-paper="label"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Explain a delivery fare line by line."}
            </h2>
          </div>
          <p>
            {
              "A dispatcher can show a shipper how service level, route and weight fit together, then create a sample tracking record with those inputs. The estimate and movement history each answer a different customer question."
            }
          </p>
        </div>
        <ExampleTabs labels={["Regional road", "Cross-border express"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Price a short run between Dutch depots."}</h3>
              <p>
                {
                  "A 2 kg carton is travelling from Amsterdam to Rotterdam. Open the road estimate and raise the weight by half a kilogram. The depot charge stays the same as the weight line changes."
                }
              </p>
              <p className="handoff">
                <strong>{"For customer service"}</strong>
                {
                  "An agent can reconstruct the original €11 fare from its three lines and explain exactly why a revised quote changed."
                }
              </p>
              <ContentLink
                href="/parcel-pilot/experience/?lane=local#estimate"
                className="practice-launch"
              >
                {"Inspect the road quote"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Sample waybill"}</figcaption>
              <span className="proof-name">{"Amsterdam / Rotterdam"}</span>
              <div className="case-art route" aria-hidden="true">
                <b>{"AMS"}</b>
                <i></i>
                <b>{"RTM"}</b>
              </div>
              <dl>
                <div>
                  <dt>{"Road service"}</dt>
                  <dd>{"€6.00"}</dd>
                </div>
                <div>
                  <dt>{"Route + weight"}</dt>
                  <dd>{"€2.00 + €3.00"}</dd>
                </div>
                <div>
                  <dt>{"Estimated fare"}</dt>
                  <dd>{"€11.00"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Decide what earlier dispatch is worth."}</h3>
              <p>
                {
                  "A 3.5 kg parcel is ready in Brussels for Cologne. Compare priority with road on the same lane. Creating a demo shipment gives it a reference that opens its first scan."
                }
              </p>
              <p className="handoff">
                <strong>{"At the dispatch desk"}</strong>
                {
                  "The route and service stay attached to the tracking reference. A colleague can read the booking and its first scan together."
                }
              </p>
              <ContentLink
                href="/parcel-pilot/experience/?lane=crossborder#estimate"
                className="practice-launch"
              >
                {"Inspect the express quote"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Sample waybill"}</figcaption>
              <span className="proof-name">{"Brussels / Cologne"}</span>
              <div className="case-art route" aria-hidden="true">
                <b>{"BRU"}</b>
                <i></i>
                <b>{"CGN"}</b>
              </div>
              <dl>
                <div>
                  <dt>{"Priority service"}</dt>
                  <dd>{"€15.00"}</dd>
                </div>
                <div>
                  <dt>{"Route + weight"}</dt>
                  <dd>{"€5.00 + €10.50"}</dd>
                </div>
                <div>
                  <dt>{"Estimated fare"}</dt>
                  <dd>{"€30.50"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-notes">
        <div>
          <h2>{"Read the last scan first"}</h2>
          <p>
            {
              "A booking record identifies the planned movement. The event history tells the dispatcher which handover has actually been recorded. Open a sample shipment and compare the two."
            }
          </p>
          <ContentLink href="/parcel-pilot/experience/#desk">
            {"Inspect the dispatch board"}
          </ContentLink>
        </div>
        <div>
          <div className="vignette">
            <small>{"Sample consignment · Amsterdam to Brussels"}</small>
            <strong>{"PP-10481"}</strong>
            <p>
              {
                "The 3.2 kg priority shipment is assigned to a delivery run. Check its recorded sequence from booking to outbound scan to local assignment. A final delivery scan would close the movement history."
              }
            </p>
            <ContentLink href="/parcel-pilot/service-desk/">
              {"Read the tracking guide"}
            </ContentLink>
          </div>
        </div>
      </section>
    </>
  );
}
