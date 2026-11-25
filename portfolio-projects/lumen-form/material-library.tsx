import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <nav className="jump" aria-label="On this page">
        <ContentLink href="#section-0">{"Brushed brass"}</ContentLink>
        <ContentLink href="#section-1">{"Graphite"}</ContentLink>
        <ContentLink href="#section-2">{"Chalk"}</ContentLink>
      </nav>
      <section className="chapter" id="section-0">
        <div>
          <span className="kind">{"Warm metal"}</span>
          <h2>{"Brushed brass"}</h2>
        </div>
        <div>
          <p>
            {
              "Directional brushing breaks a broad reflection into softer bands. A shallow dome carries that highlight around its rim."
            }
          </p>
          <p>
            {
              "Try brass against the olive wall in the preview. Lower the dimmer and check whether the shade still separates from the background."
            }
          </p>
          <aside className="note">
            <strong>{"Sample brief"}</strong>
            {
              "A Chicago dining room with walnut furniture uses brass as a warm accent alongside the timber."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-1">
        <div>
          <span className="kind">{"Dark finish"}</span>
          <h2>{"Graphite"}</h2>
        </div>
        <div>
          <p>
            {
              "A darker shell gives the fixture a crisp outline against a pale wall. Narrow ridges on a fluted profile can remain visible even as the overall form recedes."
            }
          </p>
          <p>
            {
              "Choose Reed 38 in graphite. Change only the dimmer between studies and save both to your specification sheet."
            }
          </p>
          <aside className="note">
            <strong>{"Sample brief"}</strong>
            {
              "A Copenhagen reading nook pairs graphite with pale oak and a compact round table."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-2">
        <div>
          <span className="kind">{"Pale finish"}</span>
          <h2>{"Chalk"}</h2>
        </div>
        <div>
          <p>
            {
              "A pale finish can bridge a light wall and a sculptural shade. In close view the edge and underside define the form."
            }
          </p>
          <p>
            {
              "Compare chalk and brass on the same Spire 32 shape. Use the model name and finish on the saved sheet to distinguish the two studies."
            }
          </p>
          <aside className="note">
            <strong>{"Sample brief"}</strong>
            {
              "A Lyon breakfast corner uses a pale cone to keep the upper part of the room visually open."
            }
          </aside>
        </div>
      </section>
      <p className="more">
        <ContentLink href="/lumen-form/room-briefs/">
          {"Explore room briefs"}
        </ContentLink>
      </p>
    </>
  );
}
