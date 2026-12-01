"use client";
import { createContext, useContext, useEffect, useId, useState } from "react";
import { LazyMotion, MotionConfig, useReducedMotion } from "motion/react";
const features = () =>
  import("./motion-features").then((module) => module.default);
const Settings = createContext({
  reduced: true,
  system: false,
  toggle: () => {},
});
const key = "nanhu:reduce-motion";
export function MotionSettings({ children }: { children: React.ReactNode }) {
  const system = useReducedMotion() === true;
  const [saved, setSaved] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    function read() {
      try {
        setSaved(localStorage.getItem(key) === "true");
      } catch {}
    }
    read();
    setReady(true);
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, []);
  const reduced = !ready || saved || system;
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
  }, [reduced]);
  function toggle() {
    const next = !saved;
    setSaved(next);
    try {
      localStorage.setItem(key, String(next));
    } catch {}
  }
  return (
    <Settings.Provider value={{ reduced, system: ready && system, toggle }}>
      <LazyMotion features={features} strict>
        <MotionConfig reducedMotion={reduced ? "always" : "user"}>
          {children}
        </MotionConfig>
      </LazyMotion>
    </Settings.Provider>
  );
}
export const useMotionSettings = () => useContext(Settings);
export function MotionToggle() {
  const { reduced, system, toggle } = useMotionSettings();
  const id = useId();
  return (
    <label htmlFor={id} className="motion-toggle">
      <input
        id={id}
        type="checkbox"
        checked={reduced}
        onChange={toggle}
        disabled={system}
      />
      {system ? "Reduced motion · device setting" : "Reduce motion"}
    </label>
  );
}
