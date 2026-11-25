import type { ComponentType } from "react";
export const studios: Record<
  string,
  () => Promise<{ default: ComponentType }>
> = {
  "lumen-form": () => import("@/portfolio-projects/lumen-form/Studio"),
  "pocket-orbit": () => import("@/portfolio-projects/pocket-orbit/Studio"),
  "press-proof": () => import("@/portfolio-projects/press-proof/Studio"),
  "velvet-seat": () => import("@/portfolio-projects/velvet-seat/Studio"),
  "daybreak-roasters": () => import("@/portfolio-projects/daybreak-roasters/Studio"),
  "light-table": () => import("@/portfolio-projects/light-table/Studio"),
  "lexicon-lab": () => import("@/portfolio-projects/lexicon-lab/Studio"),
  "pawprint-house": () => import("@/portfolio-projects/pawprint-house/Studio"),
  "supper-script": () => import("@/portfolio-projects/supper-script/Studio"),
  "parcel-pilot": () => import("@/portfolio-projects/parcel-pilot/Studio"),
  "kiln-club": () => import("@/portfolio-projects/kiln-club/Studio"),
  "relay-cycle": () => import("@/portfolio-projects/relay-cycle/Studio"),
  "paper-moon": () => import("@/portfolio-projects/paper-moon/Studio"),
  "room-to-room": () => import("@/portfolio-projects/room-to-room/Studio"),
  "small-plot": () => import("@/portfolio-projects/small-plot/Studio"),
  counterform: () => import("@/portfolio-projects/counterform/Studio"),
  "side-b": () => import("@/portfolio-projects/side-b/Studio"),
  ridgeline: () => import("@/portfolio-projects/ridgeline/Studio"),
  "night-frame": () => import("@/portfolio-projects/night-frame/Studio"),
  "warp-weft": () => import("@/portfolio-projects/warp-weft/Studio"),
};
