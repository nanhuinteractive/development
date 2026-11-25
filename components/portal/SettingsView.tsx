"use client";

import { useState } from "react";
import { Project } from "@/types/portal";

interface SettingsViewProps {
  project: Project;
  onTriggerToast: (msg: string) => void;
}

export default function SettingsView({
  project,
  onTriggerToast,
}: SettingsViewProps) {
  const [name, setName] = useState(project.clientName);
  const [company, setCompany] = useState(project.clientCompany);
  const [email, setEmail] = useState("alex@example.com");

  return (
    <section className="portal-view active" data-panel="settings">
      <div className="page-heading">
        <div>
          <span className="section-kicker">WORKSPACE SETTINGS</span>
          <h2>Preferences & project contacts.</h2>
          <p>Sample interface for client-facing account and notification settings.</p>
        </div>
      </div>

      <div className="settings-grid">
        <article className="card settings-card">
          <span className="card-kicker">PRIMARY CONTACT</span>
          <h3>Project contact</h3>
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            Company
            <input value={company} onChange={(e) => setCompany(e.target.value)} />
          </label>
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <button
            className="secondary-action"
            type="button"
            onClick={() => onTriggerToast("Contact preferences updated")}
          >
            Save changes
          </button>
        </article>

        <article className="card settings-card">
          <span className="card-kicker">NOTIFICATIONS</span>
          <h3>Email preferences</h3>
          <label className="toggle-row">
            <div>
              <strong>Milestone updates</strong>
              <span>When a project phase changes status.</span>
            </div>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="toggle-row">
            <div>
              <strong>Change request updates</strong>
              <span>Responses and status changes on your requests.</span>
            </div>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="toggle-row">
            <div>
              <strong>Deployment alerts</strong>
              <span>When a new staging build is available.</span>
            </div>
            <input type="checkbox" defaultChecked />
          </label>
          <label className="toggle-row">
            <div>
              <strong>Billing notices</strong>
              <span>Invoices and payment confirmations.</span>
            </div>
            <input type="checkbox" defaultChecked />
          </label>
        </article>

        <article className="card settings-card security-card">
          <span className="card-kicker">SECURITY</span>
          <h3>Portal access</h3>
          <p>
            This sample has no real authentication. A production version should use passwordless or secure account login, server-side authorization and per-client data isolation.
          </p>
          <button
            className="secondary-action"
            type="button"
            onClick={() => onTriggerToast("Demo security action")}
          >
            Manage access
          </button>
        </article>
      </div>
    </section>
  );
}
