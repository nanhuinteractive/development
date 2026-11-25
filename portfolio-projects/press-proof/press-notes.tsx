import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="ednotes">
        <details open>
          <summary>{"Read the substrate"}</summary>
          <p className="edmeta">{"Material inspection"}</p>
          <p>
            {
              "Compare ivory laid, clay cotton and sage felt under side light. Ivory reveals directional lines, cotton softens the impression, and felt gives large blocks of ink a visibly textured surface."
            }
          </p>
        </details>
        <details>
          <summary>{"Separate the passes"}</summary>
          <p className="edmeta">{"Press setup"}</p>
          <p>
            {
              "A single ink impression is one press pass. A foil mark introduces a separate tool and setup. Change the foil in the proofing desk to see that fixed charge alongside the cost of stamping each sheet."
            }
          </p>
        </details>
        <details>
          <summary>{"Sign off the trim"}</summary>
          <p className="edmeta">{"Final proof"}</p>
          <p>
            {
              "The sample uses an 85 × 55 mm trim, about 3.35 × 2.17 inches. Read the final name and descriptor at actual size, confirm the quantity and compare the itemised estimate before printing the specification."
            }
          </p>
        </details>
        <ContentLink
          href="/press-proof/experience/#workbench"
          className="edtool"
        >
          {"Proofing desk"}
        </ContentLink>
      </div>
    </>
  );
}
