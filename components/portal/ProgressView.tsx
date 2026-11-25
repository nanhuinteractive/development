"use client";

import { Milestone } from "@/types/portal";
import { CheckCircle2, Circle } from "lucide-react";

interface ProgressViewProps {
  milestones: Milestone[];
  onNavigate: (view: string) => void;
  onTriggerToast?: (msg: string) => void;
}

export default function ProgressView({
  milestones,
  onNavigate,
}: ProgressViewProps) {
  return (
    <section className="portal-view active" data-panel="progress">
      <div className="page-heading">
        <div>
          <span className="section-kicker">PROJECT STATUS</span>
          <h2>From kickoff to launch.</h2>
          <p>Every major phase has an owner, expected output and review point.</p>
        </div>
        <div className="status-chip">
          <i></i>
          <span>On track</span>
        </div>
      </div>

      <div className="progress-layout">
        <div className="project-timeline card">
          {milestones.map((m) => {
            const isComplete = m.status === "completed";
            const isCurrent = m.status === "in_progress";
            return (
              <article
                key={m.id}
                className={`timeline-phase ${isComplete ? "complete" : isCurrent ? "current" : ""}`}
              >
                <div className="phase-marker">
                  {isComplete ? "✓" : `0${m.phaseNumber}`}
                </div>
                <div className="phase-body">
                  <div>
                    <span>{m.statusLabel}</span>
                    <h3>{m.title}</h3>
                  </div>
                  <time>{m.dateRange}</time>
                  <p>{m.description}</p>
                  {isCurrent && m.progressPercent && (
                    <div className="phase-progress">
                      <i style={{ width: `${m.progressPercent}%` }}></i>
                    </div>
                  )}
                  <div className="phase-output">
                    {m.outputLabel} <strong>{m.outputValue}</strong>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <aside className="progress-aside">
          <article className="card week-card">
            <span className="card-kicker">THIS WEEK</span>
            <h3 style={{ margin: "6px 0 14px", fontSize: "15px", fontWeight: 700 }}>Development priorities</h3>
            
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 0", borderTop: "1px solid #eff1f2" }}>
                <CheckCircle2 size={16} style={{ color: "#2ea56f", flexShrink: 0 }} />
                <span style={{ fontSize: "11px", color: "#1e293b", fontWeight: 500 }}>Homepage responsive build</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 0", borderTop: "1px solid #eff1f2" }}>
                <CheckCircle2 size={16} style={{ color: "#2ea56f", flexShrink: 0 }} />
                <span style={{ fontSize: "11px", color: "#1e293b", fontWeight: 500 }}>Pricing component</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 0", borderTop: "1px solid #eff1f2" }}>
                <Circle size={16} style={{ color: "#94a3b8", flexShrink: 0 }} />
                <span style={{ fontSize: "11px", color: "#475569" }}>CMS collection wiring</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 0", borderTop: "1px solid #eff1f2" }}>
                <Circle size={16} style={{ color: "#94a3b8", flexShrink: 0 }} />
                <span style={{ fontSize: "11px", color: "#475569" }}>Mobile navigation QA</span>
              </div>
            </div>
          </article>

          <article className="card">
            <span className="card-kicker">YOUR INPUT NEEDED</span>
            <h3>1 decision waiting</h3>
            <p className="small-copy">
              Confirm whether the Resources page should launch with three placeholder articles or remain hidden until content is ready.
            </p>
            <button className="primary-action full" onClick={() => onNavigate("changes")}>
              Respond with feedback
            </button>
          </article>
        </aside>
      </div>
    </section>
  );
}
