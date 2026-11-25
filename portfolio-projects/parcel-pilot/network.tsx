import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="chapters">
        <article>
          <div>
            <span className="folio">{"80 km · Netherlands"}</span>
            <h2>{"Amsterdam to Rotterdam"}</h2>
          </div>
          <div>
            <p>
              {
                "Two kilograms of boxed samples fit the shortest route band. The road estimate combines a €6 service fee, a €2 route band and four half-kilogram weight steps at €0.75."
              }
            </p>
            <ContentLink
              href="/parcel-pilot/experience/?lane=local#estimate"
              className="act"
            >
              {"Price the €11 local run"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"220 km · Belgium to Germany"}</span>
            <h2>{"Brussels to Cologne"}</h2>
          </div>
          <div>
            <p>
              {
                "For a 3.5 kg carton, priority express uses seven weight steps at €1.50 plus a €15 service fee and the €5 middle-distance band. Open the quote to compare the same load on standard road."
              }
            </p>
            <ContentLink
              href="/parcel-pilot/experience/?lane=crossborder#estimate"
              className="act"
            >
              {"Compare the €30.50 express run"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"510 km · France to Netherlands"}</span>
            <h2>{"Paris to Amsterdam"}</h2>
          </div>
          <div>
            <p>
              {
                "A 12 kg carton illustrates a long-haul road job. Twenty-four weight steps add €18 to the base and long-distance fees. The route matrix represents this fictional network rather than a turn-by-turn driving distance."
              }
            </p>
            <ContentLink
              href="/parcel-pilot/experience/?lane=longhaul#estimate"
              className="act"
            >
              {"Inspect the €33 road run"}
            </ContentLink>
          </div>
        </article>
      </div>
    </>
  );
}
