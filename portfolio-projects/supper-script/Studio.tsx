import type { CSSProperties } from "react";
import { ContentLink } from "@/components/ContentLink";
import "./studio.css";
export default function Studio() {
  return (
    <>
      <div className="studio-content">
        <section className="workspace-intro">
          <h1>{"Recipe kitchen"}</h1>
          <p>
            {
              "Scale a recipe, arrange the week’s meals and combine the ingredients into one shopping list."
            }
          </p>
        </section>
        <section id="recipes">
          <small>{"RECIPE INDEX"}</small>
          <h2>{"From the kitchen"}</h2>
          <div className="filters">
            <label>
              {"Cooking time"}
              <select id="time">
                <option value="all">{"Any duration"}</option>
                <option value="25">{"25 minutes or less"}</option>
                <option value="30">{"30 minutes or less"}</option>
              </select>
            </label>
            <label>
              {"Main ingredient"}
              <select id="ingredient">
                <option value="all">{"All ingredients"}</option>
                <option>{"Grains"}</option>
                <option>{"Legumes"}</option>
                <option>{"Eggs"}</option>
              </select>
            </label>
          </div>
          <div id="cards" className="cards"></div>
        </section>
        <section className="recipe" id="recipe">
          <div>
            <small>{"RECIPE NOTEBOOK"}</small>
            <h2 id="recipeTitle" data-motion-result=""></h2>
            <p id="intro"></p>
            <label>
              {"Servings"}
              <select id="serves" defaultValue="2">
                <option>{"1"}</option>
                <option>{"2"}</option>
                <option>{"3"}</option>
                <option>{"4"}</option>
                <option>{"6"}</option>
              </select>
            </label>
            <h3>{"Ingredients"}</h3>
            <ul id="ingredients"></ul>
          </div>
          <div>
            <h3>{"At the stove"}</h3>
            <ol id="steps"></ol>
            <p id="tip" className="aside"></p>
            <div className="add">
              <label>
                {"Add to day"}
                <select id="day"></select>
              </label>
              <button id="add">{"Add to menu"}</button>
            </div>
            <p id="notice" aria-live="polite" data-motion-result=""></p>
          </div>
        </section>
        <section id="menu">
          <small>{"WEEKLY PLANNER"}</small>
          <h2>{"Your supper menu"}</h2>
          <p>
            {
              "Choose portions in the recipe notebook. Adding a new dish to the same day replaces that day’s supper."
            }
          </p>
          <div className="planner">
            <div>
              <h3>{"This week"}</h3>
              <button id="pair-meals" type="button">Plan two tomato suppers</button><p id="pair-note" role="status"></p><div id="week"></div>
            </div>
            <div className="shopping">
              <h3>{"Shopping list"}</h3>
              <p>{"Combined amounts for all the meals in your week."}</p>
              <ul id="shopping"></ul>
            </div>
          </div>
        </section>
        <section
          className="project-guide"
          style={
            {
              "--guide-bg": "#eae7d5",
              "--guide-fg": "#303c33",
            } as CSSProperties
          }
          aria-labelledby="guide-heading"
        >
          <div className="guide-head">
            <h2 id="guide-heading">{"Cook for the week you have"}</h2>
            <p>
              {
                "Three ways into the recipe box, with quantities already set for the table. Open a recipe to read its method, then add it to a day and check the combined shopping list."
              }
            </p>
          </div>
          <div className="guide-grid">
            <article className="guide-item">
              <span className="guide-meta">{"Tomato orzo · 30 minutes"}</span>
              <h3>{"A quiet dinner for two"}</h3>
              <p>
                {
                  "Toast the orzo briefly before adding tomato and stock. Keep an eye on the base of the pan as the pasta softens. Fold in the beans near the end to keep their shape."
                }
              </p>
              <ContentLink
                href="/supper-script/experience/?guide=0#recipe"
                className="guide-use"
              >
                {"Cook the orzo for two"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">
                {"Ginger chickpeas · 25 minutes"}
              </span>
              <h3>{"Four bowls to share"}</h3>
              <p>
                {
                  "Prepare the couscous while the chickpeas take on the ginger. Keep the base and topping separate until serving so every bowl gets both soft grains and a generous spoonful of chickpeas."
                }
              </p>
              <ContentLink
                href="/supper-script/experience/?guide=1#recipe"
                className="guide-use"
              >
                {"Cook the chickpeas for four"}
              </ContentLink>
            </article>
            <article className="guide-item">
              <span className="guide-meta">
                {"Lentil and spinach skillet · 20 minutes"}
              </span>
              <h3>{"A quick solo supper"}</h3>
              <p>
                {
                  "Let the lentils warm through before adding the greens. A single portion makes a useful test of the recipe scaler: check how the measured ingredients change, then add the dish to the menu."
                }
              </p>
              <ContentLink
                href="/supper-script/experience/?guide=2#recipe"
                className="guide-use"
              >
                {"Cook the skillet for one"}
              </ContentLink>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
