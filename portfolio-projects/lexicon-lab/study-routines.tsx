import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <nav className="jump" aria-label="On this page">
        <ContentLink href="#section-0">{"Ten minutes, three days"}</ContentLink>
        <ContentLink href="#section-1">
          {"Fifteen minutes, twice a week"}
        </ContentLink>
        <ContentLink href="#section-2">
          {"Twenty minutes, one weekend morning"}
        </ContentLink>
      </nav>
      <section className="chapter" id="section-0">
        <div>
          <span className="kind">{"Chicago · Lunch break"}</span>
          <h2>{"Ten minutes, three days"}</h2>
        </div>
        <div>
          <p>
            {
              "On Monday, read a short café exchange with the translation in view. On Wednesday, answer each prompt before checking the options. On Friday, replay both sides of the conversation."
            }
          </p>
          <p>
            {
              "Set Spanish, ten minutes and three weekdays in the planner. After your last session, jot down the one line that still takes effort."
            }
          </p>
          <aside className="note">
            <strong>{"Try next"}</strong>
            {
              "Replace the drink in your order and keep the same polite closing."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-1">
        <div>
          <span className="kind">{"Lyon · Evening routine"}</span>
          <h2>{"Fifteen minutes, twice a week"}</h2>
        </div>
        <div>
          <p>
            {
              "Use one session to read the station scene in French. Use the next to recall it from a destination and a departure time written on paper."
            }
          </p>
          <p>
            {
              "Set French and fifteen minutes on two days. Read the feedback after each answer and repeat the whole exchange at the end."
            }
          </p>
          <aside className="note">
            <strong>{"Try next"}</strong>
            {"Ask for the platform before looking at your written prompt."}
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-2">
        <div>
          <span className="kind">
            {"Seattle to Bologna · Travel preparation"}
          </span>
          <h2>{"Twenty minutes, one weekend morning"}</h2>
        </div>
        <div>
          <p>
            {
              "Start with the Italian market lesson. Spend five minutes on the first attempt, five reviewing feedback and ten acting out the exchange with a partner."
            }
          </p>
          <p>
            {
              "Set Italian and a weekend practice day. Keep the same market scene for a second week before introducing new purchases."
            }
          </p>
          <aside className="note">
            <strong>{"Try next"}</strong>
            {
              "Ask for a different quantity, then say the price question without the phrasebook."
            }
          </aside>
        </div>
      </section>
      <p className="more">
        <ContentLink href="/lexicon-lab/phrasebook/">
          {"Explore phrasebook"}
        </ContentLink>
      </p>
    </>
  );
}
