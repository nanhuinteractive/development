import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <div className="intro">
          <h1>{"Bike builder"}</h1>
          <p>
            {
              "A steel commuter for the morning cross-town ride. Choose a finish, fit it for your routine and take home a build sheet."
            }
          </p>
        </div>
        <div className="layout">
          <figure>
            <div className="drawing">
              <span className="label">{"Relay / City One"}</span>
              <canvas
                width={1000}
                height={570}
                id="bike"
                role="img"
                aria-label="Side view of the City One bicycle"
              ></canvas>
              <span className="finish" id="finish" data-motion-result=""></span>
            </div>
            <figcaption>
              <div>
                <span>{"Frame"}</span>
                <b>{"Chromoly steel"}</b>
              </div>
              <div>
                <span>{"Drivetrain"}</span>
                <b>{"Single speed"}</b>
              </div>
              <div>
                <span>{"Wheels"}</span>
                <b>{"700c city tires"}</b>
              </div>
            </figcaption>
          </figure>
          <section className="panel">
            <h2>{"Build your ride"}</h2>
            <form id="builder">
              <fieldset>
                <legend>{"Frame finish"}</legend>
                <div className="paints">
                  <label className="paint">
                    <input
                      type="radio"
                      name="paint"
                      defaultValue="Forest"
                      defaultChecked
                    />
                    <span
                      className="chip"
                      style={{ "--color": "#28583f" } as CSSProperties}
                    ></span>
                    {"Forest"}
                  </label>
                  <label className="paint">
                    <input type="radio" name="paint" defaultValue="Vermilion" />
                    <span
                      className="chip"
                      style={{ "--color": "#b84829" } as CSSProperties}
                    ></span>
                    {"Vermilion"}
                  </label>
                  <label className="paint">
                    <input type="radio" name="paint" defaultValue="Marine" />
                    <span
                      className="chip"
                      style={{ "--color": "#345a83" } as CSSProperties}
                    ></span>
                    {"Marine"}
                  </label>
                </div>
              </fieldset>
              <fieldset>
                <legend>{"City equipment"}</legend>
                <label className="option">
                  <input type="checkbox" defaultValue="rack" />
                  {"Rear carrier"}
                  <small>{"+ $95"}</small>
                </label>
                <label className="option">
                  <input type="checkbox" defaultValue="guards" />
                  {"Fenders"}
                  <small>{"+ $65"}</small>
                </label>
                <label className="option">
                  <input type="checkbox" defaultValue="light" />
                  {"Dynamo lamp"}
                  <small>{"+ $140"}</small>
                </label>
              </fieldset>
            </form>
            <div className="summary">
              <h3>{"Your build sheet"}</h3>
              <div className="lines" id="items"></div>
              <div className="total">
                {"Estimated total "}
                <output
                  id="total"
                  aria-live="polite"
                  data-motion-result=""
                ></output>
              </div>
            </div>
            <div className="actions">
              <button type="button" id="print">
                {"Print build sheet"}
              </button>
              <button type="button" id="reset">
                {"Reset build"}
              </button>
            </div>
            <p className="note">{"Sample workshop estimate in US dollars."}</p>
          </section>
        </div>
        <section
          className="ed-story"
          aria-labelledby="ed-title"
          style={
            { "--ed-paper": "#e2ead3", "--ed-ink": "#293b2a" } as CSSProperties
          }
        >
          <figure>
            <Photo
              src="/media/relay-cycle/editorial.webp"
              alt="Forest-green steel city bicycle in a sunlit workshop"
            />
            <figcaption>
              {"The City One studio study in forest green."}
            </figcaption>
          </figure>
          <div className="ed-copy">
            <h2 id="ed-title">{"The city build, in detail"}</h2>
            <p>
              {
                "A bicycle for the morning commute asks different things of its owner on a bright Sunday and a wet Monday. Use these three build briefs to decide where to spend your equipment budget."
              }
            </p>
            <details open>
              <summary>{"Market run · Rear carrier"}</summary>
              <p>
                {
                  "Select the rear carrier to add a platform above the back wheel. Compare the silhouette with the bare frame in the builder and check the separate carrier charge on the build sheet."
                }
              </p>
            </details>
            <details>
              <summary>{"Rainy commute · Fenders"}</summary>
              <p>
                {
                  "The guards follow the wheel arcs, keeping the side profile close to the original bicycle. Select them together with the carrier for a utility build, then toggle each off to see its individual price."
                }
              </p>
            </details>
            <details>
              <summary>{"Evening return · Dynamo lamp"}</summary>
              <p>
                {
                  "Add the lamp for a commuter specification that includes lighting. Pair it with your preferred enamel finish, inspect the front of the illustration, and print the build sheet to compare with a second configuration."
                }
              </p>
            </details>
            <ContentLink href="#builder" className="ed-link">
              {"Configure the City One"}
            </ContentLink>
          </div>
        </section>
      </div>
    </>
  );
}
