import type { LucideIcon } from "lucide-react";
import { Cpu, Building, Briefcase, Stethoscope, ShoppingBag, UtensilsCrossed } from "lucide-react";

export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  headline: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  challenges: { title: string; body: string }[];
  howWeHelp: { title: string; body: string }[];
  /** Division slugs or the SEO service slug, with a reason. */
  services: { label: string; href: string; why: string }[];
  benefits: string[];
  ctaHeadline: string;
};

export const industries: Industry[] = [
  {
    slug: "saas-technology",
    name: "SaaS & Technology",
    icon: Cpu,
    summary: "Organic demand, AI search presence, pipeline and customer operations for software and technology companies.",
    headline: "Growth support for SaaS and technology companies.",
    intro:
      "Software buyers research extensively before they ever speak to sales, increasingly by asking AI assistants to compare tools. We help SaaS and technology companies show up in that research, convert trial and demo interest, and support customers as they scale.",
    metaTitle: "SaaS & Technology Growth Services: SEO, AI Search, RevOps",
    metaDescription:
      "SEO, AI Search Optimization, pipeline support and customer operations for SaaS and technology companies selling into the UK, US, Canada and Australia.",
    challenges: [
      { title: "Crowded categories", body: "Dozens of tools compete for the same comparison and 'best software for' searches, and AI assistants often summarise the category in a single answer." },
      { title: "Long, research-heavy buying cycles", body: "Buyers read reviews, comparison pages and documentation long before they request a demo." },
      { title: "Scaling support and onboarding", body: "Growth can overwhelm support queues and slow down onboarding, which affects activation and retention." },
      { title: "Pipeline visibility", body: "Product-led and sales-led motions create messy CRM data and unclear attribution." },
    ],
    howWeHelp: [
      { title: "Category and comparison visibility", body: "Content and technical SEO targeting problem, solution, comparison and alternative searches, structured so AI assistants can understand your positioning." },
      { title: "Demand capture", body: "Landing pages and conversion paths that turn research traffic into trials, demos and qualified conversations." },
      { title: "Revenue operations", body: "CRM hygiene, lead routing and SDR support so inbound and outbound interest is followed up properly." },
      { title: "Customer operations", body: "Support, onboarding and success coverage, with automation where it improves response time." },
    ],
    services: [
      { label: "SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization/", why: "Build organic demand and presence in AI-generated comparisons." },
      { label: "Sales & Revenue Operations", href: "/services/sales-revenue-operations/", why: "Turn trials, demos and outbound into a predictable pipeline." },
      { label: "Customer Experience & Operations", href: "/services/customer-experience-operations/", why: "Scale support and onboarding without slowing down." },
      { label: "AI & Automation", href: "/services/ai-automation/", why: "Automate lead scoring, triage and reporting." },
    ],
    benefits: [
      "A clearer presence in category and comparison searches",
      "More consistent follow-up on trial and demo requests",
      "Support capacity that keeps pace with customer growth",
      "Reporting that connects marketing activity to pipeline",
    ],
    ctaHeadline: "Want to see where your product stands in search and AI answers?",
  },
  {
    slug: "real-estate-property",
    name: "Real Estate & Property",
    icon: Building,
    summary: "Local and portal-independent visibility, lead response and CRM discipline for agencies, developers and property firms.",
    headline: "Win more property enquiries directly, not only through portals.",
    intro:
      "Property businesses often depend heavily on portals and referrals. We help estate agencies, letting agents, developers and property managers build their own search visibility and respond to every enquiry quickly.",
    metaTitle: "Real Estate & Property Marketing: Local SEO and Lead Response",
    metaDescription:
      "Local SEO, AI search visibility, lead response and CRM support for estate agents, letting agents, property developers and property management companies.",
    challenges: [
      { title: "Portal dependence", body: "Paying for portal listings while your own website brings in few direct enquiries." },
      { title: "Hyper-local competition", body: "Buyers, sellers and landlords search by area, and the same few competitors take the top local positions." },
      { title: "Slow lead response", body: "Enquiries arriving out of hours or during viewings wait too long for a reply." },
      { title: "Fragmented records", body: "Applicants, vendors and landlords spread across inboxes, spreadsheets and property software." },
    ],
    howWeHelp: [
      { title: "Local SEO", body: "Google Business Profile optimisation, area and service landing pages, and a reviews strategy for every office or region you serve." },
      { title: "Content for local intent", body: "Area guides and valuation, letting and buying content that answers what people in your market are asking." },
      { title: "Lead response", body: "Appointment setting and automated first responses so every enquiry gets a timely, relevant reply." },
      { title: "CRM and follow-up", body: "Structured pipelines for vendors, landlords and applicants, with reminders that keep deals moving." },
    ],
    services: [
      { label: "SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization/", why: "Strengthen local and area-level visibility." },
      { label: "Sales & Revenue Operations", href: "/services/sales-revenue-operations/", why: "Book valuations and viewings faster." },
      { label: "AI & Automation", href: "/services/ai-automation/", why: "Instant lead response and CRM updates." },
    ],
    benefits: [
      "More direct enquiries through your own website",
      "Stronger presence in local and map results",
      "Faster, more consistent response to every lead",
      "Cleaner applicant, vendor and landlord records",
    ],
    ctaHeadline: "Want to know how visible your property business is locally?",
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: Briefcase,
    summary: "Authority, search visibility and client-intake support for consultancies, accountants, law firms and agencies.",
    headline: "Turn expertise into visibility and qualified client enquiries.",
    intro:
      "Clients choose professional firms on trust. We help consultancies, accountancy practices, law firms, recruiters and B2B agencies demonstrate their expertise in search and AI answers, and manage enquiries professionally from first contact.",
    metaTitle: "Professional Services Marketing: SEO, Authority and Lead Generation",
    metaDescription:
      "SEO, AI Search Optimization, authority building and client-intake support for consultancies, accountants, law firms, recruiters and agencies.",
    challenges: [
      { title: "Expertise that is invisible online", body: "Deep knowledge inside the firm that is not reflected on the website or in search." },
      { title: "Referral dependence", body: "Most new work comes from referrals, which makes growth difficult to plan." },
      { title: "Trust signals", body: "Prospects and AI assistants look for clear evidence of expertise, credentials and authority." },
      { title: "Partner time", body: "Fee earners spend valuable time on business development and administration." },
    ],
    howWeHelp: [
      { title: "Expertise-led content", body: "Service and insight content built around the questions clients ask, written to demonstrate genuine experience." },
      { title: "Authority building", body: "Digital PR, credible directory listings and thought-leadership placements that strengthen trust signals." },
      { title: "Client intake", body: "Lead qualification and appointment setting so partners speak to the right prospects." },
      { title: "Operational support", body: "Back-office and administrative support that frees up fee-earning time." },
    ],
    services: [
      { label: "SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization/", why: "Be recognised as an authority by search engines and AI assistants." },
      { label: "Growth & Marketing", href: "/services/growth-marketing/", why: "LinkedIn and authority-building activity." },
      { label: "Sales & Revenue Operations", href: "/services/sales-revenue-operations/", why: "Qualify and book client consultations." },
      { label: "Customer Experience & Operations", href: "/services/customer-experience-operations/", why: "Administrative and back-office support." },
    ],
    benefits: [
      "A more predictable flow of new enquiries beyond referrals",
      "Stronger expertise and authority signals online",
      "Better-qualified first conversations",
      "More time for client work",
    ],
    ctaHeadline: "Want to see how your firm's expertise shows up in search?",
  },
  {
    slug: "healthcare-clinics",
    name: "Healthcare & Clinics",
    icon: Stethoscope,
    summary: "Local visibility, accurate content and patient-enquiry handling for private clinics and healthcare providers.",
    headline: "Help patients find, understand and book your clinic.",
    intro:
      "Patients search locally and compare carefully. We help private clinics, dental and aesthetic practices, physiotherapists and specialist providers improve local visibility, publish accurate and helpful content, and respond to patient enquiries promptly.",
    metaTitle: "Healthcare & Clinic Marketing: Local SEO and Patient Enquiries",
    metaDescription:
      "Local SEO, AI search visibility, content and patient-enquiry support for private clinics, dental and aesthetic practices and specialist healthcare providers.",
    challenges: [
      { title: "Local competition", body: "Several nearby clinics compete for the same treatment and location searches." },
      { title: "Accuracy and compliance", body: "Health content needs to be accurate, responsibly worded and consistent with the advertising rules that apply to your profession." },
      { title: "Missed enquiries", body: "Calls and messages arriving while staff are with patients often go unanswered." },
      { title: "Reputation", body: "Reviews and online reputation heavily influence which clinic patients choose." },
    ],
    howWeHelp: [
      { title: "Local SEO", body: "Optimised Google Business Profiles, treatment and location pages, and structured data for your services and practitioners." },
      { title: "Responsible content", body: "Clear treatment information written for patients, with clinical claims reviewed by your practitioners before publication." },
      { title: "Enquiry handling", body: "Email and live chat support and automated booking reminders that reduce missed opportunities." },
      { title: "Reviews strategy", body: "A compliant process for requesting and responding to patient reviews." },
    ],
    services: [
      { label: "SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization/", why: "Rank for treatments and locations your patients search." },
      { label: "Customer Experience & Operations", href: "/services/customer-experience-operations/", why: "Answer patient enquiries promptly." },
      { label: "AI & Automation", href: "/services/ai-automation/", why: "Automate reminders and enquiry routing." },
    ],
    benefits: [
      "Stronger visibility for key treatments and locations",
      "Clear, trustworthy information for prospective patients",
      "Fewer missed enquiries and no-shows",
      "A more consistent online reputation",
    ],
    ctaHeadline: "Want to see how patients find your clinic online?",
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    icon: ShoppingBag,
    summary: "Product and category SEO, AI shopping visibility, paid media and customer support for online retailers.",
    headline: "More profitable traffic and smoother operations for online stores.",
    intro:
      "Online retailers compete on visibility, trust and service. We help e-commerce brands improve product and category rankings, appear in AI-assisted shopping research, run efficient paid campaigns and handle customer queries at peak times.",
    metaTitle: "E-commerce SEO, AI Search and Customer Support",
    metaDescription:
      "Technical and product SEO, AI search visibility, Google and Meta Ads, CRO and customer support for e-commerce brands on Shopify, WooCommerce and more.",
    challenges: [
      { title: "Technical complexity", body: "Large catalogues create duplicate content, crawl waste and indexation problems." },
      { title: "Rising ad costs", body: "Dependence on paid channels squeezes margins as acquisition costs increase." },
      { title: "Conversion leaks", body: "Traffic arrives but product pages and checkout lose too many buyers." },
      { title: "Peak-season support", body: "Order and delivery queries spike during promotions and holidays." },
    ],
    howWeHelp: [
      { title: "Technical and product SEO", body: "Category architecture, product schema, faceted navigation handling and site-speed improvements." },
      { title: "AI shopping visibility", body: "Clear product information, reviews and structured data that help AI assistants understand what you sell." },
      { title: "Paid media and CRO", body: "Google Shopping, Performance Max and Meta campaigns, plus testing on product and checkout pages." },
      { title: "Customer support", body: "Email and chat support for order, delivery and returns queries, scaled for peaks." },
    ],
    services: [
      { label: "SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization/", why: "Grow organic product and category traffic." },
      { label: "Growth & Marketing", href: "/services/growth-marketing/", why: "Paid media and conversion rate optimisation." },
      { label: "Customer Experience & Operations", href: "/services/customer-experience-operations/", why: "Support coverage for peaks." },
      { label: "AI & Automation", href: "/services/ai-automation/", why: "Automate order-status answers and reporting." },
    ],
    benefits: [
      "Less reliance on paid acquisition",
      "Cleaner technical foundations for large catalogues",
      "Higher conversion from existing traffic",
      "Responsive customer service during busy periods",
    ],
    ctaHeadline: "Want to find the technical and visibility gaps in your store?",
  },
  {
    slug: "hospitality-local-businesses",
    name: "Hospitality & Local Businesses",
    icon: UtensilsCrossed,
    summary: "Maps visibility, reviews, local content and booking support for hotels, restaurants and service businesses.",
    headline: "Be the obvious choice when people search nearby.",
    intro:
      "For hotels, restaurants, venues, transport operators and local service businesses, most customers decide from a map listing, a few reviews and a quick look at the website. We make sure those moments work in your favour.",
    metaTitle: "Local SEO for Hospitality and Local Businesses",
    metaDescription:
      "Google Business Profile, local SEO, reviews, AI search visibility and booking support for hotels, restaurants, venues and local service businesses.",
    challenges: [
      { title: "Map pack competition", body: "Only a few businesses appear in the local map results for each search." },
      { title: "Reviews and reputation", body: "Ratings and recent reviews heavily influence where people book." },
      { title: "Third-party commissions", body: "Booking platforms and aggregators take a share of every reservation." },
      { title: "Limited time", body: "Owners and managers rarely have time to manage marketing consistently." },
    ],
    howWeHelp: [
      { title: "Google Business Profile", body: "Complete, accurate and actively managed listings with photos, posts, services and Q&A." },
      { title: "Local SEO and content", body: "Location, service and event pages that match how people search in your area." },
      { title: "Reviews programme", body: "A simple process to request, monitor and respond to reviews." },
      { title: "Direct booking support", body: "Clear booking paths on your site and timely responses to enquiries." },
    ],
    services: [
      { label: "SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization/", why: "Strengthen map and local search presence." },
      { label: "Growth & Marketing", href: "/services/growth-marketing/", why: "Social media and local ads." },
      { label: "Customer Experience & Operations", href: "/services/customer-experience-operations/", why: "Enquiry and booking support." },
    ],
    benefits: [
      "Stronger visibility in map and 'near me' searches",
      "A more consistent review profile",
      "More direct bookings through your own website",
      "Marketing handled without taking your time",
    ],
    ctaHeadline: "Want to see how your business appears in local search?",
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
