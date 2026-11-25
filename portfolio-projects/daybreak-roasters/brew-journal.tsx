import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="ednotes">
        <details open>
          <summary>{"Copenhagen table filter"}</summary>
          <p className="edmeta">{"Coffee 30 g / Water 500 g"}</p>
          <p>
            {
              "For a two-cup filter, begin with 30 g of ground coffee and 500 g of water. Wet the bed evenly, pause for the first bloom and add the remaining water in steady pours. Record the finished cup when warm and again as it cools."
            }
          </p>
        </details>
        <details>
          <summary>{"Brooklyn kitchen press"}</summary>
          <p className="edmeta">{"Coffee 16 g / Water 250 g"}</p>
          <p>
            {
              "For a single generous mug, start with 16 g of coarsely ground Riverstone and 250 g of water. Stir to wet the grounds, steep for four minutes and decant once plunged. A second brew with a slightly finer grind makes a direct comparison."
            }
          </p>
        </details>
        <details>
          <summary>{"Build a delivery rhythm"}</summary>
          <p className="edmeta">{"Planning note"}</p>
          <p>
            {
              "A 250 g bag yields roughly fifteen 16 g brews. Two bags can suit a daily two-week routine with some extra for guests. The box lets you adjust quantities, grind and interval before confirming the sample plan."
            }
          </p>
        </details>
        <ContentLink
          href="/daybreak-roasters/experience/#club"
          className="edtool"
        >
          {"Build a box"}
        </ContentLink>
      </div>
    </>
  );
}
