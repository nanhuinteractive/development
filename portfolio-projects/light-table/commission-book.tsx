import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <nav className="jump" aria-label="On this page">
        <ContentLink href="#section-0">{"Matter / Amber range"}</ContentLink>
        <ContentLink href="#section-1">{"Rind / Seasonal forms"}</ContentLink>
        <ContentLink href="#section-2">{"Tide / Form series"}</ContentLink>
      </nav>
      <section className="chapter" id="section-0">
        <div>
          <span className="kind">{"Boston · Packaging"}</span>
          <h2>{"Matter / Amber range"}</h2>
        </div>
        <div>
          <p>
            {
              "The client needs an image that shows the shoulder of an amber vessel against a warm background, with enough space for a short campaign headline."
            }
          </p>
          <p>
            {
              "The hero frame establishes the full silhouette. A second composition gives the travel format a different scale relationship without changing the lighting language."
            }
          </p>
          <aside className="note">
            <strong>{"Select for delivery"}</strong>
            {
              "Pair one launch image with one secondary detail. Inspect the shoulder reflection and the position of the cap before shortlisting."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-1">
        <div>
          <span className="kind">{"Valencia · Food publishing"}</span>
          <h2>{"Rind / Seasonal forms"}</h2>
        </div>
        <div>
          <p>
            {
              "A fruit feature needs an opening image that brings citrus and green into the same composition. The set should read clearly when cropped to a small editorial column."
            }
          </p>
          <p>
            {
              "Compare the low angle with the higher platform study. The most useful pair changes the rhythm of the spread as well as the camera position."
            }
          </p>
          <aside className="note">
            <strong>{"Select for delivery"}</strong>
            {
              "Review the direction of the cast shadow, then check the amount of breathing room above the fruit."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-2">
        <div>
          <span className="kind">{"Rotterdam · Home fragrance"}</span>
          <h2>{"Tide / Form series"}</h2>
        </div>
        <div>
          <p>
            {
              "A launch for sculptural fragrance objects pairs a rigid column with a counterweight. The sequence needs to make sense as a diptych or as individual product images."
            }
          </p>
          <p>
            {
              "Keep the backgrounds consistent and judge how the object balances against the empty half of each frame."
            }
          </p>
          <aside className="note">
            <strong>{"Select for delivery"}</strong>
            {
              "Open the proof room and test the two studies side by side in your contact sheet."
            }
          </aside>
        </div>
      </section>
      <p className="more">
        <ContentLink href="/light-table/production-guide/">
          {"Explore production guide"}
        </ContentLink>
      </p>
    </>
  );
}
