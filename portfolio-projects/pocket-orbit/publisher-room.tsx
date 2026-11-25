import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <nav className="jump" aria-label="On this page">
        <ContentLink href="#section-0">{"Comet Courier"}</ContentLink>
        <ContentLink href="#section-1">{"Fold District"}</ContentLink>
        <ContentLink href="#section-2">{"Moss Signal"}</ContentLink>
      </nav>
      <section className="chapter" id="section-0">
        <div>
          <span className="kind">{"Playable build"}</span>
          <h2>{"Comet Courier"}</h2>
        </div>
        <div>
          <p>
            {
              "A thirty-second delivery run turns lateral movement into a tradeoff between a pickup and the next safe lane. Immediate restarts make score changes easy to compare."
            }
          </p>
          <p>
            {
              "For a Seattle publisher review, give one player the keyboard and another the touch layout. Have both describe the hazard that ended their runs."
            }
          </p>
          <aside className="note">
            <strong>{"Evaluation question"}</strong>
            {
              "Can a first-time player explain how to improve their next run without reading additional instructions?"
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-1">
        <div>
          <span className="kind">{"Spatial puzzle concept"}</span>
          <h2>{"Fold District"}</h2>
        </div>
        <div>
          <p>
            {
              "The player folds a street map along creases to connect matching rooftops and restore a tram route. Undo is central to exploring the layout."
            }
          </p>
          <p>
            {
              "For a Berlin concept review, show the map in three states: before the crease, during the fold and after the route joins."
            }
          </p>
          <aside className="note">
            <strong>{"Evaluation question"}</strong>
            {
              "Does the folded state communicate which part of the street network moved?"
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-2">
        <div>
          <span className="kind">{"Exploration puzzle concept"}</span>
          <h2>{"Moss Signal"}</h2>
        </div>
        <div>
          <p>
            {
              "Turning reflectors guides a beam through a terrarium. The beam provides continuous feedback while the seed and the moss give the path a destination."
            }
          </p>
          <p>
            {
              "For a Paris pitch session, storyboard a single reflection first and add a second mirror only after the relationship is visible."
            }
          </p>
          <aside className="note">
            <strong>{"Evaluation question"}</strong>
            {
              "Can the player predict the next beam segment before rotating the reflector?"
            }
          </aside>
        </div>
      </section>
      <p className="more">
        <ContentLink href="/pocket-orbit/playtest-lab/">
          {"Explore playtest lab"}
        </ContentLink>
      </p>
    </>
  );
}
