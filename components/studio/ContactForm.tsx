"use client";
import { useEffect, useState, type FormEvent } from "react";
import posthog from "posthog-js";
import { useRef } from "react";
import Link from "next/link";
export default function ContactForm() {
  const started = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [projectFocus, setProjectFocus] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setProjectFocus((params.get("brief") || "").trim().slice(0, 120));
    const plan = params.get("package") || "";
    if (["Foundation", "Growth", "Flagship"].includes(plan)) setSelectedPackage(plan);
    const service = params.get("service");
    if (service) setSelectedServices([service]);
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (status === "sending") return;
    setStatus("sending"); setError("");
    const form = new FormData(event.currentTarget);
    form.set("subject", `Project inquiry${selectedPackage ? ` — ${selectedPackage}` : ""}`);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const result = await fetch("https://formspree.io/f/xjywlaez", { method: "POST", body: form, headers: { Accept: "application/json" }, signal: controller.signal });
      if (!result.ok) throw new Error("We couldn’t send your inquiry. Please try again, or email hello@nanhuinteractive.dev directly.");
      setStatus("sent");
    } catch (e) { setError(e instanceof Error && e.name !== "AbortError" ? e.message : "The request timed out. Please try again or contact us by email."); setStatus("error"); }
    finally { window.clearTimeout(timeout); }
  }
  if (status === "sent") return <div className="n-contact-form n-form-success" role="status"><span className="n-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Thank you.<br /><em>We’re glad you reached out.</em></h2><p>Your inquiry has been sent. Nitin will review the details and follow up using the email you provided.</p><button className="n-btn n-btn-dark" onClick={() => { setStatus("idle"); setProjectFocus(""); setSelectedPackage(""); setSelectedServices([]); }}>Send another inquiry</button></div>;
  return <form className="n-contact-form" onSubmit={submit} onChange={() => {
    if (started.current || !/(^|\.)nanhuinteractive\.dev$/.test(window.location.hostname)) return;
    started.current = true;
    const project = new URLSearchParams(location.search).get("project");
    posthog.capture("project_contact_start", { project: project && /^[a-z0-9-]{1,60}$/.test(project) ? project : "direct" });
  }}>
    {projectFocus && <div className="n-field n-project-focus">
      <label htmlFor="project-focus">Project focus</label>
      <input id="project-focus" name="projectFocus" value={projectFocus} maxLength={120}
        onChange={event => setProjectFocus(event.target.value)} />
    </div>}
    <div className="n-form-grid"><div className="n-field"><label htmlFor="name">Your name *</label><input id="name" name="name" autoComplete="name" required placeholder="Alex Morgan" maxLength={120}/></div><div className="n-field"><label htmlFor="email">Email address *</label><input id="email" name="email" autoComplete="email" type="email" required placeholder="alex@company.com" maxLength={254}/></div><div className="n-field"><label htmlFor="company">Company / brand</label><input id="company" name="company" autoComplete="organization" placeholder="Your business name" maxLength={150}/></div><div className="n-field"><label htmlFor="website">Current website</label><input id="website" name="website" placeholder="yourwebsite.com" maxLength={500}/></div></div><fieldset className="n-form-services"><legend>What can we help with?</legend><div className="n-checkboxes">{["Strategy & direction","Distinctive web design","Next.js development","Motion & interaction"].map(service => <label key={service}><input type="checkbox" name="services" value={service} checked={selectedServices.includes(service)} onChange={event => setSelectedServices(event.target.checked ? [...selectedServices, service] : selectedServices.filter(s => s !== service))}/>{service}</label>)}</div></fieldset><div className="n-form-grid"><div className="n-field"><label htmlFor="package">Project starting point</label><select id="package" name="package" value={selectedPackage} onChange={e => setSelectedPackage(e.target.value)}><option value="">Let’s work it out together</option><option value="Foundation">Foundation — from $1,500</option><option value="Growth">Growth — from $2,900</option><option value="Flagship">Flagship — from $5,500</option><option value="Custom">Custom scope</option></select></div><div className="n-field"><label htmlFor="timeline">Your ideal timeline</label><select id="timeline" name="timeline" defaultValue=""><option value="">Select a timeframe</option><option>As soon as possible</option><option>Within 1–2 months</option><option>Within 3–6 months</option><option>Just exploring</option></select></div><div className="n-field n-field-full"><label htmlFor="message">Tell us a little about your project *</label><textarea id="message" name="message" required minLength={15} maxLength={5000} placeholder="What are you working on? What would a successful website do for your business?" rows={5}/></div></div><input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }}/><label className="n-form-consent"><input type="checkbox" required name="consent" value="yes"/><span>I agree to be contacted about this inquiry and have read the <Link href="/privacy">privacy policy</Link>.</span></label>{status === "error" && <div className="n-form-status error" role="alert">{error}</div>}<div className="n-form-submit"><button type="submit" className="n-btn n-btn-dark" disabled={status === "sending"}>{status === "sending" ? "Sending your inquiry…" : "Let’s start a conversation"}<span aria-hidden="true">+</span></button><p>No pressure. Just a thoughtful conversation about what’s possible.</p></div></form>;
}
