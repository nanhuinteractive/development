/** Mount the client proof room controls inside their React route. */
export function mount({ document, asset }) {
  const commissions = [
    {
      name: "Matter / Amber range",
      discipline: "Beauty & packaging",
      brief:
        "A quiet launch campaign for a refillable skincare line. Warm stone keeps the amber vessel at the centre of the frame.",
      detail:
        "A high side light defines the cap and shoulder. The wide still leaves room for a headline, while the tighter arrangement suits a product detail page.",
      frames: ["Amber range hero", "Travel jar arrangement"],
      alts: [
        "Tall brown bottle, tan block and sphere",
        "Short amber jar beside cream shapes",
      ],
    },
    {
      name: "Rind / Seasonal forms",
      discipline: "Food editorial",
      brief:
        "A colour study for a seasonal food journal, pairing citrus tones with soft green display blocks.",
      detail:
        "A low camera and shallow steps turn the fruit into small sculptural forms. The green platform connects the two images so they can sit on opposite pages.",
      frames: ["Garden colour study", "Citrus platform"],
      alts: [
        "Burnt orange sphere and stacked green forms",
        "Two citrus forms at different heights",
      ],
    },
    {
      name: "Tide / Form series",
      discipline: "Home & fragrance",
      brief:
        "A pair of clean stills for a fictional coastal fragrance collection. Blue-grey surfaces carry the sea palette through the set.",
      detail:
        "The bottle sits against a rectangular block for a strong silhouette. A small sand-coloured prop warms the second composition and separates the product from the background.",
      frames: ["Tide column", "Tide counterweight"],
      alts: [
        "Deep teal vessel on a blue studio set",
        "Dark jar balanced against a sand-coloured cube",
      ],
    },
  ];
  const framesByUrl = [
    "/media/light-table/still-01.webp",
    "/media/light-table/still-02.webp",
    "/media/light-table/still-03.webp",
    "/media/light-table/still-04.webp",
    "/media/light-table/still-05.webp",
    "/media/light-table/still-06.webp",
  ];
  const image = (i) => asset(framesByUrl[i]),
    key = "nanhu-light-table-v1";
  const frames = commissions.flatMap((c, j) =>
    c.frames.map((title, k) => ({ title, alt: c.alts[k], group: j })),
  );
  let selected = new Set();
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(data))
      selected = new Set(data.filter((i) => Number.isInteger(i) && frames[i]));
  } catch {}
  const $ = (s) => document.querySelector(s);
  $("#cases").innerHTML = commissions
    .map(
      (c, i) =>
        '<article class="case"><img loading="lazy" src="' +
        image(i * 2 + 1) +
        '" alt="' +
        c.alts[1] +
        '"><small>' +
        c.discipline +
        "</small><h3>" +
        c.name +
        "</h3><p>" +
        c.brief +
        "</p><details><summary>Art direction</summary><p>" +
        c.detail +
        "</p></details></article>",
    )
    .join("");
  commissions.forEach((c, i) => $("#filter").add(new Option(c.name, i)));
  function sync() {
    document.querySelectorAll("[data-frame]").forEach((b) => {
      const i = +b.dataset.frame;
      const on = selected.has(i);
      b.classList.toggle("picked", on);
      b.setAttribute("aria-pressed", on);
      b.textContent = on ? "Selected" : "Select frame";
      b.setAttribute(
        "aria-label",
        (on ? "Deselect " : "Select ") + frames[i].title,
      );
    });
    $("#status").textContent = selected.size
      ? selected.size + " of 6 frames selected."
      : "No frames selected. Choose a frame above to begin your edit.";
    $("#items").innerHTML = [...selected]
      .sort()
      .map(
        (i) =>
          "<li>" +
          commissions[frames[i].group].name +
          " · " +
          frames[i].title +
          "</li>",
      )
      .join("");
    $("#clear").disabled = $("#print").disabled = !selected.size;
    try {
      localStorage.setItem(key, JSON.stringify([...selected]));
    } catch {}
  }
  function gallery() {
    const g = $("#filter").value;
    $("#proofs").innerHTML = frames
      .map((f, i) =>
        g === "all" || +g === f.group
          ? '<article><img loading="lazy" src="' +
            image(i) +
            '" alt="' +
            f.alt +
            '"><div class="label"><small>FRAME ' +
            String(i + 1).padStart(2, "0") +
            "</small><br>" +
            f.title +
            '</div><button data-frame="' +
            i +
            '"></button></article>'
          : "",
      )
      .join("");
    sync();
  }
  $("#filter").onchange = gallery;
  $("#proofs").onclick = (e) => {
    if (!e.target.hasAttribute("data-frame")) return;
    const i = +e.target.dataset.frame;
    selected.has(i) ? selected.delete(i) : selected.add(i);
    sync();
  };
  $("#clear").onclick = () => {
    selected.clear();
    sync();
  };
  $("#print").onclick = () => window.print();
  gallery();
}
