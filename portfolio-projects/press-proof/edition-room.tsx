import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="edgrid">
        <article className="edcard">
          <span className="edmeta">{"100 cards / One ink / Ivory laid"}</span>
          <h2>{"Oak & Tide · Portland, Oregon"}</h2>
          <p>
            {
              "A two-person design studio needs a card that survives a week of introductions without losing its quiet character. Set the name in pine ink on ivory laid stock. The raised grain carries the identity while the descriptor stays small."
            }
          </p>
          <ContentLink href="/press-proof/experience/?edition=portland#workbench">
            {"Proof the Portland edition"}
          </ContentLink>
        </article>
        <article className="edcard">
          <span className="edmeta">
            {"50 cards / Burnt umber / Copper foil"}
          </span>
          <h2>{"Atelier Vogel · Antwerp, Belgium"}</h2>
          <p>
            {
              "An exhibition opening calls for a short private run. Clay cotton keeps the sheet warm against a copper foil accent. Keep the foil mark away from the lettering so the two impressions have room to breathe."
            }
          </p>
          <ContentLink href="/press-proof/experience/?edition=antwerp#workbench">
            {"Proof the Antwerp edition"}
          </ContentLink>
        </article>
      </div>
    </>
  );
}
