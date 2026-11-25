import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <nav className="jump" aria-label="On this page">
        <ContentLink href="#section-0">{"The walnut supper table"}</ContentLink>
        <ContentLink href="#section-1">
          {"The corner breakfast room"}
        </ContentLink>
      </nav>
      <section className="chapter" id="section-0">
        <div>
          <span className="kind">{"Portland, Oregon"}</span>
          <h2>{"The walnut supper table"}</h2>
        </div>
        <div>
          <p>
            {
              "An 84 × 38 in walnut table seats six under a dark ceiling. The owner wants the grain to stay visible across shared dishes without filling the entire room with light."
            }
          </p>
          <p>
            {
              "Start with the broad Arc 46 in brushed brass. Compare its 2400 K scene at 60% output with a brighter setting, keeping the finish fixed."
            }
          </p>
          <aside className="note">
            <strong>{"Compare"}</strong>
            {
              "Look first at the far end of the tabletop. A pool that feels intimate for two may leave the final place setting visually detached."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-1">
        <div>
          <span className="kind">{"Lyon, France"}</span>
          <h2>{"The corner breakfast room"}</h2>
        </div>
        <div>
          <p>
            {
              "A 90 × 90 cm table meets a pale limewashed wall. The shade is visible from the doorway and needs a compact profile at eye level."
            }
          </p>
          <p>
            {
              "Study the Spire 32 in chalk at 3000 K. Switch to the Reed 38 while holding temperature constant to isolate the change in silhouette."
            }
          </p>
          <aside className="note">
            <strong>{"Compare"}</strong>
            {
              "Read the wall as well as the table. Fluted metal catches highlights in bands, while the cone creates a quieter outline."
            }
          </aside>
        </div>
      </section>
      <p className="more">
        <ContentLink href="/lumen-form/material-library/">
          {"Explore material library"}
        </ContentLink>
      </p>
    </>
  );
}
