import styles from "./SignalField.module.css";

type Coordinate = [number, number];

const radians = Math.PI / 180;
const tilt = -12 * radians;
const inclination = 18 * radians;
const center = { x: 316, y: 221 };
const radius = 168;

// Orthographic projection keeps the mesh, land, and signal endpoints on one surface.
function project(longitude: number, latitude: number) {
  const lon = (longitude + 24) * radians;
  const lat = latitude * radians;
  const x = Math.cos(lat) * Math.sin(lon);
  const y = Math.sin(inclination) * Math.cos(lat) * Math.cos(lon) - Math.cos(inclination) * Math.sin(lat);
  const z = Math.cos(inclination) * Math.cos(lat) * Math.cos(lon) + Math.sin(inclination) * Math.sin(lat);
  return {
    x: center.x + radius * (x * Math.cos(tilt) - y * Math.sin(tilt)),
    y: center.y + radius * (x * Math.sin(tilt) + y * Math.cos(tilt)),
    z,
  };
}

// Low-resolution coastlines suffice at the dot matrix's print density.
const land: Coordinate[][] = [
  [[-168,68],[-155,72],[-138,69],[-127,71],[-117,68],[-105,75],[-94,74],[-84,69],[-81,62],[-87,57],[-81,53],[-75,57],[-77,63],[-68,60],[-59,55],[-55,52],[-60,47],[-66,45],[-70,43],[-72,41],[-75,40],[-76,36],[-80,32],[-81,25],[-83,26],[-84,30],[-89,30],[-90,29],[-94,30],[-97,26],[-98,21],[-93,18],[-90,21],[-87,21],[-87,17],[-84,15],[-83,11],[-79,9],[-77,8],[-79,7],[-82,8],[-86,11],[-91,14],[-95,16],[-98,16],[-105,20],[-110,24],[-114,29],[-117,32],[-122,38],[-124,42],[-124,48],[-129,52],[-135,57],[-148,60],[-157,57],[-164,58]],
  [[-81,12],[-75,11],[-72,12],[-69,11],[-63,10],[-61,9],[-59,8],[-55,6],[-51,4],[-50,1],[-44,-2],[-40,-3],[-35,-6],[-35,-9],[-37,-13],[-39,-17],[-39,-19],[-41,-22],[-44,-23],[-48,-26],[-49,-29],[-52,-33],[-53,-34],[-57,-36],[-58,-38],[-61,-39],[-62,-41],[-64,-42],[-66,-45],[-65,-48],[-68,-51],[-68,-53],[-66,-55],[-70,-55],[-74,-52],[-75,-48],[-74,-43],[-73,-40],[-71,-33],[-70,-27],[-71,-20],[-74,-16],[-77,-13],[-80,-7],[-81,-4],[-79,-2],[-80,2],[-77,5],[-77,8]],
  [[-73,78],[-64,81],[-46,84],[-29,83],[-18,81],[-20,77],[-18,75],[-23,72],[-23,70],[-31,68],[-34,66],[-40,65],[-43,60],[-46,60],[-51,64],[-53,68],[-51,70],[-56,72],[-58,76],[-68,76]],
  [[-17,15],[-17,20],[-14,25],[-10,29],[-9,32],[-6,35],[-2,36],[6,37],[10,37],[11,33],[15,32],[19,30],[21,33],[25,32],[32,31],[35,28],[38,21],[40,16],[43,12],[50,12],[51,11],[48,5],[44,1],[42,-1],[40,-4],[39,-11],[41,-15],[39,-17],[36,-19],[35,-24],[33,-26],[32,-29],[29,-31],[25,-34],[20,-35],[18,-33],[16,-29],[14,-23],[12,-17],[12,-13],[14,-10],[13,-6],[11,-3],[9,1],[10,4],[7,4],[5,5],[3,6],[-1,5],[-5,5],[-8,4],[-11,7],[-14,10],[-16,12]],
  [[-10,36],[-9,39],[-9,43],[-5,44],[-2,43],[-1,46],[-5,48],[-4,49],[0,49],[2,51],[5,52],[8,54],[9,57],[11,58],[12,55],[14,54],[18,54],[21,56],[24,57],[24,60],[28,60],[30,61],[24,61],[19,63],[17,61],[13,56],[11,58],[8,58],[5,61],[6,63],[11,65],[14,68],[18,70],[26,71],[31,70],[35,68],[42,69],[45,67],[42,65],[48,67],[55,68],[68,73],[82,72],[103,77],[141,74],[164,69],[179,66],[174,58],[162,56],[150,58],[142,55],[136,49],[130,42],[121,40],[122,35],[119,32],[122,29],[116,23],[110,21],[108,17],[109,12],[106,10],[104,13],[101,13],[101,6],[98,10],[97,16],[94,16],[92,20],[89,22],[85,20],[81,17],[78,9],[76,8],[73,16],[72,20],[68,23],[63,25],[58,24],[57,27],[51,28],[49,30],[50,26],[55,24],[56,26],[60,22],[58,18],[53,16],[48,14],[44,13],[42,16],[39,20],[35,28],[34,31],[35,36],[32,36],[29,37],[25,36],[26,40],[23,40],[24,37],[22,36],[20,40],[18,40],[15,43],[13,45],[12,44],[14,42],[17,40],[18,39],[16,38],[16,39],[13,41],[10,44],[8,44],[6,43],[4,43],[3,42],[0,41],[-1,38],[-4,37],[-6,36]],
  [[-6,50],[-4,51],[-5,52],[-3,53],[-5,55],[-5,58],[-3,59],[-2,57],[0,53],[2,53],[1,51]],
  [[-10,51],[-10,54],[-8,55],[-6,55],[-6,52]], [[-24,64],[-23,66],[-17,67],[-13,65],[-16,63]],
  [[-84,23],[-79,23],[-74,20],[-78,20]], [[-75,20],[-72,20],[-68,19],[-70,18],[-74,18]],
  [[43,-22],[44,-17],[49,-12],[50,-16],[47,-24],[45,-26]],
];

