export default function Pricing() {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="container pricing-head">
        <div className="section-label reveal">05 / PRICING</div>
        <div className="pricing-intro reveal delay-1">
          <p className="eyebrow">Clear starting points. Custom scope.</p>
          <h2>Transparent investment for serious craft.</h2>
          <p>
            Straightforward pricing with fixed-scope clarity. Every engagement is scoped before work begins, ensuring zero surprise invoices and total commercial certainty.
          </p>

          <div className="mt-8 p-6 md:p-8 bg-white/80 border border-[#0a1020]/10 rounded-2xl space-y-2 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider text-[#0a1020] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#2ea56f]"></span>
              Founding Client Program · Limited Launch Availability
            </div>
            <p className="text-xs md:text-sm text-[#555e6c] leading-relaxed max-w-2xl">
              To celebrate the launch of our independent studio, we are accepting our inaugural 3 client partners at preferential founding rates. Once launch capacity is reached, engagements return to standard custom rates.
            </p>
          </div>
        </div>
      </div>

      <div className="container pricing-grid">
        {/* Foundation Plan */}
        <article className="price-card tilt-card reveal" data-tilt>
          <div className="price-top">
            <span className="price-name">Foundation</span>
            <span className="price-fit">For a focused, high-credibility web presence</span>
          </div>
          
          <div className="my-6 pt-4 border-t border-[#0a1020]/10 space-y-1">
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#7a818e] block">Founding Client Rate</span>
            <div className="flex items-baseline gap-2">
              <strong className="text-4xl font-bold tracking-tight text-[#0a1020]">$1,500</strong>
              <span className="text-xs text-[#7a818e]">one-time</span>
            </div>
            <span className="text-[11px] text-[#7a818e] font-mono block pt-1">
              Standard: $2,500 · Limited launch availability
            </span>
          </div>

          <p className="text-xs text-[#687183] leading-relaxed min-h-[48px]">
            Best for consultants, boutique practices, and focused brands that need a polished custom site without unnecessary overhead.
          </p>
          
          <ul>
            <li>Up to 5 core responsive pages</li>
            <li>Custom UI/UX & typography system</li>
            <li>Next.js production engineering</li>
            <li>Forms, analytics & SEO foundations</li>
            <li>30-day post-launch hyper-care</li>
          </ul>
          
          <div className="price-meta">
            <span>Typical timeline</span>
            <strong>1–2 weeks</strong>
          </div>
          
          <a className="price-cta magnetic" href="mailto:hello@nanhuinteractive.dev?subject=Foundation%20Package%20Inquiry%20($1,500)">
            Inquire for Foundation <span>↗</span>
          </a>
        </article>

        {/* Growth Plan */}
        <article className="price-card featured tilt-card reveal delay-1" data-tilt>
          <div className="popular-badge">RECOMMENDED</div>
          <div className="price-top">
            <span className="price-name">Growth</span>
            <span className="price-fit">For companies ready to look established & scale</span>
          </div>
          
          <div className="my-6 pt-4 border-t border-white/15 space-y-1">
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#aeb6c6] block">Founding Client Rate</span>
            <div className="flex items-baseline gap-2">
              <strong className="text-4xl font-bold tracking-tight text-[#ddffc0]">$2,900</strong>
              <span className="text-xs text-[#aeb6c6]">one-time</span>
            </div>
            <span className="text-[11px] text-[#7f899b] font-mono block pt-1">
              Standard: $4,500 · Limited launch availability
            </span>
          </div>

          <p className="text-xs text-[#aeb6c6] leading-relaxed min-h-[48px]">
            For SaaS, agencies, and growing companies that need stronger positioning, rich micro-interactions, and room to scale.
          </p>
          
          <ul>
            <li>Up to 10 core pages & architecture</li>
            <li>Strategy + conversion-led UX design</li>
            <li>Custom 60fps motion & micro-interactions</li>
            <li>CMS collection setup & analytics</li>
            <li>Technical SEO + Core Web Vitals pass</li>
            <li>30-day post-launch hyper-care</li>
          </ul>
          
          <div className="price-meta">
            <span>Typical timeline</span>
            <strong>2–4 weeks</strong>
          </div>
          
          <a className="price-cta magnetic" href="mailto:hello@nanhuinteractive.dev?subject=Growth%20Package%20Inquiry%20($2,900)">
            Inquire for Growth <span>↗</span>
          </a>
        </article>

        {/* Flagship Plan */}
        <article className="price-card tilt-card reveal delay-2" data-tilt>
          <div className="price-top">
            <span className="price-name">Flagship</span>
            <span className="price-fit">For category-defining digital presence</span>
          </div>
          
          <div className="my-6 pt-4 border-t border-[#0a1020]/10 space-y-1">
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#7a818e] block">Founding Client Rate</span>
            <div className="flex items-baseline gap-2">
              <strong className="text-4xl font-bold tracking-tight text-[#0a1020]">$5,500</strong>
              <span className="text-xs text-[#7a818e]">one-time</span>
            </div>
            <span className="text-[11px] text-[#7a818e] font-mono block pt-1">
              Standard: $8,500 · Limited launch availability
            </span>
          </div>

          <p className="text-xs text-[#687183] leading-relaxed min-h-[48px]">
            For ambitious brands that want an unforgettable digital experience with deep art direction, custom 3D motion, and custom integrations.
          </p>
          
          <ul>
            <li>Expanded page architecture & hierarchy</li>
            <li>Bespoke art direction & design system</li>
            <li>Scroll-led 3D systems & shader motion</li>
            <li>Custom CMS / database integration</li>
            <li>Design system tokens + documentation</li>
            <li>Priority founder handover & support</li>
          </ul>
          
          <div className="price-meta">
            <span>Typical timeline</span>
            <strong>4–6 weeks</strong>
          </div>
          
          <a className="price-cta magnetic" href="mailto:hello@nanhuinteractive.dev?subject=Flagship%20Package%20Inquiry%20($5,500)">
            Discuss Flagship <span>↗</span>
          </a>
        </article>
      </div>

      <div className="container pricing-foot reveal">
        <div>
          <span>Payment structure</span>
          <strong>40% / 40% / 20% milestones</strong>
        </div>
        <div>
          <span>Optional care plan</span>
          <strong>$149/month · Two revisions per month</strong>
        </div>
        <div>
          <span>Hosting & paid tools</span>
          <strong>Billed separately at direct cost</strong>
        </div>
      </div>
    </section>
  );
}
