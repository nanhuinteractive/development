import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <nav className="jump" aria-label="On this page">
        <ContentLink href="#section-0">{"Order one coffee"}</ContentLink>
        <ContentLink href="#section-1">{"Ask for the platform"}</ContentLink>
        <ContentLink href="#section-2">{"Ask for fruit"}</ContentLink>
      </nav>
      <section className="chapter" id="section-0">
        <div>
          <span className="kind">{"Spanish · Madrid café"}</span>
          <h2>{"Order one coffee"}</h2>
        </div>
        <div>
          <p>
            {
              "Un café, por favor. — One coffee, please. ¿Cuánto cuesta? — How much does it cost? Muchas gracias. — Thank you very much."
            }
          </p>
          <p>
            {
              "For a role-play in a Chicago classroom, have one partner take the order. Switch roles and repeat at a natural pace."
            }
          </p>
          <aside className="note">
            <strong>{"Notice"}</strong>
            {
              "Por favor belongs to the request. Gracias closes the exchange after the other person has helped."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-1">
        <div>
          <span className="kind">{"French · Lyon station"}</span>
          <h2>{"Ask for the platform"}</h2>
        </div>
        <div>
          <p>
            {
              "Bonjour. Quel quai pour Paris ? — Hello. Which platform for Paris? Merci beaucoup. — Thank you very much."
            }
          </p>
          <p>
            {
              "Point to the destination on an imaginary departure board. Ask the question, pause for the reply and repeat the destination back."
            }
          </p>
          <aside className="note">
            <strong>{"Notice"}</strong>
            {
              "Quai is the platform. Keep the destination attached to the question so the listener knows which service you mean."
            }
          </aside>
        </div>
      </section>
      <section className="chapter" id="section-2">
        <div>
          <span className="kind">{"Italian · Bologna market"}</span>
          <h2>{"Ask for fruit"}</h2>
        </div>
        <div>
          <p>
            {
              "Due mele, per favore. — Two apples, please. Quanto costa? — How much does it cost? Grazie. — Thank you."
            }
          </p>
          <p>
            {
              "A partner acts as the stallholder. Try asking for one apple, una mela, then return to two apples, due mele."
            }
          </p>
          <aside className="note">
            <strong>{"Notice"}</strong>
            {
              "Mela becomes mele in the plural. Practise the quantity and noun together so the pair feels like one unit."
            }
          </aside>
        </div>
      </section>
      <p className="more">
        <ContentLink href="/lexicon-lab/study-routines/">
          {"Explore study routines"}
        </ContentLink>
      </p>
    </>
  );
}
