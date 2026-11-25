/** Mount the workshop booking controls inside their React route. */
export function mount({ document }) {
  const offerings = {
    wheel: { price: 85, weekday: 6, times: ["10:00", "14:00"], max: 4 },
    pinch: { price: 65, weekday: 0, times: ["11:00", "15:00"], max: 6 },
    glaze: { price: 50, weekday: 3, times: ["13:00", "16:00"], max: 8 },
  };
  const get = (id) => document.getElementById(id);
  const workshop = get("workshop"),
    session = get("session"),
    seats = get("seats"),
    total = get("total"),
    statusLine = get("status");
  const euros = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
  function updateEstimate() {
    total.textContent = euros.format(
      offerings[workshop.value].price * Number(seats.value),
    );
    statusLine.textContent = "";
  }
  function updateSessions() {
    const offering = offerings[workshop.value],
      date = new Date(),
      oldCount = Number(seats.value) || 1;
    date.setHours(12, 0, 0, 0);
    date.setDate(
      date.getDate() + ((offering.weekday - date.getDay() + 7) % 7 || 7),
    );
    session.replaceChildren();
    seats.replaceChildren();
    for (let week = 0; week < 3; week++) {
      const day = date.toLocaleDateString("en-IE", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
      for (const time of offering.times)
        session.add(new Option(day + " · " + time));
      date.setDate(date.getDate() + 7);
    }
    for (let count = 1; count <= offering.max; count++)
      seats.add(
        new Option(
          count + " " + (count === 1 ? "seat" : "seats"),
          String(count),
        ),
      );
    seats.value = String(Math.min(oldCount, offering.max));
    updateEstimate();
  }
  workshop.addEventListener("change", updateSessions);
  session.addEventListener("change", updateEstimate);
  seats.addEventListener("change", updateEstimate);
  get("planner").addEventListener("submit", (event) => {
    event.preventDefault();
    statusLine.textContent =
      "Demo reservation confirmed. " +
      workshop.selectedOptions[0].text +
      " · " +
      session.value +
      " · " +
      seats.selectedOptions[0].text +
      " · " +
      total.textContent +
      ".";
  });
  let saved = {};
  try {
    saved = JSON.parse(sessionStorage.getItem("kiln-planner") || "{}") || {};
  } catch {}
  const requested = new URLSearchParams(location.search).get("class");
  const isPreset = Object.hasOwn(offerings, requested);
  if (isPreset) workshop.value = requested;
  else if (Object.hasOwn(offerings, saved.workshop))
    workshop.value = saved.workshop;
  updateSessions();
  const groupSize = new URLSearchParams(location.search).get("seats");
  if (
    isPreset &&
    [...seats.options].some((option) => option.value === groupSize)
  ) {
    seats.value = groupSize;
    updateEstimate();
  }
  if (!isPreset && workshop.value === saved.workshop) {
    if ([...session.options].some((o) => o.value === saved.session))
      session.value = saved.session;
    if ([...seats.options].some((o) => o.value === saved.seats))
      seats.value = saved.seats;
    updateEstimate();
  }
  function rememberSession() {
    try {
      sessionStorage.setItem(
        "kiln-planner",
        JSON.stringify({
          workshop: workshop.value,
          session: session.value,
          seats: seats.value,
        }),
      );
    } catch {}
  }
  get("planner").addEventListener("change", rememberSession);
  rememberSession();
}
