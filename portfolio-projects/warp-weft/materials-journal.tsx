import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <section className="stories" aria-label="Material studies" id="studies">
        <article>
          <div className="meta">{"Lyon · Direction study"}</div>
          <div>
            <h2>{"Follow one thread"}</h2>
            <p>
              {
                "Begin with a diagonal. Watch its path until it changes direction, then repeat the sample at a larger scale. The same colour can look like a thin contour in one sample and a stepped block in the next."
              }
            </p>
            <dl>
              <dt>{"Try in the table"}</dt>
              <dd>{"Broken Tide / Terrace"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Providence · Colour study"}</div>
          <div>
            <h2>{"Weight the ground"}</h2>
            <p>
              {
                "Choose Field Check and hold the scale constant while changing the palette. Look at which colour becomes the ground from across a room. Inspect the intersections up close before adjusting the repeat."
              }
            </p>
            <dl>
              <dt>{"Try in the table"}</dt>
              <dd>{"Field Check / Vary the palette"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Studio review"}</div>
          <div>
            <h2>{"Write a usable sample note"}</h2>
            <p>
              {
                "Record the weave, colourway and scale together with the intended placement. A note such as “sofa back, broad repeat, dusk palette” gives a second viewer enough context to recreate and compare the swatch."
              }
            </p>
            <dl>
              <dt>{"Record these"}</dt>
              <dd>{"Weave / Colourway / Repeat / Placement"}</dd>
            </dl>
          </div>
        </article>
      </section>
      <div className="more">
        <ContentLink href="/warp-weft/experience/#sampling" className="cta">
          {"Use the swatch table"}
        </ContentLink>
        <ContentLink href="/warp-weft/interior-commissions/">
          {"Interior commissions"}
        </ContentLink>
      </div>
    </>
  );
}
