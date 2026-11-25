/** Mount the museum planner controls inside their React route. */
export function mount({ document }) {
  const exhibits = [
    {
      name: "Orbit Table",
      subject: "Space",
      minutes: 20,
      art: "orbit",
      color: "#e3ee76",
      copy: "Roll a marble into the gravity well. Change its starting speed and watch the path tighten.",
    },
    {
      name: "Echo Alcove",
      subject: "Motion",
      minutes: 15,
      art: "wave",
      color: "#b7a1d8",
      copy: "Speak into the listening tubes and compare how sound travels through three winding paths.",
    },
    {
      name: "Rainbow Factory",
      subject: "Light",
      minutes: 25,
      art: "prism",
      color: "#fd966a",
      copy: "Turn a prism in a beam of white light, then line up mirrors to paint a wall with colour.",
    },
    {
      name: "Crater Kitchen",
      subject: "Space",
      minutes: 15,
      art: "crater",
      color: "#afbfe9",
      copy: "Drop different sizes of spheres into a soft lunar tray and compare the craters they leave.",
    },
    {
      name: "Gear Garden",
      subject: "Motion",
      minutes: 20,
      art: "gear",
      color: "#fed886",
      copy: "Connect a train of cogs to lift a paper flower. Swap one wheel to see the speed change.",
    },
    {
      name: "Shadow Theatre",
      subject: "Light",
      minutes: 10,
      art: "shadow",
      color: "#e9aed2",
      copy: "Slide paper puppets between a lamp and a screen to make tiny characters tower over the stage.",
    },
  ];
  const byId = (id) => document.getElementById(id);
  const cards = byId("cards"),
    filter = byId("filter"),
    budget = byId("budget");
  let selected = [];
  function updateCards() {
    cards.replaceChildren();
    exhibits.forEach((item, i) => {
      if (filter.value !== "All subjects" && filter.value !== item.subject)
        return;
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML =
        '<div aria-hidden="true" class="art ' +
        item.art +
        '" style="--tone:' +
        item.color +
        '"><i></i></div><div class="content"><span class="tag">' +
        item.subject +
        " · " +
        item.minutes +
        " min</span><h3>" +
        item.name +
        "</h3><p>" +
        item.copy +
        '</p><button class="add" type="button" data-stop="' +
        i +
        '"></button></div>';
      cards.append(card);
    });
    syncPlan();
  }
  function syncPlan() {
    cards.querySelectorAll("button").forEach((btn) => {
      const i = Number(btn.dataset.stop),
        on = selected.includes(i);
      btn.setAttribute("aria-pressed", String(on));
      btn.textContent = on ? "Added to plan" : "Add to plan";
      btn.setAttribute(
        "aria-label",
        (on ? "Remove " : "Add ") +
          exhibits[i].name +
          (on ? " from" : " to") +
          " visit plan",
      );
    });
    const list = byId("stops");
    list.replaceChildren();
    selected.forEach((i) => {
      const row = document.createElement("li"),
        remove = document.createElement("button");
      row.append(exhibits[i].name + " · " + exhibits[i].minutes + " min ");
      remove.type = "button";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", "Remove " + exhibits[i].name);
      remove.dataset.stop = i;
      row.append(remove);
      list.append(row);
    });
    const minutes = selected.reduce((sum, i) => sum + exhibits[i].minutes, 0),
      time = Number(budget.value),
      left = time - minutes;
    byId("bar").style.width = Math.min(100, (minutes / time) * 100) + "%";
    byId("status").textContent =
      minutes +
      " min planned · " +
      (left < 0 ? -left + " min over budget" : left + " min free");
    byId("tip").textContent =
      left < 0
        ? "Remove a stop or choose a longer visit."
        : selected.length
          ? "Exhibit times are estimates. Allow extra time to move between stops."
          : "Add exhibits in the order you want to explore them.";
    try {
      localStorage.setItem(
        "paper-moon-plan-v1",
        JSON.stringify({ selected, budget: budget.value }),
      );
    } catch {}
  }
  try {
    const plan = JSON.parse(localStorage.getItem("paper-moon-plan-v1"));
    if (plan && Array.isArray(plan.selected)) {
      selected = [
        ...new Set(
          plan.selected.filter((i) => Number.isInteger(i) && exhibits[i]),
        ),
      ];
      if (["30", "60", "90", "120"].includes(plan.budget))
        budget.value = plan.budget;
    }
  } catch {}
  filter.addEventListener("change", updateCards);
  budget.addEventListener("change", syncPlan);
  cards.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const i = Number(btn.dataset.stop);
    selected = selected.includes(i)
      ? selected.filter((x) => x !== i)
      : [...selected, i];
    syncPlan();
  });
  byId("stops").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const i = Number(btn.dataset.stop),
      pos = selected.indexOf(i);
    selected = selected.filter((x) => x !== i);
    syncPlan();
    const buttons = byId("stops").querySelectorAll("button");
    (buttons[Math.min(pos, buttons.length - 1)] || budget).focus();
  });
  const requestedSubject = new URLSearchParams(location.search).get("subject");
  if (["Space", "Light", "Motion"].includes(requestedSubject))
    filter.value = requestedSubject;
  updateCards();
}
