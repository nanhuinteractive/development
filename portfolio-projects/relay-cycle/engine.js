/** Mount the bike builder controls inside their React route. */
export function mount({ document }) {
  const bike = document.querySelector("#bike"),
    ctx = bike.getContext("2d"),
    form = document.querySelector("#builder");
  const colors = { Forest: "#28583f", Vermilion: "#b84829", Marine: "#345a83" },
    extras = {
      rack: ["Rear carrier", 95],
      guards: ["Fenders", 65],
      light: ["Dynamo lamp", 140],
    };
  const price = (n) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);
  function path(points, color, width) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function circle(x, y, r, color, width) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    if (width) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.fill();
    }
  }
  function arc(x, y, r, a, b, color, width) {
    ctx.beginPath();
    ctx.arc(x, y, r, a, b);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function draw(paint, parts) {
    const steel = "#757b70",
      rubber = "#222d26",
      frame = colors[paint],
      rear = [221, 365],
      front = [777, 365],
      bb = [472, 380],
      seat = [429, 193],
      head = [669, 167],
      fork = [684, 214];
    ctx.clearRect(0, 0, 1000, 570);
    ctx.save();
    ctx.translate(505, 506);
    ctx.scale(1, 0.04);
    const shadow = ctx.createRadialGradient(0, 0, 80, 0, 0, 420);
    shadow.addColorStop(0, "rgba(47,51,40,.30)");
    shadow.addColorStop(1, "rgba(47,51,40,0)");
    circle(0, 0, 420, shadow);
    ctx.restore();
    for (const [x, y] of [rear, front]) {
      circle(x, y, 139, rubber, 14);
      circle(x, y, 130, "#ba9b70", 5);
      circle(x, y, 125, "#7b8177", 4);
      for (let i = 0; i < 36; i++) {
        const a = (i * Math.PI) / 18,
          b = a + (i % 2 ? 0.58 : -0.58);
        path(
          [
            [x + 9 * Math.cos(b), y + 9 * Math.sin(b)],
            [x + 124 * Math.cos(a), y + 124 * Math.sin(a)],
          ],
          "#90988b",
          1.3,
        );
      }
      circle(x, y, 10, steel);
      circle(x, y, 4, rubber);
    }
    if (parts.includes("guards"))
      for (const [x, y] of [rear, front]) {
        arc(x, y, 151, Math.PI * 1.03, Math.PI * 1.93, "#7e8577", 6);
        path(
          [
            [x, y],
            [x - 145, y - 35],
          ],
          steel,
          3,
        );
      }
    if (parts.includes("rack")) {
      path(
        [
          [110, 207],
          [303, 207],
        ],
        rubber,
        8,
      );
      path([[125, 209], rear, [295, 209]], steel, 5);
      path(
        [
          [292, 207],
          [432, 196],
        ],
        steel,
        4,
      );
    }
    path([rear, seat], frame, 8);
    path([rear, bb], frame, 8);
    path([bb, seat, head], frame, 15);
    path([bb, fork, head], frame, 18);
    path([fork, front], frame, 12);
    path(
      [
        [665, 166],
        [650, 121],
        [685, 113],
      ],
      steel,
      9,
    );
    path(
      [
        [680, 114],
        [710, 107],
        [728, 87],
      ],
      rubber,
      12,
    );
    path(
      [
        [425, 190],
        [415, 152],
      ],
      steel,
      10,
    );
    path(
      [
        [378, 145],
        [404, 147],
        [448, 140],
      ],
      "#78482e",
      14,
    );
    ctx.save();
    ctx.translate(548, 304);
    ctx.rotate(-0.66);
    ctx.fillStyle = "#fff6d9";
    ctx.font = "bold 19px Arial";
    ctx.fillText("R E L A Y", 0, 0);
    ctx.restore();
    circle(...bb, 31, rubber, 5);
    circle(...bb, 23, steel, 2);
    path(
      [
        [221, 352],
        [470, 349],
      ],
      rubber,
      3,
    );
    path(
      [
        [221, 377],
        [472, 410],
      ],
      rubber,
      3,
    );
    circle(...bb, 8, steel);
    path([bb, [506, 413]], steel, 7);
    path(
      [
        [493, 415],
        [518, 413],
      ],
      rubber,
      8,
    );
    path(
      [
        [444, 353],
        [456, 352],
      ],
      rubber,
      6,
    );
    if (parts.includes("light")) {
      path(
        [
          [686, 194],
          [717, 173],
        ],
        steel,
        5,
      );
      circle(725, 169, 14, rubber);
      path(
        [
          [736, 159],
          [737, 178],
        ],
        "#f3bf57",
        7,
      );
    }
    bike.setAttribute(
      "aria-label",
      paint +
        " City One bicycle" +
        (parts.length
          ? " with " + parts.map((k) => extras[k][0]).join(", ")
          : ""),
    );
  }
  function update() {
    const paint = form.elements.paint.value,
      parts = Array.from(
        form.querySelectorAll("input[type=checkbox]:checked"),
        (e) => e.value,
      );
    draw(paint, parts);
    document.querySelector("#finish").textContent = paint + " enamel";
    const rows = [["City One · " + paint, 895], ...parts.map((p) => extras[p])];
    document.querySelector("#items").replaceChildren(
      ...rows.map(([label, cost]) => {
        const row = document.createElement("div");
        row.className = "line";
        const name = document.createElement("span"),
          amount = document.createElement("span");
        name.textContent = label;
        amount.textContent = price(cost);
        row.append(name, amount);
        return row;
      }),
    );
    document.querySelector("#total").textContent = price(
      rows.reduce((sum, row) => sum + row[1], 0),
    );
  }
  function rememberBuild() {
    try {
      sessionStorage.setItem(
        "relay-build",
        JSON.stringify({
          paint: form.elements.paint.value,
          parts: [...form.querySelectorAll("input[type=checkbox]:checked")].map(
            (i) => i.value,
          ),
        }),
      );
    } catch {}
  }
  const builds = {
    portland: { paint: "Forest", parts: ["rack", "guards"] },
    utrecht: { paint: "Marine", parts: ["guards", "light"] },
  };
  let chosen;
  try {
    chosen = JSON.parse(sessionStorage.getItem("relay-build"));
  } catch {}
  const build = new URLSearchParams(location.search).get("build");
  if (Object.hasOwn(builds, build)) chosen = builds[build];
  if (
    chosen &&
    Object.hasOwn(colors, chosen.paint) &&
    Array.isArray(chosen.parts)
  ) {
    form.elements.paint.value = chosen.paint;
    form
      .querySelectorAll("input[type=checkbox]")
      .forEach((i) => (i.checked = chosen.parts.includes(i.value)));
  }
  rememberBuild();
  form.addEventListener("change", () => {
    update();
    rememberBuild();
  });
  document.querySelector("#reset").addEventListener("click", () => {
    form.reset();
    update();
    rememberBuild();
  });
  document
    .querySelector("#print")
    .addEventListener("click", () => window.print());
  update();
}
