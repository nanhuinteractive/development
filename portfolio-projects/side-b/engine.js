/** Mount the listening room controls inside their React route. */
export function mount({ document, onLeave }) {
  const releases = [
    {
      name: "Signal Drift",
      artist: "Relay Field",
      genre: "Broken-beat electronics",
      bpm: 104,
      root: 46,
      steps: [0, 7, 12, 10, 7, 3, 10, 5],
      wave: "triangle",
    },
    {
      name: "Last Platform",
      artist: "Night Transfer",
      genre: "Midnight electro",
      bpm: 122,
      root: 42,
      steps: [0, 3, 7, 10, 12, 7, 3, 5],
      wave: "sawtooth",
    },
    {
      name: "Leaf Pattern",
      artist: "Soft Circuit",
      genre: "Ambient pulses",
      bpm: 86,
      root: 53,
      steps: [0, 4, 7, 11, 9, 7, 4, 2],
      wave: "sine",
    },
  ];
  const tracks = document.querySelector(".tracks"),
    statusLine = document.querySelector(".status"),
    cover = document.querySelector(".cover");
  const frequency = (midi) => 440 * Math.pow(2, (midi - 69) / 12);
  let active = -1,
    ctx,
    output,
    endTimer,
    generation = 0;
  function duration(track) {
    return (16 * 60) / track.bpm;
  }
  function renderButtons() {
    [...tracks.children].forEach((btn, i) => {
      const playing = i === active;
      btn.setAttribute("aria-pressed", String(playing));
      btn.setAttribute(
        "aria-label",
        (playing ? "Stop " : "Play ") + releases[i].name + " preview",
      );
      btn.querySelector(".symbol").textContent = playing ? "■" : "▶";
    });
  }
  function stop() {
    generation++;
    clearTimeout(endTimer);
    if (output) {
      output.disconnect();
      output = null;
    }
    active = -1;
    renderButtons();
  }
  function tone(bus, start, length, hz, wave, volume, endHz) {
    const osc = ctx.createOscillator(),
      gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(hz, start);
    if (endHz)
      osc.frequency.exponentialRampToValueAtTime(endHz, start + length * 0.85);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(
      volume,
      start + Math.min(0.016, length * 0.2),
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(start);
    osc.stop(start + length + 0.01);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
  }
  async function select(i) {
    const wasPlaying = i === active;
    stop();
    if (wasPlaying) {
      statusLine.textContent = "Preview stopped.";
      return;
    }
    const ticket = generation,
      track = releases[i];
    active = i;
    renderButtons();
    cover.dataset.id = i;
    document.querySelector(".sleeve-title").textContent = track.name;
    document.querySelector("#artartist").textContent = track.artist;
    document.querySelector("#catalog").textContent = "SB–00" + (i + 1);
    try {
      ctx ??= new AudioContext();
      await ctx.resume();
      if (ticket !== generation) return;
      output = ctx.createGain();
      output.gain.value = 0.52;
      output.connect(ctx.destination);
      const beat = 60 / track.bpm,
        start = ctx.currentTime + 0.045;
      for (let step = 0; step < 32; step++) {
        const t = start + (step * beat) / 2;
        tone(
          output,
          t,
          beat * 0.43,
          frequency(track.root + 12 + track.steps[step % 8]),
          track.wave,
          i === 1 ? 0.044 : 0.13,
        );
        if (step % 4 === 0)
          tone(
            output,
            t,
            beat * 0.8,
            frequency(track.root - 12 + (step >= 16 ? 5 : 0)),
            "sine",
            0.28,
          );
        if (i !== 2 && step % 2 === 0)
          tone(output, t, 0.15, 125, "sine", 0.35, 43);
        if (i !== 2 && step % 4 === 2)
          tone(output, t, 0.05, 1800, "triangle", 0.043, 560);
      }
      statusLine.textContent =
        "Playing " + track.name + " by " + track.artist + ".";
      endTimer = setTimeout(
        () => {
          if (ticket === generation) {
            stop();
            statusLine.textContent = "Preview finished.";
          }
        },
        (duration(track) + 0.08) * 1000,
      );
    } catch {
      if (ticket === generation) {
        stop();
        statusLine.textContent = "Audio is unavailable in this browser.";
      }
    }
  }
  releases.forEach((track, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "track";
    btn.id = track.name.toLowerCase().replaceAll(" ", "-");
    btn.innerHTML =
      '<span class="symbol" aria-hidden="true"></span><span><span class="song">' +
      track.name +
      '</span><span class="artist">' +
      track.artist +
      '</span></span><span class="genre">' +
      track.genre +
      '</span><span class="code">0:' +
      String(Math.round(duration(track))).padStart(2, "0") +
      "</span>";
    btn.addEventListener("click", () => select(i));
    tracks.append(btn);
  });
  const requested = new URLSearchParams(location.search).get("release");
  const index = releases.findIndex(release => release.name.toLowerCase().replaceAll(" ", "-") === requested);
  if (index >= 0) {
    cover.dataset.id = index;
    document.querySelector(".sleeve-title").textContent = releases[index].name;
    document.querySelector("#artartist").textContent = releases[index].artist;
    document.querySelector("#catalog").textContent = "SB–00" + (index + 1);
  }
  renderButtons();
  onLeave(() => {
    stop();
    if (ctx && ctx.state !== "closed") void ctx.close();
  });
}
