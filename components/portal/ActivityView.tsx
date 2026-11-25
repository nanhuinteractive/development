"use client";

import { ActivityEvent } from "@/types/portal";

interface ActivityViewProps {
  activities: ActivityEvent[];
  onTriggerToast: (msg: string) => void;
}

export default function ActivityView({
  activities,
  onTriggerToast,
}: ActivityViewProps) {
  // Group activities by dateGroup
  const grouped = activities.reduce((acc, curr) => {
    const group = curr.dateGroup || "RECENT";
    if (!acc[group]) acc[group] = [];
    acc[group].push(curr);
    return acc;
  }, {} as Record<string, ActivityEvent[]>);

  return (
    <section className="portal-view active" data-panel="activity">
      <div className="page-heading">
        <div>
          <span className="section-kicker">PROJECT LOG</span>
          <h2>A transparent record of progress.</h2>
          <p>Design approvals, deployments, requests and key project events in chronological order.</p>
        </div>
        <button
          className="secondary-action"
          onClick={() => onTriggerToast("Activity log exported")}
        >
          Export activity ↓
        </button>
      </div>

      <div className="card activity-full">
        {Object.entries(grouped).map(([group, events]) => (
          <div key={group}>
            <div className="activity-date">{group}</div>
            {events.map((ev) => (
              <div key={ev.id} className="activity-entry">
                <i className={`activity-icon ${ev.type}`}>{ev.type === "build" ? "↗" : ev.type === "comment" ? "✎" : ev.type === "file" ? "▤" : "✓"}</i>
                <div>
                  <strong>{ev.title}</strong>
                  <p>{ev.description}</p>
                  <span>
                    {ev.timeText} · {ev.author}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
