/** Mount the garden planner controls inside their React route. */
export function mount({ document }) {
  const get = (id) => document.getElementById(id);
  function drawArt() {
    const c = get("art").getContext("2d");
    let seed = 421;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    c.fillStyle = "#e6dfc2";
    c.fillRect(0, 0, 960, 660);
    c.fillStyle = "#f8e8a3";
    c.beginPath();
    c.arc(725, 100, 116, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#9cad8d";
    c.fillRect(0, 451, 960, 209);
    c.strokeStyle = "#64826d";
    c.lineWidth = 7;
    for (let i = 0; i < 12; i++) {
      c.beginPath();
      c.moveTo(i * 95, 300);
      c.lineTo(i * 95, 456);
      c.stroke();
    }
    c.fillStyle = "#64826d";
    c.fillRect(0, 295, 960, 9);
    const leaves = ["#213f32", "#426243", "#657e43", "#86924d"];
    function leaf(x, y, angle, len, thick, color) {
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(len * 0.25, -thick, len * 0.74, -thick, len, 0);
      c.bezierCurveTo(len * 0.7, thick * 0.9, len * 0.3, thick * 0.75, 0, 0);
      c.fillStyle = color;
      c.fill();
      c.strokeStyle = "#e9dfa155";
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(len * 0.88, 0);
      c.stroke();
      c.restore();
    }
    function pot(x, y, w, h, color, detail) {
      c.fillStyle = "#34453344";
      c.beginPath();
      c.ellipse(x + 25, y + h, w * 0.65, h * 0.14, 0, 0, 7);
      c.fill();
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(x - w / 2, y);
      c.lineTo(x + w / 2, y);
      c.lineTo(x + w * 0.36, y + h);
      c.quadraticCurveTo(x, y + h + 8, x - w * 0.36, y + h);
      c.closePath();
      c.fill();
      c.strokeStyle = detail;
      c.lineWidth = 3;
      for (let i = -3; i <= 3; i++) {
        c.beginPath();
        c.moveTo(x + w * i * 0.12, y + 10);
        c.lineTo(x + w * i * 0.09, y + h - 4);
        c.stroke();
      }
      c.fillStyle = color;
      c.fillRect(x - w * 0.53, y - 4, w * 1.06, 14);
      c.fillStyle = detail;
      c.fillRect(x - w * 0.53, y + 7, w * 1.06, 3);
    }
    function shrub(x, y, height, spread, count, broad) {
      for (let i = 0; i < count; i++) {
        let dx = (i / (count - 1) - 0.5) * spread,
          dy = -height * (0.65 + 0.35 * rand()),
          bx = x + (rand() - 0.5) * 30;
        c.strokeStyle = "#405438";
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(bx, y);
        c.quadraticCurveTo(bx + dx * 0.2, y + dy * 0.45, bx + dx, y + dy);
        c.stroke();
        for (let j = 1; j <= 7; j++) {
          let t = j / 7,
            xx = bx + dx * (0.4 * t + 0.6 * t * t),
            yy = y + dy * t;
          leaf(
            xx,
            yy,
            (j % 2 ? -0.62 : -2.52) + (rand() - 0.5) * 0.48,
            (1.4 - t * 0.6) * broad * (0.75 + 0.5 * rand()),
            broad * 0.26,
            leaves[Math.floor(rand() * leaves.length)],
          );
        }
      }
    }
    shrub(190, 461, 180, 160, 7, 43);
    pot(190, 454, 142, 112, "#bf8d45", "#946a38");
    shrub(489, 448, 326, 240, 9, 66);
    pot(489, 442, 199, 146, "#b66140", "#8e4f37");
    shrub(752, 484, 171, 153, 7, 35);
    pot(752, 478, 133, 100, "#ded0a0", "#ac9e71");
    for (let i = 0; i < 12000; i++) {
      c.fillStyle = rand() > 0.5 ? "#fff1" : "#0001";
      c.fillRect(rand() * 960, rand() * 660, 1.1, 1.1);
    }
  }
  const palettes = {
    sun: [
      ["Rosemary", "#536a4a"],
      ["Lavender", "#776e93"],
      ["Nasturtium", "#a4633d"],
    ],
    part: [
      ["Mint", "#4c7451"],
      ["Parsley", "#6b843d"],
      ["Viola", "#8a6490"],
    ],
    shade: [
      ["Aspidistra", "#365e4a"],
      ["Bird’s nest fern", "#708646"],
      ["Spider plant", "#8a9853"],
    ],
  };
  function makePlan(w, d, light) {
    const count = Math.max(1, Math.floor(w / 0.65)),
      points = Array.from({ length: count }, (_, i) => [
        ((i + 0.5) * w) / count,
        0.28,
      ]);
    if (d >= 1.75) points.push([0.29, d - 0.32]);
    if (d >= 2.5 && w >= 2) points.push([w - 0.29, d - 0.32]);
    return points.map(([x, y], i) => ({
      x,
      y,
      name: palettes[light][i % 3][0],
      color: palettes[light][i % 3][1],
    }));
  }
  function update() {
    const w = Number(get("w").value),
      d = Number(get("d").value),
      points = makePlan(w, d, get("light").value),
      c = get("layout").getContext("2d");
    get("wo").textContent = w + " m / " + (w * 3.28084).toFixed(1) + " ft";
    get("do").textContent = d + " m / " + (d * 3.28084).toFixed(1) + " ft";
    const scale = Math.min(690 / w, 275 / d),
      ww = w * scale,
      hh = d * scale,
      x = (840 - ww) / 2,
      y = (400 - hh) / 2;
    c.clearRect(0, 0, 840, 390);
    c.fillStyle = "#e1e4ce";
    c.strokeStyle = "#41563e";
    c.lineWidth = 3;
    c.fillRect(x, y, ww, hh);
    c.strokeRect(x, y, ww, hh);
    c.font = "20px monospace";
    c.textAlign = "center";
    c.fillStyle = "#314d37";
    c.fillText(w + " m", 420, y - 12);
    c.save();
    c.translate(x - 12, y + hh / 2);
    c.rotate(-Math.PI / 2);
    c.fillText(d + " m", 0, 0);
    c.restore();
    points.forEach((p) => {
      const cx = x + p.x * scale,
        cy = y + p.y * scale,
        r = 0.22 * scale;
      c.fillStyle = "#b77e58";
      c.beginPath();
      c.arc(cx, cy, r, 0, 7);
      c.fill();
      c.fillStyle = p.color;
      for (let j = 0; j < 7; j++) {
        let angle = (j * 2 * Math.PI) / 7;
        c.beginPath();
        c.ellipse(
          cx + Math.cos(angle) * r * 0.34,
          cy + Math.sin(angle) * r * 0.34,
          r * 0.55,
          r * 0.23,
          angle,
          0,
          7,
        );
        c.fill();
      }
    });
    const counts = new Map();
    points.forEach((p) => counts.set(p.name, (counts.get(p.name) || 0) + 1));
    get("plants").replaceChildren(
      ...Array.from(counts, ([name, n]) => {
        const li = document.createElement("li");
        li.textContent = name + " × " + n;
        return li;
      }),
    );
    get("summary").textContent =
      points.length +
      " container" +
      (points.length === 1 ? "" : "s") +
      " across " +
      Number((w * d).toFixed(2)) +
      " m² / " +
      (w * d * 10.7639).toFixed(1) +
      " sq ft. " +
      (d < 1.75
        ? "A single row lines the far edge."
        : d < 2.5 || w < 2
          ? "One corner pot brings the garden forward."
          : "Two corner pots frame the open centre.");
  }
  const example = new URLSearchParams(location.search);
  for (const key of ["w", "d"]) {
    const field = get(key),
      value = Number(example.get(key));
    if (
      example.has(key) &&
      Number.isFinite(value) &&
      value >= Number(field.min) &&
      value <= Number(field.max)
    )
      field.value = String(value);
  }
  if (Object.hasOwn(palettes, example.get("light")))
    get("light").value = example.get("light");
  ["w", "d", "light"].forEach((id) =>
    get(id).addEventListener("input", update),
  );
  drawArt();
  update();
}
