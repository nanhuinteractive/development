import { ContentLink } from "@/components/ContentLink";
import { ReadingExercise } from "@/components/ReadingExercise";

export default function Edition() {
  return (
    <>
      <div className="notebook">
        <article className="lesson">
          <span className="label">{"Sunny settings"}</span>
          <h2>{"Give each silhouette a job"}</h2>
          <p>
            {
              "Rosemary provides an upright structure, lavender softens the outline, and nasturtium introduces a trailing edge. Compare the spacing from your usual view through the door."
            }
          </p>
        </article>
        <article className="lesson">
          <span className="label">{"Part sun"}</span>
          <h2>{"Separate vigorous growers"}</h2>
          <p>
            {
              "Use individual containers for mint, parsley and viola so each can be moved or replaced on its own. Note which pots receive sun early and which stay bright after midday."
            }
          </p>
        </article>
        <article className="lesson">
          <span className="label">{"Bright indirect light"}</span>
          <h2>{"Compose with leaf scale"}</h2>
          <p>
            {
              "Aspidistra brings broad leaves, the bird’s nest fern forms a rosette, and the spider plant adds narrow arching foliage. Check local conditions and seasonal shelter before choosing varieties."
            }
          </p>
        </article>
      </div>
      <ReadingExercise
        title="Pick a planting position"
        prompt="Match an observation from the balcony to a starting palette."
        options={[
          "The same edge catches sun most of the day",
          "A patch of light moves through for a few hours",
          "The space is bright but rarely receives a direct beam",
        ]}
        answers={[
          "Start with the sunny palette. Compare rosemary and lavender as upright anchors and use nasturtium to soften an exposed edge.",
          "Try the part-sun palette. Use separate pots so the placement of mint, parsley and viola can change as you observe the space.",
          "Explore the bright-indirect palette. Change the layout before committing to plants and check your local seasonal temperatures.",
        ]}
      >
        <ContentLink href="/small-plot/experience/#planner">
          {"Open garden planner"}
        </ContentLink>
      </ReadingExercise>
    </>
  );
}
