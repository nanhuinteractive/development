/** Mount the room configurator controls inside their React route. */
export function mount({ document }) {
  const fixtures = [
    {
      name: "Arc 46",
      form: "dome",
      kind: "Spun dome",
      size: "460 × 180 mm",
      watts: 12,
      lumens: 920,
      detail:
        "A broad, rolled lip gathers light over long dining surfaces. The shallow dome keeps the fixture open in side view.",
    },
    {
      name: "Spire 32",
      form: "cone",
      kind: "Tapered cone",
      size: "320 × 260 mm",
      watts: 9,
      lumens: 620,
      detail:
        "A narrow cone concentrates the brightest area beneath the shade. An intimate study for a breakfast corner or an individual table.",
    },
    {
      name: "Reed 38",
      form: "drum",
      kind: "Fluted cylinder",
      size: "380 × 220 mm",
      watts: 11,
      lumens: 790,
      detail:
        "Vertical flutes break the shell into bands of light and shadow. The drum introduces a steady rhythm above a compact dining table.",
    },
  ];
  const finishes = {
      "Brushed brass": ["#c2a26c", "#725334"],
      Graphite: ["#666b63", "#252c29"],
      Chalk: ["#e8e4d7", "#9b9b8e"],
    },
    temps = { 2400: "#ffba67", 2700: "#ffd692", 3000: "#ffead3" },
    $ = (id) => document.getElementById(id),
    key = "nanhu-lumen-studies-v1";
  let studies = [];
  const valid = (s) =>
    s &&
    Number.isInteger(s.m) &&
    fixtures[s.m] &&
    Object.hasOwn(finishes, s.f) &&
    Object.hasOwn(temps, s.t) &&
    Number.isInteger(s.d) &&
    s.d >= 10 &&
    s.d <= 100 &&
    s.d % 5 === 0;
  try {
    const d = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(d)) studies = d.filter(valid);
  } catch {}
  fixtures.forEach((f, i) =>
    $("model").add(new Option(f.name + " · " + f.kind, i)),
  );
  $("catalog").innerHTML = fixtures
    .map(
      (f, i) =>
        '<article><div class="finishline"></div><small>' +
        f.kind +
        "</small><h3>" +
        f.name +
        "</h3><p>" +
        f.detail +
        "</p><dl><dt>Shade</dt><dd>" +
        f.size +
        "</dd><dt>LED module</dt><dd>" +
        f.watts +
        " W</dd><dt>Nominal output</dt><dd>" +
        f.lumens +
        ' lm</dd></dl><button data-model="' +
        i +
        '">Study ' +
        f.name +
        "</button></article>",
    )
    .join("");
  function state() {
    return {
      m: +$("model").value,
      f: $("finish").value,
      t: $("warm").value,
      d: +$("dim").value,
    };
  }
  function describe(s) {
    return [fixtures[s.m].name, s.f, s.t + " K", s.d + "%"].join(" · ");
  }
  function redraw() {
    const s = state(),
      scene = $("scene");
    scene.style.setProperty("--glow", temps[s.t]);
    scene.style.setProperty("--light", s.d / 100);
    scene.style.setProperty("--metal", finishes[s.f][0]);
    scene.style.setProperty("--dark", finishes[s.f][1]);
    $("lamp").className = "lamp " + fixtures[s.m].form;
    $("dimval").textContent = s.d + "%";
    $("scenecap").textContent = describe(s);
    scene.setAttribute("aria-label", "Dining room preview, " + describe(s));
    $("announce").textContent = "";
  }
  function sheet() {
    try {
      localStorage.setItem(key, JSON.stringify(studies));
    } catch {}
    $("count").textContent = studies.length
      ? studies.length +
        " saved " +
        (studies.length === 1 ? "study" : "studies") +
        " on this device."
      : "Save a room study to start a fixture specification.";
    $("print").disabled = !studies.length;
    $("saved").innerHTML = studies
      .map(
        (s, i) =>
          '<article class="spec"><h3>' +
          fixtures[s.m].name +
          "</h3><p>" +
          s.f +
          " · " +
          s.t +
          " K · Dimmer " +
          s.d +
          "%<br>" +
          fixtures[s.m].size +
          " · " +
          fixtures[s.m].watts +
          " W · Nominal " +
          fixtures[s.m].lumens +
          ' lm</p><button data-load="' +
          i +
          '">Load in room</button><button data-remove="' +
          i +
          '">Remove</button></article>',
      )
      .join("");
  }
  function view() {
    document.getElementById("room").scrollIntoView();
    $("model").focus({ preventScroll: true });
  }
  ["model", "finish", "warm", "dim"].forEach((k) => ($(k).oninput = redraw));
  $("catalog").onclick = (e) => {
    if (e.target.dataset.model !== undefined) {
      $("model").value = e.target.dataset.model;
      redraw();
      view();
    }
  };
  $("save").onclick = () => {
    const s = state();
    if (studies.some((a) => describe(a) === describe(s))) {
      $("announce").textContent = "This study is already on your sheet.";
      return;
    }
    studies.push(s);
    sheet();
    $("announce").textContent =
      "Saved " + fixtures[s.m].name + " to your spec sheet.";
  };
  $("saved").onclick = (e) => {
    if (e.target.dataset.remove !== undefined) {
      studies.splice(+e.target.dataset.remove, 1);
      sheet();
    } else if (e.target.dataset.load !== undefined) {
      const s = studies[+e.target.dataset.load];
      $("model").value = s.m;
      $("finish").value = s.f;
      $("warm").value = s.t;
      $("dim").value = s.d;
      redraw();
      view();
    }
  };
  $("print").onclick = () => window.print();
  redraw();
  sheet();
}
