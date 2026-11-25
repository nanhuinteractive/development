import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="case-grid">
        <article className="case">
          <span className="location">{"Portland, Oregon · US concept"}</span>
          <h2>{"The woodland edition"}</h2>
          <p>
            {
              "A walking club wants to describe a short outing without reducing it to a finish time. The editorial brief follows the change from a wooded stream to an open bank."
            }
          </p>
          <h3>{"Compare two easy loops"}</h3>
          <p>
            {
              "Fern Hollow measures 3.4 km (2.1 mi), while Reedwater Bend extends to 5.7 km (3.5 mi). Compare the compact rise of the first with the flatter lakeside profile of the second."
            }
          </p>
          <p>
            {
              "The atlas treats both as fictional landscape studies. Their names and profiles illustrate how the club might present its own mapped walks."
            }
          </p>
          <ContentLink
            href="/ridgeline/experience/?difficulty=Easy#atlas"
            className="button"
          >
            {"Open the easy routes"}
          </ContentLink>
        </article>
        <article className="case">
          <span className="location">{"Innsbruck, Austria · EU concept"}</span>
          <h2>{"The ridge edition"}</h2>
          <p>
            {
              "A small mountain publisher wants readers to recognise when a walk is one sustained ascent and when it strings several climbs together."
            }
          </p>
          <h3>{"Compare a saddle with a traverse"}</h3>
          <p>
            {
              "Larch Pass runs 8.2 km (5.1 mi) out and back. Copper Edge covers 14.6 km (9.1 mi) in a loop. Look at how the rises are distributed in each elevation profile."
            }
          </p>
          <p>
            {
              "The profiles illustrate terrain character. They carry no real trailhead coordinates or navigation directions."
            }
          </p>
          <ContentLink
            href="/ridgeline/experience/?distance=long#atlas"
            className="button"
          >
            {"Explore the long routes"}
          </ContentLink>
        </article>
      </div>
    </>
  );
}
