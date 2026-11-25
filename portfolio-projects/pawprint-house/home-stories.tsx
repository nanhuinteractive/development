import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="case-grid">
        <article className="case">
          <span className="location">{"Chicago, Illinois · US concept"}</span>
          <h2>{"A steady weekday rhythm"}</h2>
          <p>
            {
              "A household sharing a first-floor apartment wants company on breakfast walks and a companion who can settle while one person works at home."
            }
          </p>
          <h3>{"Start with balanced routines"}</h3>
          <p>
            {
              "Maple greets familiar people with a slow full-body wag. Her profile describes a steady morning walk and a predictable evening. Use those concrete details to begin a conversation about an ordinary weekday."
            }
          </p>
          <p>
            {
              "The family plans to ask which parts of Maple’s routine stay consistent on busier days. A profile starts that discussion; a meeting gives staff room to add context."
            }
          </p>
          <ContentLink
            href="/pawprint-house/experience/?rhythm=Balanced#adopt"
            className="button"
          >
            {"Explore balanced routines"}
          </ContentLink>
        </article>
        <article className="case">
          <span className="location">
            {"Rotterdam, Netherlands · EU concept"}
          </span>
          <h2>{"A quieter reading room"}</h2>
          <p>
            {
              "A reader sharing an apartment would like a companion who can choose between company and a sheltered corner. The family cares more about ordinary habits than a particular look."
            }
          </p>
          <h3>{"Start with quiet routines"}</h3>
          <p>
            {
              "Fig enjoys a still room and a spot beside an open book. Compare the care note with the quiet places in this household and ask how Fig approaches a visitor who stays seated."
            }
          </p>
          <p>
            {
              "The resident profiles are fictional. These examples show the kinds of questions an adoption agency can invite before a real conversation."
            }
          </p>
          <ContentLink
            href="/pawprint-house/experience/?rhythm=Quiet#adopt"
            className="button"
          >
            {"Explore quieter routines"}
          </ContentLink>
        </article>
      </div>
    </>
  );
}
