import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div id="top" className="studio-content">
        <section className="hero">
          <canvas id="terrain" aria-hidden="true"></canvas>
          <div className="intro">
            <span className="type">{"Ridgeline / Walking atlas"}</span>
            <h1>{"Trail atlas"}</h1>
            <p>
              {
                "Find a walk by distance and difficulty, then read the land through its route notes and elevation profile."
              }
            </p>
            <ContentLink href="#atlas" className="jump">
              {"Find a trail"}
            </ContentLink>
          </div>
          <span className="coord type">{"Fallow Range · Concept map"}</span>
        </section>
        <section
          className="ed-story"
          aria-labelledby="ed-title"
          style={
            { "--ed-paper": "#e3e9d6", "--ed-ink": "#213e32" } as CSSProperties
          }
        >
          <figure>
            <Photo
              src="/media/ridgeline/editorial.webp"
              alt="A narrow path crossing a sunlit alpine ridge above layers of mist"
            />
            <figcaption>{"A ridge study for the walking atlas."}</figcaption>
          </figure>
          <div className="ed-copy">
            <h2 id="ed-title">{"Three ways into the landscape"}</h2>
            <p>
              {
                "These field notes pair the atlas profiles with details from the fictional terrain. Open a route in the atlas to compare its shape with the description."
              }
            </p>
            <details open>
              <summary>{"Fern Hollow · The waterline"}</summary>
              <p>
                {
                  "The 3.4 km loop follows Alder Brook, rises to a meadow and returns along the water. Look at the small crest late in the profile. It gives the walk a change of scene without a long ascent."
                }
              </p>
            </details>
            <details>
              <summary>{"Larch Pass · The saddle"}</summary>
              <p>
                {
                  "At 8.2 km, the out-and-back has a single destination. The narrowing larch corridor gives way to an open saddle. On the return the same bends frame the basin in the opposite direction."
                }
              </p>
            </details>
            <details>
              <summary>{"Copper Edge · The traverse"}</summary>
              <p>
                {
                  "This 14.6 km loop has 860 m of ascent spread across an approach and three rises. Read the dips between the summits as part of the route. The broad shoulder at the end gives the profile its long descent."
                }
              </p>
            </details>
            <ContentLink href="#atlas" className="ed-link">
              {"Compare the routes"}
            </ContentLink>
          </div>
        </section>
        <section className="atlas" id="atlas">
          <div className="sectionhead">
            <div>
              <span className="type">{"Fallow Range"}</span>
              <h2>{"Trail atlas"}</h2>
            </div>
          </div>
          <div className="finders">
            <label>
              {"Distance"}
              <select id="distance">
                <option value="any">{"Any distance"}</option>
                <option value="short">{"Under 5 km"}</option>
                <option value="mid">{"5–10 km"}</option>
                <option value="long">{"Over 10 km"}</option>
              </select>
            </label>
            <label>
              {"Difficulty"}
              <select id="difficulty">
                <option value="any">{"Any difficulty"}</option>
                <option>{"Easy"}</option>
                <option>{"Moderate"}</option>
                <option>{"Hard"}</option>
              </select>
            </label>
            <span
              id="count"
              className="count"
              role="status"
              data-motion-result=""
            ></span>
          </div>
          <div id="routes"></div>
        </section>
      </div>
      <dialog id="detail" aria-labelledby="route-title">
        <form method="dialog" className="topline">
          <span className="type">{"Route notes"}</span>
          <button>{"Close"}</button>
        </form>
        <div id="notes"></div>
      </dialog>
    </>
  );
}
