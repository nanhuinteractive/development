/** Mount the resident finder controls inside their React route. */
export function mount({ document }) {
  const pets = [
    [
      "Maple",
      "Dog",
      4,
      "Balanced",
      "Apricot mixed breed",
      "Carries a favourite rope from room to room and greets familiar faces with a slow full-body wag.",
      "Enjoys a steady walk before breakfast. A patient introduction and a predictable evening help her unwind.",
      "#bd814d",
      "#f3d8ae",
      "#e9cda1",
    ],
    [
      "Fig",
      "Cat",
      6,
      "Quiet",
      "Smoke-grey shorthair",
      "A soft-spoken window watcher who will sit beside your open book as soon as the room is still.",
      "Likes a sheltered nook and a quiet approach. Leave a folded blanket close to the action so Fig can decide when to join.",
      "#78868a",
      "#c6c9b8",
      "#d6dfd2",
    ],
    [
      "Pip",
      "Dog",
      2,
      "Active",
      "Black-and-tan mixed breed",
      "Collects tennis balls like treasures and trots back to show you each new discovery.",
      "Responds to short, playful sessions and loves a sniffing game. A home that enjoys regular activity suits Pip’s busy rhythm.",
      "#786654",
      "#e2b47a",
      "#d6e5b7",
    ],
    [
      "Saffron",
      "Cat",
      3,
      "Balanced",
      "Ginger tabby",
      "Investigates paper bags, follows sunbeams and checks in with a chirp when a friend walks past.",
      "Alternates lively play with long naps. A scratching post near a window gives her a familiar spot between games.",
      "#cd8652",
      "#f4c995",
      "#f0cebc",
    ],
    [
      "Otis",
      "Dog",
      8,
      "Quiet",
      "Cream senior mixed breed",
      "Prefers an unhurried garden circuit and a soft mat near the person preparing dinner.",
      "His foster routine includes short, gentle outings and a low-traffic resting place. He enjoys a quiet greeting at his own pace.",
      "#d4b789",
      "#f5e6bc",
      "#ccdbde",
    ],
    [
      "Clover",
      "Cat",
      1,
      "Active",
      "Tuxedo shorthair",
      "Tests cardboard forts for structural integrity and dances sideways at the sight of a ribbon.",
      "Thrives on several short games across the day and places to climb. Rotate a few familiar toys to keep playtime fresh.",
      "#4b5452",
      "#e6ddc8",
      "#e8d4d9",
    ],
  ];
  const $ = (id) => document.getElementById(id);
  let initial = [];
  try {
    const v = JSON.parse(localStorage.getItem("pawprint-order") || "[]");
    if (Array.isArray(v))
      initial = v.filter((n) => pets.some((p) => p[0] === n));
  } catch {}
  const saved = new Set(initial);
  function art(p) {
    return '<img class="resident-photo" alt="' + p[4] + '" src="/work/pawprint-house/' + p[0].toLowerCase() + '.webp">';
  }

  function visitPortrait() {
    const name = $("pet").value;
    const photo = $("visit-portrait");
    photo.hidden = !name;
    if (name) {
      photo.src = "/work/pawprint-house/" + name.toLowerCase() + ".webp";
      photo.alt = name + " · first visit";
    } else photo.removeAttribute("src");
  }
  function sync() {
    const old = $("pet").value;
    $("pet").replaceChildren();
    for (const name of saved) $("pet").add(new Option(name, name));
    if (!saved.size) $("pet").add(new Option("Shortlist a resident first", ""));
    if (saved.has(old)) $("pet").value = old;
    visitPortrait();
    $("pet").disabled = $("plan").disabled = !saved.size;
    $("saved").textContent = saved.size
      ? "Your shortlist · " + [...saved].join(", ")
      : "Your shortlist is empty.";
  }
  function render() {
    const focus = document.activeElement?.dataset?.name;
    const shown = pets.filter(
      (p) =>
        (!$("species").value || p[1] === $("species").value) &&
        (!$("rhythm").value || p[3] === $("rhythm").value) &&
        (!$("only").checked || saved.has(p[0])),
    );
    $("grid").replaceChildren();
    $("count").textContent = shown.length
      ? shown.length + " of 6 residents"
      : "No matches. Try another rhythm or clear the filters.";
    for (const p of shown) {
      const a = document.createElement("article");
      a.className = "pet";
      a.innerHTML =
        art(p) +
        '<div class="body"><p class="meta">' +
        p[1] +
        " · " +
        p[2] +
        " " +
        (p[2] === 1 ? "year" : "years") +
        " · " +
        p[3] +
        "</p><h3>" +
        p[0] +
        '</h3><p class="meta">' +
        p[4] +
        "</p><p>" +
        p[5] +
        "</p><details><summary>Care note</summary><p>" +
        p[6] +
        '</p></details><button class="smallbtn"></button></div>';
      let b = a.querySelector("button"),
        n = p[0];
      b.dataset.name = n;
      b.textContent = saved.has(n) ? "Shortlisted" : "Add to shortlist";
      b.setAttribute("aria-pressed", saved.has(n));
      b.setAttribute("aria-label", n + " · " + b.textContent);
      b.onclick = () => {
        saved.has(n) ? saved.delete(n) : saved.add(n);
        try {
          localStorage.setItem("pawprint-order", JSON.stringify([...saved]));
        } catch {}
        $("confirmation").textContent = "";
        sync();
        render();
        if (!$("grid").querySelector("button:focus") && $("only").checked)
          $("only").focus();
      };
      $("grid").append(a);
      if (focus === n) b.focus({ preventScroll: true });
    }
  }
  ["species", "rhythm", "only"].forEach((id) => ($(id).onchange = render));
  $("clear").onclick = () => {
    $("species").value = $("rhythm").value = "";
    $("only").checked = false;
    render();
  };
  $("pet").onchange = $("slot").onchange = () => {
    visitPortrait();
    $("confirmation").textContent = "";
  };
  $("plan").onclick = () => {
    if (saved.has($("pet").value))
      $("confirmation").textContent =
        "Demo visit plan ready for " +
        $("pet").value +
        " · " +
        $("slot").value +
        " · 30 minutes. Bring your questions about their routine. No appointment is submitted.";
  };
  const requestedRhythm = new URLSearchParams(location.search).get("rhythm");
  if (
    [...$("rhythm").options].some((option) => option.value === requestedRhythm)
  )
    $("rhythm").value = requestedRhythm;
  sync();
  render();
}
