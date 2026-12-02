/** Mount the trail atlas controls inside their React route. */
export function mount({ document, onLeave }) {
  const trails = [
    [
      "Fern Hollow",
      "Easy",
      3.4,
      80,
      "Loop",
      "The fern-lined path follows Alder Brook beneath a low canopy. A small rise opens onto the meadow before the trail curves back along the water.",
      [0, 2, 3, 5, 3, 5, 8, 10, 7, 3, 0],
    ],
    [
      "Larch Pass",
      "Moderate",
      8.2,
      370,
      "Out and back",
      "The path climbs steadily through larch woods to a saddle between two low summits. The return retraces the same corridor, with wide views across the basin.",
      [0, 2, 4, 5, 8, 12, 13, 12, 8, 5, 4, 2, 0],
    ],
    [
      "Copper Edge",
      "Hard",
      14.6,
      860,
      "Loop",
      "A long climb from the valley floor reaches a rust-coloured ridge. The traverse crosses three distinct rises before descending by a broad grassy shoulder.",
      [0, 2, 5, 8, 13, 10, 15, 11, 14, 9, 6, 3, 0],
    ],
    [
      "Reedwater Bend",
      "Easy",
      5.7,
      95,
      "Loop",
      "A gentle lakeside track passes reed beds and open shallows. The far side of the loop leaves the shore for a short stretch of birch woodland.",
      [0, 1, 2, 2, 1, 1, 2, 3, 2, 1, 0],
    ],
    [
      "Sable Tor",
      "Moderate",
      4.8,
      290,
      "Out and back",
      "A compact hillside walk rises from the old quarry to an exposed stone outcrop. The final bend reveals a view down the length of Fallow Vale.",
      [0, 2, 6, 7, 10, 13, 10, 7, 6, 2, 0],
    ],
    [
      "High Fell Circuit",
      "Hard",
      11.3,
      690,
      "Loop",
      "Two sustained climbs link the eastern fells. A sheltered saddle divides the ascent, followed by an open descent above the headwaters.",
      [0, 3, 6, 11, 14, 10, 7, 10, 14, 16, 12, 7, 3, 0],
    ],
  ];
  const distance = document.querySelector("#distance"),
    difficulty = document.querySelector("#difficulty"),
    routes = document.querySelector("#routes"),
    detail = document.querySelector("#detail");
  function list() {
    const visible = trails.filter(
      (t) =>
        (difficulty.value === "any" || difficulty.value === t[1]) &&
        (distance.value === "any" ||
          (distance.value === "short"
            ? t[2] < 5
            : distance.value === "mid"
              ? t[2] >= 5 && t[2] <= 10
              : t[2] > 10)),
    );
    document.querySelector("#count").textContent =
      visible.length + " " + (visible.length === 1 ? "trail" : "trails");
    routes.replaceChildren();
    for (const t of visible) {
      const el = document.createElement("article");
      el.className = "row";
      el.innerHTML =
        '<strong class="name">' +
        t[0] +
        "</strong><small>" +
        t[1] +
        "</small><small>" +
        t[2] +
        " km / " +
        (t[2] * 0.621371).toFixed(1) +
        " mi</small>";
      const button = document.createElement("button");
      button.textContent = "Route notes";
      button.setAttribute("aria-label", "Route notes for " + t[0]);
      button.onclick = () => openRoute(t);
      el.append(button);
      routes.append(el);
    }
    if (!visible.length) {
      routes.innerHTML =
        '<div class="empty"><p>No routes match these filters.</p><button>Clear filters</button></div>';
      routes.querySelector("button").onclick = () => {
        distance.value = difficulty.value = "any";
        list();
        distance.focus();
      };
    }
  }
  function openRoute(t) {
    const landmarks = {
      "Fern Hollow":["Alder Brook entrance","Meadow crossing"],
      "Larch Pass":["Lower larch woods","Pass saddle"],
      "Copper Edge":["Valley approach","First ridge rise"],
      "Reedwater Bend":["Lakeside entrance","Birch woodland"],
      "Sable Tor":["Old quarry","Stone outcrop"],
      "High Fell Circuit":["Eastern fell gate","Sheltered saddle"]
    };
    document.querySelector("#notes").innerHTML =
      '<h2 id="route-title">' +
      t[0] +
      '</h2><dl class="facts">' +
      [
        ["Distance", t[2] + " km / " + (t[2] * 0.621371).toFixed(1) + " mi"],
        ["Ascent", t[3] + " m / " + Math.round(t[3] * 3.28084) + " ft"],
        ["Difficulty", t[1]],
        ["Type", t[4]],
        ["Illustrative trailhead", landmarks[t[0]][0]],
        ["Route review point", landmarks[t[0]][1]],
      ]
        .map(([a, b]) => "<div><dt>" + a + "</dt><dd>" + b + "</dd></div>")
        .join("") +
      "</dl><p>" +
      t[5] +
      '</p><h3>Elevation profile</h3><canvas id="profile" role="img" aria-label="Illustrative elevation profile of ' +
      t[0] +
      '"></canvas><div class="key"><small>Start · 0 km</small><small>Finish · ' +
      t[2] +
      " km</small></div>";
    const save = document.createElement("button");
    save.type = "button";
    save.dataset.compareRoute = "";
    save.textContent = "Keep this route for comparison";
    save.onclick = () => detail.close();
    document.querySelector("#notes").append(save);
    detail.showModal();
    const c = document.querySelector("#profile"),
      ctx = c.getContext("2d");
    c.width = 800;
    c.height = 210;
    const levels = t[6],
      max = Math.max(...levels);
    ctx.beginPath();
    levels.forEach((n, i) => {
      const x = (i * 800) / (levels.length - 1),
        y = 190 - (n / max) * 155;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.strokeStyle = "#be4d22";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.lineTo(800, 210);
    ctx.lineTo(0, 210);
    ctx.fillStyle = "#6f8a6a";
    ctx.fill();
  }
  const query = new URLSearchParams(location.search);
  for (const [key, field] of [
    ["distance", distance],
    ["difficulty", difficulty],
  ]) {
    const value = query.get(key);
    if ([...field.options].some((o) => o.value === value)) field.value = value;
  }
  distance.onchange = difficulty.onchange = list;
  list();
  function draw() {
    const canvas = document.querySelector("#terrain"),
      w = canvas.clientWidth,
      h = canvas.clientHeight,
      scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext("2d");
    ctx.scale(scale, scale);
    ctx.fillStyle = "#244a40";
    ctx.fillRect(0, 0, w, h);
    const step = 10,
      cols = Math.ceil(w / step) + 1,
      rows = Math.ceil(h / step) + 1,
      grid = [];
    for (let j = 0; j < rows; j++) {
      grid[j] = [];
      for (let i = 0; i < cols; i++) {
        const x = (i * step - w * 0.7) / 150,
          y = (j * step - h * 0.45) / 150;
        grid[j][i] =
          Math.sin(x * 1.3 + y * 0.4) * 0.65 +
          Math.cos(y * 1.55 - x * 0.31) * 0.87 +
          Math.sin(x * 2.5 + y * 1.7) * 0.22 +
          Math.cos(x * 0.9 - y * 3.1) * 0.13;
      }
    }
    for (let k = -23; k <= 23; k++) {
      const level = k / 12;
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) {
        for (let i = 0; i < cols - 1; i++) {
          const a = grid[j][i],
            b = grid[j][i + 1],
            c = grid[j + 1][i + 1],
            d = grid[j + 1][i],
            pts = [];
          function edge(v, u, x, y, dx, dy) {
            if (v > level !== u > level) {
              const f = (level - v) / (u - v);
              pts.push([(i + x + dx * f) * step, (j + y + dy * f) * step]);
            }
          }
          edge(a, b, 0, 0, 1, 0);
          edge(b, c, 1, 0, 0, 1);
          edge(c, d, 1, 1, -1, 0);
          edge(d, a, 0, 1, 0, -1);
          for (let s = 0; s + 1 < pts.length; s += 2) {
            ctx.moveTo(...pts[s]);
            ctx.lineTo(...pts[s + 1]);
          }
        }
      }
      ctx.strokeStyle = k % 5 === 0 ? "#a8b783" : "#738e72";
      ctx.lineWidth = k % 5 === 0 ? 1.3 : 0.7;
      ctx.stroke();
    }
    const route = [
      [0.52, 0.76],
      [0.57, 0.72],
      [0.59, 0.63],
      [0.65, 0.64],
      [0.67, 0.56],
      [0.72, 0.52],
      [0.7, 0.44],
      [0.74, 0.41],
      [0.77, 0.34],
      [0.82, 0.36],
      [0.85, 0.29],
      [0.9, 0.24],
    ];
    ctx.beginPath();
    route.forEach(([x, y], i) =>
      i ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h),
    );
    ctx.lineWidth = 4;
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#ffac62";
    ctx.stroke();
    for (const [x, y] of [route[0], route.at(-1)]) {
      ctx.beginPath();
      ctx.arc(x * w, y * h, 6, 0, 7);
      ctx.fillStyle = "#ffe7b1";
      ctx.fill();
      ctx.strokeStyle = "#233b32";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  const observer = new ResizeObserver(draw);
  observer.observe(document.querySelector(".hero"));
  onLeave(() => observer.disconnect());
}
