import Link from "next/link";
import Image from "next/image";
import { APPS_DATA } from "@/lib/apps-data";
import { PageHero } from "@/components/studio/Shared";
import Motion from "@/components/studio/Motion";

export default function AppsPage() {
  const nanhuNights = APPS_DATA.find((a) => a.slug === "nanhunights");
  const studioApps = APPS_DATA.filter((a) => a.slug !== "nanhunights");

  return (
    <div className="n-site">
      <Motion />
      <PageHero
        eyebrow="THE APPS STUDIO"
        title="Small software."
        accent="Considerable care."
        description="Native Apple applications designed and developed at Nanhu. Explore the products, see them in action, or find a starting point for your next acquisition."
      />
      <section className="n-section n-wrap">
        <div className="n-apps-screens" aria-label="Nanhu app interface previews">
          {["fit60", "qr-maker", "nanhufx", "runlit"].map((slug) => (
            <Image
              key={slug}
              src={`/apps/${slug}/screen1${slug === "runlit" ? "_v2" : ""}.png`}
              alt={`${slug} app interface`}
              width={300}
              height={650}
              sizes="(max-width: 620px) 45vw, 23vw"
            />
          ))}
        </div>

        {nanhuNights && (
          <article
            className="mb-8 rounded-lg border border-[#1f2c4f] bg-gradient-to-br from-[#080d1c] via-[#0e1730] to-[#162244] p-7 sm:p-10 text-[#faf4e4] shadow-[0_24px_60px_rgba(8,13,28,0.18)]"
            data-reveal
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-4">
                  <Image
                    src={nanhuNights.icon || "/apps/nanhunights/icon.webp"}
                    alt="Nanhu Nights app icon"
                    width={76}
                    height={76}
                    className="rounded-[20px] border border-white/15 shadow-lg shrink-0"
                  />
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#f6d277] block mb-1">
                      NEW FOR IPHONE &amp; IPAD · {nanhuNights.buildStatus}
                    </span>
                    <h2 className="!text-3xl sm:!text-4xl !text-[#faf4e4] !font-medium tracking-tight">
                      {nanhuNights.name}
                    </h2>
                  </div>
                </div>

                <p className="!text-[#c9d2e8] text-base leading-relaxed max-w-2xl">
                  {nanhuNights.description} Start with 4 free stories and unlock all 100 illustrated books, two narrators, and sleep sounds offline with a single Full Bookshelf purchase.
                </p>

                <div className="flex flex-wrap gap-2">
                  {nanhuNights.techStack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-[#e7e2d3]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="n-actions pt-1">
                  <Link
                    className="n-btn bg-[#f6d277] text-[#0c1326] hover:bg-[#ffe191] font-semibold"
                    href="/apps-site/app/nanhunights"
                  >
                    Explore Nanhu Nights
                  </Link>
                  <Link
                    className="n-text-link text-[#faf4e4] hover:text-[#f6d277]"
                    href="/apps-site/app/nanhunights/support"
                  >
                    App support
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3 items-end">
                <div className="overflow-hidden rounded-xl border border-white/15 shadow-xl bg-[#0b1224]">
                  <Image
                    src="/apps/nanhunights/ipad-screen1.jpg"
                    alt="Nanhu Nights iPad story library showing The Sleepy Fox and the Moon"
                    width={1024}
                    height={768}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-white/15 shadow-xl bg-[#0b1224]">
                  <Image
                    src="/apps/nanhunights/screen4.jpg"
                    alt="Nanhu Nights iPhone Sleep Sounds screen"
                    width={998}
                    height={1024}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </article>
        )}

        <div id="products" className="n-apps-grid">
          {studioApps.map((app) => (
            <article className="n-app-card" key={app.slug} data-reveal>
              <div className="n-app-card-head">
                <Image
                  src={app.icon || `/apps/${app.slug}/icon.jpg`}
                  alt={`${app.name} app icon`}
                  width={70}
                  height={70}
                />
                <div>
                  <h2>{app.name}</h2>
                  <span className="n-eyebrow">{app.buildStatus}</span>
                </div>
              </div>
              <p>{app.description}</p>
              <div className="n-tags">
                {app.techStack.slice(0, 4).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="n-actions">
                <Link className="n-btn n-btn-dark" href={`/apps-site/app/${app.slug}`}>
                  Explore {app.name}
                </Link>
                <Link className="n-text-link" href={`/apps-site/app/${app.slug}/support`}>
                  App support
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="n-work-foot">
          <p>Interested in the source code and product assets?</p>
          <Link href="/apps-site/acquisitions" className="n-text-link">
            Explore acquisitions
          </Link>
        </div>
      </section>
    </div>
  );
}
