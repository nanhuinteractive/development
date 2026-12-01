import Image from "next/image";
import type { Project } from "@/lib/studio-data";
export default function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { visual, name } = project;
  return <div className={`n-project-visual n-visual-${visual}`} aria-label={`${name} design concept preview`}>
    {visual === "northstar" ? (
      <Image src="/images/northstar-concept.webp" alt="Northstar’s cloud security platform with its orbital signal map" fill sizes="(max-width: 700px) 100vw, 65vw" preload={priority} style={{ objectFit: "contain", background: "#080b15" }} />
    ) : visual === "architecture" ? <>
      <Image src="/images/architecture-concept.webp" alt="Architectural concept artwork of a coastal villa at dusk" fill sizes="(max-width: 700px) 100vw, 60vw" priority={priority} className="n-architecture-image" />
      <div className="n-architecture-overlay" /><div className="n-mini-top"><span>{name.toUpperCase()}</span><span>STAY A LITTLE LONGER</span></div>
      <div className="n-architecture-title">Somewhere<br /><em>extraordinary.</em></div><span className="n-mini-bottom">A considered escape. A different pace.</span>
    </> : visual === "terminal" ? <>
      <div className="n-product-window"><div className="n-window-nav"><b>✳ {name}</b><span>Platform &nbsp; Resources &nbsp; Company</span><i>Get started</i></div><div className="n-terminal-heading">Build beyond<br /><span>the expected.</span></div><p>The infrastructure behind your next great idea.</p><div className="n-code-window"><div className="n-code-dots"><i /><i /><i /><span>your-next-idea.ts</span></div><code><span>import</span> &#123; possibilities &#125; <span>from</span> &apos;{project.slug}&apos;;<br /><br />const future = <span>await</span> possibilities.create(&#123;<br />&nbsp; ambition: <em>&apos;limitless&apos;</em>,<br />&nbsp; complexity: <em>&apos;handled&apos;</em><br />&#125;);<br /><br /><small>✓ Ready for what comes next.</small></code></div></div>
    </> : visual === "fitness" ? <>
      <div className="n-fitness-copy"><span>BUILT FOR YOUR EVERYDAY</span><b>Small steps.<br /><em>Real progress.</em></b><span>{name.toUpperCase()} / NATIVE iOS</span></div><div className="n-phone"><div className="n-phone-island"/><Image src="/apps/fit60/screen1.png" alt="Fit60 application interface" width={290} height={630} sizes="240px" /></div>
    </> : visual === "commerce" ? <>
      <div className="n-mini-top"><strong>RØVE®</strong><span>BUILT FOR THE ELEMENTS</span></div><div className="n-rove-art" aria-hidden="true"><i/><i/><i/></div><b className="n-commerce-title">Go further.<br /><em>Feel everything.</em></b><span className="n-mini-bottom">TECHNICAL APPAREL / CONCEPT COLLECTION</span>
    </> : visual === "clinic" ? <>
      <div className="n-mini-top"><b>{name} ✳</b><span>A MORE HUMAN APPROACH</span></div><div className="n-clinic-shape"/><div className="n-clinic-title">A little care.<br /><em>A world of difference.</em></div><span className="n-mini-bottom">SPACE TO FEEL YOUR BEST.</span>
    </> : visual === "editorial" ? <>
      <div className="n-mini-top"><b>{name.toUpperCase()}</b><span>INDEPENDENT THINKING</span></div><div className="n-editorial-grid"/><div className="n-editorial-title">Perspective.<br /><em>With purpose.</em></div><span className="n-mini-bottom">Clarity for the decisions that matter.</span>
    </> : <>
      <div className="n-dashboard"><div className="n-dash-side"><b>n.</b><span>Overview</span><span>Projects</span><span>Messages</span><span>Documents</span></div><div className="n-dash-main"><div className="n-dash-title"><b>{name}</b><span>YOUR WORKSPACE</span></div><h4>Everything, in perspective.</h4><div className="n-dash-stats"><div>Project progress<strong>Design review</strong></div><div>Next milestone<strong>Your feedback</strong></div></div><div className="n-dash-chart">Project timeline<div><i/><i/><i/><i/><i/><i/></div></div><p>One space. A clearer picture.</p></div></div>
    </>}
  </div>;
}
