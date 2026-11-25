export default function Standards() {
  return (
    <section className="section standards-section" id="standards">
      <div className="container standards-head">
        <div className="section-label reveal">03 / STANDARDS</div>
        <div className="reveal delay-1">
          <p className="eyebrow">Trust is built into the deliverable.</p>
          <h2>Senior-level execution, without agency theatre.</h2>
        </div>
      </div>

      <div className="container standards-grid">
        <div className="standards-copy reveal">
          <p>
            Every project is built to be understandable, maintainable and easy to hand over. You should never feel trapped by your own website.
          </p>
          <a className="inline-link" href="#contact">
            Discuss your project <span>↗</span>
          </a>
        </div>

        <div className="standard-list">
          <article className="standard-item reveal delay-1">
            <span className="standard-num">01</span>
            <div>
              <h3>Performance by default</h3>
              <p>Lean front-end architecture, image optimization and a 90+ Lighthouse performance target on representative pages.</p>
            </div>
          </article>
          <article className="standard-item reveal delay-2">
            <span className="standard-num">02</span>
            <div>
              <h3>No template reskins</h3>
              <p>Layouts and interactions are designed around the company’s positioning, content and customer journey.</p>
            </div>
          </article>
          <article className="standard-item reveal delay-3">
            <span className="standard-num">03</span>
            <div>
              <h3>Full ownership</h3>
              <p>You receive the source code, assets and documentation required to maintain, migrate or extend the website.</p>
            </div>
          </article>
          <article className="standard-item reveal delay-4">
            <span className="standard-num">04</span>
            <div>
              <h3>Measured launch</h3>
              <p>Analytics, metadata, forms, responsiveness and critical flows are checked before the site goes live.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
