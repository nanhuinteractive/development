/** Mount the type tester controls inside their React route. */
export function mount({ document }) {
  const controls = document.querySelector(".controls");
  const words = document.querySelector("#words");
  const family = document.querySelector("#family");
  const style = document.querySelector("#style");
  const size = document.querySelector("#size");
  const sample = document.querySelector("#sample");
  function updateSpecimen() {
    sample.className = family.value;
    sample.style.fontStyle = style.value === "Italic" ? "italic" : "normal";
    sample.style.fontWeight = style.value === "Bold" ? "700" : "400";
    sample.style.fontSize = size.value + "px";
    sample.textContent = words.value;
    for (const id of ["spread-sample", "sign-sample"]) {
      const output = document.getElementById(id);
      output.className = family.value;
      output.style.fontStyle = sample.style.fontStyle;
      output.style.fontWeight = sample.style.fontWeight;
      output.textContent = words.value;
    }
    document.querySelector("#amount").value = size.value + " px";
  }
  const examples = {
    essay: ["Night ferry", "serif", "Regular", "72"],
    gate: ["Gate B / 07", "sans", "Bold", "42"],
  };
  const example = new URLSearchParams(location.search).get("example");
  if (Object.hasOwn(examples, example)) {
    [words.value, family.value, style.value, size.value] = examples[example];
    updateSpecimen();
  }
  updateSpecimen();
  controls.addEventListener("input", updateSpecimen);
  document.querySelectorAll("[data-face]").forEach((button) => {
    button.addEventListener("click", () => {
      family.value = button.dataset.face;
      words.value = button.dataset.phrase;
      updateSpecimen();
      document.querySelector("#tester").scrollIntoView();
      words.focus({ preventScroll: true });
    });
  });
}
