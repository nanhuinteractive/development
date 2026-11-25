import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <section className="stories" aria-label="Curatorial notes" id="studies">
        <article>
          <div className="meta">{"New York · The working night"}</div>
          <div>
            <h2>{"Waiting on camera"}</h2>
            <p>
              {
                "After the Tollbooth builds its tension from an attendant’s routine. Violet Hour follows two sisters clearing a flower stall before the end of the evening. Watch what happens to the rhythm as the work starts to run out."
              }
            </p>
            <dl>
              <dt>{"Double feature"}</dt>
              <dd>{"After the Tollbooth + Violet Hour"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Marseille · Shifting ground"}</div>
          <div>
            <h2>{"Places that refuse to hold still"}</h2>
            <p>
              {
                "In A Map of Water a ferry pilot revisits river crossings. In Paper Moons the city itself can fold around a child. Watch for an object that stays recognisable while its surroundings change."
              }
            </p>
            <dl>
              <dt>{"Double feature"}</dt>
              <dd>{"A Map of Water + Paper Moons"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Discussion after the lights"}</div>
          <div>
            <h2>{"Lead with one image"}</h2>
            <p>
              {
                "Pick an image you remember without consulting the synopsis. Describe its sound, distance and light before interpreting it. Compare your memory with someone who watched the other film in the pairing."
              }
            </p>
            <dl>
              <dt>{"Discussion prompt"}</dt>
              <dd>{"What makes a place feel familiar?"}</dd>
            </dl>
          </div>
        </article>
      </section>
      <div className="more">
        <ContentLink href="/night-frame/experience/#programme" className="cta">
          {"Browse screenings"}
        </ContentLink>
        <ContentLink href="/night-frame/audience-guide/">
          {"Audience guide"}
        </ContentLink>
      </div>
    </>
  );
}
