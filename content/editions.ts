import type { ComponentType } from "react";
export const editions: Record<
  string,
  () => Promise<{ default: ComponentType }>
> = {
  "lumen-form/home": () => import("@/portfolio-projects/lumen-form/HomeChapters"),
  "lumen-form/material-library": () =>
    import("@/portfolio-projects/lumen-form/material-library"),
  "lumen-form/room-briefs": () => import("@/portfolio-projects/lumen-form/room-briefs"),
  "pocket-orbit/home": () => import("@/portfolio-projects/pocket-orbit/HomeChapters"),
  "pocket-orbit/playtest-lab": () =>
    import("@/portfolio-projects/pocket-orbit/playtest-lab"),
  "pocket-orbit/publisher-room": () =>
    import("@/portfolio-projects/pocket-orbit/publisher-room"),
  "press-proof/home": () => import("@/portfolio-projects/press-proof/HomeChapters"),
  "press-proof/edition-room": () =>
    import("@/portfolio-projects/press-proof/edition-room"),
  "press-proof/press-notes": () => import("@/portfolio-projects/press-proof/press-notes"),
  "velvet-seat/home": () => import("@/portfolio-projects/velvet-seat/HomeChapters"),
  "velvet-seat/season-journal": () =>
    import("@/portfolio-projects/velvet-seat/season-journal"),
  "velvet-seat/visit": () => import("@/portfolio-projects/velvet-seat/visit"),
  "daybreak-roasters/home": () =>
    import("@/portfolio-projects/daybreak-roasters/HomeChapters"),
  "daybreak-roasters/brew-journal": () =>
    import("@/portfolio-projects/daybreak-roasters/brew-journal"),
  "daybreak-roasters/origin-shelf": () =>
    import("@/portfolio-projects/daybreak-roasters/origin-shelf"),
  "light-table/home": () => import("@/portfolio-projects/light-table/HomeChapters"),
  "light-table/commission-book": () =>
    import("@/portfolio-projects/light-table/commission-book"),
  "light-table/production-guide": () =>
    import("@/portfolio-projects/light-table/production-guide"),
  "lexicon-lab/home": () => import("@/portfolio-projects/lexicon-lab/HomeChapters"),
  "lexicon-lab/phrasebook": () => import("@/portfolio-projects/lexicon-lab/phrasebook"),
  "lexicon-lab/study-routines": () =>
    import("@/portfolio-projects/lexicon-lab/study-routines"),
  "pawprint-house/home": () => import("@/portfolio-projects/pawprint-house/HomeChapters"),
  "pawprint-house/home-stories": () =>
    import("@/portfolio-projects/pawprint-house/home-stories"),
  "pawprint-house/visit-companion": () =>
    import("@/portfolio-projects/pawprint-house/visit-companion"),
  "supper-script/home": () => import("@/portfolio-projects/supper-script/HomeChapters"),
  "supper-script/kitchen-notes": () =>
    import("@/portfolio-projects/supper-script/kitchen-notes"),
  "supper-script/menu-editions": () =>
    import("@/portfolio-projects/supper-script/menu-editions"),
  "parcel-pilot/home": () => import("@/portfolio-projects/parcel-pilot/HomeChapters"),
  "parcel-pilot/network": () => import("@/portfolio-projects/parcel-pilot/network"),
  "parcel-pilot/service-desk": () =>
    import("@/portfolio-projects/parcel-pilot/service-desk"),
  "kiln-club/home": () => import("@/portfolio-projects/kiln-club/HomeChapters"),
  "kiln-club/studio-journal": () =>
    import("@/portfolio-projects/kiln-club/studio-journal"),
  "kiln-club/workshop-programme": () =>
    import("@/portfolio-projects/kiln-club/workshop-programme"),
  "relay-cycle/home": () => import("@/portfolio-projects/relay-cycle/HomeChapters"),
  "relay-cycle/ride-files": () => import("@/portfolio-projects/relay-cycle/ride-files"),
  "relay-cycle/workshop-manual": () =>
    import("@/portfolio-projects/relay-cycle/workshop-manual"),
  "paper-moon/home": () => import("@/portfolio-projects/paper-moon/HomeChapters"),
  "paper-moon/family-trails": () =>
    import("@/portfolio-projects/paper-moon/family-trails"),
  "paper-moon/school-studio": () =>
    import("@/portfolio-projects/paper-moon/school-studio"),
  "room-to-room/home": () => import("@/portfolio-projects/room-to-room/HomeChapters"),
  "room-to-room/move-plans": () => import("@/portfolio-projects/room-to-room/move-plans"),
  "room-to-room/packing-guide": () =>
    import("@/portfolio-projects/room-to-room/packing-guide"),
  "small-plot/home": () => import("@/portfolio-projects/small-plot/HomeChapters"),
  "small-plot/balcony-studies": () =>
    import("@/portfolio-projects/small-plot/balcony-studies"),
  "small-plot/plant-notebook": () =>
    import("@/portfolio-projects/small-plot/plant-notebook"),
  "counterform/home": () => import("@/portfolio-projects/counterform/HomeChapters"),
  "counterform/editorial-editions": () =>
    import("@/portfolio-projects/counterform/editorial-editions"),
  "counterform/wayfinding": () => import("@/portfolio-projects/counterform/wayfinding"),
  "side-b/home": () => import("@/portfolio-projects/side-b/HomeChapters"),
  "side-b/listening-sessions": () =>
    import("@/portfolio-projects/side-b/listening-sessions"),
  "side-b/release-catalogue": () =>
    import("@/portfolio-projects/side-b/release-catalogue"),
  "ridgeline/home": () => import("@/portfolio-projects/ridgeline/HomeChapters"),
  "ridgeline/landscape-studies": () =>
    import("@/portfolio-projects/ridgeline/landscape-studies"),
  "ridgeline/map-room": () => import("@/portfolio-projects/ridgeline/map-room"),
  "night-frame/home": () => import("@/portfolio-projects/night-frame/HomeChapters"),
  "night-frame/audience-guide": () =>
    import("@/portfolio-projects/night-frame/audience-guide"),
  "night-frame/curators-notebook": () =>
    import("@/portfolio-projects/night-frame/curators-notebook"),
  "warp-weft/home": () => import("@/portfolio-projects/warp-weft/HomeChapters"),
  "warp-weft/interior-commissions": () =>
    import("@/portfolio-projects/warp-weft/interior-commissions"),
  "warp-weft/materials-journal": () =>
    import("@/portfolio-projects/warp-weft/materials-journal"),
};
