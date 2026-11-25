export type ServiceBrief = {
  slug: string;
  title: string;
  description: string;
  introduction: string;
  market: "United States" | "European Union" | "United States and European Union";
  buyer: string;
  signal: string;
  scope: [string, string][];
  example: [string, string];
  question: [string, string];
  bring: string;
  related: string;
};

export const serviceBriefs: ServiceBrief[] = [
  {
    slug: "us-b2b-saas-website-design",
    title: "Website design for US B2B SaaS teams",
    description: "Product positioning, use-case pages and demo request flows for US software companies preparing a launch or moving into a new sales segment.",
    introduction: "A technical evaluator and a budget owner can arrive at the same product page with different questions. We design SaaS sites that let the evaluator see how the product works and the buyer understand where it fits.",
    market: "United States",
    buyer: "SaaS founders and product marketing leads selling to US business customers.",
    signal: "Your sales team has a strong demo, but has to explain the basic value of the product on every first call.",
    scope: [
      ["A product story a buyer can repeat", "We turn an actual sales walkthrough into a homepage narrative. A clear use case, a product view and a plain description of the outcome give visitors a place to start."],
      ["Separate evaluation paths", "We map routes from a use case to the relevant feature, integration or pricing information. Buyers can move from a broad promise to the evidence behind it."],
      ["A measurable demo request", "We connect the agreed inquiry form and distinguish a completed request from a button click so your team can review the whole journey."],
    ],
    example: ["strata", "The Strata Engine studio concept shows how a developer tool can put a code example beside its product explanation."],
    question: ["What if our pricing is sales-led?", "We can describe who a plan serves, what changes its scope and what happens in a demo. Your team decides which figures it is ready to publish."],
    bring: "Bring a demo recording, a frequently asked sales question and the page where prospects currently request a call.",
    related: "b2b-campaign-landing-pages",
  },
  {
    slug: "eu-multilingual-b2b-websites",
    title: "Multilingual B2B websites for EU markets",
    description: "Plan language routes, market-specific inquiries and editorial ownership for B2B companies launching a website across European Union markets.",
    introduction: "A visitor’s preferred language does not always tell you which sales team should receive an inquiry. We plan country and language choices separately, then build a site that editors can keep accurate as markets change.",
    market: "European Union",
    buyer: "Marketing directors and regional content owners preparing to enter a second EU market or consolidate regional websites.",
    signal: "A new market is opening, translated documents exist, and visitors still land on an English page or contact the wrong team.",
    scope: [
      ["A market and language map", "We inventory which markets you serve, which languages have approved copy and where offers differ. A routing table gives each real version a stable URL."],
      ["Regional navigation and inquiries", "A visitor can switch to an available language, find the appropriate contact and keep their place in the site. We agree on a fallback when a translation is missing."],
      ["An editorial release plan", "We identify who supplies each translation, who approves it and how a revision reaches related pages. Canonicals and language alternates follow the versions actually published."],
    ],
    example: ["northline", "The Northline Logistics studio concept shows how a business can organize its services by the routes a buyer needs to understand."],
    question: ["Do we need a page for every EU country?", "Start with the markets where you have a distinct offer, approved content or sales coverage. One English page can serve several markets when the information is shared."],
    bring: "Bring your market list, one approved translation and the contact or team responsible for each region.",
    related: "cms-website-migration",
  },
  {
    slug: "professional-services-website-design",
    title: "Website design for professional services firms",
    description: "Service pages, partner profiles and qualified inquiry journeys for consulting, advisory and professional services firms in the US and EU.",
    introduction: "A referral often arrives knowing a partner’s name and little else. We help the next visitor identify the right practice, see who will do the work and decide whether their matter belongs with your firm.",
    market: "United States and European Union",
    buyer: "Managing partners and marketing leads at independent consultancies, advisory practices and specialist service firms.",
    signal: "The firm has added a practice or partner, while its website still presents every engagement as the same general service.",
    scope: [
      ["Practice pages organized by problem", "We use questions from real inquiries to shape each service page around the situation a prospect recognizes and the work your team takes on."],
      ["Evidence for each practice", "We connect partner biographies, approved examples and relevant experience to the services they support. Your team controls what can be published."],
      ["An inquiry that reaches the right person", "We identify the minimum facts needed for a first conversation, keep sensitive detail out of the initial form and agree on how each practice receives an inquiry."],
    ],
    example: ["harrington", "The Harrington Advisory studio concept shows how a consulting practice can connect its positioning, service lines and inquiry path."],
    question: ["Can we proceed without naming confidential clients?", "Yes. Your team can approve anonymized examples, a method breakdown or a partner’s relevant experience. We make the basis of each example clear."],
    bring: "Bring your service list, an approved partner biography and three questions prospective clients ask before booking a call.",
    related: "client-portal-development",
  },
  {
    slug: "nextjs-website-development",
    title: "Custom Next.js website development",
    description: "Responsive Next.js implementation for marketing and product teams that need reusable components, agreed integrations and a codebase they can own.",
    introduction: "An approved design is only useful if your team can keep it working after launch. We translate page designs into reusable Next.js components and document how content, forms and deployment fit together.",
    market: "United States and European Union",
    buyer: "Product leads, technical founders and marketing teams with a design direction and a named owner for the finished site.",
    signal: "Designs are ready, or an existing site has become difficult to extend without rebuilding each new page by hand.",
    scope: [
      ["Components built around real content", "We identify the page patterns your team repeats, test them with long headings and variable content, and define the states each component needs."],
      ["Rendering and integrations", "We choose which content can be generated ahead of time and which interactions need a server. Forms, CMS data and analytics are scoped against your existing systems."],
      ["A usable engineering handover", "The repository, setup instructions and deployment notes go to the agreed owner. We walk through a representative content edit and release together."],
    ],
    example: ["client-portal", "The studio’s client workspace is an example of the difference between a public marketing page and an authenticated application workflow."],
    question: ["Can our internal developers take over?", "Yes. We agree on the repository, hosting and deployment workflow during scoping so your team can maintain the result after handover."],
    bring: "Bring design files or reference pages, your integration list and any constraints set by the team that will own the repository.",
    related: "website-performance",
  },
  {
    slug: "cms-website-migration",
    title: "CMS migration and website content handover",
    description: "Content inventories, URL migration plans, editor previews and launch checks for US and EU marketing teams moving an established website to a new CMS.",
    introduction: "A CMS migration can keep every article and still break the links that bring readers to it. We plan the content model and URL mapping together, then rehearse the switch with a small set of representative pages.",
    market: "United States and European Union",
    buyer: "Marketing operations leads and editors responsible for a content-heavy website or journal.",
    signal: "Routine edits need developer help, the CMS is being retired, or a redesign will move pages with existing search traffic.",
    scope: [
      ["A content and URL inventory", "Each existing URL gets a destination or an explicit retirement decision. We identify valuable pages, downloads, embedded media and links that need to survive the move."],
      ["An editor-tested content model", "We prototype fields using a real article, a service page and an edge case. An editor tests the draft, preview and publish workflow before bulk migration."],
      ["A cutover rehearsal", "We check redirects, internal links, metadata and a sample of migrated content on staging. A named owner signs off on the launch sequence and recovery plan."],
    ],
    example: ["journal", "The studio journal is a working example of a collection with article pages, categories and navigation that a migration needs to preserve."],
    question: ["Do all existing URLs have to change?", "No. We start by preserving useful URLs. When a change is necessary, we map the old address to the closest relevant destination and test it."],
    bring: "Bring a CMS export if available, the existing sitemap and an editor who can demonstrate a typical publishing task.",
    related: "technical-seo-ai-discovery",
  },
  {
    slug: "website-performance",
    title: "Website performance and Core Web Vitals",
    description: "A performance audit and scoped fixes for slow marketing sites, covering mobile loading, interaction delays and layout movement across key templates.",
    introduction: "A slow landing page and a sluggish inquiry form can have different causes. We begin with the page and action that matter to your business, then trace the delay before deciding what to change.",
    market: "United States and European Union",
    buyer: "Marketing site owners and engineering leads seeing slow mobile pages or delayed interactions on an established site.",
    signal: "A new tracking script, oversized hero image or site release coincides with a slower user journey.",
    scope: [
      ["A reproducible baseline", "We record representative URLs, device conditions and the user action being tested. Where field data exists, we compare it with repeatable lab measurements."],
      ["Fixes tied to causes", "A delayed hero image, long-running JavaScript task and shifting layout each need a different intervention. We prioritize by the impact on the selected journey."],
      ["Before and after evidence", "We repeat the same tests after changes and document what improved, what remains and which third-party dependencies the site owner controls."],
    ],
    example: ["standards", "See the studio’s build standards for how responsive images, reduced motion and dependency choices enter a website brief."],
    question: ["Can you promise a particular score?", "The target depends on the chosen pages, hosting, third-party scripts and test conditions. We agree on those conditions and give you the measurements alongside the changes."],
    bring: "Bring a slow URL, the device or action where the issue is easiest to notice, and any available field data.",
    related: "nextjs-website-development",
  },
  {
    slug: "technical-seo-ai-discovery",
    title: "Technical SEO and AI search optimization",
    description: "Crawlable service pages, consistent business information, canonical URLs, structured data and sitemaps for companies selling in US and EU markets.",
    introduction: "If your homepage sells one service and your machine-readable profile describes another, a buyer or research tool can come away with the wrong brief. We align what the business says across the pages and files a reader can discover.",
    market: "United States and European Union",
    buyer: "Founders and marketing leads whose business is moving into a new category or being described inaccurately by search and sales research tools.",
    signal: "Old titles, duplicate URLs or outdated service descriptions still surface after a repositioning or website rebuild.",
    scope: [
      ["A verified business profile", "We reconcile your trading name, offer, buyers, regions and contact details. A public service profile gives people and machine readers the same source of facts."],
      ["Indexable answers", "We put important answers in the delivered HTML, link them from relevant pages, and give each distinct page a descriptive title and canonical URL. Structured data describes what readers can see."],
      ["A discovery audit", "We check the sitemap, crawler rules, internal links and any optional LLM summary against the published pages. The handover identifies what your team can monitor after launch."],
    ],
    example: ["services", "The studio’s own project-fit profile shows the same audience, services and contact route that appear in its machine-readable summary."],
    question: ["What can be verified at launch?", "We can verify availability, source HTML, link targets, canonical URLs and structured data. Search engines and AI tools decide when to recrawl, index or mention a page."],
    bring: "Bring an outdated search result or AI description, the URL you expected it to use and the business facts that should replace it.",
    related: "cms-website-migration",
  },
  {
    slug: "b2b-campaign-landing-pages",
    title: "B2B campaign landing page design",
    description: "Focused landing pages for B2B launches and outreach campaigns, with audience-specific proof, a clear next step and defined conversion events.",
    introduction: "A prospect who clicks an email about one problem should land on a page that continues that conversation. We build a focused route from the campaign promise to relevant evidence and a single next step.",
    market: "United States and European Union",
    buyer: "Demand generation managers, product marketers and founders running a focused B2B campaign.",
    signal: "Campaign traffic lands on a generic homepage, or the team can count visits but cannot see which visits lead to an inquiry.",
    scope: [
      ["A message map", "We compare the promise in your approved campaign with the landing page headline, evidence and call to action. The visitor should recognize the reason they clicked."],
      ["One useful decision", "We build the page around a specific action such as requesting a demo, booking a discovery call or asking for a project estimate."],
      ["A checked measurement path", "We agree on the event that counts, preserve campaign parameters where appropriate and test the form and confirmation state before launch."],
    ],
    example: ["relayops", "The RelayOps studio concept shows how a software product can organize its message around an operations team’s use case."],
    question: ["Can the page work with a campaign already in progress?", "Yes. Share the current message, traffic source and destination. We can scope a page around the existing offer and the action you already want a visitor to take."],
    bring: "Bring the campaign copy, the audience it addresses and one approved piece of evidence that supports the offer.",
    related: "us-b2b-saas-website-design",
  },
  {
    slug: "client-portal-development",
    title: "Custom client portal development",
    description: "Next.js client portals for service firms that need project milestones, document handover and clear approval workflows in one shared workspace.",
    introduction: "A client portal earns its place when it resolves a recurring question such as which file is current or who needs to approve a milestone. We start with one real workflow and design the workspace around it.",
    market: "United States and European Union",
    buyer: "Operations leads and founders of service firms coordinating delivery across several client engagements.",
    signal: "The team spends time reconciling approvals, files and status updates across separate email threads.",
    scope: [
      ["A workflow and role map", "We map who creates a deliverable, who may see it and who can approve it. This defines the first release and the access rules each workflow needs."],
      ["A scoped first release", "Depending on the brief, we build milestones, document exchange or approval states and connect the agreed identity and storage providers."],
      ["An operational handover", "We document how the owner onboards a client, changes access and handles a typical support request. The review covers both client and staff views."],
    ],
    example: ["client-portal", "The studio’s client workspace is a first-party product example. Its public case study illustrates milestones, feedback and handover."],
    question: ["Should the first version include billing?", "Only if billing is part of the workflow you need to resolve. A milestone and approval flow can be a useful first release on its own."],
    bring: "Bring a sanitized example of a project from kickoff through approval, the roles involved and the systems you already use.",
    related: "professional-services-website-design",
  },
  {
    slug: "hospitality-booking-websites",
    title: "Boutique hospitality and direct booking websites",
    description: "Property storytelling, room comparison and mobile booking-engine handoffs for independent hotels and hospitality brands serving US and EU travelers.",
    introduction: "A beautiful property website still leaves work for the guest if room details, availability and booking live in separate places. We design the steps from seeing the property to choosing a room and opening the booking engine.",
    market: "United States and European Union",
    buyer: "Owners, general managers and marketing leads at independent hotels, resorts and small hospitality groups.",
    signal: "The property has reopened or refreshed its rooms, but guests call to clarify details that should be clear before they book.",
    scope: [
      ["Room information guests can compare", "We organize photography, occupancy, amenities and policies consistently so the differences between room types are easy to see on a phone."],
      ["A connected booking journey", "We map availability links and the handoff to your booking provider, including whether dates, occupancy or room selections can carry through."],
      ["An editable property story", "We build sections for local experiences, seasonal offers and guest questions, with a content workflow the property team can maintain."],
    ],
    example: ["maison-verre", "Maison Verre is a self-initiated hospitality concept that explores the relationship between architectural imagery, a property story and guest navigation."],
    question: ["Will we need to replace our booking engine?", "We start by evaluating the provider you already use. The proposed scope identifies which parts of the journey the website can control and what happens inside the booking engine."],
    bring: "Bring your room list, booking provider, current direct-booking link and a question the front desk answers repeatedly.",
    related: "eu-multilingual-b2b-websites",
  },
];

export function servicePath(brief: ServiceBrief) {
  return `/services/${brief.slug}`;
}
