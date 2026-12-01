"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Fingerprint, LockKeyhole, ScrollText, Terminal } from "lucide-react";
import styles from "./PlatformDetails.module.css";

const examples = {
  TypeScript: {
    filename: "incident-stream.ts",
    code: `import { NorthstarClient } from "@northstar/security-sdk";

const client = new NorthstarClient({
  apiKey: process.env.NORTHSTAR_API_KEY,
});

const stream = await client.incidents.subscribe({
  environment: "production",
  minSeverity: "HIGH",
});

stream.on("incident", async (incident) => {
  await incident.isolateNode({ revokeCredentials: true });
});`,
  },
  Python: {
    filename: "inspect_incident.py",
    code: `import os
from northstar_security import NorthstarClient

client = NorthstarClient(
    api_key=os.environ["NORTHSTAR_API_KEY"]
)

incident = client.incidents.get("INC-8902")
print(incident.title, incident.blast_radius)

response = incident.isolate(revoke_iam_tokens=True)
print(response.status)`,
  },
  cURL: {
    filename: "contain-incident.sh",
    code: `api="https://api.northstar.example/v1"

curl --request POST \\
  "$api/incidents/INC-8902/quarantine" \\
  --header "Authorization: Bearer $NORTHSTAR_API_KEY" \\
  --header "Content-Type: application/json" \\
  --data '{
    "revokeActiveSessions": true,
    "applySecurityGroup": "sg-isolated-containment"
  }'`,
  },
};

type Language = keyof typeof examples;
const languages: Language[] = ["TypeScript", "Python", "cURL"];

const controls = [
  {
    name: "SOC 2 Type II",
    icon: Fingerprint,
    detail: "Track access reviews and MFA coverage to show how identity controls perform over time.",
  },
  {
    name: "HIPAA",
    icon: LockKeyhole,
    detail: "Flag exposed cloud storage and missing encryption around electronic protected health information.",
  },
  {
    name: "ISO 27001",
    icon: ScrollText,
    detail: "Export verifiable event logs and trace changes to the controls under review.",
  },
];

function highlightCode(line: string) {
  const tokens = line.split(/("[^"]*"|\b(?:import|from|const|new|await|async|true|True|curl)\b|\b\w+(?=\())/g);
  return tokens.map((token, index) => {
    if (index % 2 === 0) return token;
    const color = token.startsWith('"') ? styles.string : line.includes(`${token}(`) ? styles.call : styles.keyword;
    return <span className={color} key={index}>{token}</span>;
  });
}

function CodeSample({ language }: { language: Language }) {
  const { filename, code } = examples[language];
  const lines = code.split("\n");
  const codeRef = useRef<HTMLElement>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => {
    if (copyState !== "copied") return;
    const timeout = window.setTimeout(() => setCopyState("idle"), 2500);
    return () => window.clearTimeout(timeout);
  }, [copyState]);

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
    } catch {
      const selection = window.getSelection();
      if (selection && codeRef.current) selection.selectAllChildren(codeRef.current);
      setCopyState("manual");
    }
  }

  return (
    <>
      <div className={styles.filebar}>
        <span className={styles.filename}><Terminal size={16} aria-hidden="true" />{filename}</span>
        <button type="button" className={styles.copy} onClick={copyExample} aria-label={`Copy ${language} example`}>
          {copyState === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copyState === "copied" ? "Copied" : "Copy"}
        </button>
      </div>
      <div className={styles.codeScroll} tabIndex={0} role="region" aria-label={`${language} code example`}>
        <div className={styles.listing}>
          <pre className={styles.lineNumbers} aria-hidden="true">{lines.map((_, i) => i + 1).join("\n")}</pre>
          <pre className={styles.source}><code ref={codeRef}>{lines.map((line, index) => (
            <span key={index}>{highlightCode(line)}{index < lines.length - 1 && "\n"}</span>
          ))}</code></pre>
        </div>
      </div>
      <span role="status" className={copyState === "manual" ? styles.copyHelp : styles.srOnly}>
        {copyState === "manual" && "Use your device’s copy command to copy the selected code."}
        {copyState === "copied" && `${language} example copied.`}
      </span>
    </>
  );
}

export default function PlatformDetails() {
  const [language, setLanguage] = useState<Language>("TypeScript");

  return (
    <>
      <section id="developers" aria-labelledby="sdk-title" className={styles.section}>
        <div className={`${styles.inner} ${styles.developerLayout}`}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Developer integration</p>
            <h2 className={styles.heading} id="sdk-title">Response as code.</h2>
            <p className={styles.description}>Subscribe to high-severity incidents, inspect the affected resources, and isolate a workload from your own tools.</p>
          </div>
          <div className={styles.editor}>
            <div className={styles.languages} role="group" aria-label="Example language">
              {languages.map((option) => (
                <button type="button" key={option} aria-pressed={option === language} onClick={() => setLanguage(option)}>{option}</button>
              ))}
            </div>
            <CodeSample key={language} language={language} />
          </div>
        </div>
      </section>
      <section id="compliance" aria-labelledby="governance-title" className={`${styles.section} ${styles.governance}`}>
        <div className={styles.inner}>
          <div className={styles.governanceIntro}>
            <div>
              <p className={styles.eyebrow}>Continuous governance</p>
              <h2 className={styles.heading} id="governance-title">Audit evidence.</h2>
            </div>
            <p className={styles.description}>Keep a record of identity, storage, and infrastructure controls as your cloud environment changes.</p>
          </div>
          <div className={styles.controls}>
            {controls.map(({ name, icon: Icon, detail }) => (
              <article key={name} className={styles.control}>
                <Icon className={styles.controlIcon} size={27} strokeWidth={1.4} aria-hidden="true" />
                <h3>{name}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
