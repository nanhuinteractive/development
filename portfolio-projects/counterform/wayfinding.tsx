import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <section className="stories" aria-label="Sign system" id="studies">
        <article>
          <div className="meta">{"Portland · Market hall"}</div>
          <div>
            <h2>{"The entrance decision"}</h2>
            <p>
              {
                "The first sign has one job: separate the food hall from the workshop entrance. Use two short destination names on parallel lines. Reserve a secondary size for opening information at the door where a visitor has time to read."
              }
            </p>
            <dl>
              <dt>{"Sign proof"}</dt>
              <dd>{"Market Hall / Studios"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Rotterdam · Ferry concourse"}</div>
          <div>
            <h2>{"Two languages, one hierarchy"}</h2>
            <p>
              {
                "Treat “Vertrek” and “Departures” as parallel pieces of information. Pair routes with a consistent berth code. Give the changeable digits a steady width so the destination stays aligned when a berth changes."
              }
            </p>
            <dl>
              <dt>{"Sign proof"}</dt>
              <dd>{"Vertrek / Departures · B04"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Test before fabrication"}</div>
          <div>
            <h2>{"Distance and contrast"}</h2>
            <p>
              {
                "Use Transit Grotesk for the destination and Ledger Mono for the code. Try a wider platform number, change its weight and compare how much of the message remains legible when the entire specimen is reduced."
              }
            </p>
            <dl>
              <dt>{"In the tester"}</dt>
              <dd>{"Try Platform 04 / North Hall"}</dd>
            </dl>
          </div>
        </article>
      </section>
      <div className="more">
        <ContentLink href="/counterform/experience/#tester" className="cta">
          {"Open type tester"}
        </ContentLink>
        <ContentLink href="/counterform/editorial-editions/">
          {"Editorial editions"}
        </ContentLink>
      </div>
    </>
  );
}
