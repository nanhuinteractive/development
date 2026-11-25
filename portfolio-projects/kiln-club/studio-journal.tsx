import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="ednotes">
        <details open>
          <summary>{"Sketch the table"}</summary>
          <p className="edmeta">{"Notebook / Form"}</p>
          <p>
            {
              "The Copenhagen brief starts with a narrow shelf and bowls that stack. The Portland brief starts with a generous breakfast serving and a wider rim. Trace each profile on paper before deciding where the hand should meet the wall."
            }
          </p>
        </details>
        <details>
          <summary>{"Throw two versions"}</summary>
          <p className="edmeta">{"Workbench / Profile"}</p>
          <p>
            {
              "Keep the clay weight consistent and vary only the profile. A near-vertical wall uses the shelf efficiently; an opening curve gives granola or fruit more visible surface. Compare the two shapes from both above and the side."
            }
          </p>
        </details>
        <details>
          <summary>{"Choose a fired surface"}</summary>
          <p className="edmeta">{"Test shelf / Surface"}</p>
          <p>
            {
              "Try a light slip over one small tile and a transparent glaze over another. Write the clay body and finish on the back. Place the fired tests beside the bowl sketches in daylight before choosing a combination."
            }
          </p>
        </details>
        <ContentLink href="/kiln-club/experience/#book" className="edtool">
          {"Book a class"}
        </ContentLink>
      </div>
    </>
  );
}
