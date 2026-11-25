import { ContentLink } from "@/components/ContentLink";
import { ReadingExercise } from "@/components/ReadingExercise";

export default function Edition() {
  return (
    <>
      <div className="notebook">
        <article className="lesson">
          <span className="label">{"Distance"}</span>
          <h2>{"Read the length in both units"}</h2>
          <p>
            {
              "A 5 km walk is about 3.1 miles. Distances in the atlas describe the complete loop or the outward and return legs together. Putting the units side by side makes a transatlantic comparison much easier."
            }
          </p>
        </article>
        <article className="lesson">
          <span className="label">{"Ascent"}</span>
          <h2>{"Look for cumulative climbing"}</h2>
          <p>
            {
              "The ascent is the height gained across the fictional route. Two routes can end at the same elevation and have different ascent totals. Use the ridgeline shape to spot repeated climbs."
            }
          </p>
        </article>
        <article className="lesson">
          <span className="label">{"Profile"}</span>
          <h2>{"Compare the shape, then the figures"}</h2>
          <p>
            {
              "Each profile is scaled to fit its card. Compare the spacing of rises and dips first, then consult the ascent number to compare climbing between routes."
            }
          </p>
        </article>
      </div>
      <ReadingExercise
        title="Decode a route"
        prompt="Choose a question to see which part of the atlas answers it."
        options={[
          "How far will the route take me?",
          "Do I return by the same path?",
          "Is the climb concentrated?",
        ]}
        answers={[
          "Read the distance field. Fern Hollow is 3.4 km or about 2.1 miles for the complete loop.",
          "Read the route type. Larch Pass is an out-and-back. Reedwater Bend is a loop.",
          "Read the elevation profile beside the ascent figure. Copper Edge spreads its ascent over several distinct rises.",
        ]}
      >
        <ContentLink href="/ridgeline/experience/#atlas">
          {"Open trail atlas"}
        </ContentLink>
      </ReadingExercise>
    </>
  );
}
