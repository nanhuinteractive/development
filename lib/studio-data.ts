export const studioWhatsApp = {
  href: "https://wa.me/19176958977?text=Hi%20Nitin!%20I%20came%20across%20Nanhu%20Interactive%20and%20would%20love%20to%20discuss%20a%20project%20with%20you.",
  label: "+1 (917) 695-8977, WhatsApp only",
} as const;

export type Project = { slug: string; name: string; category: string; description: string; visual: string; label?: string; demo?: string };
export const projects: Project[] = [
  { slug: "maison-verre", name: "Maison Verre", category: "Hospitality", description: "An atmospheric digital retreat for a boutique hospitality concept.", visual: "architecture" },
  { slug: "strata", name: "Strata Engine", category: "Technology", description: "Making complex developer infrastructure feel remarkably intuitive.", visual: "terminal" },
  { slug: "fit60", name: "Fit60", category: "Digital products", description: "A native training companion, designed to keep progress personal.", visual: "fitness", label: "Studio product", demo: "https://apps.nanhuinteractive.dev/fit60" },
  { slug: "rove", name: "RØVE", category: "Commerce", description: "An editorial shopping experience for technical performance apparel.", visual: "commerce" },
  { slug: "meridian", name: "Meridian Health", category: "Healthcare", description: "A reassuring, considered approach to private healthcare discovery.", visual: "clinic" },
  { slug: "aurelius-capital", name: "Aurelius Capital", category: "Professional services", description: "Quiet confidence and clarity for a wealth management concept.", visual: "editorial", demo: "/concepts/aurelius" },
  { slug: "northline", name: "Northline Logistics", category: "Professional services", description: "Reimagining a freight brand around clear routes and confident service.", visual: "ops" },
  { slug: "veyra", name: "Veyra Residences", category: "Property", description: "An architectural approach to a residential property experience.", visual: "architecture" },
  { slug: "relayops", name: "RelayOps", category: "Technology", description: "A modular story for a business automation platform.", visual: "terminal" },
  { slug: "casa-aurea", name: "Casa Aurea", category: "Hospitality", description: "A warm, unhurried digital experience inspired by Mediterranean living.", visual: "architecture" },
  { slug: "northstar", name: "Northstar Security", category: "Technology", description: "A cloud security concept that lets you trace an alert from detection to containment.", visual: "northstar" },
  { slug: "forme45", name: "Forme 45", category: "Wellness", description: "A welcoming identity and booking journey for a movement studio.", visual: "clinic" },
  { slug: "harrington", name: "Harrington Advisory", category: "Professional services", description: "A focused, typography-led presence for an advisory practice.", visual: "editorial" },
  { slug: "calder-rowe", name: "Calder & Rowe", category: "Professional services", description: "Thoughtful information design for a legal practice concept.", visual: "editorial" },
  { slug: "apex", name: "Apex Performance Lab", category: "Wellness", description: "An energetic experience at the intersection of training and science.", visual: "fitness" },
  { slug: "solis", name: "Solis Dermatology", category: "Healthcare", description: "Balancing clinical clarity with a calm, human visual identity.", visual: "clinic" },
];
export const services = [
  { title: "Strategy & direction", text: "Turn what makes your business valuable into a website people understand. Positioning, content structure, and a clear path to inquiry.", tags: ["Discovery", "Site architecture", "Content direction"] },
  { title: "Distinctive web design", text: "A visual identity that feels like you, with thoughtful typography, purposeful layouts, and an experience that works beautifully on every screen.", tags: ["UI / UX", "Art direction", "Design systems"] },
  { title: "Next.js development", text: "Bring the design to life with responsive, maintainable code. Fast pages, useful integrations, and a foundation your business can grow with.", tags: ["Next.js & React", "CMS", "Technical SEO"] },
  { title: "Motion & interaction", text: "The little details that make a website feel exceptional. Fluid transitions and considered interactions, with accessibility built in.", tags: ["Scroll animation", "Micro-interactions", "Creative development"] },
];
export const plans = [
  { name: "Foundation", price: "$1,500", standard: "$2,500", description: "A confident first impression for a focused business.", timeline: "1–2 weeks", features: ["Up to 5 core pages", "Custom responsive design", "Next.js development", "Forms & SEO foundations", "30 days of post-launch support"] },
  { name: "Growth", price: "$2,900", standard: "$4,500", description: "More room to tell your story and turn interest into action.", timeline: "2–4 weeks", features: ["Up to 10 core pages", "Strategy & conversion-led UX", "Custom motion & interactions", "CMS setup & analytics", "Technical SEO & performance review", "30 days of post-launch support"] },
  { name: "Flagship", price: "$5,500", standard: "$8,500", description: "A distinctive digital experience for an ambitious brand.", timeline: "4–6 weeks", features: ["Expanded site architecture", "Bespoke art direction", "Advanced interactive experiences", "Custom integrations", "Documented design system", "Priority founder handover"] },
];
export const processSteps = [
  { title: "Find the right direction.", label: "Discover", text: "We start with your business, audience, and ambitions. Together, we define the scope, content, and decisions that will shape your website.", output: "A clear brief, sitemap, and project plan" },
  { title: "Make your ambition tangible.", label: "Design", text: "We explore the visual direction, then design the key pages. You see the thinking, review the details, and approve the direction before development.", output: "Responsive designs and an agreed visual system" },
  { title: "Build with care.", label: "Develop", text: "Your designs become a working Next.js website. We refine the interactions, connect the agreed integrations, and share progress through your project workspace.", output: "A working preview you can explore and review" },
  { title: "Launch with confidence.", label: "Deliver", text: "We review the site across screen sizes, check the important journeys, and prepare the handover. Launch is followed by 30 days of support.", output: "Your live website, source code, and handover guide" },
];
export const faqs = [
  ["Who will I work with?", "You work directly with Nitin, the founder and developer behind Nanhu Interactive. The person discussing your goals is also responsible for the design and build."],
  ["How much does a project cost?", "The current founding packages start at $1,500 for Foundation, $2,900 for Growth, and $5,500 for Flagship. We confirm the scope and final quote before work begins. Hosting, paid tools, and applicable taxes are separate."],
  ["How long does a website take?", "Typical timelines range from 1–2 weeks for Foundation to 4–6 weeks for Flagship. Your final schedule depends on scope, content readiness, integrations, and review turnaround."],
  ["Will I own the website and source code?", "Yes. Your project includes source code and a documented handover after the agreed payments are complete. You can continue with the studio or take the project to another developer."],
  ["Can you redesign my existing website?", "Absolutely. We can review your current site, identify what should stay, and redesign the experience around your goals. Share the current URL in your project inquiry."],
  ["What happens after launch?", "Every website includes 30 days of support and one free revision in the first month after launch. The optional $149/month care plan includes two revisions per month. All communication is via email or WhatsApp."],
  ["How are invoices issued and paid?", "After you approve the written scope and quote, we email a private invoice in USD, GBP, or EUR with payment instructions and your invoice reference. Milestone terms and due dates follow your signed scope and invoice."],
];
