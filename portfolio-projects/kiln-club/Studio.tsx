import Image from "next/image";
import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Workshop booking"}</h1>
          <p>
            {
              "Choose a ceramics class and session, select seats, and see the booking total."
            }
          </p>
        </section>
        <section className="classes" id="classes">
          <h2>{"At the workbench"}</h2>
          <figure><Image src="/work/kiln-club/comparison.webp" width={1200} height={800} alt="A wheel-thrown bowl, hand-built coil vessel and glazed sample tile, from left to right" sizes="(max-width:700px) 94vw, 75vw" /><figcaption>Illustrative fired pieces · Wheel Basics, Pinch &amp; Coil, Glaze Lab</figcaption></figure>
          <div className="choices">
            <article>
              <h3>{"Wheel Basics"}</h3>
              <p>
                {
                  "Centre a ball of clay on the wheel, then draw up the walls of a small breakfast bowl."
                }
              </p>
              <small>{"2 hours · €85 per seat"}</small>
            <a href={"?class=wheel#book"}>See Wheel Basics sessions</a>
            </article>
            <article>
              <h3>{"Pinch & Coil"}</h3>
              <p>
                {
                  "Build a vessel from the ground up with rolled coils. Leave the joins visible or smooth them away."
                }
              </p>
              <small>{"90 minutes · €65 per seat"}</small>
            <a href={"?class=pinch#book"}>See Pinch &amp; Coil sessions</a>
            </article>
            <article>
              <h3>{"Glaze Lab"}</h3>
              <p>
                {
                  "Brush, dip and layer colour on a bisque-fired tile and cup. Explore matte and glossy finishes."
                }
              </p>
              <small>{"75 minutes · €50 per seat"}</small>
            <a href={"?class=glaze#book"}>See Glaze Lab sessions</a>
            </article>
          </div>
        </section>
        <section
          className="ed-story"
          aria-labelledby="ed-title"
          style={
            { "--ed-paper": "#f1ddd0", "--ed-ink": "#523326" } as CSSProperties
          }
        >
          <figure>
            <Photo
              src="/media/kiln-club/editorial.webp"
              alt="Hand-thrown ceramic vessels and shaping tools on a pottery workbench"
            />
            <figcaption>
              {"Stoneware, slip and the marks left by a wooden rib."}
            </figcaption>
          </figure>
          <div className="ed-copy">
            <h2 id="ed-title">{"A class from start to finish"}</h2>
            <p>
              {
                "Each workshop centres on a different decision: shaping volume, building a wall, or finishing a surface. Choose the process you want to explore before reserving a studio seat."
              }
            </p>
            <details open>
              <summary>{"Wheel Basics · Find the wall"}</summary>
              <p>
                {
                  "Begin with centring and opening a lump of clay. Pull the wall in short passes and compare the rim with the foot. The session closes with a discussion of what to trim when the piece reaches leather-hard condition."
                }
              </p>
            </details>
            <details>
              <summary>{"Pinch & Coil · Build from the base"}</summary>
              <p>
                {
                  "Pinch a small base, roll an even coil and join it to the rim. Keep a sample join visible on one side and smooth the other. The comparison makes it easier to choose between a textured vessel and a quieter surface."
                }
              </p>
            </details>
            <details>
              <summary>{"Glaze Lab · Read a test tile"}</summary>
              <p>
                {
                  "Examine how a glaze sits on a ridge, pools in a groove and changes over a darker clay body. Label each test before it goes into the firing queue so the fired result can be traced back to its application."
                }
              </p>
            </details>
            <ContentLink href="#book" className="ed-link">
              {"Choose a workshop session"}
            </ContentLink>
          </div>
        </section>
        <section className="book" id="book">
          <div>
            <span className="eyebrow">{"Studio diary"}</span>
            <h2>{"Take a seat."}</h2>
            <p>
              {
                "Choose a class, a session and the number in your group. Session times are local to Lisbon. Your selections stay in this browser tab."
              }
            </p>
          </div>
          <form id="planner">
            <div className="fields">
              <label>
                {"Workshop"}
                <select id="workshop">
                  <option value="wheel">{"Wheel Basics"}</option>
                  <option value="pinch">{"Pinch & Coil"}</option>
                  <option value="glaze">{"Glaze Lab"}</option>
                </select>
              </label>
              <label>
                {"Studio session"}
                <select id="session"></select>
              </label>
              <label>
                {"Group size"}
                <select id="seats"></select>
              </label>
            </div>
            <div className="total">
              <span>{"Group estimate"}</span>
              <output
                id="total"
                aria-live="polite"
                data-motion-result=""
              ></output>
            </div>
            <button type="submit">{"Confirm demo reservation"}</button>
            <p id="status" role="status" data-motion-result=""></p>
          </form>
        </section>
      </div>
    </>
  );
}
