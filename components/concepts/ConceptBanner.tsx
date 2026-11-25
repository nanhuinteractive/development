import Link from "next/link";
export default function ConceptBanner({ conceptName, industry }: { conceptName: string; industry: string }) {
  return <aside className="n-concept-banner" aria-label="Studio concept notice"><div><Link href="/concepts">Nanhu / All concepts</Link><p>{conceptName}<span>{industry} · Fictional business</span></p><Link className="n-btn n-btn-lime" href="/contact">Create something like this</Link></div></aside>;
}
