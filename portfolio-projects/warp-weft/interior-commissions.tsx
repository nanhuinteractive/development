import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <section className="stories" aria-label="Interior studies" id="studies">
        <article>
          <div className="meta">{"Seattle · Reading room"}</div>
          <div>
            <h2>{"A check at close range"}</h2>
            <p>
              {
                "Imagine a window seat in a narrow reading room. Start with Field Check at a small repeat. The woven grid can read as a soft field from the doorway, then reveal its structure when someone sits down."
              }
            </p>
            <dl>
              <dt>{"Sampling direction"}</dt>
              <dd>{"Field Check · Small repeat"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Copenhagen · Breakfast salon"}</div>
          <div>
            <h2>{"A repeat across a bench"}</h2>
            <p>
              {
                "A long banquette gives Broken Tide enough room to show its turning line. Test a broader repeat first, then reduce the scale until the changes of direction are visible from a neighbouring table."
              }
            </p>
            <dl>
              <dt>{"Sampling direction"}</dt>
              <dd>{"Broken Tide · Broad repeat"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"From swatch to upholstery"}</div>
          <div>
            <h2>{"Check the cut"}</h2>
            <p>
              {
                "Mark a cushion-sized area on a paper mock-up. Look at the motif in the middle as well as where the cut lands at the edge. Repeat the exercise on a longer seat panel before deciding whether the two shapes belong together."
              }
            </p>
            <dl>
              <dt>{"Design review"}</dt>
              <dd>{"Compare a cushion and a bench panel"}</dd>
            </dl>
          </div>
        </article>
      </section>
      <div className="more">
        <ContentLink href="/warp-weft/experience/#sampling" className="cta">
          {"Use the swatch table"}
        </ContentLink>
        <ContentLink href="/warp-weft/materials-journal/">
          {"Materials journal"}
        </ContentLink>
      </div>
    </>
  );
}
