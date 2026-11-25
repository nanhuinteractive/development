import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Playable arcade"}</h1>
          <p>
            {
              "Explore three mobile game pitches, then try a playable arcade prototype and chase a higher score."
            }
          </p>
        </section>
        <section id="lineup">
          <h2>{"The pitch shelf"}</h2>
          <p className="intro">
            {
              "A reflex runner, a folding puzzle and a quiet exploration game. Open a pitch to see its controls, session structure and prototype scope."
            }
          </p>
          <div className="deck">
            <article className="pitch">
              <div aria-hidden="true" className="art drift"></div>
              <p className="tag">{"Arcade runner"}</p>
              <h3>{"Comet Courier"}</h3>
              <p>
                {
                  "Pilot a courier through orbital traffic. Catch signal beacons as your ship crosses three flight lanes."
                }
              </p>
              <details>
                <summary>{"Pitch details"}</summary>
                <dl className="detail">
                  <dt>{"Controls"}</dt>
                  <dd>
                    {
                      "Tap a lane, use the arrow keys or press the left and right controls."
                    }
                  </dd>
                  <dt>{"Session design"}</dt>
                  <dd>
                    {
                      "A 30-second delivery. Beacons earn points and a collision ends the run early."
                    }
                  </dd>
                  <dt>{"Development stage"}</dt>
                  <dd>
                    {
                      "Playable browser prototype below. The design targets short portrait sessions on touchscreens."
                    }
                  </dd>
                </dl>
              </details>
            </article>
            <article className="pitch" id="pitch-fold">
              <div aria-hidden="true" className="art fold"></div>
              <p className="tag">{"Spatial puzzle"}</p>
              <h3>{"Fold District"}</h3>
              <p>
                {
                  "Fold a paper street map until matching rooftops meet and the tram line connects."
                }
              </p>
              <details>
                <summary>{"Pitch details"}</summary>
                <dl className="detail">
                  <dt>{"Controls"}</dt>
                  <dd>
                    {
                      "Swipe along a crease to fold one panel. Undo a fold to inspect another route."
                    }
                  </dd>
                  <dt>{"Session design"}</dt>
                  <dd>
                    {
                      "A single street puzzle per session, progressing from one crease to layered route planning."
                    }
                  </dd>
                  <dt>{"Development stage"}</dt>
                  <dd>
                    {
                      "Pitch concept. A first slice would introduce three crease types across six paper districts."
                    }
                  </dd>
                </dl>
              </details>
            </article>
            <article className="pitch" id="pitch-moss">
              <div aria-hidden="true" className="art moss"></div>
              <p className="tag">{"Exploration puzzle"}</p>
              <h3>{"Moss Signal"}</h3>
              <p>
                {
                  "Guide a seed through a terrarium by turning tiny reflectors toward patches of moss."
                }
              </p>
              <details>
                <summary>{"Pitch details"}</summary>
                <dl className="detail">
                  <dt>{"Controls"}</dt>
                  <dd>
                    {
                      "Drag a reflector to rotate it. Trace a continuous beam from the sun to the seed."
                    }
                  </dd>
                  <dt>{"Session design"}</dt>
                  <dd>
                    {
                      "Each garden fits on one screen. A solved beam reveals the next stage of growth."
                    }
                  </dd>
                  <dt>{"Development stage"}</dt>
                  <dd>
                    {
                      "Pitch concept. The proposed first garden teaches reflection before adding moving leaves."
                    }
                  </dd>
                </dl>
              </details>
            </article>
          </div>
        </section>
        <section className="arcade" id="play">
          <div>
            <span className="tag">{"Playable prototype"}</span>
            <h2>{"Comet Courier"}</h2>
            <p>
              {
                "Deliver the signal in 30 seconds. Catch lime diamonds for 10 points each. A pink cross marks debris. One collision ends your run."
              }
            </p>
            <p>
              {
                "Switch lanes using the left and right buttons, tap a lane, or use the arrow keys while the game area is focused."
              }
            </p>
          </div>
          <div className="board">
            <div className="hud">
              <span id="score">{"Score 0"}</span>
              <span id="time">{"30s"}</span>
              <span id="best">{"Best 0"}</span>
            </div>
            <canvas
              id="surface"
              width={570}
              height={335}
              tabIndex={0}
              aria-label="Comet Courier game area, three lanes. Use left and right arrow keys."
            ></canvas>
            <div className="actions">
              <button id="start">{"Start run"}</button>
              <button id="left">{"Left lane"}</button>
              <button id="right">{"Right lane"}</button>
              <button id="pause" disabled>
                {"Pause"}
              </button>
            </div>
            <p className="state" role="status" id="state" data-motion-result="">
              {"Ready at the launchpad."}
            </p>
          </div>
        </section>
        <section
          className="project-guide"
          style={
            {
              "--guide-bg": "#28203a",
              "--guide-fg": "#e4d6ff",
            } as CSSProperties
          }
          aria-labelledby="guide-heading"
        >
          <div className="guide-head">
            <h2 id="guide-heading">{"Inside the pitch"}</h2>
            <p>
              {
                "Three design decisions shape the studio’s slate. Follow each pitch back to its mechanics, or take the courier prototype for a thirty-second run."
              }
            </p>
          </div>
          <div className="guide-grid">
            <article className="guide-item">
              <span className="guide-meta">
                {"Comet Courier · Playable prototype"}
              </span>
              <h3>{"One input, three lanes"}</h3>
              <p>
                {
                  "A single lateral move can collect a parcel or put the ship in the path of a hazard. On the first run, read the next lane before chasing the nearest pickup. On the second, see how much score you can add without sacrificing the route."
                }
              </p>
              <ContentLink
                href="/pocket-orbit/experience/?guide=0#play"
                className="guide-use"
              >
                {"Open the arcade"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">
                {"Fold District · Puzzle pitch"}
              </span>
              <h3>{"A move you can reason through"}</h3>
              <p>
                {
                  "The appeal of a folding puzzle is the moment before the move. Study the playfield, predict which edges will meet, then consider how much information the player needs to undo a mistaken assumption."
                }
              </p>
              <ContentLink
                href="/pocket-orbit/experience/?example=fold#pitch-fold"
                className="guide-use"
              >
                {"Read the puzzle pitch"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">
                {"Moss Signal · Exploration pitch"}
              </span>
              <h3>{"A world read through signals"}</h3>
              <p>
                {
                  "A seed moves through a terrarium by following a beam. The player turns reflectors until the light reaches a new patch of moss. Read the pitch with one question in mind: can you trace the next turn before moving the mirror?"
                }
              </p>
              <ContentLink
                href="/pocket-orbit/experience/?guide=2#pitch-moss"
                className="guide-use"
              >
                {"Read the exploration pitch"}
              </ContentLink>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
