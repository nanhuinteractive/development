/** Mount the playable arcade controls inside their React route. */
export function mount({ document, onLeave, onVisibility }) {
  const el = (id) => document.getElementById(id),
    canvas = el("surface"),
    ctx = canvas.getContext("2d");
  let lane = 1,
    points = 0,
    best = 0,
    elapsed = 0,
    previous = 0,
    nextWave = 0,
    objects = [],
    mode = "ready",
    frame = 0;
  try {
    best = Number(localStorage.getItem("pocket-orbit-best")) || 0;
  } catch {}
  const lastRun = document.createElement("p");
  lastRun.id = "last-playtest";
  el("state").after(lastRun);
  try { lastRun.textContent = sessionStorage.getItem("pocket-orbit-last-run") || ""; } catch {}
  function hud() {
    el("score").textContent = "Score " + points;
    el("time").textContent = Math.max(0, Math.ceil(30 - elapsed)) + "s";
    el("best").textContent = "Best " + best;
  }
  function shape(x, y, s, fill, type) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = fill;
    ctx.beginPath();
    if (type === "cross") {
      ctx.rotate(0.78);
      ctx.fillRect(-s, -4, s * 2, 8);
      ctx.fillRect(-4, -s, 8, s * 2);
    } else {
      ctx.moveTo(0, -s);
      ctx.lineTo(s, s * 0.5);
      ctx.lineTo(0, type === "ship" ? s * 0.12 : s);
      ctx.lineTo(-s, s * 0.5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  function draw() {
    ctx.fillStyle = "#252339";
    ctx.fillRect(0, 0, 570, 335);
    for (let i = 0; i < 45; i++) {
      ctx.fillStyle = i % 4 ? "#6b627e" : "#cac0d2";
      ctx.fillRect((i * 137) % 570, (i * 73 + elapsed * 14) % 335, 2, 2);
    }
    ctx.fillStyle = "#595265";
    [190, 380].forEach((x) => ctx.fillRect(x, 0, 1, 335));
    objects.forEach((o) =>
      shape(
        o.lane * 190 + 95,
        o.y,
        13,
        o.bad ? "#ff9cb1" : "#deff68",
        o.bad ? "cross" : "gem",
      ),
    );
    shape(lane * 190 + 95, 292, 21, "#bfa4ff", "ship");
    ctx.fillStyle = "#eaf880";
    ctx.fillRect(lane * 190 + 92, 308, 6, 8);
  }
  function stop(won) {
    mode = "done";
    el("state").textContent =
      (won ? "Delivery complete." : "Debris collision.") +
      " Final score " +
      points +
      ". Start another run to play again.";
    lastRun.textContent = "Comet Courier · " + (won ? "delivered" : "collision") + " · " + points + " points · " + Math.round(elapsed) + " seconds";
    try { sessionStorage.setItem("pocket-orbit-last-run", lastRun.textContent); } catch {}
    if (points > best) {
      best = points;
      try {
        localStorage.setItem("pocket-orbit-best", best);
      } catch {}
    }
    el("pause").disabled = true;
    hud();
    draw();
  }
  function tick(now) {
    if (mode !== "playing") return;
    let dt = previous ? Math.min((now - previous) / 1000, 0.08) : 0;
    previous = now;
    elapsed += dt;
    if (elapsed >= 30) {
      stop(true);
      return;
    }
    if (elapsed >= nextWave) {
      const n = Math.floor(Math.random() * 3);
      objects.push(
        { lane: n, y: -15, bad: false },
        {
          lane: (n + 1 + Math.floor(Math.random() * 2)) % 3,
          y: -15,
          bad: true,
        },
      );
      nextWave += 1.35;
    }
    for (const o of objects) {
      o.y += dt * (125 + elapsed * 2.5);
      if (o.lane === lane && Math.abs(o.y - 292) < 17 && !o.hit) {
        if (o.bad) {
          stop(false);
          return;
        }
        points += 10;
        o.hit = true;
      }
    }
    objects = objects.filter((o) => !o.hit && o.y < 360);
    hud();
    draw();
    frame = requestAnimationFrame(tick);
  }
  function start() {
    cancelAnimationFrame(frame);
    mode = "playing";
    lane = 1;
    points = elapsed = previous = nextWave = 0;
    objects = [];
    el("start").textContent = "Restart run";
    el("pause").disabled = false;
    el("pause").textContent = "Pause";
    el("state").textContent = "Delivery underway.";
    canvas.focus({ preventScroll: true });
    frame = requestAnimationFrame(tick);
  }
  function move(n) {
    if (mode === "playing") {
      lane = Math.max(0, Math.min(2, n));
      draw();
    }
  }
  function pause() {
    if (mode === "playing") {
      cancelAnimationFrame(frame);
      mode = "paused";
      el("pause").textContent = "Resume";
      el("state").textContent = "Run paused.";
    } else if (mode === "paused") {
      mode = "playing";
      previous = 0;
      el("pause").textContent = "Pause";
      el("state").textContent = "Delivery underway.";
      canvas.focus({ preventScroll: true });
      frame = requestAnimationFrame(tick);
    }
  }
  el("start").onclick = start;
  el("left").onclick = () => move(lane - 1);
  el("right").onclick = () => move(lane + 1);
  el("pause").onclick = pause;
  canvas.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      move(lane + (e.key === "ArrowLeft" ? -1 : 1));
    }
  };
  canvas.onpointerdown = (e) => {
    const r = canvas.getBoundingClientRect();
    move(Math.floor((3 * (e.clientX - r.left)) / r.width));
  };
  onVisibility(() => {
    if (document.hidden && mode === "playing") pause();
  });
  hud();
  draw();
  onLeave(() => cancelAnimationFrame(frame));
}
