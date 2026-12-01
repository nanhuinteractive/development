"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Database, Fingerprint, Globe2, KeyRound, LoaderCircle, Network, Radio, Server, Shield, ShieldCheck, SquareTerminal, Waypoints } from "lucide-react";
import styles from "./IncidentConsole.module.css";

const incidents = [
  {
    id: "INC-8902",
    title: "Anomalous IAM privilege escalation",
    severity: "Critical",
    cloud: "AWS",
    time: "2 min ago",
    context: "A service account assumed an administrator role from an unfamiliar IP. Its workload then attempted to send data to an external bucket.",
    environment: "Production Kubernetes",
    impact: "4 microservices · 1 S3 bucket",
    path: [
      { icon: Fingerprint, label: "Service account" },
      { icon: KeyRound, label: "Admin role" },
      { icon: Database, label: "S3 bucket" },
    ],
    outcome: "The privileged session was revoked and workload egress was isolated.",
  },
  {
    id: "INC-8901",
    title: "Unencrypted cloud storage bucket exposed",
    severity: "High",
    cloud: "GCP",
    time: "14 min ago",
    context: "A policy change granted public read access to an unencrypted storage bucket containing sensitive assets.",
    environment: "Google Cloud Storage",
    impact: "1 public bucket · sensitive assets",
    path: [
      { icon: Globe2, label: "Public access" },
      { icon: KeyRound, label: "IAM policy" },
      { icon: Database, label: "Cloud Storage" },
    ],
    outcome: "Public access was removed and the bucket was isolated for review.",
  },
  {
    id: "INC-8898",
    title: "Suspicious outbound port scan",
    severity: "Medium",
    cloud: "Azure",
    time: "1 hr ago",
    context: "Two worker nodes generated an unusual spike in outbound traffic on file-sharing ports. Flow logs trace the activity to a single VM cluster.",
    environment: "Azure VM cluster · East US",
    impact: "2 worker nodes",
    path: [
      { icon: Server, label: "VM cluster" },
      { icon: Box, label: "Worker nodes" },
      { icon: Network, label: "Network egress" },
    ],
    outcome: "The affected workers were isolated and outbound traffic was blocked.",
  },
] as const;

type IncidentId = (typeof incidents)[number]["id"];
type ResponseState = "running" | "contained";

export default function IncidentConsole() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [responses, setResponses] = useState<Partial<Record<IncidentId, ResponseState>>>({});
  const timers = useRef(new Map<IncidentId, number>());
  const incident = incidents[selectedIndex];
  const response = responses[incident.id];
  const openCount = incidents.filter(({ id }) => responses[id] !== "contained").length;

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  function containIncident(id: IncidentId) {
    if (responses[id] || timers.current.has(id)) return;
    setResponses((previous) => ({ ...previous, [id]: "running" }));
    const timer = window.setTimeout(() => {
      setResponses((previous) => ({ ...previous, [id]: "contained" }));
      timers.current.delete(id);
    }, 1100);
    timers.current.set(id, timer);
  }

  return (
    <section id="dashboard" className={styles.section} aria-labelledby="northstar-console-title">
      <div className={styles.wrap}>
        <div className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>Incident response</p>
            <h2 id="northstar-console-title">Threat console</h2>
          </div>
          <p className={styles.summary}>
            Select an incident to trace its reach across your cloud and run a simulated containment playbook.
          </p>
        </div>
        <div className={styles.window}>
          <div className={styles.toolbar}>
            <span className={styles.workspace}><SquareTerminal size={18} aria-hidden="true" /> Response workspace</span>
            <span className={styles.feed}><Radio size={15} aria-hidden="true" /> Simulated feed</span>
          </div>
          <div className={styles.console}>
            <div className={styles.queue}>
              <div className={styles.queueHeading}>
                <h3>Incident queue</h3>
                <span>{openCount} open</span>
              </div>
              <ul className={styles.list}>
                {incidents.map((item, index) => (
                  <li key={item.id}>
                    <button type="button" className={styles.item} aria-pressed={index === selectedIndex}
                      aria-controls="northstar-investigation" onClick={() => setSelectedIndex(index)}>
                      <span className={styles.rowMeta}>
                        <span className={styles.identifier}>{item.id}</span>
                        <span className={styles.severity} data-level={responses[item.id] === "contained" ? "Contained" : item.severity}>
                          {responses[item.id] === "contained" ? "Contained" : item.severity}
                        </span>
                      </span>
                      <strong>{item.title}</strong>
                      <span className={styles.itemFoot}>{item.cloud}<span aria-hidden="true">/</span>{item.time}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.detail} id="northstar-investigation" role="region" aria-labelledby="northstar-investigation-title">
              <div className={styles.detailMeta}>
                <span className={styles.identifier}>{incident.id}</span>
                <span className={styles.status} data-state={response} role="status">
                  {response === "contained" ? "Contained" : response === "running" ? "Isolating workload" : "Under investigation"}
                </span>
              </div>
              <h3 className={styles.detailTitle} id="northstar-investigation-title">{incident.title}</h3>
              <p className={styles.context}>{incident.context}</p>
              <div className={styles.trace}>
                <div className={styles.traceHeading}><Waypoints size={14} aria-hidden="true" />Exposure path</div>
                <ol className={styles.nodes}>
                  {incident.path.map(({ label, icon: Icon }) => (
                    <li key={label}><span className={styles.nodeGlyph}><Icon size={17} aria-hidden="true" /></span><span>{label}</span></li>
                  ))}
                </ol>
              </div>
              <dl className={styles.facts}>
                <div><dt>Environment</dt><dd>{incident.environment}</dd></div>
                <div><dt>Blast radius</dt><dd>{incident.impact}</dd></div>
              </dl>
              <div className={styles.response}>
                <button type="button" className={styles.action} onClick={() => containIncident(incident.id)} disabled={Boolean(response)}>
                  {response === "contained" ? <ShieldCheck size={16} aria-hidden="true" /> :
                    response === "running" ? <LoaderCircle size={16} className={styles.spinner} aria-hidden="true" /> : <Shield size={16} aria-hidden="true" />}
                  {response === "contained" ? "Containment complete" : response === "running" ? "Running playbook…" : "Run containment"}
                </button>
                <span className={styles.outcome} role="status">{response === "contained" ? incident.outcome : ""}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
