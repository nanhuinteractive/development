/** Mount the recipe kitchen controls inside their React route. */
export function mount({ document, asset }) {
  const recipePhotos = [
    "/media/supper-script/dish-0.webp",
    "/media/supper-script/dish-1.webp",
    "/media/supper-script/dish-2.webp",
    "/media/supper-script/dish-3.webp",
  ];
  const recipes = [
    {
      name: "Tomato orzo with soft white beans",
      time: 30,
      type: "Grains",
      intro:
        "A loose, spoonable pasta with sweet tomato, tender beans and a bright finish of parsley. A wide pan helps the orzo cook evenly.",
      items: [
        ["Orzo", 150, "g"],
        ["Cooked white beans", 200, "g"],
        ["Chopped tomatoes", 250, "g"],
        ["Vegetable stock", 450, "ml"],
        ["Olive oil", 1, "tbsp"],
        ["Parsley", 8, "g"],
      ],
      steps: [
        "Warm the oil in a wide pan over medium heat. Scatter in the orzo and stir for two minutes until lightly toasted.",
        "Add the tomatoes and stock. Bring to a gentle bubble, then lower the heat and cook for 10 minutes, stirring the base often.",
        "Fold in the drained white beans and simmer for another 4–6 minutes, adding a splash of water if the pasta looks dry.",
        "When the orzo is just tender, remove from the heat. Fold in chopped parsley and let the pan stand for two minutes before serving.",
      ],
      tip: "For a looser bowl, stir in warm stock just before serving.",
    },
    {
      name: "Ginger chickpeas on couscous",
      time: 25,
      type: "Legumes",
      intro:
        "Warm ginger and cumin meet tender chickpeas on fluffy couscous. Keep the grains covered while the chickpeas simmer.",
      items: [
        ["Couscous", 140, "g"],
        ["Cooked chickpeas", 260, "g"],
        ["Ginger", 12, "g"],
        ["Ground cumin", 1, "tsp"],
        ["Chopped tomatoes", 200, "g"],
        ["Vegetable stock", 170, "ml"],
        ["Olive oil", 1, "tbsp"],
      ],
      steps: [
        "Pour boiling stock over the couscous in a heatproof bowl. Cover and leave for 8 minutes.",
        "Meanwhile, grate the ginger. Heat the oil in a skillet, stir in ginger and cumin, and cook gently for one minute.",
        "Stir in tomatoes and drained chickpeas. Simmer for 10–12 minutes, pressing a few chickpeas against the side of the pan to thicken the sauce.",
        "Loosen the couscous with a fork. Divide it between bowls and spoon the ginger chickpeas over the top.",
      ],
      tip: "The chickpea mixture also works as a filling for flatbreads.",
    },
    {
      name: "Green lentil and spinach skillet",
      time: 20,
      type: "Legumes",
      intro:
        "A fast, savoury skillet with crisp carrot coins, leafy spinach and a lemon dressing. Start with cooked lentils.",
      items: [
        ["Cooked green lentils", 300, "g"],
        ["Baby spinach", 100, "g"],
        ["Carrot", 150, "g"],
        ["Lemon juice", 2, "tbsp"],
        ["Olive oil", 1, "tbsp"],
        ["Ground cumin", 0.5, "tsp"],
      ],
      steps: [
        "Slice the carrot into thin rounds. Warm the oil in a large skillet, add the carrot and cook for 6–8 minutes, turning occasionally.",
        "Add cumin and stir for 30 seconds. Tip in the drained lentils with a splash of water and cook until steaming.",
        "Add spinach a handful at a time and stir until the leaves soften. Let excess water cook away.",
        "Take the pan off the heat, stir through the lemon juice and taste before serving warm.",
      ],
      tip: "Slice the carrot thinly so it browns before the lentils go in.",
    },
    {
      name: "Pepper and egg breakfast rice",
      time: 35,
      type: "Eggs",
      intro:
        "Fresh rice, sweet pepper and soft egg ribbons. A short rest between pot and skillet keeps the grains separate.",
      items: [
        ["Basmati rice", 140, "g"],
        ["Sweet pepper", 140, "g"],
        ["Egg", 2, "each"],
        ["Spring onion", 25, "g"],
        ["Olive oil", 1, "tbsp"],
        ["Soy sauce", 1, "tbsp"],
      ],
      steps: [
        "Rinse the rice. Cook in 230 ml water per 140 g of rice, covered over low heat, for about 12 minutes after it reaches a simmer. Turn off the heat and rest for 5 minutes.",
        "Meanwhile, dice the pepper and slice the spring onion. Beat the eggs in a bowl.",
        "Warm half the oil in a wide skillet, pour in the eggs and stir until set. Slide onto a plate.",
        "Add the remaining oil and stir-fry the pepper for 4 minutes. Fold in rice, egg, spring onion and soy sauce. Toss until evenly coated and serve hot.",
      ],
      tip: "A wide skillet exposes more grains to the hot surface.",
    },
  ];
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const $ = (id) => document.getElementById(id);
  let active = 0,
    plan = {};
  try {
    const data = JSON.parse(localStorage.getItem("supper-script-week") || "{}");
    for (const day of days) {
      const m = data?.[day];
      if (
        m &&
        Number.isInteger(m.recipe) &&
        recipes[m.recipe] &&
        [1, 2, 3, 4, 6].includes(m.serves)
      )
        plan[day] = m;
    }
  } catch {}
  function save() {
    try {
      localStorage.setItem("supper-script-week", JSON.stringify(plan));
    } catch {}
  }
  function amount(n) {
    return new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(n);
  }
  function drawCards() {
    const match = recipes
      .map((r, i) => ({ r, i }))
      .filter(
        ({ r }) =>
          ($("time").value === "all" || r.time <= Number($("time").value)) &&
          ($("ingredient").value === "all" || r.type === $("ingredient").value),
      );
    $("cards").innerHTML =
      match
        .map(
          ({ r, i }) =>
            '<button class="card" data-recipe="' +
            i +
            '" aria-pressed="' +
            (i === active) +
            '"><img src="' +
            asset(recipePhotos[i]) +
            '" alt=""><small>' +
            r.time +
            " min · " +
            r.type +
            "</small><strong>" +
            r.name +
            "</strong></button>",
        )
        .join("") || "<p>No recipes match. Try another time or ingredient.</p>";
  }
  function recipe() {
    const r = recipes[active];
    $("recipeTitle").textContent = r.name;
    $("intro").textContent = r.intro;
    $("ingredients").innerHTML = r.items
      .map(
        ([name, n, u]) =>
          "<li>" +
          amount((n * Number($("serves").value)) / 2) +
          " " +
          (u === "each" ? "" : u + " ") +
          name +
          "</li>",
      )
      .join("");
    $("steps").innerHTML = r.steps.map((s) => "<li>" + s + "</li>").join("");
    $("tip").textContent = r.tip;
  }
  function week() {
    const shopping = new Map();
    $("week").innerHTML = days
      .map((d) => {
        const m = plan[d];
        if (m) {
          recipes[m.recipe].items.forEach(([name, n, u]) => {
            const prev = shopping.get(name) || { n: 0, u };
            prev.n += (n * m.serves) / 2;
            shopping.set(name, prev);
          });
        }
        return (
          '<div class="row"><b>' +
          d +
          "</b><span>" +
          (m
            ? recipes[m.recipe].name +
              " · " +
              m.serves +
              " serving" +
              (m.serves === 1 ? "" : "s")
            : "Open") +
          "</span>" +
          (m
            ? '<button data-remove="' +
              d +
              '" aria-label="Remove ' +
              d +
              ' meal">Remove</button>'
            : "") +
          "</div>"
        );
      })
      .join("");
    $("shopping").innerHTML =
      Array.from(shopping)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(
          ([name, { n, u }]) =>
            "<li>" + name + " — " + amount(n) + " " + u + "</li>",
        )
        .join("") || "<li>Add a meal to start your list.</li>";
  }
  $("day").innerHTML = days.map((d) => "<option>" + d + "</option>").join("");
  $("cards").onclick = (e) => {
    const b = e.target.closest("[data-recipe]");
    if (!b) return;
    active = Number(b.dataset.recipe);
    $("notice").textContent = "";
    drawCards();
    recipe();
    $("recipeTitle").tabIndex = -1;
    $("recipeTitle").focus();
  };
  $("time").onchange = $("ingredient").onchange = drawCards;
  $("serves").onchange = recipe;
  $("add").onclick = () => {
    const day = $("day").value;
    plan[day] = { recipe: active, serves: Number($("serves").value) };
    save();
    week();
    $("notice").textContent = recipes[active].name + " added to " + day + ".";
  };
  $("pair-meals").onclick = () => {
    const free = days.filter(day => !plan[day]);
    if (free.length < 2) {
      $("pair-note").textContent = "Two free days are needed. Remove a meal or choose individual days.";
      return;
    }
    plan[free[0]] = { recipe: 0, serves: 2 };
    plan[free[1]] = { recipe: 1, serves: 4 };
    save(); week();
    $("pair-note").textContent = "Tomato orzo and ginger chickpeas share tomatoes, stock and olive oil. Their amounts are combined in the shopping list.";
  };
  $("week").onclick = (e) => {
    const d = e.target.closest("[data-remove]")?.dataset.remove;
    if (!d) return;
    delete plan[d];
    save();
    week();
    $("notice").textContent = d + " meal removed.";
  };
  const edition = new URLSearchParams(location.search);
  const requestedRecipe = Number(edition.get("recipe"));
  if (
    edition.has("recipe") &&
    Number.isInteger(requestedRecipe) &&
    recipes[requestedRecipe]
  )
    active = requestedRecipe;
  if (
    [...$("serves").options].some(
      (option) => option.value === edition.get("serves"),
    )
  )
    $("serves").value = edition.get("serves");
  drawCards();
  recipe();
  week();
}
