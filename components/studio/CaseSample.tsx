import { caseSamples } from "@/lib/project-samples";

export function CaseSample({ slug }: { slug: string }) {
  const { title, rows } = caseSamples[slug];
  const text = [title, "Illustrative studio sample", ...rows.map(([label, detail]) => label + "\n" + detail)].join("\n\n");
  return <section className="n-case-content"><div><span className="n-eyebrow">ILLUSTRATIVE STUDIO SAMPLE</span><h2>{title}</h2></div>
    <div><dl>{rows.map(([label, detail]) => <div key={label} style={{borderTop:"1px solid var(--n-line)",padding:"1rem 0"}}><dt><strong>{label}</strong></dt><dd>{detail}</dd></div>)}</dl>
    <a className="n-text-link" download={slug + "-working-sample.txt"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(text)}>Download this sample</a></div></section>;
}
