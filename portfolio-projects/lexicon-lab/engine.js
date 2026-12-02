/** Mount the lesson studio controls inside their React route. */
export function mount({ document }) {
  const courses = [
    {
      name: "Spanish",
      scene: "At the café",
      color: "#a0492e",
      paper: "#f2dcc3",
      level: "A1 · First exchanges",
      goal: "Order a drink, ask the price and close a polite exchange.",
      rhythm: "Four short sessions on greetings, orders, numbers and thanks.",
      context:
        "You have stepped into a neighbourhood café. Choose a phrase that fits each moment.",
      q: [
        [
          "Ask for one coffee.",
          ["Un café, por favor.", "Hasta mañana.", "La cuenta, por favor."],
          0,
          "Un café, por favor means “One coffee, please.”",
        ],
        [
          "Ask how much it costs.",
          ["¿Dónde está?", "¿Cuánto cuesta?", "¿Qué hora es?"],
          1,
          "¿Cuánto cuesta? asks the price of one item.",
        ],
        [
          "Thank the person at the counter.",
          ["Perdón.", "Buenas noches.", "Muchas gracias."],
          2,
          "Muchas gracias means “Thank you very much.”",
        ],
        ["At a bookshop, ask the price of a notebook.", ["Hasta mañana.", "¿Cuánto cuesta?", "Muchas gracias."], 1, "The question you used at the café also works in a shop."],
      ],
    },
    {
      name: "French",
      scene: "At the station",
      color: "#35567b",
      paper: "#dae5e5",
      level: "A1 · First journeys",
      goal: "Find a platform, choose a ticket and thank a station attendant.",
      rhythm:
        "Four short sessions on places, tickets, directions and polite questions.",
      context:
        "You are buying a ticket for a day trip. Practise a short exchange with a station attendant.",
      q: [
        [
          "Request a one-way ticket.",
          [
            "Un aller simple, s’il vous plaît.",
            "À demain.",
            "Une table pour deux.",
          ],
          0,
          "Un aller simple is a one-way ticket.",
        ],
        [
          "Ask where platform three is.",
          [
            "Quel âge avez-vous ?",
            "Où est le quai trois ?",
            "Comment allez-vous ?",
          ],
          1,
          "Où est means “Where is,” and le quai means “the platform.”",
        ],
        [
          "Politely thank the attendant.",
          ["Bonsoir.", "À bientôt.", "Merci beaucoup."],
          2,
          "Merci beaucoup means “Thank you very much.”",
        ],
        ["A museum guide hands back your bag. Thank them.", ["Merci beaucoup.", "Où est le quai trois ?", "Un aller simple."], 0, "Merci beaucoup works here just as it did at the station."],
      ],
    },
    {
      name: "Italian",
      scene: "At the market",
      color: "#727333",
      paper: "#e5e6c6",
      level: "A1 · First purchases",
      goal: "Ask for fruit, discuss a quantity and finish a market visit.",
      rhythm: "Four short sessions on foods, quantities, prices and farewells.",
      context:
        "At the market, a vendor is arranging fruit. Practise specifying an item and a quantity.",
      q: [
        [
          "Ask for two apples.",
          [
            "Due mele, per favore.",
            "Una pera, grazie.",
            "Tre arance, per favore.",
          ],
          0,
          "Due means “two” and mele means “apples.”",
        ],
        [
          "Ask for half a kilo.",
          ["Un litro.", "Mezzo chilo.", "Tre metri."],
          1,
          "Mezzo chilo means “half a kilo.”",
        ],
        [
          "Say goodbye politely.",
          ["Buon appetito.", "Prego.", "Arrivederci."],
          2,
          "Arrivederci is a polite way to say goodbye.",
        ],
        ["Leave a bakery after paying. Say goodbye.", ["Tre metri.", "Una pera.", "Arrivederci."], 2, "The farewell carries over from the market."],
      ],
    },
  ];
  const el = (id) => document.getElementById(id),
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let idx = 0,
    step = 0,
    answer = null,
    graded = false,
    score = 0;
  courses.forEach((c, i) => {
    const card = document.createElement("article");
    card.className = "course";
    card.style.setProperty("--paper", c.paper);
    card.style.setProperty("--accent", c.color);
    card.innerHTML =
      "<small>" +
      c.level +
      "</small><h3>" +
      c.name +
      "</h3><p>" +
      c.goal +
      "</p><dl><dt>Course format</dt><dd>" +
      c.rhythm +
      "</dd><dt>Sample scenario</dt><dd>" +
      c.scene +
      "</dd></dl>";
    let b = document.createElement("button");
    b.textContent = "Try " + c.name;
    b.onclick = () => {
      begin(i);
      document.querySelector("#practice").scrollIntoView();
      el("course").focus({ preventScroll: true });
    };
    card.append(b);
    el("cards").append(card);
    for (const id of ["course", "planned"])
      el(id).add(new Option(c.name + " · " + c.scene, i));
  });
  for (const d of days) {
    let label = document.createElement("label"),
      input = document.createElement("input");
    input.type = "checkbox";
    input.value = d;
    label.append(input, d);
    el("days").append(label);
  }
  function begin(i) {
    idx = i;
    step = score = 0;
    el("course").value = i;
    el("context").textContent = courses[i].context;
    render();
  }
  function render() {
    const c = courses[idx],
      q = c.q[step];
    answer = null;
    graded = false;
    el("lessonTitle").textContent = c.scene;
    el("feedback").textContent = "";
    el("answers").replaceChildren();
    el("repeat").hidden = true;
    el("next").hidden = false;
    el("next").disabled = true;
    el("next").textContent = "Check answer";
    el("progress").textContent =
      c.name + " · Question " + (step + 1) + " of " + c.q.length;
    el("prompt").textContent = q[0];
    q[1].forEach((text, i) => {
      let b = document.createElement("button");
      b.textContent = text;
      b.setAttribute("aria-pressed", "false");
      b.onclick = () => {
        answer = i;
        for (const x of el("answers").children)
          x.setAttribute("aria-pressed", String(x === b));
        el("next").disabled = false;
      };
      el("answers").append(b);
    });
  }
  function completed() {
    let c = courses[idx];
    el("progress").textContent = c.name + " · Lesson complete";
    el("prompt").textContent =
      "You answered " + score + " of " + c.q.length + " correctly.";
    el("answers").replaceChildren();
    el("feedback").textContent =
      "Say the phrases aloud, then try the exchange again from memory.";
    el("next").hidden = true;
    el("repeat").hidden = false;
    el("repeat").focus();
  }
  if ("speechSynthesis" in window) {
    const listen = document.createElement("button");
    listen.type = "button";
    listen.textContent = "Hear the selected phrase";
    el("answers").after(listen);
    listen.onclick = () => {
      const question = courses[idx].q[step];
      if (!question) return;
      const phrase = new SpeechSynthesisUtterance(question[1][answer ?? question[2]]);
      phrase.lang = ["es-ES", "fr-FR", "it-IT"][idx];
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(phrase);
    };
  }
  el("next").onclick = () => {
    if (!graded && answer !== null) {
      const q = courses[idx].q[step];
      graded = true;
      const ok = answer === q[2];
      if (ok) score++;
      el("feedback").textContent =
        (ok ? "Correct. " : "Correct answer: " + q[1][q[2]] + " ") + q[3];
      for (const b of el("answers").children) b.disabled = true;
      el("next").textContent = step === courses[idx].q.length - 1 ? "Finish lesson" : "Next question";
    } else if (graded) {
      step++;
      if (step === courses[idx].q.length) completed();
      else {
        render();
        el("answers").firstElementChild.focus();
      }
    }
  };
  el("course").onchange = (e) => begin(+e.target.value);
  el("repeat").onclick = () => begin(idx);
  const storeKey = "lexicon-lab-study-plan";
  let plan = null;
  function showPlan(p) {
    el("planned").value = p.course;
    el("minutes").value = p.minutes;
    for (const b of el("days").querySelectorAll("input"))
      b.checked = p.days.includes(b.value);
    el("saved").textContent =
      courses[p.course].name +
      " · " +
      p.days.join(", ") +
      " · " +
      p.minutes +
      " minutes per session (" +
      p.days.length * p.minutes +
      " minutes per week).";
    el("clear").hidden = false;
  }
  el("plan").onsubmit = (e) => {
    e.preventDefault();
    let selected = [...el("days").querySelectorAll("input:checked")].map(
      (x) => x.value,
    );
    if (!selected.length) {
      el("saved").textContent = "Choose at least one study day.";
      return;
    }
    plan = {
      course: +el("planned").value,
      minutes: +el("minutes").value,
      days: selected,
    };
    showPlan(plan);
    try {
      localStorage.setItem(storeKey, JSON.stringify(plan));
    } catch {
      el("saved").textContent += " Saved for this visit only.";
    }
  };
  el("clear").onclick = () => {
    try {
      localStorage.removeItem(storeKey);
    } catch {}
    plan = null;
    el("plan").reset();
    el("clear").hidden = true;
    el("saved").textContent = "Study plan cleared.";
  };
  try {
    let p = JSON.parse(localStorage.getItem(storeKey));
    if (
      p &&
      Number.isInteger(p.course) &&
      courses[p.course] &&
      [10, 15, 20].includes(p.minutes) &&
      Array.isArray(p.days) &&
      p.days.length &&
      p.days.every((d) => days.includes(d))
    )
      showPlan(p);
  } catch {}
  begin(0);
}
