"use client";

import { useState } from "react";
import { FutureUpdate } from "@/types/portal";

interface UpdatesViewProps {
  updates: FutureUpdate[];
  onCreateUpdate: (input: Omit<FutureUpdate, "id" | "status">) => Promise<void>;
  onTriggerToast: (msg: string) => void;
}

export default function UpdatesView({
  updates,
  onCreateUpdate,
  onTriggerToast,
}: UpdatesViewProps) {
  const [type, setType] = useState("New page / section");
  const [timing, setTiming] = useState("Within 1 week");
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [approvalPreference, setApprovalPreference] = useState("Quote before starting");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;
    setSubmitting(true);
    await onCreateUpdate({
      title: title.trim(),
      type,
      timing,
      details: details.trim(),
      targetDate: targetDate || undefined,
      approvalPreference,
    });
    setTitle("");
    setDetails("");
    setTargetDate("");
    setSubmitting(false);
    onTriggerToast("Future update request saved locally");
  };

  return (
    <section className="portal-view active" data-panel="updates">
      <div className="page-heading">
        <div>
          <span className="section-kicker">POST-LAUNCH WORK</span>
          <h2>Request future updates.</h2>
          <p>Use this area for maintenance, new features, new pages or improvements after the original project scope.</p>
        </div>
        <span className="support-pill">30-day launch support included</span>
      </div>

      <div className="updates-grid">
        <article className="card care-card">
          <span className="card-kicker">OPTIONAL CARE PLAN</span>
          <h3>Keep the site looked after.</h3>
          <p>For clients who prefer ongoing support after the included launch window.</p>
          <div className="care-price">
            <span>from</span>
            <strong>$149</strong>
            <small>/ month</small>
          </div>
          <ul>
            <li>Content & copy updates</li>
            <li>Small layout adjustments</li>
            <li>Dependency & uptime checks</li>
            <li>Priority support queue</li>
          </ul>
          <button
            className="secondary-action full"
            onClick={() => onTriggerToast("Care plan interest registered")}
          >
            Ask about care plan
          </button>
        </article>

        <article className="card future-form-card">
          <div className="form-head">
            <span className="card-kicker">NEW FUTURE UPDATE</span>
            <h3>Plan the next improvement.</h3>
            <p>Specify the timing, update goals, and budget preference for the studio estimate.</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-two">
              <label>
                Update type
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option>New page / section</option>
                  <option>Content update</option>
                  <option>New integration</option>
                  <option>New feature</option>
                  <option>SEO / analytics</option>
                  <option>Performance</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Timing
                <select value={timing} onChange={(e) => setTiming(e.target.value)}>
                  <option>Within 1 week</option>
                  <option>Within 2–4 weeks</option>
                  <option>Next quarter</option>
                  <option>Not time-sensitive</option>
                </select>
              </label>
            </div>

            <label>
              Title
              <input
                placeholder="e.g. Add a customer stories section"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>

            <label>
              What do you need?
              <textarea
                rows={5}
                placeholder="Describe the update, the goal, and any important context."
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </label>

            <div className="form-two">
              <label>
                Target date <span className="optional">optional</span>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                />
              </label>
              <label>
                Commercial approval
                <select
                  value={approvalPreference}
                  onChange={(e) => setApprovalPreference(e.target.value)}
                >
                  <option>Quote before starting</option>
                  <option>Okay up to $250</option>
                  <option>Okay up to $500</option>
                </select>
              </label>
            </div>

            <button className="primary-action full" type="submit" disabled={submitting}>
              {submitting ? "Sending..." : "Send update request →"}
            </button>
          </form>
        </article>
      </div>

      <div className="card future-list-card">
        <div className="card-head">
          <div>
            <span className="card-kicker">PLANNED / REQUESTED</span>
            <h3>Future work queue</h3>
          </div>
        </div>
        <div className="future-update-list">
          {updates.map((u) => (
            <div key={u.id} className="future-item">
              <div>
                <strong>{u.title}</strong>
                <span>
                  {u.type} · {u.timing}
                </span>
              </div>
              <b>{u.status}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
