import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="chapters">
        <article>
          <div>
            <span className="folio">{"4–5 December · 85 minutes"}</span>
            <h2>{"The Last Lantern"}</h2>
          </div>
          <div>
            <p>
              {
                "A harbour keeper and a stranger reconstruct a missing voyage. The stage revolves around a single lantern: watch how its position changes the distance between the two figures, even when neither steps away. Runs without an interval."
              }
            </p>
            <ContentLink
              href="/velvet-seat/experience/?show=0#tickets"
              className="act"
            >
              {"Choose a Lantern performance"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"11–12 December · 105 minutes"}</span>
            <h2>{"The Orchard Clock"}</h2>
          </div>
          <div>
            <p>
              {
                "Three siblings divide an orchard while a family clock runs backwards. The interval divides the reunion into two distinct acts. In the second, notice which objects have stayed in place while the family’s alliances have shifted."
              }
            </p>
            <ContentLink
              href="/velvet-seat/experience/?show=1#tickets"
              className="act"
            >
              {"Choose an Orchard performance"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"18–19 December · 65 minutes"}</span>
            <h2>{"Letters to the Ceiling"}</h2>
          </div>
          <div>
            <p>
              {
                "An apprentice uncovers six unsent letters beneath a theatre roof. Brushwork and live sound let one performer give each neighbour a different presence. A wider view helps you follow the changing composition. Runs without an interval."
              }
            </p>
            <ContentLink
              href="/velvet-seat/experience/?show=2#tickets"
              className="act"
            >
              {"Choose a Letters performance"}
            </ContentLink>
          </div>
        </article>
      </div>
    </>
  );
}
