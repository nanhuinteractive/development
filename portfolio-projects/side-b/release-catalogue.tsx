import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <section className="stories" aria-label="Release notes" id="studies">
        <article>
          <div className="meta">{"Relay Field · Signal Drift"}</div>
          <div>
            <h2>{"Detroit listening brief"}</h2>
            <ContentLink className="text-action" href="/side-b/experience/?release=signal-drift#signal-drift">Audition this release</ContentLink>
            <p>
              {
                "An eight-step phrase has a springy middle register and a rounded triangle-wave lead. Hear it once for the small interruptions in the beat, then follow the octave leap on the second pass."
              }
            </p>
            <dl>
              <dt>{"Tempo / character"}</dt>
              <dd>{"104 BPM · Broken beat"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Night Transfer · Last Platform"}</div>
          <div>
            <h2>{"Berlin listening brief"}</h2>
            <ContentLink className="text-action" href="/side-b/experience/?release=last-platform#last-platform">Audition this release</ContentLink>
            <p>
              {
                "A compact sequence climbs against a firmer pulse. The sawtooth edge catches on the rhythm and gives a small speaker something to bite into. Compare the high point of the loop with the way it restarts."
              }
            </p>
            <dl>
              <dt>{"Tempo / character"}</dt>
              <dd>{"122 BPM · Midnight electro"}</dd>
            </dl>
          </div>
        </article>
        <article>
          <div className="meta">{"Soft Circuit · Leaf Pattern"}</div>
          <div>
            <h2>{"Lyon listening brief"}</h2>
            <ContentLink className="text-action" href="/side-b/experience/?release=leaf-pattern#leaf-pattern">Audition this release</ContentLink>
            <p>
              {
                "The slower sine-wave piece leaves more space between attacks. Notice how the upper notes hold the melody together while the pulse keeps moving below. Finish the sequence here for a quieter landing."
              }
            </p>
            <dl>
              <dt>{"Tempo / character"}</dt>
              <dd>{"86 BPM · Ambient pulses"}</dd>
            </dl>
          </div>
        </article>
      </section>
      <div className="more">
        <ContentLink href="/side-b/experience/#releases" className="cta">
          {"Play the releases"}
        </ContentLink>
        <ContentLink href="/side-b/listening-sessions/">
          {"Listening sessions"}
        </ContentLink>
      </div>
    </>
  );
}
