/** Mount the coffee club controls inside their React route. */
export function mount({ document }) {
  const beans = [
    [
      "Cloud Orchard",
      "Light",
      "Yirgacheffe, Ethiopia",
      "Washed",
      "Pear · jasmine · lemon",
      "A delicate filter coffee with a floral opening and a clean citrus finish.",
      19,
      "#c29c53",
    ],
    [
      "Citrus Grove",
      "Light",
      "Tarrazú, Costa Rica",
      "Honey process",
      "Mandarin · cane sugar · tea",
      "A soft tea-like body with sweet citrus and a lingering honeyed finish.",
      20,
      "#ce8141",
    ],
    [
      "Riverstone",
      "Medium",
      "Huila, Colombia",
      "Washed",
      "Hazelnut · plum · caramel",
      "A rounded, mellow cup for a slow French press or an everyday drip brew.",
      17,
      "#768760",
    ],
    [
      "Lantern Blend",
      "Medium",
      "Guatemala & Brazil",
      "Washed blend",
      "Cocoa · orange peel · nougat",
      "Two estate profiles come together in a sweet, balanced espresso blend.",
      16,
      "#a65b3d",
    ],
    [
      "Night Train",
      "Dark",
      "Minas Gerais, Brazil",
      "Natural",
      "Dark chocolate · walnut · molasses",
      "A full-bodied, roast-forward cup with enough depth for a splash of milk.",
      15,
      "#615143",
    ],
    [
      "Harbor Window",
      "Dark",
      "Sumatra, Indonesia",
      "Wet-hulled",
      "Cedar · cocoa nib · baking spice",
      "Low in perceived brightness with a heavy body and a dry, spiced finish.",
      18,
      "#6c7469",
    ],
  ];
  const by = (id) => document.getElementById(id),
    fmt = (n) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(n);
  let counts = beans.map(() => 0),
    confirmed = false;
  function restore() {
    try {
      const s = JSON.parse(localStorage.getItem("daybreak-box-v1"));
      if (!s || !Array.isArray(s.counts) || s.counts.length !== beans.length)
        return;
      counts = s.counts.map((n) =>
        Number.isInteger(n) && n >= 0 && n <= 20 ? n : 0,
      );
      if (["2", "4", "6"].includes(s.interval))
        by("interval").value = s.interval;
      if ([...by("grind").options].some((o) => o.value === s.grind))
        by("grind").value = s.grind;
      confirmed = s.confirmed === true && counts.some(Boolean);
    } catch {}
  }
  function persist() {
    try {
      localStorage.setItem(
        "daybreak-box-v1",
        JSON.stringify({
          counts,
          grind: by("grind").value,
          interval: by("interval").value,
          confirmed,
        }),
      );
    } catch {}
  }
  function shelf() {
    by("catalog").innerHTML = beans
      .map((b, i) =>
        by("filter").value === "All roasts" || by("filter").value === b[1]
          ? '<article style="--tone:' +
            b[7] +
            '"><small>' +
            b[1] +
            " roast · " +
            b[2] +
            "</small><h3>" +
            b[0] +
            "</h3><small>" +
            b[3] +
            " / 250 g</small><strong>" +
            b[4] +
            "</strong><p>" +
            b[5] +
            '</p><button data-add="' +
            i +
            '" aria-label="Add ' +
            b[0] +
            ' to box">Add bag · ' +
            fmt(b[6]) +
            "</button></article>"
          : "",
      )
      .join("");
  }
  function render() {
    let bags = counts.reduce((a, b) => a + b, 0),
      sub = counts.reduce((s, n, i) => s + n * beans[i][6], 0),
      ship = bags > 0 && bags < 3 ? 5 : 0;
    by("items").innerHTML = bags
      ? beans
          .map((b, i) =>
            counts[i]
              ? '<div class="item"><div><b>' +
                b[0] +
                "</b><em>" +
                fmt(b[6]) +
                ' per bag</em></div><div class="adjust"><button data-change="-1" data-i="' +
                i +
                '" aria-label="Remove one ' +
                b[0] +
                '">−</button><span>' +
                counts[i] +
                '</span><button data-change="1" data-i="' +
                i +
                '" aria-label="Add one ' +
                b[0] +
                '" ' +
                (counts[i] >= 20 ? "disabled" : "") +
                ">+</button></div></div>"
              : "",
          )
          .join("")
      : "<p>Pick a coffee from the bean shelf to start your box.</p>";
    by("bill").innerHTML =
      "<p>" +
      bags +
      (bags === 1 ? " bag" : " bags") +
      " · " +
      bags * 250 +
      ' g total</p><div class="bill"><span>Coffee</span><span>' +
      fmt(sub) +
      '</span></div><div class="bill"><span>Shipping</span><span>' +
      fmt(ship) +
      '</span></div><div class="bill"><span>Per delivery</span><span>' +
      fmt(sub + ship) +
      "</span></div>";
    by("confirm").disabled = !bags;
    by("confirm").textContent = confirmed
      ? "Edit confirmed box"
      : "Confirm demo box";
    by("confirmation").textContent = confirmed
      ? "Demo box confirmed. " +
        bags +
        (bags === 1 ? " bag" : " bags") +
        ", " +
        by("grind").value.toLowerCase() +
        ", every " +
        by("interval").value +
        " weeks at " +
        fmt(sub + ship) +
        " per delivery."
      : "";
    persist();
  }
  function change(i, d) {
    if (counts[i] + d > 20) {
      by("feedback").textContent = "The demo limit is 20 bags per coffee.";
      return;
    }
    counts[i] = Math.max(0, counts[i] + d);
    confirmed = false;
    by("feedback").textContent =
      beans[i][0] + " · " + counts[i] + " in your box.";
    render();
  }
  function showMatch() {
    const bean = beans[Number(by("brew-match").value)];
    by("match-note").textContent = bean[0] + " · " + bean[4];
  }
  by("brew-match").onchange = showMatch;
  by("add-match").onclick = () => change(Number(by("brew-match").value), 1);
  showMatch();
  by("filter").onchange = shelf;
  by("catalog").onclick = (e) => {
    const b = e.target.closest("[data-add]");
    if (b) change(+b.dataset.add, 1);
  };
  by("items").onclick = (e) => {
    const b = e.target.closest("[data-change]");
    if (b) {
      const i = +b.dataset.i;
      change(i, +b.dataset.change);
      const next =
        by("items").querySelector(
          '[data-i="' +
            i +
            '"][data-change="' +
            b.dataset.change +
            '"]:not(:disabled)',
        ) ||
        by("items").querySelector("button") ||
        by("grind");
      next.focus();
    }
  };
  by("confirm").onclick = () => {
    confirmed = !confirmed;
    render();
    if (!confirmed) by("grind").focus();
  };
  [by("interval"), by("grind")].forEach(
    (c) =>
      (c.onchange = () => {
        confirmed = false;
        render();
      }),
  );
  restore();
  const roast = new URLSearchParams(location.search).get("roast");
  if (["Light", "Medium", "Dark"].includes(roast)) by("filter").value = roast;
  shelf();
  render();
}
