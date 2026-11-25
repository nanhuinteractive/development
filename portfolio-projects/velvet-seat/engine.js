/** Mount the box office controls inside their React route. */
export function mount({ document, onLeave }) {
  const plays = [
    {
      name: "The Last Lantern",
      poster: "Last Lantern",
      type: "a",
      genre: "A chamber mystery",
      time: "85 minutes · no interval",
      text: "With the harbour beacon about to go dark, a keeper and a stranger piece together the voyage of a missing ferry. A single lantern casts every scene.",
      credits: "Written by Mira Vale · Directed by Esha Roy",
      dates: ["Friday 4 December · 19:00", "Saturday 5 December · 15:00"],
    },
    {
      name: "The Orchard Clock",
      poster: "Orchard Clock",
      type: "b",
      genre: "A family comedy",
      time: "105 minutes · includes interval",
      text: "Three siblings return to divide an orchard and discover their grandfather has left the clock running backwards. A warm two-act comedy about what a family keeps.",
      credits: "Written by Arin Field · Directed by Noel Sen",
      dates: ["Friday 11 December · 19:00", "Saturday 12 December · 15:00"],
    },
    {
      name: "Letters to the Ceiling",
      poster: "Letters",
      type: "c",
      genre: "A solo performance",
      time: "65 minutes · no interval",
      text: "An apprentice sign painter finds a bundle of unsent letters beneath a theatre roof. Through brushwork and live sound, one performer gives six neighbours a voice.",
      credits: "Written and performed by Isha Wren · Sound by Dev Lane",
      dates: ["Friday 18 December · 19:00", "Saturday 19 December · 15:00"],
    },
  ];
  const $ = (id) => document.getElementById(id),
    sel = new Set(),
    booked = new Map(),
    money = (n) => "€" + n.toLocaleString("en-IE");
  const seatPrice = (s) => ("AB".includes(s[0]) ? 38 : 26);
  const key = () => $("production").value + "-" + $("performance").value;
  const cost = () => Array.from(sel).reduce((v, s) => v + seatPrice(s), 0);
  plays.forEach((p, i) => {
    const a = document.createElement("article");
    a.innerHTML =
      '<div aria-hidden="true" class="poster ' +
      p.type +
      '">' +
      p.poster +
      "</div><h3>" +
      p.name +
      '</h3><p class="credits">' +
      p.genre +
      " · " +
      p.time +
      "</p><p>" +
      p.text +
      '</p><p class="credits">' +
      p.credits +
      '</p><button class="textBtn">Choose performance</button>';
    const b = a.querySelector("button");
    b.setAttribute("aria-label", "Choose performance for " + p.name);
    b.onclick = () => {
      $("production").value = i;
      setDates();
      $("tickets").scrollIntoView();
      $("performance").focus({ preventScroll: true });
    };
    $("shows").append(a);
    $("production").add(new Option(p.name, i));
  });
  function setDates() {
    $("performance").replaceChildren();
    plays[$("production").value].dates.forEach((d, i) =>
      $("performance").add(new Option(d, i)),
    );
    reset();
  }
  function reset() {
    sel.clear();
    $("receipt").textContent = "";
    draw();
  }
  function blocked(s, i) {
    return (
      (i +
        Number($("performance").value) * 3 +
        Number($("production").value) * 2) %
        11 ===
        4 || booked.get(key())?.has(s)
    );
  }
  function draw() {
    const prev = document.activeElement?.dataset.seat;
    $("seats").replaceChildren();
    for (let i = 0; i < 24; i++) {
      let s = "ABCD"[Math.floor(i / 6)] + ((i % 6) + 1),
        b = document.createElement("button");
      b.className = "seat " + (i < 12 ? "front" : "back");
      b.textContent = s;
      b.dataset.seat = s;
      b.setAttribute("aria-pressed", sel.has(s));
      const sold = blocked(s, i);
      b.disabled = !!sold || (!sel.has(s) && sel.size >= 6);
      b.setAttribute(
        "aria-label",
        s + " · " + money(seatPrice(s)) + (sold ? " unavailable" : ""),
      );
      b.onclick = () => {
        sel.has(s) ? sel.delete(s) : sel.add(s);
        $("receipt").textContent = "";
        draw();
      };
      $("seats").append(b);
      if (prev === s && !b.disabled) b.focus({ preventScroll: true });
    }
    $("total").textContent = sel.size
      ? Array.from(sel).sort().join(", ") + " · " + money(cost())
      : "Choose seats to see your total.";
    $("review").disabled = !sel.size;
  }
  $("production").onchange = setDates;
  $("performance").onchange = reset;
  $("review").onclick = () => {
    const p = plays[$("production").value];
    $("summary").textContent =
      p.name +
      " · " +
      p.dates[$("performance").value] +
      " · Seats " +
      Array.from(sel).sort().join(", ") +
      " · Total " +
      money(cost());
    $("dialog").showModal();
  };
  $("edit").onclick = () => $("dialog").close();
  $("confirm").onclick = () => {
    const ticket = $("summary").textContent;
    const sales = booked.get(key()) || new Set();
    sel.forEach((s) => sales.add(s));
    booked.set(key(), sales);
    sel.clear();
    $("dialog").close();
    draw();
    $("receipt").textContent = "Demo booking confirmed. " + ticket;
  };
  const ticketKey = "velvet-seat-dublin-season-2026";
  let prior;
  try {
    prior = JSON.parse(sessionStorage.getItem(ticketKey));
    if (prior && prior.sold)
      for (const [k, v] of Object.entries(prior.sold)) {
        if (/^[0-2]-[01]$/.test(k) && Array.isArray(v))
          booked.set(k, new Set(v.filter((x) => /^[A-D][1-6]$/.test(x))));
      }
  } catch {}
  const requestedShow = new URLSearchParams(location.search).get("show");
  const haveRequest = requestedShow !== null && /^[0-2]$/.test(requestedShow);
  $("production").value = haveRequest
    ? requestedShow
    : /^[0-2]$/.test(prior?.production)
      ? prior.production
      : "0";
  setDates();
  if (!haveRequest && prior) {
    if (/^[01]$/.test(prior.performance))
      $("performance").value = prior.performance;
    if (Array.isArray(prior.selected))
      prior.selected.slice(0, 6).forEach((x) => {
        if (
          /^[A-D][1-6]$/.test(x) &&
          !blocked(x, "ABCD".indexOf(x[0]) * 6 + Number(x[1]) - 1)
        )
          sel.add(x);
      });
    draw();
  }

  onLeave(() => {
    try {
      sessionStorage.setItem(
        ticketKey,
        JSON.stringify({
          production: $("production").value,
          performance: $("performance").value,
          selected: [...sel],
          sold: Object.fromEntries([...booked].map(([k, v]) => [k, [...v]])),
        }),
      );
    } catch {}
  });
}
