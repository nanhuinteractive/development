import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="chapters">
        <article>
          <div>
            <span className="folio">{"Before packing"}</span>
            <h2>{"Create a room key"}</h2>
          </div>
          <div>
            <p>
              {
                "Assign a short label to every destination room, such as Kitchen, Office and Front Bedroom. Mark that name on the top and one side of each carton. Number cartons within each room so a missing number is easy to spot."
              }
            </p>
            <ContentLink
              href="/room-to-room/experience/#estimate"
              className="act"
            >
              {"Count packed boxes"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"On collection day"}</span>
            <h2>{"Build a first-night carton"}</h2>
          </div>
          <div>
            <p>
              {
                "Set aside sheets, towels, chargers and a simple breakfast kit in a clearly marked carton. Keep essentials you want to carry yourself off the moving inventory. Add professional packing only for work covered by your planned service."
              }
            </p>
            <ContentLink
              href="/room-to-room/experience/#estimate"
              className="act"
            >
              {"Compare packing costs"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"At delivery"}</span>
            <h2>{"Make the handover legible"}</h2>
          </div>
          <div>
            <p>
              {
                "Choose a landing spot for each room before unloading. Cross off the numbered cartons as they arrive and check larger pieces against the estimate summary. Note any changes while the inventory is still fresh."
              }
            </p>
            <ContentLink href="/room-to-room/move-plans/" className="act">
              {"See example inventories"}
            </ContentLink>
          </div>
        </article>
      </div>
    </>
  );
}
