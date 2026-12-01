"use client";
import { useEffect, useState } from "react";
import { stops } from "./campaign";

const trail =
  "M181 204 137 178 Q130 174 137 165 L176 116 227 127 276 88 326 97 360 71 408 85 448 117 475 145 448 178 397 196 361 232 307 245 269 277 234 287 203 259";

function StreetPlan({
  selected,
  select,
}: {
  selected: number;
  select: (index: number) => void;
}) {
  return (
    <div className="plan">
      <svg viewBox="0 0 600 360" aria-labelledby="plan-title" role="img">
        <title id="plan-title">
          Illustrated Northbank street plan and the three stops on the route
        </title>
        <defs>
          <pattern
            id="blocks"
            width="86"
            height="57"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-22)"
          >
            <rect x="3" y="4" width="43" height="21" fill="#333c31" />
            <rect x="50" y="4" width="32" height="21" fill="#354036" />
            <rect x="3" y="30" width="25" height="22" fill="#354036" />
            <rect x="32" y="30" width="50" height="22" fill="#30392f" />
            <path
              d="M0 0h86v57"
              stroke="#65705c"
              opacity=".55"
              fill="none"
              strokeWidth="1.3"
            />
          </pattern>
          <pattern
            id="water"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path d="m0 12 12-12" stroke="#41514c" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="600" height="360" fill="#242c25" />
        <rect width="600" height="360" fill="url(#blocks)" />
        <g stroke="#697261" fill="none" opacity=".5" strokeWidth="3">
          <path d="M-18 138 132 113 217 63 306 51 344 24 456 8" />
          <path d="m91 375 20-54 69-70 136-47 84-95 59-50 28-70" />
          <path d="m-10 295 98-18 43-53 94-37 80-54 75-26 75-60 58-14 96-59" />
        </g>
        <path
          id="river"
          d="M-20 338 Q72 281 146 302 T294 302 Q358 253 410 243 T519 178 Q569 143 628 133 L631 203 Q578 203 549 228 T455 292 Q391 301 339 353 T165 360 Q75 342-20 394Z"
          fill="#192624"
          stroke="#697763"
          strokeWidth="1.1"
        />
        <use href="#river" fill="url(#water)" opacity=".3" />
        <g className="map-type" fill="#9ba692" fontSize="10">
          <text x="57" y="87" transform="rotate(-22 57 87)">
            OLD RAILWAY
          </text>
          <text x="305" y="165">
            NORTHBANK
          </text>
          <text x="364" y="302" transform="rotate(-27 364 302)">
            LUMA RIVER
          </text>
        </g>
        <path
          d={trail}
          stroke="#181d17"
          strokeWidth="10"
          fill="none"
          strokeLinejoin="round"
        />
        <path
          className="trail"
          d={trail}
          pathLength="1"
          stroke="#d5f85b"
          strokeWidth="4"
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {stops.map((s, i) => (
          <g key={s.id}>
            <circle
              cx={s.point[0]}
              cy={s.point[1]}
              r={i === selected ? 21 : 15}
              fill="#d5f85b"
              opacity={i === selected ? 0.22 : 0.1}
            />
            <circle
              cx={s.point[0]}
              cy={s.point[1]}
              r="10"
              fill={i === selected ? "#d5f85b" : "#242b23"}
              stroke="#d5f85b"
              strokeWidth="2"
            />
            <text
              x={s.point[0]}
              y={s.point[1] + 3.5}
              textAnchor="middle"
              fill={i === selected ? "#151b12" : "#d5f85b"}
              fontFamily="monospace"
              fontSize="10"
            >
              {s.number}
            </text>
            <text x={s.label[0]} y={s.label[1]} className="map-label">
              {s.name}
            </text>
          </g>
        ))}
      </svg>
      {stops.map((s, i) => (
        <button
          key={s.id}
          type="button"
          className="map-target"
          style={{ left: s.point[0] / 6 + "%", top: s.point[1] / 3.6 + "%" }}
          aria-label={"Show " + s.name}
          aria-pressed={i === selected}
          onClick={() => select(i)}
        />
      ))}
    </div>
  );
}

export default function RouteExplorer() {
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    function readStop() {
      const index = stops.findIndex((s) => "#" + s.id === window.location.hash);
      setSelected(index < 0 ? 0 : index);
    }
    readStop();
    window.addEventListener("hashchange", readStop);
    return () => window.removeEventListener("hashchange", readStop);
  }, []);

  function select(index: number) {
    setSelected(index);
    window.history.replaceState(null, "", "#" + stops[index].id);
  }

  const stop = stops[selected];
  return (
    <div className="atlas">
      <figure className="map-frame">
        <div className="map-bar">
          <span>Northbank district</span>
          <span>Route plan</span>
        </div>
        <StreetPlan selected={selected} select={select} />
        <figcaption>
          <span className="line-key" /> Ride path{" "}
          <span className="map-caption">Illustrated / Fictional geography</span>
        </figcaption>
      </figure>
      <div className="atlas-panel">
        <p className="mono atlas-caption">Select a route stop</p>
        <div role="group" aria-label="Select a stop" className="stop-tabs">
          {stops.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => select(i)}
              aria-pressed={i === selected}
              aria-label={"Stop " + s.number + ", " + s.name}
            >
              {s.number}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="atlas-copy">
          <p className="mono">
            {stop.role} / {stop.time}
          </p>
          <h2>{stop.name}</h2>
          <p>{stop.description}</p>
          <dl className="stop-data">
            <div>
              <dt>Distance</dt>
              <dd>{stop.distance}</dd>
            </div>
            <div>
              <dt>Terrain</dt>
              <dd>{stop.terrain}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
