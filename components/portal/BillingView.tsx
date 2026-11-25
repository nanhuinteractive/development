"use client";

import { InvoiceItem, Project } from "@/types/portal";

interface BillingViewProps {
  project: Project;
  invoices: InvoiceItem[];
  onTriggerToast: (msg: string) => void;
}

export default function BillingView({
  project,
  invoices,
  onTriggerToast,
}: BillingViewProps) {
  const paid = project.paidAmount;
  const remaining = project.value - paid;
  const percentPaid = Math.round((paid / project.value) * 100);

  return (
    <section className="portal-view active" data-panel="billing">
      <div className="page-heading">
        <div>
          <span className="section-kicker">COMMERCIALS</span>
          <h2>Billing & project scope.</h2>
          <p>A simple milestone structure keeps payments aligned with visible progress.</p>
        </div>
        <span className="paid-badge">${paid.toLocaleString()} paid</span>
      </div>

      <div className="billing-grid">
        <article className="card billing-summary">
          <span className="card-kicker">PROJECT VALUE</span>
          <div className="big-price">${project.value.toLocaleString()}</div>
          <p>{project.package} website package · fixed project scope</p>
          <div className="billing-progress">
            <i style={{ width: `${percentPaid}%` }}></i>
          </div>
          <div className="billing-meta">
            <span>
              Paid<strong>${paid.toLocaleString()}</strong>
            </span>
            <span>
              Remaining<strong>${remaining.toLocaleString()}</strong>
            </span>
          </div>
        </article>

        <article className="card">
          <span className="card-kicker">PAYMENT STRUCTURE</span>
          <h3>40% / 40% / 20%</h3>
          <p className="small-copy">Payments are tied to kickoff, staging delivery and production launch.</p>
          <div className="contract-links">
            <button onClick={() => onTriggerToast("Project scope document (.pdf) downloaded")}>
              Project scope ↗
            </button>
            <button onClick={() => onTriggerToast("Invoice history statement (.pdf) downloaded")}>
              Invoice history ↗
            </button>
          </div>
        </article>
      </div>

      <div className="card invoice-table">
        <div className="invoice-row header">
          <span>Milestone</span>
          <span>Amount</span>
          <span>Status</span>
          <span>Date</span>
          <span></span>
        </div>
        {invoices.map((inv) => (
          <div key={inv.id} className="invoice-row">
            <div>
              <strong>{inv.title}</strong>
              <small>{inv.description}</small>
            </div>
            <strong>${inv.amount.toLocaleString()}</strong>
            <span className={`invoice-status ${inv.status}`}>{inv.status === "paid" ? "Paid" : "Upcoming"}</span>
            <span>{inv.dueDate}</span>
            {inv.status === "paid" ? (
              <button onClick={() => onTriggerToast(`Receipt for ${inv.title} downloaded`)}>
                Receipt ↓
              </button>
            ) : (
              <button disabled>Not issued</button>
            )}
          </div>
        ))}
      </div>
      <p className="billing-note">
        Hosting, domains, paid third-party services and out-of-scope work are billed separately only when approved.
      </p>
    </section>
  );
}
