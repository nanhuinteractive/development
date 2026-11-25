"use client";

import Link from "next/link";
import { DeliverableFile } from "@/types/portal";

interface DeliverablesViewProps {
  deliverables: DeliverableFile[];
  onTriggerToast: (msg: string) => void;
}

export default function DeliverablesView({
  deliverables,
  onTriggerToast,
}: DeliverablesViewProps) {
  const approvedCount = deliverables.filter((d) => d.status === "approved").length;
  const currentCount = deliverables.filter((d) => d.status === "current").length;
  const upcomingCount = deliverables.filter((d) => d.status === "upcoming").length;

  return (
    <section className="portal-view active" data-panel="deliverables">
      <div className="page-heading">
        <div>
          <span className="section-kicker">FILES & OUTPUTS</span>
          <h2>Everything in one place.</h2>
          <p>Approved documents, design files and build references associated with the project.</p>
        </div>
        <button
          className="secondary-action"
          onClick={() => onTriggerToast("Demo download: production files served from secure storage")}
        >
          Download all ↓
        </button>
      </div>

      <div className="deliverable-summary">
        <article>
          <span>{deliverables.length}</span>
          <p>Total files</p>
        </article>
        <article>
          <span>{approvedCount}</span>
          <p>Approved</p>
        </article>
        <article>
          <span>{currentCount}</span>
          <p>Current</p>
        </article>
        <article>
          <span>{upcomingCount}</span>
          <p>Upcoming</p>
        </article>
      </div>

      <div className="card file-table">
        <div className="file-row header">
          <span>Deliverable</span>
          <span>Type</span>
          <span>Status</span>
          <span>Updated</span>
          <span></span>
        </div>
        {deliverables.map((item) => (
          <div key={item.id} className="file-row">
            <div className="file-name">
              <i>{item.fileType}</i>
              <div>
                <strong>{item.name}</strong>
                <small>{item.filename}</small>
              </div>
            </div>
            <span>{item.category}</span>
            <span className={`file-status ${item.status}`}>{item.statusLabel}</span>
            <span>{item.updatedDate}</span>
            {item.url ? (
              <Link href={item.url} target="_blank">
                Open ↗
              </Link>
            ) : item.status === "upcoming" ? (
              <button disabled>Locked</button>
            ) : (
              <button onClick={() => onTriggerToast(`Previewing ${item.name}`)}>
                View ↗
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
