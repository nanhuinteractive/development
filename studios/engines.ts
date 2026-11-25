import type { StudioContext } from "./scope";
export const engines: Record<
  string,
  () => Promise<{ mount: (context: StudioContext) => void }>
> = {
  "lumen-form": () => import("@/portfolio-projects/lumen-form/engine"),
  "pocket-orbit": () => import("@/portfolio-projects/pocket-orbit/engine"),
  "press-proof": () => import("@/portfolio-projects/press-proof/engine"),
  "velvet-seat": () => import("@/portfolio-projects/velvet-seat/engine"),
  "daybreak-roasters": () => import("@/portfolio-projects/daybreak-roasters/engine"),
  "light-table": () => import("@/portfolio-projects/light-table/engine"),
  "lexicon-lab": () => import("@/portfolio-projects/lexicon-lab/engine"),
  "pawprint-house": () => import("@/portfolio-projects/pawprint-house/engine"),
  "supper-script": () => import("@/portfolio-projects/supper-script/engine"),
  "parcel-pilot": () => import("@/portfolio-projects/parcel-pilot/engine"),
  "kiln-club": () => import("@/portfolio-projects/kiln-club/engine"),
  "relay-cycle": () => import("@/portfolio-projects/relay-cycle/engine"),
  "paper-moon": () => import("@/portfolio-projects/paper-moon/engine"),
  "room-to-room": () => import("@/portfolio-projects/room-to-room/engine"),
  "small-plot": () => import("@/portfolio-projects/small-plot/engine"),
  counterform: () => import("@/portfolio-projects/counterform/engine"),
  "side-b": () => import("@/portfolio-projects/side-b/engine"),
  ridgeline: () => import("@/portfolio-projects/ridgeline/engine"),
  "night-frame": () => import("@/portfolio-projects/night-frame/engine"),
  "warp-weft": () => import("@/portfolio-projects/warp-weft/engine"),
};
