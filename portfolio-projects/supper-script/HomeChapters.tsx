import "./home.css";
import type { CSSProperties } from "react";
import { Photo } from "@/components/Photo";
import { ContentLink } from "@/components/ContentLink";
import { ExampleTabs } from "@/components/ExampleTabs";

export default function HomeChapters() {
  return (
    <>
      <section
        className="home-catalogue recipe"
        style={{ "--home-wash": "#d8dfbf" } as CSSProperties}
        aria-labelledby="home-picks"
      >
        <div className="home-intro">
          <h2 id="home-picks">{"On the weeknight menu"}</h2>
          <p>
            {
              "Choose by the time you have and the pan you want to use. Each recipe opens at the portion size shown below."
            }
          </p>
        </div>
        <div className="home-cards">
          <article className="home-unit">
            <Photo src="/media/supper-script/dish-0.webp" alt="" />
            <small>{"30 minutes · Two bowls"}</small>
            <h3>{"Tomato orzo with soft white beans"}</h3>
            <p>
              {
                "Toast the orzo in oil before the tomatoes and stock go in. The beans join near the end, when the pasta is tender enough to spoon into a bowl."
              }
            </p>
            <div className="home-end">
              <small>{"Grains · One wide pan"}</small>
              <ContentLink href="/supper-script/experience/?recipe=0&serves=2#recipe">
                {"Cook orzo for two"}
              </ContentLink>
            </div>
          </article>
          <article className="home-unit">
            <Photo src="/media/supper-script/dish-1.webp" alt="" />
            <small>{"25 minutes · Four bowls"}</small>
            <h3>{"Ginger chickpeas on couscous"}</h3>
            <p>
              {
                "Let the couscous absorb the stock under a lid while the chickpeas simmer with grated ginger and cumin. Fluff the grains just before serving."
              }
            </p>
            <div className="home-end">
              <small>{"Legumes · Family supper"}</small>
              <ContentLink href="/supper-script/experience/?recipe=1&serves=4#recipe">
                {"Cook chickpeas for four"}
              </ContentLink>
            </div>
          </article>
          <article className="home-unit">
            <Photo src="/media/supper-script/dish-2.webp" alt="" />
            <small>{"20 minutes · One plate"}</small>
            <h3>{"Green lentil and spinach skillet"}</h3>
            <p>
              {
                "Warm the lentils before folding in the spinach. A compact choice for an evening when you want a complete supper and very little washing up."
              }
            </p>
            <div className="home-end">
              <small>{"Legumes · Solo supper"}</small>
              <ContentLink href="/supper-script/experience/?recipe=2&serves=1#recipe">
                {"Cook the skillet for one"}
              </ContentLink>
            </div>
          </article>
        </div>
      </section>
      <section
        id="in-practice"
        className="practice"
        data-brand="supper-script"
        data-paper="ledger"
        aria-labelledby="practice-title"
      >
        <div className="practice-intro">
          <div>
            <p className="practice-label">{"Website in practice"}</p>
            <h2 id="practice-title">
              {"Carry a recipe from the screen to the grocery aisle."}
            </h2>
          </div>
          <p>
            {
              "Planning dinner often means adapting quantities and remembering what several meals share. The recipe kitchen scales each ingredient list and combines chosen days into one shopping list."
            }
          </p>
        </div>
        <ExampleTabs labels={["Dinner for two", "Four at the table"]}>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Put the orzo on a weekday menu."}</h3>
              <p>
                {
                  "Open the tomato orzo for two and add it to a day. Check the beans, orzo and stock against the shopping list. A second dish that uses the same ingredient adds to its quantity."
                }
              </p>
              <p className="handoff">
                <strong>{"For the reader"}</strong>
                {
                  "The list follows the portions actually selected. There is one place to check how much stock the week calls for before shopping."
                }
              </p>
              <ContentLink
                href="/supper-script/experience/?recipe=0&serves=2#recipe"
                className="practice-launch"
              >
                {"Cook the orzo for two"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Shopping-list excerpt"}</figcaption>
              <span className="proof-name">{"Tomato orzo"}</span>
              <dl>
                <div>
                  <dt>{"Orzo"}</dt>
                  <dd>{"150 g"}</dd>
                </div>
                <div>
                  <dt>{"Cooked white beans"}</dt>
                  <dd>{"200 g"}</dd>
                </div>
                <div>
                  <dt>{"Vegetable stock"}</dt>
                  <dd>{"450 ml"}</dd>
                </div>
              </dl>
            </figure>
          </div>
          <div className="example-panel">
            <div className="case-copy">
              <h3>{"Scale the couscous before buying groceries."}</h3>
              <p>
                {
                  "Open the ginger chickpeas for four. The recipe doubles its two-person quantities, including the ginger. Add it to another day to see shared tomatoes and oil combine with the first dinner."
                }
              </p>
              <p className="handoff">
                <strong>{"For the publisher"}</strong>
                {
                  "The recipe earns a return visit. Readers can come back for the quantities they chose and for the method when it is time to cook."
                }
              </p>
              <ContentLink
                href="/supper-script/experience/?recipe=1&serves=4#recipe"
                className="practice-launch"
              >
                {"Cook the chickpeas for four"}
              </ContentLink>
            </div>
            <figure className="proof-sheet">
              <figcaption>{"Shopping-list excerpt"}</figcaption>
              <span className="proof-name">{"Ginger chickpeas"}</span>
              <dl>
                <div>
                  <dt>{"Couscous"}</dt>
                  <dd>{"280 g"}</dd>
                </div>
                <div>
                  <dt>{"Cooked chickpeas"}</dt>
                  <dd>{"520 g"}</dd>
                </div>
                <div>
                  <dt>{"Fresh ginger"}</dt>
                  <dd>{"24 g"}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </ExampleTabs>
      </section>
      <section className="home-feature" aria-labelledby="home-feature-title">
        <div>
          <small>{"The shopping edit"}</small>
          <h2 id="home-feature-title">{"One list for two dinners"}</h2>
        </div>
        <div>
          <p>
            {
              "Put the orzo on Monday and ginger chickpeas on Wednesday. Both recipes use chopped tomatoes, vegetable stock and olive oil. The menu collects the quantities under each ingredient, so you can check the cupboard once."
            }
          </p>
          <p>
            {
              "Set the servings before adding a dish to its day. If your plans change, remove that meal and the shopping list updates to match the rest of your week."
            }
          </p>
          <ContentLink href="/supper-script/experience/#menu">
            {"Open the weekly menu"}
          </ContentLink>
        </div>
      </section>
    </>
  );
}
