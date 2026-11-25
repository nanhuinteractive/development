"use client";

import Link from "next/link";
import { Project } from "@/types/portal";

interface OverviewViewProps {
  project: Project;
  onNavigate: (view: string) => void;
  onTriggerToast: (msg: string) => void;
  openRequestsCount: number;
}

export default function OverviewView({
  project,
  onNavigate,
  onTriggerToast,
  openRequestsCount,
}: OverviewViewProps) {
  return (
    <section className="portal-view active" data-panel="overview">
      <div className="welcome-row">
        <div>
          <span className="section-kicker">
            {project.clientCompany.toUpperCase()} · {project.package.toUpperCase()} WEBSITE
          </span>
          <h2>
            Your website is in <em>development.</em>
          </h2>
          <p>
            The approved design is being translated into the responsive staging build. You can follow progress and submit feedback from this workspace.
          </p>
        </div>
        <div className="status-chip">
          <i></i>
          <span>{project.statusText}</span>
        </div>
      </div>

      <div className="overview-grid">
        <article className="card progress-hero">
          <div className="card-head">
            <div>
              <span className="card-kicker">OVERALL PROGRESS</span>
              <h3>{project.currentPhaseText}</h3>
            </div>
            <span className="phase-pill">
              PHASE {project.currentPhaseNumber} OF {project.totalPhases}
            </span>
          </div>
          <div className="progress-content">
            <div className="progress-ring" style={{ "--value": project.progressPercent } as React.CSSProperties}>
              <div>
                <strong>{project.progressPercent}%</strong>
                <span>complete</span>
              </div>
            </div>
            <div className="progress-copy">
              <strong>Staging build in progress</strong>
              <p>
                Homepage, service pages and pricing are implemented. Responsive QA begins after the remaining CMS sections are connected.
              </p>
              <div className="linear-progress">
                <i style={{ width: `${project.progressPercent}%` }}></i>
              </div>
              <div className="progress-meta">
                <span>
                  Started <strong>{project.startDate}</strong>
                </span>
                <span>
                  Target launch <strong>{project.targetLaunchDate}</strong>
                </span>
              </div>
            </div>
          </div>
        </article>

        <article className="card next-review">
          <div className="card-head">
            <div>
              <span className="card-kicker">NEXT REVIEW</span>
              <h3>{project.nextReview.title}</h3>
            </div>
            <span className="calendar-icon">10</span>
          </div>
          <p>{project.nextReview.description}</p>
          <div className="review-time">
            <strong>{project.nextReview.dateText}</strong>
            <span>{project.nextReview.timeText}</span>
          </div>
          <button
            className="secondary-action"
            type="button"
            onClick={() => onTriggerToast("Calendar event file (.ics) downloaded")}
          >
            Add to calendar <span>↗</span>
          </button>
        </article>

        <article className="card snapshot-card">
          <span className="card-kicker">PROJECT SNAPSHOT</span>
          <div className="snapshot-row">
            <span>Package</span>
            <strong>{project.package}</strong>
          </div>
          <div className="snapshot-row">
            <span>Project value</span>
            <strong>${project.value.toLocaleString()}</strong>
          </div>
          <div className="snapshot-row">
            <span>Pages</span>
            <strong>
              {project.pagesCompleted} / {project.totalPages}
            </strong>
          </div>
          <div className="snapshot-row">
            <span>Open requests</span>
            <strong>{openRequestsCount}</strong>
          </div>
          <div className="snapshot-row">
            <span>Launch support</span>
            <strong>30 days</strong>
          </div>
        </article>
      </div>

      <div className="split-grid">
        <article className="card milestone-card">
          <div className="card-head">
            <div>
              <span className="card-kicker">MILESTONES</span>
              <h3>Project timeline</h3>
            </div>
            <button className="text-btn" onClick={() => onNavigate("progress")}>
              View all →
            </button>
          </div>
          <div className="mini-timeline">
            <div className="mini-step done">
              <i>✓</i>
              <div>
                <strong>Scope & strategy</strong>
                <span>Completed · 27 Aug</span>
              </div>
            </div>
            <div className="mini-step done">
              <i>✓</i>
              <div>
                <strong>Design direction</strong>
                <span>Completed · 31 Aug</span>
              </div>
            </div>
            <div className="mini-step done">
              <i>✓</i>
              <div>
                <strong>Page design</strong>
                <span>Completed · 4 Sep</span>
              </div>
            </div>
            <div className="mini-step current">
              <i>04</i>
              <div>
                <strong>Development</strong>
                <span>In progress · 68%</span>
              </div>
            </div>
            <div className="mini-step">
              <i>05</i>
              <div>
                <strong>QA & launch prep</strong>
                <span>Upcoming</span>
              </div>
            </div>
          </div>
        </article>

        <article className="card activity-preview">
          <div className="card-head">
            <div>
              <span className="card-kicker">LATEST ACTIVITY</span>
              <h3>What changed recently</h3>
            </div>
            <button className="text-btn" onClick={() => onNavigate("activity")}>
              View activity →
            </button>
          </div>
          <div className="activity-list compact">
            <div className="activity-item">
              <i className="activity-icon build">↗</i>
              <div>
                <strong>Responsive homepage build updated</strong>
                <span>Today · 8:42 PM</span>
              </div>
            </div>
            <div className="activity-item">
              <i className="activity-icon comment">✎</i>
              <div>
                <strong>Your pricing-section request was acknowledged</strong>
                <span>Today · 2:18 PM</span>
              </div>
            </div>
            <div className="activity-item">
              <i className="activity-icon file">▤</i>
              <div>
                <strong>Design system v1.2 uploaded</strong>
                <span>Yesterday · 7:06 PM</span>
              </div>
            </div>
          </div>
        </article>
      </div>

      <article className="card staging-card" id="staging-preview">
        <div className="staging-copy">
          <span className="card-kicker">LIVE STAGING PREVIEW</span>
          <h3>See the site taking shape.</h3>
          <p>
            The staging environment represents work in progress. Content, spacing and interactions may still change before final QA.
          </p>
          <div className="staging-meta">
            <span>
              <i className="green-dot"></i> Last deployed {project.lastDeployedText}
            </span>
            <span>Build {project.stagingBuildNumber}</span>
          </div>
          <div className="staging-actions">
            <Link className="primary-action" href="/" target="_blank">
              Open website preview <span>↗</span>
            </Link>
            <button className="secondary-action" style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontWeight: 700 }} onClick={() => onNavigate("voice")}>
              <span>🎙</span> Record voice note
            </button>
            <button className="secondary-action" onClick={() => onNavigate("changes")}>
              Request a change
            </button>
          </div>
        </div>
        <div className="browser-preview">
          <div className="browser-top">
            <span>● ● ●</span>
            <div>staging.nanhuinteractive.dev/northstar</div>
            <b>↗</b>
          </div>
          <div className="preview-canvas">
            <div className="preview-nav">
              <b>NORTHSTAR</b>
              <span>Platform</span>
              <span>Solutions</span>
              <span>Company</span>
              <button>Book demo</button>
            </div>
            <small>INTELLIGENCE FOR MODERN OPERATIONS</small>
            <h4>
              Turn operational data<br />
              into <em>clear decisions.</em>
            </h4>
            <p>A premium sample staging preview inside the client portal.</p>
            <div className="preview-blocks">
              <i></i>
              <i></i>
              <i></i>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
