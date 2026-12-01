import Link from "next/link";
import { Frame, Eyebrow, Action, Photo, Metrics } from "./shared";
import { Icon } from "./icons";
import { BASE_PATH, stops } from "./campaign";

export default function MidnightSpokeHome() {
  return (
    <Frame current={BASE_PATH}>
      <section className="cover" aria-labelledby="cover-title">
        <Photo
          name="northbank"
          alt="A cyclist cuts across a wet Northbank street beneath streaks of amber light."
          priority
        />
        <div className="cover-shade" />
        <div className="shell cover-inner">
          <div className="cover-copy">
            <Eyebrow>Northbank night cycling</Eyebrow>
            <h1 id="cover-title" className="display">
              After
              <br />
              <em>dark.</em>
            </h1>
            <p>
              A 7.4 km night ride through railway arches, riverside light and
              the quiet streets of Northbank.
            </p>
            <div className="actions">
              <Action href={`${BASE_PATH}/route`} icon="route">
                Explore the route
              </Action>
              <Link className="text-link light-link" href={`${BASE_PATH}/ride`}>
                Read the ride story
              </Link>
            </div>
          </div>
          <div className="cover-credit">
            <Icon name="pin" size={16} /> Northbank, Luma City
          </div>
        </div>
      </section>
      <div className="metrics-band">
        <Metrics />
      </div>
      <section className="paper">
        <div className="shell editorial">
          <div className="editorial-copy">
            <Eyebrow>The ride story</Eyebrow>
            <h2 className="section-title">
              A city on
              <br />
              <em>two wheels.</em>
            </h2>
            <p>
              Under the railway arches, you hear the freewheels before you see
              the riders. By the time the group reaches the water, the shop
              windows are the brightest things on the street.
            </p>
            <Link className="text-link" href={`${BASE_PATH}/ride`}>
              Inside the night ride
            </Link>
          </div>
          <figure className="print">
            <Photo
              name="glassline"
              alt="A rider under the riverside flyover in the blue evening light."
            />
            <figcaption>
              <span>Glassline waterfront</span>
              <span>20:10</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="route-index">
        <div className="shell route-index-inner">
          <div>
            <Eyebrow>The Northbank loop</Eyebrow>
            <h2 className="section-title">
              Three stops.
              <br />
              <em>One evening.</em>
            </h2>
            <Action href={`${BASE_PATH}/route`} icon="route" secondary>
              Open route map
            </Action>
          </div>
          <ol>
            {stops.map((stop) => (
              <li key={stop.id}>
                <Link href={`${BASE_PATH}/route#${stop.id}`}>
                  <span className="stop-no">{stop.number}</span>
                  <span>
                    <small>{stop.role}</small>
                    <strong>{stop.name}</strong>
                  </span>
                  <span className="time">{stop.time}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Frame>
  );
}
