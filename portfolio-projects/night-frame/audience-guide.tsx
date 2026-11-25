import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <section className="stories" aria-label="Weekend planner" id="studies">
        <article>
          <div className="meta">{"Saturday · The evening run"}</div>
          <div>
            <h2>{"Start with a night shift"}</h2>
            <p>
              {
                "After the Tollbooth opens at 17:00, followed by The Glass Choir at 19:00 and Relay Station at 21:00. The tonal shift moves from a solitary roadside job to a communal sound experiment and an apartment blackout."
              }
            </p>
            <dl>
              <dt>{"Local starts"}</dt>
              <dd>{"5 pm / 7 pm / 9 pm"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Sunday · The later light"}</div>
          <div>
            <h2>{"Choose a shorter finish"}</h2>
            <p>
              {
                "A Map of Water starts at 16:00, Violet Hour at 18:00 and Paper Moons at 20:00. The animation runs 66 minutes. Choose an early feature or leave room for the final screening in your own shortlist."
              }
            </p>
            <dl>
              <dt>{"Local starts"}</dt>
              <dd>{"4 pm / 6 pm / 8 pm"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Across the weekend"}</div>
          <div>
            <h2>{"Build a personal edit"}</h2>
            <p>
              {
                "Filter the programme by day and save the titles you want. Open My shortlist to review both days together. Select a saved film again to remove it. Each entry shows its running time so you can plan a break between features."
              }
            </p>
            <dl>
              <dt>{"Your programme"}</dt>
              <dd>{"Six films / Two evenings"}</dd>
            </dl>
          </div>
        </article>
      </section>
      <div className="more">
        <ContentLink href="/night-frame/experience/#programme" className="cta">
          {"Browse screenings"}
        </ContentLink>
        <ContentLink href="/night-frame/curators-notebook/">
          {"Curator’s notebook"}
        </ContentLink>
      </div>
    </>
  );
}
