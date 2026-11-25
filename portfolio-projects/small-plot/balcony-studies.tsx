import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="case-grid">
        <article className="case">
          <span className="location">{"Brooklyn, New York · US concept"}</span>
          <h2>{"A narrow morning balcony"}</h2>
          <p>
            {
              "A renter has a strip of floor beyond a swinging door. The brief asks for herbs within reach of the kitchen and one uninterrupted walking line."
            }
          </p>
          <h3>{"3 × 1.25 m · about 9.8 × 4.1 ft"}</h3>
          <p>
            {
              "The study uses part sun and a single row along the long edge. Mint, parsley and viola give the row different leaf shapes without introducing another bank of containers."
            }
          </p>
          <p>
            {
              "The sample dimensions represent the clear area after the door swing. Reduce the depth in the planner to see how the visual clearance changes."
            }
          </p>
          <ContentLink
            href="/small-plot/experience/?w=3&d=1.25&light=part#planner"
            className="button"
          >
            {"Open the Brooklyn layout"}
          </ContentLink>
        </article>
        <article className="case">
          <span className="location">{"Lyon, France · EU concept"}</span>
          <h2>{"An open corner terrace"}</h2>
          <p>
            {
              "A deep corner gives this imagined terrace room for a second layer. The owner wants a strong edge and space to turn towards the view."
            }
          </p>
          <h3>{"4 × 2.5 m · about 13.1 × 8.2 ft"}</h3>
          <p>
            {
              "The sunny palette repeats rosemary, lavender and nasturtium along the far edge. Two pots pull forward at the corners to frame an open centre."
            }
          </p>
          <p>
            {
              "Try reducing the depth below 2.5 m. The layout loses one forward pot, making the trade between foliage and open area visible."
            }
          </p>
          <ContentLink
            href="/small-plot/experience/?w=4&d=2.5&light=sun#planner"
            className="button"
          >
            {"Open the Lyon layout"}
          </ContentLink>
        </article>
      </div>
    </>
  );
}
