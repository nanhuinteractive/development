import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <section
        className="stories"
        aria-label="Listening programmes"
        id="studies"
      >
        <article>
          <div className="meta">{"Brooklyn · After hours"}</div>
          <div>
            <h2>{"From pavement to platform"}</h2>
            <p>
              {
                "Begin with Signal Drift, move to Last Platform, then close with Leaf Pattern. Listen to the middle of each phrase before moving on. The rise and drop in tempo gives the sequence a simple arc."
              }
            </p>
            <dl>
              <dt>{"Running order"}</dt>
              <dd>{"Signal Drift / Last Platform / Leaf Pattern"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Brussels · Sunday table"}</div>
          <div>
            <h2>{"A quieter opening"}</h2>
            <p>
              {
                "Start with Leaf Pattern and listen for the space around the lead. Follow it with Signal Drift and end on Last Platform. The sequence introduces sharper textures in stages."
              }
            </p>
            <dl>
              <dt>{"Running order"}</dt>
              <dd>{"Leaf Pattern / Signal Drift / Last Platform"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Host’s listening cue"}</div>
          <div>
            <h2>{"Invite a second pass"}</h2>
            <p>
              {
                "Ask each listener to pick one detail: bass movement, lead texture or the gap between notes. Repeat the same cut and compare what people noticed. Use the release controls to restart or stop a sample at any point."
              }
            </p>
            <dl>
              <dt>{"Start here"}</dt>
              <dd>{"Choose a preview in the listening room"}</dd>
            </dl>
          </div>
        </article>
      </section>
      <div className="more">
        <ContentLink href="/side-b/experience/#releases" className="cta">
          {"Play the releases"}
        </ContentLink>
        <ContentLink href="/side-b/release-catalogue/">
          {"Release catalogue"}
        </ContentLink>
      </div>
    </>
  );
}
