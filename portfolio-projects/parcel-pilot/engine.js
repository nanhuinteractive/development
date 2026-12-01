/** Mount the dispatch console controls inside their React route. */
export function mount({ document, onLeave }) {
  const depots = ["Amsterdam", "Rotterdam", "Brussels", "Cologne", "Paris"];
  const routes = [
    [0, 80, 210, 265, 510],
    [80, 0, 145, 260, 450],
    [210, 145, 0, 220, 310],
    [265, 260, 220, 0, 490],
    [510, 450, 310, 490, 0],
  ];
  const journey = ["Booked", "In transit", "Out for delivery", "Delivered"];
  const descriptions = [
    "Booking record created at origin depot.",
    "Parcel scanned at the outbound sorting gate.",
    "Assigned to a local delivery run.",
    "Final delivery scan recorded.",
  ];
  const seed = [
    ["PP-10481", 0, 2, 3.2, "priority", 2, "2026-11-16T08:30:00+01:00"],
    ["PP-10480", 1, 0, 8, "standard", 1, "2026-11-15T11:15:00+01:00"],
    ["PP-10479", 3, 4, 1.4, "priority", 3, "2026-11-13T09:40:00+01:00"],
    ["PP-10478", 2, 3, 12, "standard", 1, "2026-11-14T17:10:00+01:00"],
    ["PP-10477", 4, 1, 4.6, "standard", 0, "2026-11-17T10:05:00+01:00"],
    ["PP-10476", 0, 4, 2, "priority", 3, "2026-11-12T14:25:00+01:00"],
  ].map(([id, o, d, w, s, stage, date]) => ({ id, o, d, w, s, stage, date }));
  let custom = [];
  try {
    const data = JSON.parse(
      localStorage.getItem("parcel-pilot-eu-shipments-v1") || "[]",
    );
    if (Array.isArray(data))
      custom = data.filter(
        (r) =>
          /^PP-\d+$/.test(r.id) &&
          Number.isInteger(r.o) &&
          Number.isInteger(r.d) &&
          depots[r.o] &&
          depots[r.d] &&
          r.o !== r.d &&
          r.w >= 0.1 &&
          r.w <= 40 &&
          ["priority", "standard"].includes(r.s) &&
          r.stage === 0 &&
          Number.isFinite(Date.parse(r.date)),
      );
  } catch {}
  let all = [...custom, ...seed],
    selected = all[0].id;
  const $ = (id) => document.getElementById(id),
    euros = (n) =>
      new Intl.NumberFormat("en-IE", {
        style: "currency",
        currency: "EUR",
      }).format(n);
  function fare(o, d, w, s) {
    const distance = routes[o][d],
      base = s === "priority" ? 15 : 6,
      zone = distance <= 100 ? 2 : distance <= 300 ? 5 : 9,
      weight = Math.ceil(w * 2) * (s === "priority" ? 1.5 : 0.75);
    return { base, zone, weight, total: base + zone + weight };
  }
  function filtered() {
    const q = $("query").value.trim().toLowerCase();
    return all.filter(
      (a) =>
        ($("status").value === "All statuses" ||
          journey[a.stage] === $("status").value) &&
        [a.id, depots[a.o], depots[a.d]].some((s) =>
          s.toLowerCase().includes(q),
        ),
    );
  }
  function scanDate(sh, stage) {
    const date = new Date(
      Date.parse(sh.date) + [0, 8, 31, 35][stage] * 3600000,
    );
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Amsterdam",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  }
  function board() {
    const visible = filtered();
    if (!visible.some((s) => s.id === selected)) selected = visible[0]?.id;
    const stats = [
      ["Total shipments", all.length],
      ["On the road", all.filter((r) => [1, 2].includes(r.stage)).length],
      ["Delivered", all.filter((r) => r.stage === 3).length],
    ];
    $("stats").innerHTML = stats
      .map(
        ([label, n]) => '<div class="stat">' + label + "<b>" + n + "</b></div>",
      )
      .join("");
    $("rows").innerHTML =
      visible
        .map(
          (r) =>
            '<button class="row" data-track="' +
            r.id +
            '" aria-pressed="' +
            (r.id === selected) +
            '"><span class="id">' +
            r.id +
            "</span><strong>" +
            depots[r.o] +
            " to " +
            depots[r.d] +
            '</strong><span class="status">' +
            journey[r.stage] +
            "</span></button>",
        )
        .join("") ||
      "<p>No matching shipments. Clear the search or select another status.</p>";
    const r = visible.find((a) => a.id === selected);
    network(r);
    if (!r) {
      $("manifest").innerHTML =
        "<h3>Tracking history</h3><p>Select a matching shipment to view its movement log.</p>";
      return;
    }
    $("manifest").innerHTML =
      "<small>TRACKING HISTORY / CENTRAL EUROPEAN TIME</small><h3>" +
      r.id +
      "</h3><dl><dt>Route</dt><dd>" +
      depots[r.o] +
      " to " +
      depots[r.d] +
      "</dd><dt>Service</dt><dd>" +
      (r.s === "priority" ? "Priority express" : "Road standard") +
      "</dd><dt>Parcel weight</dt><dd>" +
      r.w +
      " kg</dd><dt>Sample fare</dt><dd>" +
      euros(fare(r.o, r.d, r.w, r.s).total) +
      "</dd></dl><ol>" +
      journey
        .slice(0, r.stage + 1)
        .map(
          (v, i) =>
            "<li><strong>" +
            v +
            "</strong> · " +
            scanDate(r, i) +
            "<span>" +
            descriptions[i] +
            "</span></li>",
        )
        .join("") +
      "</ol>" + (r.id === "PP-10478" ? "<p><strong>Depot delay</strong> · A missed connection at Brussels requires a new outbound scan before the delivery estimate can be confirmed.</p>" : "");
  }
  function formData() {
    return {
      o: Number($("origin").value),
      d: Number($("destination").value),
      w: Number($("weight").value),
      s: $("service").value,
    };
  }
  function valid({ o, d, w }) {
    return (
      o !== d &&
      w >= 0.1 &&
      w <= 40 &&
      Math.abs(Math.round(w * 10) - w * 10) < 1e-7
    );
  }
  function quote() {
    const sample = formData();
    const { o, d, w, s } = sample;
    $("destination").setCustomValidity(
      o === d ? "Choose a different destination depot." : "",
    );
    if (!valid(sample)) {
      $("quote").textContent =
        o === d
          ? "Choose two different depots."
          : "Enter 0.1 to 40 kg in steps of 0.1 kg.";
      return;
    }
    const f = fare(o, d, w, s);
    $("quote").innerHTML =
      "<h3>" +
      depots[o] +
      " to " +
      depots[d] +
      "</h3><dl><dt>Service fee</dt><dd>" +
      euros(f.base) +
      "</dd><dt>Route band</dt><dd>" +
      euros(f.zone) +
      "</dd><dt>Weight charge</dt><dd>" +
      euros(f.weight) +
      "</dd></dl><hr><b>" +
      euros(f.total) +
      "</b><p>Weight rounded up to the next half kilogram. Sample transit " +
      (s === "priority" ? "1–3" : "3–6") +
      " business days.</p>";
  }
  function create(e) {
    e.preventDefault();
    const sample = formData();
    if (!valid(sample)) return;
    const id = "PP-" + (Math.max(...all.map((a) => Number(a.id.slice(3)))) + 1);
    const shipment = {
      id,
      ...sample,
      stage: 0,
      date: new Date().toISOString(),
    };
    custom.unshift(shipment);
    all = [...custom, ...seed];
    try {
      localStorage.setItem(
        "parcel-pilot-eu-shipments-v1",
        JSON.stringify(custom),
      );
    } catch {}
    selected = id;
    $("query").value = "";
    $("status").value = "All statuses";
    board();
    $("confirm").textContent =
      "Created " +
      id +
      " for " +
      depots[sample.o] +
      " to " +
      depots[sample.d] +
      ". ";
    const a = document.createElement("a");
    a.href = "#desk";
    a.textContent = "View dispatch record";
    $("confirm").append(a);
  }
  const options = depots
    .map((v, i) => '<option value="' + i + '">' + v + "</option>")
    .join("");
  $("origin").innerHTML = $("destination").innerHTML = options;
  $("origin").value = "0";
  $("destination").value = "2";
  $("rows").onclick = (e) => {
    const id = e.target.closest("[data-track]")?.dataset.track;
    if (id) {
      selected = id;
      board();
      $("rows")
        .querySelector('[data-track="' + id + '"]')
        ?.focus();
    }
  };
  $("status").onchange = $("query").oninput = board;
  $("form").oninput = quote;
  $("form").onsubmit = create;
  function network(record) {
    const ctx = $("network").getContext("2d");
    if (!ctx) return;
    const cities = [
      [300, 60],
      [238, 134],
      [275, 237],
      [526, 210],
      [155, 339],
    ];
    ctx.fillStyle = "#233d39";
    ctx.fillRect(0, 0, 760, 420);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#42605a";
    for (let x = -420; x < 900; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 290, 420);
      ctx.stroke();
    }
    for (let y = 0; y < 600; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(760, y - 100);
      ctx.stroke();
    }
    const links = [
      [0, 1],
      [0, 2],
      [0, 4],
      [1, 2],
      [2, 3],
      [3, 4],
      [2, 4],
    ];
    links.forEach(([a, b], i) => {
      const p = cities[a],
        q = cities[b];
      ctx.lineWidth = i % 2 ? 2 : 3;
      ctx.strokeStyle = i % 2 ? "#93aca2" : "#d9fa64";
      ctx.setLineDash(i % 2 ? [6, 7] : []);
      ctx.beginPath();
      ctx.moveTo(...p);
      ctx.quadraticCurveTo(
        (p[0] + q[0]) / 2 + 55,
        (p[1] + q[1]) / 2 - 29,
        ...q,
      );
      ctx.stroke();
    });
    ctx.setLineDash([]);
    if (record) {
      const [start, end] = [cities[record.o], cities[record.d]];
      ctx.setLineDash([]);
      ctx.lineWidth = 6;
      ctx.strokeStyle = "#ffb65e";
      ctx.beginPath(); ctx.moveTo(...start); ctx.lineTo(...end); ctx.stroke();
      $("network").setAttribute("aria-label", record.id + " from " + depots[record.o] + " to " + depots[record.d]);
    }
    cities.forEach(([x, y], i) => {
      ctx.fillStyle = "#233d39";
      ctx.strokeStyle = "#d9fa64";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#eef5df";
      ctx.font = "bold 18px monospace";
      ctx.fillText(depots[i].toUpperCase(), x + 15, y + 7);
    });
  }
  const deskKey = "parcel-pilot-eu-desk-v1";
  try {
    const draft = JSON.parse(sessionStorage.getItem(deskKey));
    if (
      draft &&
      Number.isInteger(draft.o) &&
      Number.isInteger(draft.d) &&
      depots[draft.o] &&
      depots[draft.d] &&
      valid(draft) &&
      ["standard", "priority"].includes(draft.s)
    ) {
      $("origin").value = draft.o;
      $("destination").value = draft.d;
      $("weight").value = draft.w;
      $("service").value = draft.s;
    }
    if (draft && typeof draft.query === "string")
      $("query").value = draft.query;
    if (draft && ["All statuses", ...journey].includes(draft.status))
      $("status").value = draft.status;
    if (draft && all.some((r) => r.id === draft.selected))
      selected = draft.selected;
  } catch {}
  onLeave(() => {
    try {
      sessionStorage.setItem(
        deskKey,
        JSON.stringify({
          ...formData(),
          query: $("query").value,
          status: $("status").value,
          selected,
        }),
      );
    } catch {}
  });
  const savedLane = new URLSearchParams(location.search).get("lane");
  const laneChoices = {
    local: [0, 1, 2, "standard"],
    crossborder: [2, 3, 3.5, "priority"],
    longhaul: [4, 0, 12, "standard"],
  };
  if (Object.hasOwn(laneChoices, savedLane)) {
    const [o, d, w, service] = laneChoices[savedLane];
    $("origin").value = o;
    $("destination").value = d;
    $("weight").value = w;
    $("service").value = service;
  }
  board();
  quote();
}
