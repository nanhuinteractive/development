import Link from "next/link";
import { PageShell, PageHero } from "@/components/studio/Shared";
export default function NotFound(){return <PageShell><PageHero eyebrow="404 / A SMALL DETOUR" title="This page has" accent="wandered off." description="The link may have changed, or this page may no longer exist. There’s still plenty to explore."/><div className="n-wrap n-actions" style={{padding:"45px 0 90px"}}><Link className="n-btn n-btn-dark" href="/">Back to the studio</Link><Link className="n-text-link" href="/case-studies">Explore selected work</Link></div></PageShell>;}
