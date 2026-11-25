import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="chapters">
        <article>
          <div>
            <span className="folio">{"Set the investigation"}</span>
            <h2>{"Before the visit"}</h2>
          </div>
          <div>
            <p>
              {
                "Choose a single comparison that children can describe in plain words. For a Copenhagen class paired with a visiting Rotterdam group, a drawing of a shadow can serve as a shared starting point even when the groups use different words."
              }
            </p>
            <ContentLink
              href="/paper-moon/experience/#exhibits"
              className="act"
            >
              {"Pick a shared exhibit"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Build a 60-minute visit"}</span>
            <h2>{"On the floor"}</h2>
          </div>
          <div>
            <p>
              {
                "Combine Orbit Table for 20 minutes with Shadow Theatre for ten and Gear Garden for 20. Set the planner to one hour. The ten remaining minutes give the group room to move, gather and record a prediction."
              }
            </p>
            <ContentLink href="/paper-moon/experience/#plan" className="act">
              {"Build the class itinerary"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Make a two-panel field note"}</span>
            <h2>{"After the visit"}</h2>
          </div>
          <div>
            <p>
              {
                "On the left, draw the first experiment and label what stayed fixed. On the right, draw the second attempt and label the one change. Exchange sheets with another group and see whether they can reconstruct the test from the drawing alone."
              }
            </p>
            <ContentLink href="/paper-moon/family-trails/" className="act">
              {"Compare family trails"}
            </ContentLink>
          </div>
        </article>
      </div>
    </>
  );
}
