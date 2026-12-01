import { Frame, Eyebrow, Action } from "../shared";
import { BASE_PATH, stops } from "../campaign";
import RouteExplorer from "../route-drawing";

export const metadata = { title: "The Route" };

export default function RoutePage() {
  return (
    <Frame current={`${BASE_PATH}/route`}>
      <section className="atlas-section">
        <div className="shell">
          <Eyebrow>Northbank / Route atlas</Eyebrow>
          <div className="page-title-row">
            <h1 className="display">
              The night <em>loop.</em>
            </h1>
            <p>
              Trace 7.4 km through Northbank, from the railway arches to the
              steps by the river.
            </p>
          </div>
          <RouteExplorer />
        </div>
      </section>
      <section id="stages" className="paper">
        <div className="shell notes-section">
          <div className="section-heading">
            <Eyebrow>Field notes</Eyebrow>
            <h2 className="section-title">
              Along the <em>way.</em>
            </h2>
          </div>
          <ol className="field-notes">
            {stops.map((s) => (
              <li id={s.id} key={s.id}>
                <div className="field-time">
                  {s.time}
                  <small>{s.distance}</small>
                </div>
                <div>
                  <span className="mono">{s.role}</span>
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                  <p className="cue">{s.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <Action href={`${BASE_PATH}/guide`} icon="book" secondary>
            Read the rider guide
          </Action>
        </div>
      </section>
    </Frame>
  );
}
