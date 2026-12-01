import { Frame, Eyebrow, Action, Photo } from "../shared";
import { BASE_PATH } from "../campaign";

export const metadata = { title: "The Ride Story" };

export default function RidePage() {
  return (
    <Frame current={`${BASE_PATH}/ride`}>
      <section className="story-cover">
        <Photo
          name="lantern"
          priority
          alt="Two riders gather in a pool of amber light beneath the railway arches."
        />
        <div className="shell story-cover-inner">
          <Eyebrow>Northbank / Ride journal</Eyebrow>
          <h1 className="display">
            The night
            <br />
            <em>shift.</em>
          </h1>
        </div>
      </section>
      <section className="paper">
        <div className="shell journal">
          <aside>
            <p className="mono">Northbank, Luma City</p>
            <p>19:45 — 20:40</p>
            <span className="journal-line" />
          </aside>
          <article>
            <p className="standfirst">
              There’s a moment under the arches when the riders stop talking.
              Someone clips in. A freewheel ticks. Then the whole group begins
              to move.
            </p>
            <h2>Out of the yard</h2>
            <p>
              Lantern Yard smells of rain on brick. The last delivery van has
              gone and the shutters are down along the quay. One rider waits for
              a friend to adjust a light. The rest coast slowly enough to hear
              them catch up.
            </p>
            <p>
              Past the loading bays, the buildings sit a little further apart. A
              strip of blue opens between the rooftops. For the first time that
              evening, you can see the river.
            </p>
          </article>
        </div>
      </section>
      <figure className="journal-photo">
        <Photo
          name="glassline"
          alt="Bridge columns and pools of light along the damp Glassline waterfront."
        />
        <figcaption>
          Glassline waterfront <span>/</span> 20:10
        </figcaption>
      </figure>
      <section className="paper">
        <div className="shell journal journal-last">
          <aside>
            <p className="mono">At the water</p>
            <p>Glassline to Northbank Steps</p>
          </aside>
          <article>
            <h2>The long way home</h2>
            <p>
              At Glassline, a passing train turns each pane of the footbridge
              gold in turn. The bikes lean against the rail. For a few minutes
              everyone faces the water.
            </p>
            <p>
              The last stretch folds back towards the arches. At Northbank
              Steps, the riders take the front wheels down to the plaza one at a
              time. Someone sits on the lowest step, helmet still on. Nobody
              looks ready to leave.
            </p>
            <Action href={`${BASE_PATH}/route`} icon="route" secondary>
              Trace the ride
            </Action>
          </article>
        </div>
      </section>
    </Frame>
  );
}
