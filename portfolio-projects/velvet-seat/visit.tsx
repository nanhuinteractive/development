import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="chapters">
        <article>
          <div>
            <span className="folio">{"A small house"}</span>
            <h2>{"Choose the view"}</h2>
          </div>
          <div>
            <p>
              {
                "Rows A and B cost €38 per seat and place you closest to the action. Rows C and D cost €26 per seat and give a wider view. Seat numbers increase from left to right as you face the stage."
              }
            </p>
            <ContentLink
              href="/velvet-seat/experience/#tickets"
              className="act"
            >
              {"Explore the seat map"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Doors and performances"}</span>
            <h2>{"Time your arrival"}</h2>
          </div>
          <div>
            <p>
              {
                "The house opens thirty minutes before curtain. For a 19:00 Friday performance, that means 18:30 at the foyer. Saturday matinees start at 15:00. The Orchard Clock includes a fifteen-minute interval within its listed runtime."
              }
            </p>
            <ContentLink href="/velvet-seat/season-journal/" className="act">
              {"Compare production dates"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Review before confirming"}</span>
            <h2>{"Keep a group together"}</h2>
          </div>
          <div>
            <p>
              {
                "Choose up to six available seats and review row, number, performance and total together. Two front-stall seats and one rear-stall seat make a €102 sample booking. Availability and confirmations apply to this browser session."
              }
            </p>
            <ContentLink
              href="/velvet-seat/experience/#tickets"
              className="act"
            >
              {"Review a demo booking"}
            </ContentLink>
          </div>
        </article>
      </div>
    </>
  );
}
