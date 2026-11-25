import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="case-grid">
        <article className="case">
          <span className="location">
            {"Boston, Massachusetts · US concept"}
          </span>
          <h2>{"The two-person kitchen"}</h2>
          <p>
            {
              "Two housemates take turns cooking after work. They want a first dish made from shelf-stable ingredients and a second evening built around green vegetables."
            }
          </p>
          <h3>{"Monday orzo, Thursday lentils"}</h3>
          <p>
            {
              "Start with tomato orzo and white beans for two. Later in the week, choose the lentil and spinach skillet for two. The shopping list combines matching ingredients as both nights are added."
            }
          </p>
          <p>
            {
              "A 10 in (25 cm) skillet is a useful reference when picturing this compact workspace. Choose a pan that holds your selected portions comfortably."
            }
          </p>
          <ContentLink
            href="/supper-script/experience/?recipe=0&serves=2#recipe"
            className="button"
          >
            {"Open the Monday orzo"}
          </ContentLink>
        </article>
        <article className="case">
          <span className="location">{"Ghent, Belgium · EU concept"}</span>
          <h2>{"The four-bowl supper"}</h2>
          <p>
            {
              "Four friends share a midweek meal. The brief calls for food that can be arranged at the table, with a grain base and a topping served separately."
            }
          </p>
          <h3>{"Ginger chickpeas for four"}</h3>
          <p>
            {
              "Open the chickpeas with the portion selector set to four. Prepare the couscous while the topping comes together, then bring both to the table so each guest builds their own bowl."
            }
          </p>
          <p>
            {
              "Add the meal to Friday in the menu planner. Compare the shopping list before and after selecting another evening for the same recipe."
            }
          </p>
          <ContentLink
            href="/supper-script/experience/?recipe=1&serves=4#recipe"
            className="button"
          >
            {"Open the four-bowl recipe"}
          </ContentLink>
        </article>
      </div>
    </>
  );
}
