"use client";
import { useEffect, useState } from "react";
type Prompt = { name: string; hint: string };
export function Notebook({
  slug,
  questions,
}: {
  slug: string;
  questions: Prompt[];
}) {
  const [previous, setPrevious] = useState("");
  const [result, setResult] = useState("");
  const [answers, setAnswers] = useState<string[]>(questions.map(() => ""));
  const [message, setMessage] = useState(
    "Notes are saved on this device as you type.",
  );
  // The old fieldbook URL remains the storage key so existing drafts survive the migration.
  const key =
    "nanhu:worksheet:" +
    (process.env.NEXT_PUBLIC_PORTFOLIO_BASE_PATH || "") +
    "/" +
    slug +
    "/fieldbook.html";
  useEffect(() => {
    try {
      setPrevious(sessionStorage.getItem("studio-result:" + slug + ":previous") || "");
      setResult(sessionStorage.getItem("studio-result:" + slug) || "");
    } catch {}
    try {
      const v = JSON.parse(localStorage.getItem(key) || "[]");
      setAnswers(
        questions.map((_, i) => (typeof v?.[i] === "string" ? v[i] : "")),
      );
    } catch {}
  }, [key, slug, questions]);
  function change(i: number, value: string) {
    const next = answers.map((old, j) => (j === i ? value : old));
    setAnswers(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setMessage("Draft saved on this device.");
    } catch {
      setMessage("Draft available in this tab. Print a copy to keep it.");
    }
  }
  return (
    <div className="notebook-form">
      {result && <div className="worksheet-comparison">
        {previous && previous !== result && <section className="worksheet-result"><h2>Reference result</h2><p>{previous}</p></section>}
        <section className="worksheet-result"><h2>Current result</h2><p>{result}</p></section>
      </div>}
      {questions.map((q, i) => (
        <div key={q.name} className="notebook-field">
          <label htmlFor={"note-" + i}>{q.name}</label>
          <p id={"hint-" + i}>{q.hint}</p>
          <textarea
            id={"note-" + i}
            aria-describedby={"hint-" + i}
            rows={3}
            value={answers[i] ?? ""}
            onChange={(e) => change(i, e.target.value)}
          />
          <p className="print-answer">{answers[i] || "—"}</p>
        </div>
      ))}
      <div className="notebook-actions">
        <button className="primary" onClick={() => window.print()}>
          Print worksheet
        </button>
        <span role="status">{message}</span>
      </div>
    </div>
  );
}
