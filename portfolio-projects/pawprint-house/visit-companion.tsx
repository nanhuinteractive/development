import { ContentLink } from "@/components/ContentLink";
import { ReadingExercise } from "@/components/ReadingExercise";

export default function Edition() {
  return (
    <>
      <div className="notebook">
        <article className="lesson">
          <span className="label">{"Before the hello"}</span>
          <h2>{"Bring a weekday example"}</h2>
          <p>
            {
              "Write down when the household wakes, when people leave, and which rooms remain quiet. A specific Tuesday tells the team more than a broad description such as “fairly busy”."
            }
          </p>
        </article>
        <article className="lesson">
          <span className="label">{"During the visit"}</span>
          <h2>{"Let the resident choose the distance"}</h2>
          <p>
            {
              "Ask where to sit and wait for the team’s introduction. Notice when the resident approaches, looks away, or returns to a familiar spot. There is time to ask what those behaviours usually mean for this individual."
            }
          </p>
        </article>
        <article className="lesson">
          <span className="label">{"After the visit"}</span>
          <h2>{"Compare observations with the profile"}</h2>
          <p>
            {
              "Note one detail you already knew and one question you still have. Return to the shortlist and read the care notes before deciding which resident you would like to meet again."
            }
          </p>
        </article>
      </div>
      <ReadingExercise
        title="Choose a conversation starter"
        prompt="Pick the topic you want to bring to your first meeting."
        options={[
          "Changes in the household",
          "Play and quiet time",
          "Introducing new visitors",
        ]}
        answers={[
          "Ask: “What usually helps this resident settle when a familiar routine changes?” Describe the change you have in mind.",
          "Ask: “What signs tell you a game has finished and this resident would like a break?” Share one example from your own day.",
          "Ask: “Where does this resident like to be when someone new arrives?” Let the team guide the first interaction.",
        ]}
      >
        <ContentLink href="/pawprint-house/experience/#adopt">
          {"Open meet the residents"}
        </ContentLink>
      </ReadingExercise>
    </>
  );
}
