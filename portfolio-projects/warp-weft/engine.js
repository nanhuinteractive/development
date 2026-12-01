/** Mount the swatch table controls inside their React route. */
export function mount({ document }) {
  const dyes = {
    Madder: [
      [153, 65, 43],
      [225, 186, 150],
      [80, 48, 40],
      [245, 222, 182],
    ],
    Indigo: [
      [51, 79, 99],
      [169, 187, 187],
      [43, 58, 69],
      [222, 216, 193],
    ],
    Moss: [
      [94, 106, 72],
      [193, 191, 144],
      [59, 63, 48],
      [230, 210, 175],
    ],
  };
  const repeats = ["Fine", "Small", "Medium", "Large", "Broad"];
  function weave(canvas, pattern, name, scale) {
    const ctx = canvas.getContext("2d"),
      w = canvas.width,
      h = canvas.height;
    const colors = dyes[name],
      image = ctx.createImageData(w, h),
      data = image.data,
      unit = [4, 5, 7, 9, 12][scale];
    function band(n) {
      const k = Math.floor(n / unit) % 26;
      return k < 13
        ? 0
        : k < 15
          ? 3
          : k < 19
            ? 1
            : k < 20
              ? 2
              : k < 23
                ? 0
                : k < 24
                  ? 3
                  : 1;
    }
    for (let y = 0; y < h; y++) {
      const wy = Math.floor(y / 3),
        row = band(y);
      for (let x = 0; x < w; x++) {
        const wx = Math.floor(x / 3),
          warp = (wx + wy) % 2 === 0;
        let c;
        if (pattern === "check") c = colors[warp ? band(x) : row];
        else if (pattern === "twill") {
          const block = Math.floor(x / (unit * 8)),
            r =
              (Math.floor((block % 2 ? -x : x) / unit) +
                Math.floor(y / unit) +
                128) %
              8;
          c =
            colors[
              r < 3 ? (warp ? 0 : 2) : r < 6 ? (warp ? 1 : 0) : warp ? 3 : 1
            ];
        } else {
          const a = Math.floor(x / (unit * 4)),
            b = Math.floor(y / (unit * 2)),
            k = (((a + Math.floor(b / 2)) % 7) + 7) % 7;
          c =
            colors[
              k < 3 ? (warp ? 0 : 2) : k === 3 ? (warp ? 1 : 0) : warp ? 3 : 1
            ];
        }
        const noise = (((x * 13 + y * 37 + (x ^ y) * 17) % 31) - 15) * 0.45;
        const relief =
          ((warp ? x : y) % 3 === 2 ? -20 : (warp ? x : y) % 3 === 0 ? 10 : 2) +
          noise;
        const i = (y * w + x) * 4;
        data[i] = c[0] + relief;
        data[i + 1] = c[1] + relief;
        data[i + 2] = c[2] + relief;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
  }
  const pattern = document.querySelector("#pattern"),
    repeat = document.querySelector("#repeat"),
    live = document.querySelector("#live");
  function update() {
    const palette = document.querySelector("input[name=palette]:checked").value;
    weave(live, pattern.value, palette, Number(repeat.value));
    const name = pattern.selectedOptions[0].textContent;
    document.querySelector("#repeat-value").value = repeats[repeat.value];
    repeat.setAttribute("aria-valuetext", repeats[repeat.value]);
    document.querySelector("#caption").textContent = name + " / " + palette;
    live.setAttribute(
      "aria-label",
      name +
        " woven in " +
        palette +
        ", " +
        repeats[repeat.value].toLowerCase() +
        " repeat",
    );
  }
  function selectSample(pat, pal) {
    pattern.value = pat;
    document.querySelector('input[value="' + pal + '"]').checked = true;
    repeat.value = 2;
    update();
  }
  weave(document.querySelector("#cover"), "check", "Madder", 4);
  const samples = [...document.querySelectorAll(".sample")];
  samples.forEach((c) => weave(c, c.dataset.pattern, c.dataset.palette, 1));
  update();
  document
    .querySelectorAll(".controls input,.controls select")
    .forEach((el) => el.addEventListener("input", update));
  document.querySelectorAll("[data-sample]").forEach(
    (btn) =>
      (btn.onclick = () => {
        const c = samples[Number(btn.dataset.sample)];
        selectSample(c.dataset.pattern, c.dataset.palette);
        document.querySelector("#lab-heading").focus();
      }),
  );
  document.querySelector("#reset").onclick = () =>
    selectSample("check", "Madder");
  const sampleBriefs = {
    chair: ["check", "Madder", 1],
    bench: ["twill", "Indigo", 4],
  };
  const sampleBrief = new URLSearchParams(location.search).get("example");
  if (Object.hasOwn(sampleBriefs, sampleBrief)) {
    const [weave, dye, scale] = sampleBriefs[sampleBrief];
    document.getElementById("sample-placement").value = sampleBrief === "bench" ? "Upholstered bench" : "Dining chair";
    pattern.value = weave;
    document.querySelector(
      'input[name="palette"][value="' + dye + '"]',
    ).checked = true;
    repeat.value = scale;
    update();
  }
}
