/** Mount the proofing desk controls inside their React route. */
export function mount({ document }) {
  const stocks = {
      ivory: ["Ivory laid", "#f0e6cc", 0.42],
      clay: ["Clay cotton", "#cbb399", 0.68],
      sage: ["Sage felt", "#cbd7c5", 0.54],
    },
    inks = {
      pine: ["Pine", "#294734"],
      umber: ["Burnt umber", "#703421"],
      carbon: ["Carbon", "#282728"],
    },
    foils = {
      none: ["No foil", "", 0],
      gold: ["Antique gold", "#957026", 0.32],
      copper: ["Copper", "#9d502c", 0.38],
    };
  const el = (id) => document.getElementById(id),
    money = (n) =>
      new Intl.NumberFormat("en-IE", {
        style: "currency",
        currency: "EUR",
      }).format(n);
  function render() {
    const paper = stocks[el("stock").value],
      ink = inks[el("ink").value],
      foil = foils[el("foil").value],
      qty = Number(el("qty").value),
      plate = 45,
      run = qty * 0.55,
      foilCost = foil[2] ? 32 + qty * foil[2] : 0;
    el("proof").style.background = paper[1];
    el("proof").style.color = ink[1];
    el("symbol").textContent = foil[2] ? "✦" : "";
    el("symbol").style.color = foil[1];
    el("previewName").textContent = el("name").value;
    el("previewLine").textContent = el("line").value;
    el("summary").textContent =
      qty +
      " calling cards · " +
      paper[0] +
      " · " +
      ink[0] +
      " ink · " +
      foil[0] +
      " · 85 × 55 mm.";
    let rows = [
      ["Plate preparation", plate],
      ["Paper × " + qty, paper[2] * qty],
      ["Single-colour printing", run],
      ["Foil setup and stamping", foilCost],
      ["Estimated total", plate + run + foilCost + paper[2] * qty],
    ];
    el("quote").innerHTML = rows
      .map(
        ([k, v], i) =>
          '<div class="row ' +
          (i === 4 ? "total" : "") +
          '"><span>' +
          k +
          "</span><span>" +
          money(v) +
          "</span></div>",
      )
      .join("");
  }
  const proofFields = ["name", "line", "stock", "ink", "foil", "qty"];
  function setProof(values) {
    for (const id of proofFields) {
      if (typeof values[id] !== "string") continue;
      const field = el(id);
      if (
        field.tagName === "SELECT" &&
        ![...field.options].some((o) => o.value === values[id])
      )
        continue;
      field.value =
        field.maxLength > 0 ? values[id].slice(0, field.maxLength) : values[id];
    }
  }
  try {
    setProof(JSON.parse(sessionStorage.getItem("press-proof-desk") || "{}"));
  } catch {}
  const editions = {
    portland: {
      name: "Oak & Tide",
      line: "Portland design practice",
      stock: "ivory",
      ink: "pine",
      foil: "none",
      qty: "100",
    },
    antwerp: {
      name: "Atelier Vogel",
      line: "Antwerp exhibition edition",
      stock: "clay",
      ink: "umber",
      foil: "copper",
      qty: "50",
    },
  };
  const variant = new URLSearchParams(location.search).get("edition");
  if (Object.hasOwn(editions, variant)) setProof(editions[variant]);
  function rememberProof() {
    try {
      sessionStorage.setItem(
        "press-proof-desk",
        JSON.stringify(
          Object.fromEntries(proofFields.map((id) => [id, el(id).value])),
        ),
      );
    } catch {}
  }
  document.querySelectorAll("input,select").forEach((control) =>
    control.addEventListener("input", () => {
      render();
      rememberProof();
    }),
  );
  render();
  rememberProof();
}
