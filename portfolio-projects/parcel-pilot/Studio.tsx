import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Dispatch console"}</h1>
          <p>
            {
              "Track sample courier shipments through their timelines, estimate a delivery and add a parcel to the board."
            }
          </p>
        </section>
        <section id="desk">
          <small>{"OPERATIONS DESK"}</small>
          <h2>{"Dispatch board"}</h2>
          <div id="stats"></div>
          <div className="filters">
            <label>
              {"Find a shipment"}
              <input
                id="query"
                type="search"
                placeholder="Tracking ID or city"
              />
            </label>
            <label>
              {"Shipment status"}
              <select id="status">
                <option>{"All statuses"}</option>
                <option>{"Booked"}</option>
                <option>{"In transit"}</option>
                <option>{"Out for delivery"}</option>
                <option>{"Delivered"}</option>
              </select>
            </label>
          </div>
          <div className="board">
            <div className="shipments">
              <h3>{"Shipments"}</h3>
              <div id="rows"></div>
            </div>
            <div className="manifest" aria-live="polite" id="manifest"></div>
          </div>
        </section>
        <section id="estimate">
          <small>{"BOOKING DESK"}</small>
          <h2>{"New shipment"}</h2>
          <p>
            {
              "Choose a route, weight and service to calculate a sample fare. Confirming adds the parcel to this device’s dispatch board."
            }
          </p>
          <div className="book">
            <form id="form">
              <label>
                {"Origin depot"}
                <select id="origin"></select>
              </label>
              <label>
                {"Destination depot"}
                <select id="destination"></select>
              </label>
              <label>
                {"Weight in kilograms"}
                <input
                  id="weight"
                  type="number"
                  min="0.1"
                  max="40"
                  step="0.1"
                  required
                  defaultValue="2.5"
                />
              </label>
              <label>
                {"Service"}
                <select id="service">
                  <option value="standard">{"Road standard"}</option>
                  <option value="priority">{"Priority express"}</option>
                </select>
              </label>
              <button type="submit">{"Create demo shipment"}</button>
            </form>
            <div className="ticket">
              <small>{"FARE PREVIEW"}</small>
              <div id="quote" aria-live="polite" data-motion-result=""></div>
            </div>
          </div>
          <p id="confirm" role="status" data-motion-result=""></p>
        </section>
        <div
          className="map"
          aria-label="Illustration of a courier network linking five depot cities"
        >
          <canvas
            id="network"
            width={760}
            height={420}
            aria-hidden="true"
          ></canvas>
          <div className="mapcap">
            {"EUROPEAN NETWORK "}
            <span>{"EU / SCHEMATIC"}</span>
          </div>
        </div>
        <section className="notes">
          <div>
            <h3>{"Road standard"}</h3>
            <p>
              {
                "Consolidated European depot-to-depot transit with arrival scans. Sample delivery window of three to six business days."
              }
            </p>
          </div>
          <div>
            <h3>{"Priority express"}</h3>
            <p>
              {
                "Earlier dispatch at a higher weight rate. Sample delivery window of one to three business days."
              }
            </p>
          </div>
          <div>
            <h3>{"Tracking events"}</h3>
            <p>
              {
                "Every record starts with a booking. Later scans show sortation, the final delivery run, and receipt."
              }
            </p>
          </div>
        </section>
        <section
          className="project-guide"
          style={
            {
              "--guide-bg": "#213646",
              "--guide-fg": "#f0f3e9",
            } as CSSProperties
          }
          aria-labelledby="guide-heading"
        >
          <div className="guide-head">
            <h2 id="guide-heading">{"At the dispatch desk"}</h2>
            <p>
              {
                "Use these sample consignments to compare the effect of route, weight and service. Each one opens an editable estimate. Creating a local shipment is a separate step."
              }
            </p>
          </div>
          <div className="guide-grid">
            <article className="guide-item">
              <span className="guide-meta">
                {"Amsterdam to Rotterdam · 2 kg"}
              </span>
              <h3>{"Regional road run"}</h3>
              <p>
                {
                  "A short depot-to-depot movement makes the base charge easy to see. Change only the weight and compare the resulting handling and route lines before recording a shipment."
                }
              </p>
              <ContentLink
                href="/parcel-pilot/experience/?guide=0#estimate"
                className="guide-use"
              >
                {"Estimate regional road"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">
                {"Brussels to Cologne · 3.5 kg"}
              </span>
              <h3>{"Priority consignment"}</h3>
              <p>
                {
                  "Compare the priority quote with road service for the same origin, destination and weight. The two totals give the dispatcher a clear basis for explaining the service choice."
                }
              </p>
              <ContentLink
                href="/parcel-pilot/experience/?guide=1#estimate"
                className="guide-use"
              >
                {"Estimate priority express"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Paris to Amsterdam · 12 kg"}</span>
              <h3>{"Long-haul carton"}</h3>
              <p>
                {
                  "A heavier carton across the European network brings the route and weight components into focus. Review the estimate first, then create a sample tracking record if you want to follow its timeline."
                }
              </p>
              <ContentLink
                href="/parcel-pilot/experience/?guide=2#estimate"
                className="guide-use"
              >
                {"Estimate long-haul road"}
              </ContentLink>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
