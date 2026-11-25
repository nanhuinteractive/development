import { ContentLink } from "@/components/ContentLink";
import { ReadingExercise } from "@/components/ReadingExercise";

export default function Edition() {
  return (
    <>
      <div className="notebook">
        <article className="lesson">
          <span className="label">{"Before the stove"}</span>
          <h2>{"Choose the pan around the task"}</h2>
          <p>
            {
              "A broad pan gives orzo room to toast and helps rice spread into a thinner layer. Picture a 25 cm (10 in) base as a starting reference and scale up when the portions would crowd it."
            }
          </p>
        </article>
        <article className="lesson">
          <span className="label">{"While it cooks"}</span>
          <h2>{"Prepare the finishing ingredients"}</h2>
          <p>
            {
              "Chop parsley while the orzo simmers or slice the onion while the eggs cook. Keep additions in the order they will enter the pan, especially when the final few minutes move quickly."
            }
          </p>
        </article>
        <article className="lesson">
          <span className="label">{"After planning"}</span>
          <h2>{"Read the combined list once"}</h2>
          <p>
            {
              "Add each dinner and its serving count first. Check your cupboard against the resulting list, paying attention to cooked beans versus dry pasta and volume measures versus weights."
            }
          </p>
        </article>
      </div>
      <ReadingExercise
        title="Find a cooking approach"
        prompt="Choose what matters tonight to see a fitting recipe."
        options={[
          "A spoonable one-pan meal",
          "A flexible dish for several bowls",
          "A short greens-led supper",
        ]}
        answers={[
          "Tomato orzo with soft white beans finishes in one pan. Fold the beans in after the pasta has softened and loosen the mixture if it tightens.",
          "Ginger chickpeas on couscous keeps the base and topping separate. Open the four-person edition to scale both parts together.",
          "The green lentil and spinach skillet takes about 20 minutes. Add the spinach near the end to keep its texture distinct.",
        ]}
      >
        <ContentLink href="/supper-script/experience/#recipes">
          {"Open recipe kitchen"}
        </ContentLink>
      </ReadingExercise>
    </>
  );
}
