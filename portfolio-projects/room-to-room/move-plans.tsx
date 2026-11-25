import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="chapters">
        <article>
          <div>
            <span className="folio">{"Sellwood to Richmond"}</span>
            <h2>{"A studio across town"}</h2>
          </div>
          <div>
            <p>
              {
                "Twelve packed boxes, an armchair, a sofa and a bed frame make a compact fifteen-piece load. At the sample rates, handling comes to $146 plus $165 for the van and crew. The $311 starting estimate excludes packing and stairs."
              }
            </p>
            <ContentLink
              href="/room-to-room/experience/?load=studio#estimate"
              className="act"
            >
              {"Load the studio inventory"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Alberta Arts to Rose City Park"}</span>
            <h2>{"A two-bedroom household"}</h2>
          </div>
          <div>
            <p>
              {
                "Thirty boxes, two armchairs, one sofa, two bed frames and one appliance bring the load to 36 pieces. The sample base estimate is $476. Add packing to see the per-item effect on a larger job."
              }
            </p>
            <ContentLink
              href="/room-to-room/experience/?load=family#estimate"
              className="act"
            >
              {"Load the household inventory"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Estimator scope"}</span>
            <h2>{"What counts as local"}</h2>
          </div>
          <div>
            <p>
              {
                "Both examples use the same sample 12-mile service radius. Walk the rooms before counting cartons. Keep furniture as separate pieces and compare the flat stair fee with the per-item packing option."
              }
            </p>
            <ContentLink
              href="/room-to-room/experience/#estimate"
              className="act"
            >
              {"Build a custom estimate"}
            </ContentLink>
          </div>
        </article>
      </div>
    </>
  );
}
