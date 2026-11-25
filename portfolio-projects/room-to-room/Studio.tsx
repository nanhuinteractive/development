import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Moving estimate"}</h1>
          <p>
            {
              "Choose the furniture and services for a move to see how each affects the estimate."
            }
          </p>
        </section>
        <section
          className="ed-story"
          aria-labelledby="ed-title"
          style={
            { "--ed-paper": "#fbe5c9", "--ed-ink": "#513327" } as CSSProperties
          }
        >
          <figure>
            <Photo
              src="/media/room-to-room/editorial.webp"
              alt="Kraft moving cartons, packed books and a wooden chair in a sunlit apartment"
            />
            <figcaption>
              {"An apartment between packing and collection."}
            </figcaption>
          </figure>
          <div className="ed-copy">
            <h2 id="ed-title">{"Plan the handover"}</h2>
            <p>
              {
                "Turn a room list into a usable moving estimate. Count the pieces first, choose the handling services second, and keep a short handover note with the inventory."
              }
            </p>
            <details open>
              <summary>{"Before packing · Walk the rooms"}</summary>
              <p>
                {
                  "Start at the front door and move clockwise through each room. Count large pieces separately from packed boxes. Write the destination room on each carton so a stack for the kitchen can be unloaded together."
                }
              </p>
            </details>
            <details>
              <summary>{"At collection · Record the carry"}</summary>
              <p>
                {
                  "Note whether a staircase sits between the room and the vehicle. Compare the estimator with and without stair carry, then switch on packing only if the quoted job includes packing labour. Check these as separate fee lines."
                }
              </p>
            </details>
            <details>
              <summary>{"At delivery · Keep one box accessible"}</summary>
              <p>
                {
                  "Choose one clearly labelled first-night carton for the items you want immediately. Reconcile the delivered quantities against the inventory and keep the estimate summary alongside your room labels."
                }
              </p>
            </details>
            <ContentLink href="#estimate" className="ed-link">
              {"Price a sample move"}
            </ContentLink>
          </div>
        </section>
        <section id="estimate" className="estimate">
          <h2>{"Build your move."}</h2>
          <div className="columns">
            <div>
              <fieldset>
                <legend>{"What’s moving?"}</legend>
                <div id="inventory"></div>
              </fieldset>
              <fieldset className="extras">
                <legend>{"Extra help"}</legend>
                <label>
                  <input id="packing" type="checkbox" />
                  {" Packing service "}
                  <small>{"$6 / item"}</small>
                </label>
                <label>
                  <input id="stairs" type="checkbox" />
                  {" Stair carry "}
                  <small>{"$35 flat"}</small>
                </label>
              </fieldset>
              <button id="clear" className="reset" type="button">
                {"Clear estimate"}
              </button>
            </div>
            <aside className="receipt">
              <div className="tag">{"Portland, Oregon · USD"}</div>
              <h3>{"Moving estimate"}</h3>
              <p className="hint">
                {
                  "The van and crew fee applies once you add your first item. Covers an illustrative city move up to 12 miles."
                }
              </p>
              <dl id="lines"></dl>
              <div className="total">
                {"Estimated total "}
                <output
                  aria-live="polite"
                  aria-atomic="true"
                  id="total"
                  data-motion-result=""
                ></output>
              </div>
              <details>
                <summary>{"Inventory summary"}</summary>
                <ul id="summary"></ul>
              </details>
              <p className="hint">
                {"Agency portfolio demo. Prices are illustrative."}
              </p>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
}
