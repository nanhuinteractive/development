// Read the rendered result of each studio so the handoff uses its current calculations.
export const handoffs: Record<string, [string, string][]> = {
  "lumen-form": [["Room study", "#scenecap"], ["Saved fixtures", "#saved"]],
  "pocket-orbit": [["Last completed playtest", "#last-playtest"], ["Run", "#state"], ["Score", "#score"], ["Personal best", "#best"]],
  "press-proof": [["Artwork", "#previewName"], ["Copy", "#previewLine"], ["Specification", "#summary"], ["Quote", "#quote"]],
  "velvet-seat": [["Production", "#production"], ["Performance", "#performance"], ["Seats and price", "#total"], ["Reservation", "#receipt"]],
  "daybreak-roasters": [["Coffee box", "#items"], ["Grind", "#grind"], ["Delivery", "#interval"], ["Price", "#bill"]],
  "light-table": [["Selected frames", "#items"], ["Proofing status", "#status"]],
  "lexicon-lab": [["Course", "#course"], ["Lesson", "#lessonTitle"], ["Progress", "#progress"], ["Practice plan", "#saved"], ["Phrase", "#feedback"]],
  "pawprint-house": [["Resident", "#pet"], ["Visit", "#slot"], ["Meeting", "#confirmation"]],
  "supper-script": [["Meal plan", "#week"], ["Shopping list", "#shopping"]],
  "parcel-pilot": [["Origin", "#origin"], ["Destination", "#destination"], ["Weight", "#weight"], ["Service", "#service"], ["Quote", "#quote"], ["Shipment", "#confirm"], ["Tracking history", "#manifest"]],
  "kiln-club": [["Workshop", "#workshop"], ["Session", "#session"], ["Seats", "#seats"], ["Booking total", "#total"], ["Reservation", "#status"]],
  "relay-cycle": [["Finish", "#finish"], ["Equipment", "#items"], ["Build price", "#total"]],
  "paper-moon": [["Time budget", "#budget"], ["Visit stops", "#stops"], ["Visit plan", "#status"], ["Visit guidance", "#tip"]],
  "room-to-room": [["Inventory", "#summary"], ["Price breakdown", "#lines"], ["Packing", "#packing"], ["Stairs", "#stairs"], ["Estimate", "#total"]],
  "small-plot": [["Width", "#wo"], ["Depth", "#do"], ["Layout", "#layout"], ["Planting plan", "#summary"], ["Light", "#light"], ["Plants", "#plants"]],
  counterform: [["Specimen", "#words"], ["Family", "#family"], ["Style", "#style"], ["Size", "#amount"]],
  "side-b": [["Release", ".sleeve-title"], ["Artist", "#artartist"], ["Catalogue", "#catalog"], ["Listening note", ".status"]],
  ridgeline: [["Distance filter", "#distance"], ["Difficulty filter", "#difficulty"], ["Matching trails", "#count"], ["Route notes", "#notes"]],
  "night-frame": [["Programme", "#list [aria-pressed=true]"], ["Selection", "#status"], ["Saved screenings", "#shortlist-summary"]],
  "warp-weft": [["Placement", "#sample-placement"], ["Textile", "#caption"], ["Repeat", "#repeat-value"]]
};

export function readStudioResult(slug: string, root: HTMLElement) {
  return handoffs[slug].flatMap(([label, selector]) => {
    const values = Array.from(root.querySelectorAll<HTMLElement>(selector)).map(el => {
      if (el instanceof HTMLSelectElement) return el.selectedOptions[0]?.textContent;
      if (el instanceof HTMLInputElement && el.type === "checkbox") return el.checked ? "Included" : "Excluded";
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLOutputElement) return el.value;
      if (el instanceof HTMLCanvasElement) return el.getAttribute("aria-label");
      if (el instanceof HTMLDialogElement && !el.querySelector("h2")) return "";
      if (el.matches("[data-film]")) return el.closest("article")?.querySelector("h3")?.textContent;
      const copy = el.cloneNode(true) as HTMLElement;
      copy.querySelectorAll("button, [hidden]").forEach(control => control.remove());
      copy.querySelectorAll("dt, dd, h2, h3, p, li, strong, small, span").forEach(part => part.append(" "));
      return copy.textContent?.replace(/\s+/g, " ").trim();
    }).filter(Boolean);
    return values.length ? [label + " — " + values.join(", ").trim()] : [];
  }).join("\n");
}
