"use client";
import { useId, useState } from "react";
export function ReadingExercise({
  title,
  prompt,
  options,
  answers,
  children,
}: {
  title: string;
  prompt: string;
  options: string[];
  answers: string[];
  children: React.ReactNode;
}) {
  const [choice, setChoice] = useState(0);
  const id = useId();
  return (
    <section className="reading-exercise">
      <div>
        <h2>{title}</h2>
        <p>{prompt}</p>
      </div>
      <div>
        <label htmlFor={id}>Choose a starting point</label>
        <select
          id={id}
          value={choice}
          onChange={(e) => setChoice(Number(e.target.value))}
        >
          {options.map((o, i) => (
            <option key={o} value={i}>
              {o}
            </option>
          ))}
        </select>
        <p aria-live="polite">{answers[choice]}</p>
        {children}
      </div>
    </section>
  );
}
