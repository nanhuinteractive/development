"use client";

import { useState } from "react";
import { ChangeRequest, RequestPriority, RequestType } from "@/types/portal";

interface ChangesViewProps {
  requests: ChangeRequest[];
  onCreateRequest: (input: Omit<ChangeRequest, "id" | "status" | "date">) => Promise<void>;
  onTriggerToast: (msg: string) => void;
}

export default function ChangesView({
  requests,
  onCreateRequest,
  onTriggerToast,
}: ChangesViewProps) {
  const [filter, setFilter] = useState<"all" | "open" | "in-progress" | "resolved">("all");
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [area, setArea] = useState("Homepage");
  const [type, setType] = useState<RequestType>("Design adjustment");
  const [priority, setPriority] = useState<RequestPriority>("normal");
  const [referenceUrl, setReferenceUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const filteredRequests =
    filter === "all" ? requests : requests.filter((r) => r.status === filter);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;
    setSubmitting(true);
    await onCreateRequest({
      title: title.trim(),
      details: details.trim(),
      area,
      type,
      priority,
      referenceUrl: referenceUrl.trim() || undefined,
    });
    setTitle("");
    setDetails("");
    setReferenceUrl("");
    setSubmitting(false);
    onTriggerToast("Change request submitted — saved locally");
  };

  const statusLabel = (status: string) => {
    if (status === "open") return "Open";
    if (status === "in-progress") return "In progress";
    if (status === "resolved") return "Resolved";
    return status;
  };

  return (
    <section className="portal-view active" data-panel="changes">
      <div className="page-heading">
        <div>
          <span className="section-kicker">FEEDBACK & REVISIONS</span>
          <h2>Request a project change.</h2>
          <p>Keep feedback specific and contextual. Each request stays visible from submission through completion.</p>
        </div>
      </div>

      <div className="request-layout">
        <div>
          <div className="request-toolbar">
            <div className="filter-pills">
              <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>
                All
              </button>
              <button className={filter === "open" ? "active" : ""} onClick={() => setFilter("open")}>
                Open
              </button>
              <button
                className={filter === "in-progress" ? "active" : ""}
                onClick={() => setFilter("in-progress")}
              >
                In progress
              </button>
              <button
                className={filter === "resolved" ? "active" : ""}
                onClick={() => setFilter("resolved")}
              >
                Resolved
              </button>
            </div>
            <span>{requests.length} requests</span>
          </div>

          <div className="request-list">
            {filteredRequests.length ? (
              filteredRequests.map((r) => (
                <article key={r.id} className="request-card" data-status={r.status}>
                  <div className="request-card-top">
                    <div>
                      <span className="request-id">{r.id}</span>
                      <h3>{r.title}</h3>
                      <p>{r.details}</p>
                    </div>
                    <span className={`request-status ${r.status}`} style={{ alignSelf: "flex-start", flexShrink: 0 }}>
                      {statusLabel(r.status)}
                    </span>
                  </div>
                  <div className="request-card-meta">
                    <span className="request-tag">{r.area}</span>
                    <span className="request-tag">{r.type}</span>
                    <span className={`request-tag request-priority ${r.priority}`}>
                      {r.priority === "high"
                        ? "High priority"
                        : r.priority === "low"
                        ? "Low priority"
                        : "Normal priority"}
                    </span>
                    <span className="request-date">{r.date}</span>
                  </div>
                </article>
              ))
            ) : (
              <div className="card" style={{ padding: "24px", fontSize: "11px", color: "#7b838d" }}>
                No requests in this filter.
              </div>
            )}
          </div>
        </div>

        <aside className="card request-form-card">
          <div className="form-head">
            <span className="card-kicker">NEW CHANGE REQUEST</span>
            <h3>What should we change?</h3>
            <p>Use one request per change so progress remains easy to track.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <label>
              Page / area
              <select value={area} onChange={(e) => setArea(e.target.value)}>
                <option>Homepage</option>
                <option>Services</option>
                <option>Pricing</option>
                <option>About</option>
                <option>Contact</option>
                <option>Site-wide</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Request type
              <select value={type} onChange={(e) => setType(e.target.value as RequestType)}>
                <option>Content change</option>
                <option>Design adjustment</option>
                <option>New section</option>
                <option>Functionality</option>
                <option>Bug / issue</option>
              </select>
            </label>

            <label>
              Priority
              <select value={priority} onChange={(e) => setPriority(e.target.value as RequestPriority)}>
                <option value="normal">Normal</option>
                <option value="high">High — blocking review</option>
                <option value="low">Low — polish</option>
              </select>
            </label>

            <label>
              Request title
              <input
                maxLength={90}
                placeholder="e.g. Reduce the pricing card height"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>

            <label>
              Details
              <textarea
                rows={5}
                placeholder="Describe exactly what you would like changed, why, and what the preferred result should be."
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </label>

            <label>
              Reference URL <span className="optional">optional</span>
              <input
                type="url"
                placeholder="https://..."
                value={referenceUrl}
                onChange={(e) => setReferenceUrl(e.target.value)}
              />
            </label>

            <label className="file-drop">
              <input type="file" />
              <span>＋</span>
              <strong>Add screenshot or file</strong>
              <small>UI demo only — files are not uploaded</small>
            </label>

            <button className="primary-action full" type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit change request →"}
            </button>
          </form>
        </aside>
      </div>
    </section>
  );
}
