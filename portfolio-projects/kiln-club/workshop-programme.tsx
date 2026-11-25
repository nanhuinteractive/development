import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="edgrid">
        <article className="edcard">
          <span className="edmeta">{"2 hours / 4 seats / €85"}</span>
          <h2>{"Wheel Basics"}</h2>
          <p>
            {
              "For a first turn on the wheel, the group begins with centring and opening a small lump of clay. Work towards one breakfast bowl, then compare the wall thickness at rim and foot. Four students share the session."
            }
          </p>
          <ContentLink href="/kiln-club/experience/?class=wheel#book">
            {"Choose the wheel session"}
          </ContentLink>
        </article>
        <article className="edcard">
          <span className="edmeta">{"90 minutes / 6 seats / €65"}</span>
          <h2>{"Pinch & Coil"}</h2>
          <p>
            {
              "Build a small vessel from the base upward. Explore a visible coil on one side and a smoothed surface on the other. This session works well for friends wanting time to talk while they shape."
            }
          </p>
          <ContentLink href="/kiln-club/experience/?class=pinch#book">
            {"Choose hand-building"}
          </ContentLink>
        </article>
        <article className="edcard">
          <span className="edmeta">{"75 minutes / 8 seats / €50"}</span>
          <h2>{"Glaze Lab"}</h2>
          <p>
            {
              "Read fired tiles before planning a glaze test. Compare how colour gathers in a groove and thins along a ridge, then label the application so you can read the result after firing."
            }
          </p>
          <ContentLink href="/kiln-club/experience/?class=glaze#book">
            {"Choose the glaze session"}
          </ContentLink>
        </article>
      </div>
    </>
  );
}
