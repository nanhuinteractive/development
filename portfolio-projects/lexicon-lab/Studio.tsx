import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Lesson studio"}</h1>
          <p>
            {
              "Work through a sample lesson with immediate feedback and save a study plan."
            }
          </p>
        </section>
        <section className="section" id="courses">
          <h2>{"Course notebook"}</h2>
          <p className="lede">
            {
              "Three beginner tracks, each built around a place where a first conversation might happen. Choose a track to open its sample lesson."
            }
          </p>
          <div className="courses" id="cards"></div>
        </section>
        <section className="section lesson" id="practice">
          <div>
            <span className="tag">{"Practice room"}</span>
            <h2>{"Try a mini-lesson."}</h2>
            <label className="field">
              {"Lesson"}
              <select id="course"></select>
            </label>
            <p id="context"></p>
          </div>
          <div className="exercise">
            <small id="progress"></small>
            <h3 id="lessonTitle"></h3>
            <p className="prompt" id="prompt" data-motion-result=""></p>
            <div className="answers" id="answers"></div>
            <p
              className="feedback"
              role="status"
              id="feedback"
              data-motion-result=""
            ></p>
            <div className="controls">
              <button id="next">{"Check answer"}</button>
              <button id="repeat" hidden>
                {"Practise again"}
              </button>
            </div>
          </div>
        </section>
        <section className="section plan" id="study">
          <div>
            <span className="tag">{"Weekly practice"}</span>
            <h2>{"Your study plan."}</h2>
            <p>
              {
                "Pick a course and the days you want to practise. Each short session pairs a phrase review with a spoken exchange and a written recall exercise."
              }
            </p>
            <p
              id="saved"
              role="status"
              className="status"
              data-motion-result=""
            >
              {"Your saved schedule will appear here."}
            </p>
          </div>
          <form id="plan">
            <label className="field">
              {"Course"}
              <select id="planned"></select>
            </label>
            <label className="field">
              {"Minutes per session"}
              <select id="minutes">
                <option>{"10"}</option>
                <option>{"15"}</option>
                <option>{"20"}</option>
              </select>
            </label>
            <fieldset className="days">
              <legend>{"Study days"}</legend>
              <div id="days"></div>
            </fieldset>
            <button>{"Save study plan"}</button>
            <button type="button" id="clear" hidden>
              {"Clear plan"}
            </button>
          </form>
        </section>
        <section
          className="project-guide"
          style={
            {
              "--guide-bg": "#e8dfec",
              "--guide-fg": "#382a40",
            } as CSSProperties
          }
          aria-labelledby="guide-heading"
        >
          <div className="guide-head">
            <h2 id="guide-heading">{"Three everyday exchanges"}</h2>
            <p>
              {
                "Start with a situation you can picture. Each lesson gives you three decisions with immediate feedback, followed by a study planner for the next practice session."
              }
            </p>
          </div>
          <div className="guide-grid">
            <article className="guide-item">
              <span className="guide-meta">{"Spanish · First exchanges"}</span>
              <h3>{"A coffee at the counter"}</h3>
              <p>
                {
                  "Practise the sequence as one conversation: order a drink, ask the price, thank the person serving you. After checking the answer, say the complete phrase aloud before moving on."
                }
              </p>
              <ContentLink
                href="/lexicon-lab/experience/?guide=0#practice"
                className="guide-use"
              >
                {"Begin the café lesson"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"French · First journeys"}</span>
              <h3>{"Finding the right platform"}</h3>
              <p>
                {
                  "A station exchange rewards precision. Listen for the part of each phrase that identifies the platform or journey, then practise delivering the same request at a conversational pace."
                }
              </p>
              <ContentLink
                href="/lexicon-lab/experience/?example=station#practice"
                className="guide-use"
              >
                {"Begin the station lesson"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">{"Italian · First purchases"}</span>
              <h3>{"A visit to the market"}</h3>
              <p>
                {
                  "Start by naming what you want. The rest of the exchange gives that request context. On the second pass, recall the phrase before looking down at the three possible answers."
                }
              </p>
              <ContentLink
                href="/lexicon-lab/experience/?example=market#practice"
                className="guide-use"
              >
                {"Begin the market lesson"}
              </ContentLink>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
