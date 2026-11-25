import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="ednotes">
        <details open>
          <summary>{"Follow the frame"}</summary>
          <p className="edmeta">{"Frame study"}</p>
          <p>
            {
              "The drawing traces a traditional diamond frame from dropout to head tube. Change the enamel first. The finish affects the visual weight of the triangle while the proportions stay constant."
            }
          </p>
        </details>
        <details>
          <summary>{"Read the silhouette"}</summary>
          <p className="edmeta">{"Equipment study"}</p>
          <p>
            {
              "A rear carrier adds a horizontal line above the wheel. Fenders follow the rim in a close arc. Switch each part independently in the builder to see where it sits and how much it adds to the estimate."
            }
          </p>
        </details>
        <details>
          <summary>{"Take a build to the workshop"}</summary>
          <p className="edmeta">{"Specification review"}</p>
          <p>
            {
              "Print the build sheet for each configuration and compare line by line. The sample Portland workshop prices the base bicycle in US dollars. The Utrecht ride file is an example specification quoted in the same workshop currency."
            }
          </p>
        </details>
        <ContentLink href="/relay-cycle/experience/#builder" className="edtool">
          {"Bike builder"}
        </ContentLink>
      </div>
    </>
  );
}
