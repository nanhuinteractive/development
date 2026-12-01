export const BASE_PATH = "/Midnight-Spoke";

export interface Stop {
  id: string;
  number: string;
  time: string;
  distance: string;
  name: string;
  role: string;
  terrain: string;
  description: string;
  note: string;
  point: [number, number];
  label: [number, number];
}

export const stops: Stop[] = [
  {
    id: "dusk",
    number: "01",
    time: "19:45",
    distance: "0.0 km",
    name: "Lantern Yard",
    role: "Rollout",
    terrain: "Brick arches & loading bays",
    description:
      "The first streetlamp flickers on under the railway arches. Wheels click into motion and the group slips past the old loading bays.",
    note: "Listen for the freewheels echoing off the brick.",
    point: [181, 204],
    label: [98, 173],
  },
  {
    id: "glow",
    number: "02",
    time: "20:10",
    distance: "3.2 km",
    name: "Glassline",
    role: "Riverside pause",
    terrain: "Waterfront & footbridge",
    description:
      "The buildings fall away at the river. At the footbridge, everyone takes a minute to watch the windows break into lines of light on the water.",
    note: "Look across the river as the last blue leaves the sky.",
    point: [448, 117],
    label: [437, 86],
  },
  {
    id: "finish",
    number: "03",
    time: "20:40",
    distance: "7.4 km",
    name: "Northbank Steps",
    role: "Regroup",
    terrain: "Stone steps & open plaza",
    description:
      "One last bend brings the arches back into view. The group rolls into the square, leans the bikes together and sits on the warm stone steps.",
    note: "Stay another minute. The road sounds different on foot.",
    point: [203, 259],
    label: [194, 300],
  },
];

export const navigation: [string, string][] = [
  [BASE_PATH, "Overview"],
  [`${BASE_PATH}/route`, "The route"],
  [`${BASE_PATH}/ride`, "Ride story"],
  [`${BASE_PATH}/guide`, "Rider guide"],
];
