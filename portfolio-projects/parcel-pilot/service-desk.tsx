import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="chapters">
        <article>
          <div>
            <span className="folio">{"Service comparison"}</span>
            <h2>{"Choose a service"}</h2>
          </div>
          <div>
            <p>
              {
                "Road standard consolidates consignments into a sample three-to-six-business-day window. Priority express uses an earlier processing slot with a one-to-three-business-day window. The estimator shows the price difference before creating a record."
              }
            </p>
            <ContentLink
              href="/parcel-pilot/experience/#estimate"
              className="act"
            >
              {"Estimate a service"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Movement history"}</span>
            <h2>{"Read the scan sequence"}</h2>
          </div>
          <div>
            <p>
              {
                "Booked means an origin depot has opened the record. In transit follows an outbound gate scan. Out for delivery assigns the final run, and Delivered closes it. All event times use the Amsterdam time zone so cross-border records can be compared at a glance."
              }
            </p>
            <ContentLink href="/parcel-pilot/experience/#desk" className="act">
              {"Read a movement log"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Quote review"}</span>
            <h2>{"Check a line item"}</h2>
          </div>
          <div>
            <p>
              {
                "Distance bands use the model depot matrix. The first band covers up to 100 km, the middle band covers up to 300 km and the third covers longer jobs. Weight rounds up to the next half kilogram. A delivery record stores its route, weight and chosen service on this device."
              }
            </p>
            <ContentLink href="/parcel-pilot/network/" className="act">
              {"Open route examples"}
            </ContentLink>
          </div>
        </article>
      </div>
    </>
  );
}
