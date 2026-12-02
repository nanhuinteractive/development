/** Mount the film programme controls inside their React route. */
export function mount({ document }) {
  const films = [
    [
      "tollbooth",
      "Sat",
      "17:00",
      "After the Tollbooth",
      "Drama",
      "83",
      "A night-shift attendant follows the only driver to pass her booth in twelve hours.",
      "linear-gradient(145deg,#e09667,#9a5656 45%,#282a39 46%)",
    ],
    [
      "glass",
      "Sat",
      "19:00",
      "The Glass Choir",
      "Documentary",
      "71",
      "Three glassblowers tune a roomful of vessels for a concert that can happen only once.",
      "repeating-linear-gradient(65deg,#215244 0 10px,#54856d 11px 17px,#adc28f 18px 22px)",
    ],
    [
      "relay",
      "Sat",
      "21:00",
      "Relay Station",
      "Experimental",
      "59",
      "A drifting radio signal threads together six apartments during a summer blackout.",
      "repeating-radial-gradient(ellipse at 100% 100%,#31354d 0 6px,#b7768e 7px 9px)",
    ],
    [
      "water",
      "Sun",
      "16:00",
      "A Map of Water",
      "Documentary",
      "74",
      "A retired ferry pilot traces the former crossings of a river that keeps changing course.",
      "repeating-linear-gradient(170deg,#266278 0 14px,#84aca9 15px 18px,#304f60 19px 29px)",
    ],
    [
      "violet",
      "Sun",
      "18:00",
      "Violet Hour",
      "Drama",
      "88",
      "Two sisters inherit a flower stall and a single evening to empty it.",
      "radial-gradient(circle at 28% 40%,#ebb8a7 0 12%,#985783 13% 29%,#412c51 30% 50%,#715c70 51%)",
    ],
    [
      "paper",
      "Sun",
      "20:00",
      "Paper Moons",
      "Animation",
      "66",
      "A hand-cut paper city folds and unfolds around a child searching for the moon.",
      "conic-gradient(from 40deg at 25% 66%,#eac577,#bc633b,#694242,#eac577)",
    ],
  ];
  const storageKey = "night-frame-shortlist-v1";
  let saved = new Set(),
    filter = "All";
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(ids))
      saved = new Set(ids.filter((id) => films.some((f) => f[0] === id)));
  } catch {}
  const list = document.querySelector("#list"),
    statusLine = document.querySelector("#status");
  const schedule = document.createElement("p");
  schedule.id = "shortlist-summary";
  list.before(schedule);
  const showing = document.querySelector("#glass-showing");
  try { if (localStorage.getItem(storageKey + ":glass") === "17:45") showing.value = "17:45"; } catch {}
  showing.onchange = () => {
    try { localStorage.setItem(storageKey + ":glass", showing.value); } catch {}
    paint();
  };
  function paint() {
    films[1][2] = showing.value;
    const selected = films.filter(([id]) => saved.has(id));
    schedule.textContent = selected.map(([, day, time, name, , minutes]) => {
      const [hour, minute] = time.split(":").map(Number);
      const end = hour * 60 + minute + Number(minutes);
      return day + " " + time + "–" + Math.floor(end / 60) + ":" + String(end % 60).padStart(2, "0") + " · " + name;
    }).join(" / ");
    if (saved.has("glass") && saved.has("tollbooth") && showing.value === "17:45")
      schedule.textContent += " · These screenings overlap. Choose the 19:00 showing of The Glass Choir to keep both.";
    const download = document.querySelector("#download-itinerary");
    const conflict = saved.has("glass") && saved.has("tollbooth") && showing.value === "17:45";
    download.hidden = !selected.length || conflict;
    if (download.hidden) download.removeAttribute("href");
    else download.href = "data:text/plain;charset=utf-8," + encodeURIComponent(
      "Night Frame · My festival itinerary\n\n" + schedule.textContent.split(" / ").join("\n") + "\n\nPersonal shortlist · Admission requires a ticket."
    );
    schedule.hidden = !selected.length;
    document.querySelector("#count").textContent = saved.size;
    const visible = films.filter(
      ([id, day]) =>
        filter === "All" ||
        filter === day ||
        (filter === "Saved" && saved.has(id)),
    );
    statusLine.textContent =
      filter === "Saved"
        ? "Your shortlist · " +
          visible.length +
          " saved screening" +
          (visible.length === 1 ? "" : "s")
        : visible.length + " screenings";
    list.replaceChildren();
    if (!visible.length) {
      const msg = document.createElement("p");
      msg.className = "empty";
      msg.textContent =
        "Your shortlist is empty. Open All films and save a screening to add it here.";
      list.append(msg);
    }
    for (const [
      id,
      day,
      time,
      title,
      genre,
      minutes,
      summary,
      art,
    ] of visible) {
      const row = document.createElement("article");
      row.className = "row";
      const thumb = document.createElement("div");
      thumb.className = "thumb";
      thumb.style.setProperty("--art", art);
      thumb.setAttribute("aria-hidden", "true");
      const mark = document.createElement("b");
      mark.textContent = title
        .split(" ")
        .filter((w) => w.length > 2)
        .map((w) => w[0])
        .slice(0, 2)
        .join("");
      thumb.append(mark);
      const info = document.createElement("div"),
        meta = document.createElement("div"),
        name = document.createElement("h3"),
        blurb = document.createElement("p");
      meta.className = "meta";
      meta.textContent =
        day + " " + time + " / " + genre + " / " + minutes + " min";
      name.textContent = title;
      blurb.textContent = summary;
      info.append(meta, name, blurb);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "save";
      button.dataset.film = id;
      button.textContent = saved.has(id) ? "Saved" : "Save film";
      button.setAttribute(
        "aria-label",
        (saved.has(id) ? "Remove " : "Save ") +
          title +
          (saved.has(id) ? " from shortlist" : " to shortlist"),
      );
      button.setAttribute("aria-pressed", String(saved.has(id)));
      row.append(thumb, info, button);
      list.append(row);
    }
  }
  document.querySelector(".filters").addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    filter = button.dataset.filter;
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    paint();
  });
  list.addEventListener("click", (e) => {
    const button = e.target.closest("[data-film]");
    if (!button) return;
    const id = button.dataset.film,
      added = !saved.has(id);
    if (added) saved.add(id);
    else saved.delete(id);
    let persisted = true;
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]));
    } catch {
      persisted = false;
    }
    paint();
    statusLine.textContent =
      films.find((f) => f[0] === id)[3] +
      (added ? " added to" : " removed from") +
      " your shortlist." +
      (persisted ? "" : " Changes apply to this visit only.");
    (
      list.querySelector('[data-film="' + id + '"]') ||
      document.querySelector('[data-filter="Saved"]')
    ).focus({ preventScroll: true });
  });
  const requestedDay = new URLSearchParams(location.search).get("day");
  if (requestedDay === "Sat" || requestedDay === "Sun") {
    filter = requestedDay;
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === requestedDay),
      );
    });
  }
  paint();
}
