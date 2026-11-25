import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="edgrid">
        <article className="edcard">
          <span className="edmeta">
            {"Light / Cloud Orchard & Citrus Grove"}
          </span>
          <h2>{"Bright filter pair"}</h2>
          <p>
            {
              "Yirgacheffe, Ethiopia gives Cloud Orchard its jasmine and lemon character. Citrus Grove pairs a Costa Rican honey process with mandarin and cane sugar. Brew both with the same dose so the fruit profiles are easier to compare."
            }
          </p>
          <ContentLink href="/daybreak-roasters/experience/?roast=Light#beans">
            {"See the light roasts"}
          </ContentLink>
        </article>
        <article className="edcard">
          <span className="edmeta">
            {"Medium / Riverstone & Lantern Blend"}
          </span>
          <h2>{"Everyday blend pair"}</h2>
          <p>
            {
              "Riverstone draws its round fruit notes from Huila, Colombia. Lantern Blend brings together coffees from Guatemala and Brazil, moving the cup towards cocoa and orange peel. Compare the filter and espresso settings when assembling a delivery."
            }
          </p>
          <ContentLink href="/daybreak-roasters/experience/?roast=Medium#beans">
            {"See the medium roasts"}
          </ContentLink>
        </article>
        <article className="edcard">
          <span className="edmeta">{"Dark / Night Train & Harbor Window"}</span>
          <h2>{"After-dinner pair"}</h2>
          <p>
            {
              "Night Train uses a natural-process Brazilian lot for a walnut and chocolate profile. Harbor Window draws on a wet-hulled Sumatra example for cedar and cocoa. Add milk only after tasting the two side by side."
            }
          </p>
          <ContentLink href="/daybreak-roasters/experience/?roast=Dark#beans">
            {"See the dark roasts"}
          </ContentLink>
        </article>
      </div>
    </>
  );
}
