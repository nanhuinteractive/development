import Link from "next/link";
import { agency, pageMetadata } from "@/lib/agency";
import { PageShell, ContactBlock } from "@/components/studio/Shared";

export const metadata = pageMetadata(
  "/payments",
  "Payments & Invoicing",
  "Know what you're paying for, when payment is due, and how custom website and white-label project invoices are issued and paid in USD, GBP, or EUR.",
);

const paymentSteps = [
  {
    label: "Step 01 · Scope",
    title: "Approve scope & quote",
    text: "Approve the scope and quote in writing. The quote states deliverables, price, currency and payment schedule.",
  },
  {
    label: "Step 02 · Invoice",
    title: "Receive invoice by email",
    text: "Receive your invoice privately by email. It includes the amount due, due date, invoice reference and Wise payment instructions for the agreed currency.",
  },
  {
    label: "Step 03 · Transfer",
    title: "Pay deposit or milestone",
    text: "Pay the deposit or first milestone as shown on the invoice. Use the invoice reference with the transfer where supported.",
  },
  {
    label: "Step 04 · Kickoff",
    title: "Confirm & begin work",
    text: "Once the deposit is received, Nanhu confirms it by email and work begins on the agreed start date. Later payments follow the written milestone schedule.",
  },
] as const;

const currencies = [
  {
    code: "USD",
    name: "US Dollar",
    note: "Issued in USD when agreed in your written quote. Follow the specific transfer instructions provided inside your emailed invoice.",
  },
  {
    code: "GBP",
    name: "British Pound",
    note: "Issued in GBP when agreed in your written quote. Follow the specific transfer instructions provided inside your emailed invoice.",
  },
  {
    code: "EUR",
    name: "Euro",
    note: "Issued in EUR when agreed in your written quote. Follow the specific transfer instructions provided inside your emailed invoice.",
  },
] as const;

const paymentFaqs = [
  [
    "Can I pay directly on this website?",
    "No. Nanhu Interactive does not accept online payments through this website. Invoices and payment instructions are sent privately by email after you approve a written scope and quote.",
  ],
  [
    "Where do I find the payment details?",
    "The amount due, due date, invoice reference, and payment instructions for your agreed currency are included directly in your private emailed invoice. If you receive unexpected instructions asking to change payment details, verify them inside your existing Nanhu email thread before paying.",
  ],
  [
    "Can I pay in a different currency?",
    "Each invoice uses one agreed currency (USD, GBP, or EUR). Please follow your invoice’s instructions and email Nanhu before sending if you need a different currency or payment route.",
  ],
  [
    "When does work begin?",
    "Once your deposit or first milestone is received, Nanhu confirms it by email and work begins on the agreed start date stated in your written scope.",
  ],
  [
    "What if I’ve already sent the transfer?",
    "Reply directly to your existing Nanhu invoice email thread with the transfer confirmation or reference so we can confirm receipt. Deposits, due dates, applicable taxes, transfer fees, and refunds are governed by your signed scope and invoice.",
  ],
] as const;

const billingEmailHref = `mailto:${agency.email}?subject=${encodeURIComponent("Billing question — Nanhu Interactive")}`;

export default function PaymentsPage() {
  return (
    <PageShell>
      <section className="n-page-hero n-wrap">
        <span className="n-eyebrow">BILLING &amp; INVOICING</span>
        <h1>
          Payments &amp; <em>Invoicing</em>
        </h1>
        <div className="n-page-hero-lead">
          <p>
            Know what you’re paying for, when payment is due, and how to pay your invoice.
          </p>
          <div className="n-actions">
            <a className="n-btn n-btn-dark" href={billingEmailHref}>
              Ask a billing question <span aria-hidden="true">+</span>
            </a>
            <Link className="n-text-link" href="/services">
              Review studio scopes
            </Link>
          </div>
        </div>
      </section>

      <section className="n-section n-process" aria-labelledby="how-payment-works">
        <div className="n-wrap">
          <div className="n-section-heading" data-reveal>
            <div>
              <span className="n-eyebrow">FOUR-STEP PROCESS</span>
              <h2 id="how-payment-works">
                How payment<br />
                <em>works.</em>
              </h2>
            </div>
            <p>
              For custom website and white-label engagements, billing is handled privately by written agreement and invoice.
            </p>
          </div>

          <ol className="n-process-grid n-payment-steps">
            {paymentSteps.map((step) => (
              <li key={step.label} data-reveal>
                <span className="n-process-label">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <aside className="n-payment-notice" aria-label="Payment security notice" data-reveal>
            <span className="n-eyebrow">VERIFICATION CHECK</span>
            <p>
              Payment instructions are only sent inside your private invoice email from{" "}
              <a className="n-text-link" href={`mailto:${agency.email}`}>
                {agency.email}
              </a>
              . If you ever receive unexpected instructions asking to change payment details, verify directly through your existing Nanhu email thread before paying.
            </p>
          </aside>
        </div>
      </section>

      <section className="n-section n-pricing" aria-labelledby="supported-currencies">
        <div className="n-wrap">
          <div className="n-section-heading" data-reveal>
            <div>
              <span className="n-eyebrow">SUPPORTED INVOICE CURRENCIES</span>
              <h2 id="supported-currencies">
                USD, GBP,<br />
                <em>and EUR.</em>
              </h2>
            </div>
            <p>
              Each invoice uses one agreed currency. Please follow that invoice’s instructions, and email Nanhu before sending if you need a different currency or payment route.
            </p>
          </div>

          <div className="n-currency-grid">
            {currencies.map((currency) => (
              <article className="n-currency-card" key={currency.code} data-reveal>
                <div className="n-currency-head">
                  <span className="n-currency-code">{currency.code}</span>
                  <span className="n-eyebrow">{currency.name}</span>
                </div>
                <p>{currency.note}</p>
              </article>
            ))}
          </div>

          <div className="n-pricing-notes">
            <span>One agreed currency per invoice</span>
            <span>Email before sending to request a currency or route change</span>
            <span>Deposits, taxes, fees &amp; due dates follow your signed scope and invoice</span>
          </div>
        </div>
      </section>

      <section className="n-section" aria-labelledby="payments-faq">
        <div className="n-wrap n-faq-grid">
          <div data-reveal>
            <span className="n-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
            <h2 id="payments-faq">
              Billing questions.<br />
              <em>Clear answers.</em>
            </h2>
            <div className="n-faq-links">
              <a className="n-text-link" href={billingEmailHref}>
                Ask a billing question
              </a>
              <Link className="n-text-link" href="/refund-policy">
                Cancellation &amp; refund policy
              </Link>
            </div>
          </div>
          <div>
            {paymentFaqs.map(([question, answer]) => (
              <details className="n-faq" key={question} data-reveal>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactBlock />
    </PageShell>
  );
}
