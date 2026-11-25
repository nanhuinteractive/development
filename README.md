# Nanhu Interactive — redesigned Next.js agency

An editorial design system for the complete agency, portfolio, apps studio, and client experience. Built with Next.js 16.2.9, React 19, TypeScript, and Tailwind CSS 4.

## Run locally

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open the local URL printed by Next.js. Marketing pages and the sample workspace can be reviewed without backend keys. For the live portal, fill in the Supabase values and configure the existing database migrations.

```bash
npm run build
npm start
```

Deploy the complete project to a Node-compatible Next.js host such as the existing Vercel setup. Keep the existing production environment variables, Supabase Auth redirect URLs, Stripe webhook URL, and domain records.

## Search, AI discovery and Explee

The public agency URL is `https://nanhuinteractive.dev/`. Once this release is deployed on that domain, enter the homepage URL in Explee. The homepage and `/services#project-fit` describe the buyer roles, industries, US and EU markets, buying signals, project terms and inquiry channel.

The ten project pages under `/services/` are generated from `lib/service-briefs.ts`. Edit the shared agency description in `lib/agency.ts`. The service directory, structured data, sitemap and plain-text AI profile use these sources. Package pricing comes from `lib/studio-data.ts`.

- `/sitemap.xml` lists canonical public agency pages. Redirects, duplicate aliases, apps catalogue pages and private workspaces have separate handling.
- `/robots.txt` points to the agency sitemap. `/llms.txt` provides a plain-text service profile, relevant examples and the inquiry channel.
- The apps subdomain serves its own catalogue, sitemap, crawler rules and AI summary. Private hosted review URLs are intended for design review. Explee needs the public domain to read the deployed release.

## The redesign

- An editorial identity: charcoal, lime, generous space, DM Sans and Instrument Serif.
- New homepage, services/pricing, studio, process, commitments, standards, and project inquiry experiences.
- A filterable portfolio with all 17 project case studies; self-initiated concepts are clearly identified.
- Updated presentation and navigation for all 15 interactive concepts, retaining their working demos.
- A searchable journal with category filters and a redesigned article template for the existing 101 posts.
- Updated apps studio, product/support/privacy pages, acquisitions, showcases, and presentations. Legacy URLs reuse the current pages.
- Restyled policy pages retaining the supplied legal text.
- Updated portal and sign-in styling; the sample workspace is distinct from live sign-in.
- Scroll reveals, continuous typography, animated brand detail, project hover transitions, and a reading-progress line. CSS and Framer Motion respect reduced-motion preferences; there is no scroll hijacking.
- Accessible mobile navigation with Escape dismissal, focus cycling, labeled form fields, visible focus states, and native FAQ disclosures.
- A dedicated missing-page experience and corrected navigation/anchor destinations.

## Key files

- `app/studio.css`: the responsive design system, including shared app/demo/portal treatments.
- `components/studio/`: page composition, portfolio visuals, motion, inquiry form, and journal filtering.
- `lib/studio-data.ts`: project summaries, service offerings, package prices, process, and FAQs.
- `lib/case-content.json`: selected project narrative retained from the supplied case studies.
- `content/blog/`: original journal content.
- `components/portal/`, `lib/portal/`, `app/api/`: existing portal and server integrations.
- `public/images/architecture-concept.webp`: generated illustrative artwork for fictional architecture/hospitality concepts.

## Integrations and configuration

The project inquiry form retains the supplied Formspree endpoint `xjywlaez`. It includes real HTTP success/error handling, timeout handling, required-field validation, a honeypot, and a privacy acknowledgement. Package/service choices carry into the inquiry page. Verify receipt in your Formspree account before your public launch; automated checks do not send a real inquiry.

Live portal authentication, private storage, billing, and transactional email require your existing Supabase, Stripe, and Resend credentials. `.env.example` lists the settings. No credentials are included. The sign-in page explains when the portal is not connected. A missing profile role now defaults to client, rather than inferring administrator access from an email address. Existing server-side authorization and database policies remain in place; this redesign is not a security audit.

The existing public analytics configuration is retained for `nanhuinteractive.dev` and its subdomains only. Local and hosted review traffic does not initialize analytics.

The supplied legal text, existing product/acquisition information, and existing blog content have been retained. Review them for business accuracy before launch. Project concepts and illustrative covers are not presented as paid client engagements or measured client results.

## Static review versus production

```bash
npm run build:review
python scripts/check-static-links.py
# After both production and review builds
python scripts/check-discovery.py
```

`build:review` creates an isolated `.preview/` copy and exports the presentation routes to `out/`. This is the version used for the private hosted design review. It intentionally omits server API routes and subdomain proxy behavior. The full source continues to include these for normal Next.js deployment. Do not use the static review as the production portal/backend.

The review includes the contact form (which uses the existing external Formspree service) and a separate sample workspace. Live auth callbacks, signed storage links, provisioning, webhooks, and email APIs require the normal full Next.js deployment and credentials.

## Validation

- `npm run build`: production compilation, TypeScript, and route generation.
- `npm run build:review`: static rendering of all review routes.
- `python scripts/check-static-links.py`: checks all generated HTML internal destinations, fragment targets, and local assets; writes `reports/static-link-check.json`.

The local preview relay was unavailable in the execution workspace. Visual/browser review and live backend round-trip verification should be completed before a public production launch.

## Existing backend setup

Apply `supabase/migrations/001_initial_schema.sql`, `002_rls_and_security.sql`, and `003_storage_buckets.sql` in order. The seed file is optional for testing. Keep service-role keys server-only. Configure your Stripe webhook at `/api/stripe/webhook` and your Supabase Auth callback at `/api/auth/callback` on the production host. Existing route implementations and Supabase policies are included.
