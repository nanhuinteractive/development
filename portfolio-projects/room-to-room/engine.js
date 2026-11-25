/** Mount the moving estimate controls inside their React route. */
export function mount({ document, onLeave }) {
  const goods = [
    ["Packed box", 4],
    ["Armchair", 18],
    ["Two-seat sofa", 45],
    ["Bed frame", 35],
    ["Appliance", 40],
  ];
  const counts = goods.map(() => 0);
  const money = (n) => "$" + n.toLocaleString("en-US");
  const inventory = document.getElementById("inventory");
  const packing = document.getElementById("packing"),
    stairs = document.getElementById("stairs");
  goods.forEach(([name, rate], i) => {
    const row = document.createElement("div");
    row.className = "item";
    row.innerHTML =
      "<div><strong>" +
      name +
      "</strong><br><small>" +
      money(rate) +
      ' each</small></div><div class="counter"><button type="button" data-change="-1" aria-label="Remove one ' +
      name +
      '">−</button><output aria-label="' +
      name +
      ' quantity">0</output><button type="button" data-change="1" aria-label="Add one ' +
      name +
      '">+</button></div>';
    row.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      counts[i] = Math.max(
        0,
        Math.min(99, counts[i] + Number(button.dataset.change)),
      );
      render();
    });
    inventory.append(row);
  });
  function render() {
    const quantity = counts.reduce((a, b) => a + b, 0);
    const handling = goods.reduce(
      (sum, item, i) => sum + item[1] * counts[i],
      0,
    );
    const lines = [
      ["Van and crew", quantity ? 165 : 0],
      ["Item handling", handling],
      ["Packing", packing.checked ? 6 * quantity : 0],
      ["Stair carry", stairs.checked && quantity ? 35 : 0],
    ];
    Array.from(inventory.children).forEach((row, i) => {
      row.querySelector("output").textContent = counts[i];
      row.querySelector('[data-change="-1"]').disabled = counts[i] === 0;
      row.querySelector('[data-change="1"]').disabled = counts[i] === 99;
    });
    document.getElementById("lines").innerHTML = lines
      .map(
        ([label, n]) =>
          "<div><dt>" + label + "</dt><dd>" + money(n) + "</dd></div>",
      )
      .join("");
    document.getElementById("total").textContent = money(
      lines.reduce((sum, p) => sum + p[1], 0),
    );
    document.getElementById("summary").innerHTML = quantity
      ? goods
          .map(([name], i) =>
            counts[i] ? "<li>" + name + " × " + counts[i] + "</li>" : "",
          )
          .join("")
      : "<li>No items selected.</li>";
  }
  packing.addEventListener("change", render);
  stairs.addEventListener("change", render);
  document.getElementById("clear").addEventListener("click", () => {
    counts.fill(0);
    packing.checked = false;
    stairs.checked = false;
    render();
  });
  const moveKey = "room-to-room-portland-draft";
  try {
    const state = JSON.parse(sessionStorage.getItem(moveKey));
    if (
      state &&
      Array.isArray(state.counts) &&
      state.counts.length === counts.length &&
      state.counts.every((n) => Number.isInteger(n) && n >= 0 && n <= 99)
    ) {
      state.counts.forEach((n, i) => (counts[i] = n));
      packing.checked = state.packing === true;
      stairs.checked = state.stairs === true;
    }
  } catch {}
  const scenario = new URLSearchParams(location.search).get("load");
  const examples = { studio: [12, 1, 1, 1, 0], family: [30, 2, 1, 2, 1] };
  if (Object.hasOwn(examples, scenario)) {
    examples[scenario].forEach((n, i) => (counts[i] = n));
    packing.checked = false;
    stairs.checked = false;
  }
  onLeave(() => {
    try {
      sessionStorage.setItem(
        moveKey,
        JSON.stringify({
          counts,
          packing: packing.checked,
          stairs: stairs.checked,
        }),
      );
    } catch {}
  });
  render();
}
