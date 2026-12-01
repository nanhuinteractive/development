import { Frame, Eyebrow, Action, Photo } from "../shared";
import { BASE_PATH, stops } from "../campaign";

export const metadata = { title: "Rider Guide" };

const kit = [
  "Front and rear lights, charged",
  "Helmet and a reflective layer",
  "Water bottle",
  "Spare tube, pump and basic tools",
];

const faqs = [
  [
    "Is this a real ride?",
    "Midnight Spoke Loop is a fictional campaign by Nanhu Interactive. Luma City and its stops are imagined. There are no tickets, registrations or scheduled meetups.",
  ],
  [
    "What is the pace like?",
    "The story follows a social ride with a pause at Glassline. The sample schedule allows 55 minutes for the 7.4 km route, including the stop.",
  ],
  [
    "Can I use the map for directions?",
    "The map illustrates the three stops in the story. The streets, address and route are fictional.",
  ],
  [
    "Can I explore the site with less motion?",
    "Yes. The site follows your device’s reduced-motion preference. You can also read every stop in the route notes below the map.",
  ],
];

export default function GuidePage() {
  return (
    <Frame current={`${BASE_PATH}/guide`}>
      <section className="guide-top">
        <div className="shell guide-head">
          <div>
            <Eyebrow>Northbank / Rider guide</Eyebrow>
            <h1 className="display">
              Before
              <br />
              <em>rollout.</em>
            </h1>
            <p>
              The meeting point, the evening plan and the kit for a night on two
              wheels.
            </p>
          </div>
          <figure>
            <Photo
              name="lantern"
              priority
              alt="The illuminated brick arches at the fictional Lantern Yard meeting point."
            />
          </figure>
        </div>
      </section>
      <div className="paper">
        <div className="shell guide-body">
          <p className="concept-note">
            Midnight Spoke Loop is a portfolio concept. The ride, meeting point
            and schedule are fictional.
          </p>
          <div className="guide-pair">
            <section id="location">
              <Eyebrow>Meeting point</Eyebrow>
              <h2 className="section-title">
                Lantern <em>Yard.</em>
              </h2>
              <p>
                Under the old railway arches, where the loading bays meet the
                waterfront.
              </p>
              <address id="address">
                12 Lantern Quay
                <br />
                Northbank, Luma City
              </address>
              <Action href={`${BASE_PATH}/route`} icon="route" secondary>
                View the route
              </Action>
            </section>
            <section>
              <Eyebrow>Evening plan</Eyebrow>
              <h2 className="section-title">
                Ride <em>times.</em>
              </h2>
              <dl className="schedule">
                {[
                  ["19:30", "Gather and check lights"],
                  ...stops.map((s) => [s.time, s.name]),
                ].map(([t, n]) => (
                  <div key={t}>
                    <dt>{t}</dt>
                    <dd>{n}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>
          <div className="guide-pair kit-row">
            <section>
              <Eyebrow>Equipment</Eyebrow>
              <h2 className="section-title">
                The kit <em>check.</em>
              </h2>
              <p>Tick each item as you pack.</p>
              <div className="kit">
                {kit.map((item) => (
                  <label key={item}>
                    <input type="checkbox" />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </section>
            <section>
              <Eyebrow>Rider FAQ</Eyebrow>
              <h2 className="section-title">
                Good to <em>know.</em>
              </h2>
              <div className="faq">
                {faqs.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
          <div className="guide-pair smallprint">
            <section id="privacy">
              <h2>Privacy</h2>
              <p>
                This demo has no contact form, registration or analytics. The
                hosting service may process ordinary web requests. Studio links
                open Nanhu Interactive’s website.
              </p>
            </section>
            <section id="contact">
              <h2>Studio contact</h2>
              <p>
                For design or development enquiries about the campaign, get in
                touch with the studio.
              </p>
              <a
                className="text-link"
                href="https://nanhuinteractive.dev/contact"
              >
                Contact Nanhu Interactive
              </a>
            </section>
          </div>
        </div>
      </div>
    </Frame>
  );
}
