import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <section className="stories" aria-label="Book typography" id="studies">
        <article>
          <div className="meta">{"Chicago · Lakefront Reader"}</div>
          <div>
            <h2>{"The opening spread"}</h2>
            <p>
              {
                "An essay about winter along the lake begins with a wide serif title and an unhurried first paragraph. A narrow outer margin holds the issue date. Closing that margin on the second spread brings the reader back into the body of the piece."
              }
            </p>
            <dl>
              <dt>{"Specimen line"}</dt>
              <dd>{"Wind off the lake"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Antwerp · Studio Journal"}</div>
          <div>
            <h2>{"Notes at the edge"}</h2>
            <p>
              {
                "An artist’s working notebook mixes image captions in English and Dutch with short transcriptions from the studio. Keep the captions in a humanist sans and set the longer passages in a serif. A consistent baseline gives the bilingual captions equal weight."
              }
            </p>
            <dl>
              <dt>{"Specimen line"}</dt>
              <dd>{"Werkplaats / Workshop"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Proof against the page"}</div>
          <div>
            <h2>{"A useful comparison"}</h2>
            <p>
              {
                "Set each title in Folio Serif, then Transit Grotesk. Test the same words at a reading size as well as a headline size. Check the space around punctuation, the rhythm of capitals and how the line breaks on a narrow screen."
              }
            </p>
            <dl>
              <dt>{"In the tester"}</dt>
              <dd>{"Compare a serif and a sans"}</dd>
            </dl>
          </div>
        </article>
      </section>
      <div className="more">
        <ContentLink href="/counterform/experience/#tester" className="cta">
          {"Open type tester"}
        </ContentLink>
        <ContentLink href="/counterform/wayfinding/">
          {"Wayfinding studies"}
        </ContentLink>
      </div>
    </>
  );
}