function insideCoastline(lon: number, lat: number, coast: Coordinate[]) {
  let inside = false;
  for (let i = 0, previous = coast.length - 1; i < coast.length; previous = i++) {
    const [x, y] = coast[i];
    const [px, py] = coast[previous];
    if ((y > lat) !== (py > lat) && lon < ((px - x) * (lat - y)) / (py - y) + x) inside = !inside;
  }
  return inside;
}

function buildGlobe() {
  const landDots: string[] = [];
  const mesh: string[] = [];
  const position = (point: ReturnType<typeof project>) => `${point.x.toFixed(1)} ${point.y.toFixed(1)}`;

  for (let lat = -84; lat < 84; lat += 1.85) {
    const spacing = 1.85 / Math.cos(lat * radians);
    for (let lon = -180; lon < 180; lon += spacing) {
      const point = project(lon, lat);
      if (point.z > 0.08 && land.some((coast) => insideCoastline(lon, lat, coast))) {
        landDots.push(`M${position(point)}h.01`);
      }
    }
  }

  function addLine(coordinates: Coordinate[]) {
    let visible = false;
    for (const [lon, lat] of coordinates) {
      const point = project(lon, lat);
      if (point.z >= 0) mesh.push(`${visible ? "L" : "M"}${position(point)}`);
      visible = point.z >= 0;
    }
  }

  for (let lat = -80; lat <= 80; lat += 10) {
    addLine(Array.from({ length: 91 }, (_, index) => [-180 + index * 4, lat]));
  }
  for (let lon = -180; lon < 180; lon += 15) {
    addLine(Array.from({ length: 46 }, (_, index) => [lon, -90 + index * 4]));
  }
  return { land: landDots.join(""), mesh: mesh.join("") };
}

const globe = buildGlobe();
const signals = [
  { location: "AWS", point: project(-77.5, 39), labelX: 80, labelY: 155 },
  { location: "GCP", point: project(3.8, 50.5), labelX: 461, labelY: 87 },
  { location: "Azure", point: project(-46.6, -23.5), labelX: 368, labelY: 380 },
];
const [aws, gcp, azure] = signals.map((signal) => `${signal.point.x.toFixed(1)} ${signal.point.y.toFixed(1)}`);
const routes = [`M${aws}Q243 59 ${gcp}`, `M${azure}Q170 179 ${gcp}`, `M${aws}Q175 274 ${azure}`];

