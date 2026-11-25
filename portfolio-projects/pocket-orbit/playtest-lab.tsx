import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <nav className="jump" aria-label="On this page">
        <ContentLink href="#section-0">{"Read the lanes"}</ContentLink>
        <ContentLink href="#section-1">
          {"Test a deliberate strategy"}
        </ContentLink>
        <ContentLink href="#section-2">
          {"Bring the result into the pitch"}
        </ContentLink>
      </nav>
      <section className="chapter" id="section-0">
        <div>
          <span className="kind">{"First pass"}</span>
          <h2>{"Read the lanes"}</h2>
        </div>
        <div>
          <p>
            {
              "Play a complete run or reach the first collision. Focus on what you could see one move ahead. Write down which visual cue first made you change lanes."
            }
          </p>
          <p>
            {
              "On a touch display, try tapping the destination lane. On a keyboard, focus the playfield and use the arrow keys."
            }
          </p>
          <aside className="note">
            <strong>{"What to record"}</strong>
            {
              "Control used, score and the object you were watching just before your final move."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-1">
        <div>
          <span className="kind">{"Second pass"}</span>
          <h2>{"Test a deliberate strategy"}</h2>
        </div>
        <div>
          <p>
            {
              "Choose either collection or survival before you begin. Keep that priority throughout the run and note where it conflicts with the other objective."
            }
          </p>
          <p>
            {
              "Two reviewers can compare the same brief across a Boston desktop session and a Barcelona phone session using the same thirty-second limit."
            }
          </p>
          <aside className="note">
            <strong>{"What to record"}</strong>
            {
              "One moment when passing up a pickup gave you a clearer path through a hazard."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-2">
        <div>
          <span className="kind">{"After the run"}</span>
          <h2>{"Bring the result into the pitch"}</h2>
        </div>
        <div>
          <p>
            {
              "A single session is a design observation. Compare repeated runs to distinguish a confusing visual from an ordinary execution mistake."
            }
          </p>
          <p>
            {
              "Describe a decision in the player’s words. Keep the number of runs and the input method with any score you report."
            }
          </p>
          <aside className="note">
            <strong>{"What to record"}</strong>
            {
              "The first rule understood, the first surprise and one adjustment to test in a future prototype."
            }
          </aside>
        </div>
      </section>
      <p className="more">
        <ContentLink href="/pocket-orbit/publisher-room/">
          {"Explore publisher room"}
        </ContentLink>
      </p>
    </>
  );
}
