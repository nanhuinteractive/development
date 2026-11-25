import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Museum planner"}</h1>
          <p>
            {
              "Discover exhibits and build a museum visit around the time you have."
            }
          </p>
        </section>
        <section
          className="ed-story"
          aria-labelledby="ed-title"
          style={
            { "--ed-paper": "#252448", "--ed-ink": "#fff1c4" } as CSSProperties
          }
        >
          <figure>
            <Photo
              src="/media/paper-moon/editorial.webp"
              alt="A brass planetary orrery in a midnight-blue astronomy gallery"
            />
            <figcaption>
              {"A close look at the gallery’s model sky."}
            </figcaption>
          </figure>
          <div className="ed-copy">
            <h2 id="ed-title">{"The curiosity notebook"}</h2>
            <p>
              {
                "A visit works best when there is time to repeat an experiment. Pick one question below, build a short route around it, and leave a few minutes for a second attempt."
              }
            </p>
            <details open>
              <summary>{"Space · What changes the path?"}</summary>
              <p>
                {
                  "Pair Orbit Table with Crater Kitchen for 35 minutes. At the first stop, send the marble in twice from different starting positions. At the second, compare the traces left by two different spheres. Ask what changed between trials."
                }
              </p>
            </details>
            <details>
              <summary>{"Light · Where did the shadow go?"}</summary>
              <p>
                {
                  "Pair Rainbow Factory with Shadow Theatre for 35 minutes. First trace a beam through the prism. Then follow the edges of a puppet’s shadow as the puppet moves towards the lamp. Draw the outline before and after."
                }
              </p>
            </details>
            <details>
              <summary>{"Motion · Can you follow a pattern?"}</summary>
              <p>
                {
                  "Echo Alcove and Gear Garden make a 35-minute route. Listen to the tubes in sequence, then follow a single tooth through a train of gears. Let one visitor make a prediction and the other change the setup."
                }
              </p>
            </details>
            <ContentLink href="#exhibits" className="ed-link">
              {"Choose exhibits for a visit"}
            </ContentLink>
          </div>
        </section>
        <section className="guide wrap" id="exhibits">
          <div className="title">
            <h2>{"On the museum floor"}</h2>
            <label>
              {"Explore by subject"}
              <select id="filter">
                <option>{"All subjects"}</option>
                <option>{"Space"}</option>
                <option>{"Light"}</option>
                <option>{"Motion"}</option>
              </select>
            </label>
          </div>
          <div className="layout">
            <div className="cards" id="cards"></div>
            <aside className="planner" id="plan">
              <h2>{"Your visit plan"}</h2>
              <label>
                {"Time at the museum"}
                <select id="budget" defaultValue="60">
                  <option value="30">{"30 minutes"}</option>
                  <option value="60">{"1 hour"}</option>
                  <option value="90">{"1 hour 30 minutes"}</option>
                  <option value="120">{"2 hours"}</option>
                </select>
              </label>
              <div className="meter" aria-hidden="true">
                <span id="bar"></span>
              </div>
              <p id="status" role="status" data-motion-result=""></p>
              <ol id="stops" aria-label="Planned exhibits"></ol>
              <p className="tip" id="tip" data-motion-result=""></p>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
}