export default function SignalField() {
  return (
    <svg viewBox="0 0 620 440" className={styles.figure} role="img" aria-label="Illustrated globe connecting AWS, Google Cloud, and Azure telemetry.">
      <defs>
        <radialGradient id="ns-globe-halo">
          <stop offset=".43" stopColor="#415ccb" stopOpacity=".3" />
          <stop offset=".65" stopColor="#354fb0" stopOpacity=".23" />
          <stop offset="1" stopColor="#283579" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ns-globe-ocean" cx=".72" cy=".16" r=".97">
          <stop stopColor="#43519a" /><stop offset=".34" stopColor="#233266" />
          <stop offset=".72" stopColor="#111a38" /><stop offset="1" stopColor="#090e1c" />
        </radialGradient>
        <linearGradient id="ns-globe-light" x1="0" y1="1" x2=".72" y2="0">
          <stop stopColor="#313e68" /><stop offset=".45" stopColor="#586eb0" />
          <stop offset=".88" stopColor="#aab9ff" /><stop offset="1" stopColor="#dde5ff" />
        </linearGradient>
        <radialGradient id="ns-globe-rim">
          <stop offset=".90" stopColor="#98a5ff" stopOpacity="0" />
          <stop offset=".98" stopColor="#8997fb" stopOpacity=".10" />
          <stop offset="1" stopColor="#a2b3ff" stopOpacity=".36" />
        </radialGradient>
        <radialGradient id="ns-signal-bloom">
          <stop stopColor="#d3e2ff" /><stop offset=".12" stopColor="#b6c6ff" stopOpacity=".95" />
          <stop offset=".34" stopColor="#94a7ff" stopOpacity=".46" /><stop offset="1" stopColor="#7e8cff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ns-globe-dawn">
          <stop stopColor="#7685ff" stopOpacity="0" /><stop offset=".5" stopColor="#a3baff" stopOpacity=".8" />
          <stop offset=".77" stopColor="#7089ff" /><stop offset="1" stopColor="#536cff" stopOpacity="0" />
        </linearGradient>
        <filter id="ns-globe-atmosphere" x="-.2" y="-.4" width="1.4" height="1.8">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <ellipse cx="321" cy="214" rx="300" ry="210" fill="url(#ns-globe-halo)" />
      <g className={styles.fieldMarks} fill="none">
        <path d="M84 90v8m-4-4h8m64 218v6m-3-3h6m356-176v7m-3.5-3.5h7m-24 181v8m-4-4h8m-307 49v5m-2.5-2.5h5" />
        <path d="M60 249h10m-5-5v10m456-177h5m-2.5-2.5v5" />
      </g>
      <path fill="#99a9df" opacity=".47" d="M90 212h1v1h-1zm66-106h1.5v1.5H156zm106-72h1v1h-1zm156 8h1v1h-1zm82 65h1.5v1.5H500zm47 112h1v1h-1zm-40 68h1v1h-1zm-72 86h1v1h-1zm-229-4h1.5v1.5H206zm-82-63h1v1h-1z" />
      <g fill="none" stroke="#7d8acb" strokeWidth=".7">
        <ellipse cx="316" cy="221" rx="246" ry="74" transform="rotate(-21 316 221)" opacity=".50" />
        <ellipse cx="316" cy="221" rx="253" ry="80" transform="rotate(-21 316 221)" opacity=".27" strokeDasharray="1 6" />
        <ellipse cx="316" cy="221" rx="213" ry="119" transform="rotate(39 316 221)" opacity=".22" />
      </g>

      <circle cx="316" cy="221" r={radius} fill="url(#ns-globe-ocean)" />
      <path d={globe.mesh} fill="none" stroke="url(#ns-globe-light)" strokeWidth=".65" opacity=".42" />
      <path d={globe.land} fill="none" stroke="url(#ns-globe-light)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="316" cy="221" r={radius} fill="url(#ns-globe-rim)" stroke="url(#ns-globe-light)" strokeWidth="1.2" />
      <path d="M159 161a168 168 0 0 1 318 12" fill="none" stroke="url(#ns-globe-dawn)" strokeWidth="6" filter="url(#ns-globe-atmosphere)" />
      <path d="M70 221a246 74 0 0 0 492 0" transform="rotate(-21 316 221)" fill="none" stroke="#a8b6ff" strokeWidth="1" opacity=".61" />

      {routes.map((route) => (
        <g key={route} fill="none">
          <path d={route} stroke="#9eabff" strokeWidth="4" opacity=".10" />
          <path d={route} stroke="#c6d4ff" strokeWidth="1.2" opacity=".86" />
          <path d={route} className={styles.packet} pathLength="100" />
        </g>
      ))}

      {signals.map(({ location, point, labelX, labelY }) => {
        const left = labelX < point.x;
        const end = labelX + (left ? 38 : -8);
        return (
          <g key={location}>
            <path d={`M${point.x.toFixed(1)} ${point.y.toFixed(1)} L${end + (left ? 19 : -19)} ${labelY}H${end}`} className={styles.leader} />
            <circle cx={point.x} cy={point.y} r="18" fill="url(#ns-signal-bloom)" />
            <circle cx={point.x} cy={point.y} r="6.5" fill="none" stroke="#d5e0ff" strokeOpacity=".61" strokeWidth=".7" />
            <circle cx={point.x} cy={point.y} r="2.6" fill="#f0f5ff" />
            <text x={labelX} y={labelY + 4} className={styles.label}>{location}</text>
          </g>
        );
      })}
    </svg>
  );
}
