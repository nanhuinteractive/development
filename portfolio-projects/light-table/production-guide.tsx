import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <nav className="jump" aria-label="On this page">
        <ContentLink href="#section-0">
          {"Define what the image must do"}
        </ContentLink>
        <ContentLink href="#section-1">
          {"Make one controlled change"}
        </ContentLink>
        <ContentLink href="#section-2">{"Give feedback by frame"}</ContentLink>
      </nav>
      <section className="chapter" id="section-0">
        <div>
          <span className="kind">{"Before the shoot"}</span>
          <h2>{"Define what the image must do"}</h2>
        </div>
        <div>
          <p>
            {
              "A New York packaging team might need a horizontal launch composition and a tight square product crop. A Milan journal might need a vertical opener facing a page of text."
            }
          </p>
          <p>
            {
              "Write down the intended placements and one detail that must remain visible in every crop. Keep those requirements with the product list."
            }
          </p>
          <aside className="note">
            <strong>{"Prepare"}</strong>
            {
              "Product dimensions, finishes, quantity of samples, preferred background and the required orientations."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-1">
        <div>
          <span className="kind">{"On set"}</span>
          <h2>{"Make one controlled change"}</h2>
        </div>
        <div>
          <p>
            {
              "Compare two exposures with the object and camera in the same positions. Move the bounce card or flag and judge how that single change alters the edge of the object."
            }
          </p>
          <p>
            {
              "For reflective packaging, inspect the outline at thumbnail size before judging the fine surface texture."
            }
          </p>
          <aside className="note">
            <strong>{"Review"}</strong>
            {
              "Silhouette, reflection, alignment and enough clear space for the planned crop."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-2">
        <div>
          <span className="kind">{"After the shoot"}</span>
          <h2>{"Give feedback by frame"}</h2>
        </div>
        <div>
          <p>
            {
              "Use the proof room to shortlist frames and print the sheet. Tie a comment to the specific composition so that the next decision is unambiguous."
            }
          </p>
          <p>
            {
              "A practical note names the object, the area of the frame and the intended use. “Leave more room over the cap for the launch headline” gives the edit a clear purpose."
            }
          </p>
          <aside className="note">
            <strong>{"Handoff"}</strong>
            {
              "Record the selected frame names, intended placement and requested crop alongside each other."
            }
          </aside>
        </div>
      </section>
      <p className="more">
        <ContentLink href="/light-table/commission-book/">
          {"Explore commission book"}
        </ContentLink>
      </p>
    </>
  );
}
