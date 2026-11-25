"use client";

import HeroLaptop from "./HeroLaptop";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-aurora" aria-hidden="true"></div>
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <div className="availability">
            <span></span> Founding Client Program · Limited Launch Availability
          </div>
          <h1>
            Websites engineered to make a <em>serious first impression.</em>
          </h1>
          <p className="hero-lede">
            Strategy, design, development and motion for ambitious companies that need to look as credible online as they are in the real world.
          </p>

          <div className="hero-actions">
            <a className="btn btn-light magnetic" href="#pricing">
              View Packages <span>↓</span>
            </a>
            <a className="btn btn-ghost" href="#contact">
              Start a project <span>↗</span>
            </a>
          </div>

          <div className="trust-row">
            <div>
              <strong>Founder-led</strong>
              <span>Direct communication</span>
            </div>
            <div>
              <strong>No lock-in</strong>
              <span>Full source handover</span>
            </div>
            <div>
              <strong>30-day support</strong>
              <span>Included after launch</span>
            </div>
          </div>
        </div>

        <HeroLaptop />
      </div>

      <div className="container proof-strip reveal delay-2">
        <span className="proof-label">Built around trust</span>
        <div className="proof-item">Clear scope</div>
        <div className="proof-item">Milestone reviews</div>
        <div className="proof-item">Performance targets</div>
        <div className="proof-item">SEO foundations</div>
        <div className="proof-item">Documented handover</div>
      </div>
    </section>
  );
}
