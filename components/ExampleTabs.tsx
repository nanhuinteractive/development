"use client";
import { Children, useId, useRef, useState } from "react";
import * as m from "motion/react-m";
import { LayoutGroup } from "motion/react";
import { useMotionSettings } from "./MotionSettings";
export function ExampleTabs({
  labels,
  children,
}: {
  labels: string[];
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const { reduced } = useMotionSettings();
  return (
    <div className="practice-desk">
      <LayoutGroup id={uid}>
        <div
          role="tablist"
          aria-label="Choose a worked example"
          className="example-tabs"
        >
          {labels.map((label, i) => (
            <button
              key={label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={uid + "-tab-" + i}
              role="tab"
              aria-selected={i === active}
              aria-controls={uid + "-panel-" + i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => {
                const position: Record<string, number> = {
                  ArrowRight: (i + 1) % labels.length,
                  ArrowLeft: (i + labels.length - 1) % labels.length,
                  Home: 0,
                  End: labels.length - 1,
                };
                if (!(event.key in position)) return;
                event.preventDefault();
                const next = position[event.key];
                setActive(next);
                refs.current[next]?.focus();
              }}
            >
              {i === active && (
                <m.span
                  className="tab-track"
                  layoutId="choice"
                  transition={{
                    duration: reduced ? 0 : 0.23,
                    ease: [0.2, 0.72, 0.22, 1],
                  }}
                />
              )}
              <span>{label}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>
      <div className="example-stack">
        {Children.toArray(children).map((panel, i) => (
          <div
            role="tabpanel"
            key={labels[i]}
            id={uid + "-panel-" + i}
            aria-labelledby={uid + "-tab-" + i}
            aria-hidden={i !== active}
            inert={i !== active}
            tabIndex={i === active ? 0 : -1}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
}
