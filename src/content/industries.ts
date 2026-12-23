import { Building2, Briefcase, Code2, ShoppingBag, Stethoscope, Store } from "lucide-react";
import type { Industry } from "./types";

/**
 * Industry pages describe how OPERZAA can help each sector.
 * They intentionally make no claims about existing clients or past results.
 */
export const industries: Industry[] = [
  {
    slug: "saas-technology",
    name: "SaaS & Technology",
    shortName: "SaaS & Tech",
    icon: Code2,
    summary: "Build category visibility, generate pipeline and support customers as you scale.",
    meta: {
      title: "SEO, AI Search & Growth for SaaS Companies",
      description:
        "How OPERZAA helps SaaS and technology companies improve search and AI visibility, generate qualified pipeline, support customers and automate operations.",
    },
    hero: {
      title: "Growth support for SaaS and technology companies",
      lead: "Software buyers research extensively before they ever speak to sales, increasingly with AI assistants. We help technology companies show up in that research, convert it into pipeline and support customers as they grow.",
    },
    challenges: [
      {
        title: "Crowded categories",
        description: "Many products compete for the same comparison and \"best tool for…\" searches, and AI assistants often summarize the category in a single answer.",
      },
      {
        title: "Long, research-heavy buying cycles",
        description: "Buyers consult reviews, comparisons and peers before booking a demo, so visibility across many touchpoints matters.",
      },
      {
        title: "Inconsistent pipeline",
        description: "Founder-led sales and sporadic outbound make it hard to predict how many qualified demos next quarter will bring.",
      },
      {
        title: "Support load grows with every customer",
        description: "Onboarding and support demands rise quickly, putting pressure on product and engineering time.",
      },
    ],
    howWeHelp: [
      {
        title: "Search & AI visibility for your category",
        description: "Technical SEO, comparison and use-case content, and entity optimization that helps search engines and AI assistants understand where your product fits.",
      },
      {
        title: "Pipeline generation",
        description: "SDR support, targeted outbound and lead follow-up aligned to your ideal customer profile.",
      },
      {
        title: "Onboarding & support capacity",
        description: "Trained support and onboarding help that follows your documentation and escalation paths.",
      },
      {
        title: "Automation across the funnel",
        description: "Lead scoring, CRM automation and support triage that reduce manual work as you scale.",
      },
    ],
    services: [
      { label: "SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization" },
      { label: "Sales & Revenue Operations", href: "/services/sales-revenue-operations" },
      { label: "Customer Experience & Operations", href: "/services/customer-experience-operations" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
    benefits: [
      "Visibility in the comparison and category searches buyers use",
      "A more predictable flow of qualified demos",
      "Support that scales without pulling engineers off the roadmap",
      "Cleaner CRM data for forecasting and fundraising conversations",
    ],
    faqs: [
      {
        question: "Can you help with comparison and alternatives content?",
        answer:
          "Yes. Comparison, alternatives and use-case pages are often valuable for SaaS search visibility. We plan them carefully so they stay accurate, fair and genuinely useful to buyers.",
      },
      {
        question: "Do you only work with SaaS companies?",
        answer:
          "No. SaaS and technology is one of several sectors we serve. We also work with real estate, professional services, healthcare, e-commerce and local businesses.",
      },
    ],
  },
  {
    slug: "real-estate-property",
    name: "Real Estate & Property",
    shortName: "Real Estate",
    icon: Building2,
    summary: "Win local searches, respond to enquiries faster and keep your pipeline organized.",
    meta: {
      title: "Real Estate SEO, Local Search & Lead Management",
      description:
        "How OPERZAA helps estate agencies, developers and property managers improve local visibility, capture more enquiries and automate follow-up.",
    },
    hero: {
      title: "Growth support for real estate and property businesses",
      lead: "Property decisions start with a search, often a local one. We help agencies, developers and property managers become more visible in their areas, respond to enquiries quickly and manage leads with less admin.",
    },
    challenges: [
      {
        title: "Fierce local competition",
        description: "Agencies compete with portals and national brands for the same area-based searches and map results.",
      },
      {
        title: "Dependence on property portals",
        description: "Relying heavily on third-party portals for enquiries can be costly and offers limited control over the relationship.",
      },
      {
        title: "Slow follow-up",
        description: "Enquiries arrive at all hours, and slow responses mean motivated buyers, sellers and tenants contact a competitor.",
      },
      {
        title: "Scattered lead data",
        description: "Leads spread across inboxes, portals and spreadsheets make it hard to nurture long-term prospects.",
      },
    ],
    howWeHelp: [
      {
        title: "Local SEO & area visibility",
        description: "Google Business Profile optimization, location and area guide pages, and local citations for the areas you cover.",
      },
      {
        title: "AI search readiness",
        description: "Clear, structured information about your services and areas so AI assistants can describe your business accurately.",
      },
      {
        title: "Enquiry handling & appointment setting",
        description: "Prompt follow-up and booking of valuations or viewings into your team's calendars.",
      },
      {
        title: "CRM & follow-up automation",
        description: "Automated lead capture, routing and nurture sequences that keep prospects warm over longer timeframes.",
      },
    ],
    services: [
      { label: "Local SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization" },
      { label: "Growth & Marketing", href: "/services/growth-marketing" },
      { label: "Sales & Revenue Operations", href: "/services/sales-revenue-operations" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
    benefits: [
      "Stronger presence in local and map searches for your areas",
      "Less reliance on paid portals over time",
      "Faster responses to buyer, seller and tenant enquiries",
      "An organized pipeline of long-term prospects",
    ],
    faqs: [
      {
        question: "Can you help with multiple office locations?",
        answer:
          "Yes. Local SEO for multi-location businesses involves location-specific pages, profiles and citations. We'll plan the structure during your audit.",
      },
      {
        question: "Do you work with property management companies as well as agencies?",
        answer:
          "Yes. We support estate agencies, lettings and property management companies, developers and related property services businesses.",
      },
    ],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    shortName: "Professional Services",
    icon: Briefcase,
    summary: "Turn expertise into visibility and trust, and free up fee-earner time.",
    meta: {
      title: "SEO & Lead Generation for Professional Services",
      description:
        "How OPERZAA helps accounting, legal, consulting and advisory firms build search and AI visibility, generate qualified leads and streamline operations.",
    },
    hero: {
      title: "Growth support for professional services firms",
      lead: "Clients choose advisers they trust, and trust is increasingly formed online before the first conversation. We help accountants, consultants, legal and advisory firms demonstrate expertise in search and AI answers, and turn that visibility into qualified enquiries.",
    },
    challenges: [
      {
        title: "Expertise that isn't visible online",
        description: "Deep knowledge often stays in partners' heads rather than appearing in content that search engines and AI tools can find.",
      },
      {
        title: "Referral dependence",
        description: "Many firms rely on referrals, which are valuable but hard to scale or predict.",
      },
      {
        title: "Fee-earner time spent on admin",
        description: "Qualified professionals lose billable hours to intake, scheduling, data entry and follow-up.",
      },
      {
        title: "Trust and compliance sensitivities",
        description: "Marketing must be accurate, professional and consistent with regulatory expectations in your sector.",
      },
    ],
    howWeHelp: [
      {
        title: "Expertise-led content",
        description: "Content strategy that turns your team's knowledge into useful guides and answers, reviewed by your experts before publishing.",
      },
      {
        title: "Search & AI visibility",
        description: "Technical SEO, local SEO and entity optimization so your firm is clearly associated with your specialties.",
      },
      {
        title: "Client intake support",
        description: "Enquiry qualification, appointment setting and CRM management that keep new matters moving.",
      },
      {
        title: "Workflow automation",
        description: "Automated intake forms, reminders and reporting that give fee-earners time back.",
      },
    ],
    services: [
      { label: "SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization" },
      { label: "Growth & Marketing", href: "/services/growth-marketing" },
      { label: "Sales & Revenue Operations", href: "/services/sales-revenue-operations" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
    benefits: [
      "Your expertise visible to prospective clients researching online",
      "A source of new enquiries beyond referrals",
      "More fee-earner time for client work",
      "Marketing that stays accurate and professional",
    ],
    faqs: [
      {
        question: "Who writes content about technical or regulated topics?",
        answer:
          "We research, structure and draft content, and your subject-matter experts review it for accuracy before anything is published. Your name stays on advice; we never present our team as your licensed professionals.",
      },
      {
        question: "Can you help a firm that serves both local and international clients?",
        answer:
          "Yes. We can plan a search strategy that covers local visibility for your offices alongside content for broader national or international audiences.",
      },
    ],
  },
  {
    slug: "healthcare-clinics",
    name: "Healthcare & Clinics",
    shortName: "Healthcare",
    icon: Stethoscope,
    summary: "Help patients find you, book easily and receive responsive communication.",
    meta: {
      title: "Local SEO & Patient Enquiry Support for Clinics",
      description:
        "How OPERZAA helps private clinics and healthcare practices improve local search visibility, handle patient enquiries and automate administrative work.",
    },
    hero: {
      title: "Growth support for healthcare practices and clinics",
      lead: "Patients search for treatments and practitioners close to them, and they expect clear information and an easy way to book. We help private clinics and practices become more visible locally and handle enquiries and admin more efficiently.",
    },
    challenges: [
      {
        title: "Local visibility for specific treatments",
        description: "Patients search by treatment and location, so clinics need strong local presence for each service they offer.",
      },
      {
        title: "Trust-sensitive content",
        description: "Health information must be accurate, responsible and consistent with advertising rules in your jurisdiction.",
      },
      {
        title: "Missed calls and enquiries",
        description: "Busy front desks miss calls and messages, and each missed enquiry can be a lost appointment.",
      },
      {
        title: "Administrative workload",
        description: "Reminders, follow-ups and data entry take staff time away from patient care.",
      },
    ],
    howWeHelp: [
      {
        title: "Local SEO for clinics",
        description: "Google Business Profile optimization, treatment and location pages, and accurate local listings.",
      },
      {
        title: "Responsible content",
        description: "Clear, patient-friendly service information, written for clarity and reviewed by your clinicians before publishing.",
      },
      {
        title: "Enquiry & booking support",
        description: "Email and chat handling for general enquiries, routed to your team for anything clinical.",
      },
      {
        title: "Admin automation",
        description: "Automated reminders, intake forms and follow-ups that reduce no-shows and manual work.",
      },
    ],
    services: [
      { label: "Local SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization" },
      { label: "Customer Experience & Operations", href: "/services/customer-experience-operations" },
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "Growth & Marketing", href: "/services/growth-marketing" },
    ],
    benefits: [
      "Easier discovery by patients searching locally",
      "Clear, accurate service information",
      "Fewer missed enquiries",
      "Less admin for clinical and front-desk staff",
    ],
    faqs: [
      {
        question: "Do your team give medical advice to patients?",
        answer:
          "No. Our team handles non-clinical enquiries only, such as opening hours, booking and general information. Anything clinical is routed to your qualified staff.",
      },
      {
        question: "How do you handle patient data?",
        answer:
          "Data protection requirements are agreed before any work begins. Where patient data is involved, we work inside your approved systems and follow the access and handling rules you set, in line with the regulations that apply to you.",
      },
    ],
  },
  {
    slug: "ecommerce",
    name: "E-commerce",
    shortName: "E-commerce",
    icon: ShoppingBag,
    summary: "Grow organic product visibility, convert more visitors and scale customer support.",
    meta: {
      title: "E-commerce SEO, AI Shopping Visibility & CRO",
      description:
        "How OPERZAA helps online retailers improve product visibility in search and AI shopping answers, increase conversion and scale customer support.",
    },
    hero: {
      title: "Growth support for e-commerce brands",
      lead: "Online shoppers compare products across search engines, marketplaces and, increasingly, AI assistants. We help e-commerce businesses improve product visibility, convert more of their traffic and keep customer service responsive as order volumes grow.",
    },
    challenges: [
      {
        title: "Rising advertising costs",
        description: "Many online retailers depend on paid channels where costs rise as competition grows.",
      },
      {
        title: "Technical complexity at scale",
        description: "Large catalogs create crawl, duplication and site-speed issues that limit organic visibility.",
      },
      {
        title: "Traffic that doesn't convert",
        description: "Product and checkout pages lose shoppers through unclear information, friction or slow load times.",
      },
      {
        title: "Customer service peaks",
        description: "Order queries, returns and delivery questions spike during promotions and seasonal peaks.",
      },
    ],
    howWeHelp: [
      {
        title: "Technical & category SEO",
        description: "Crawl optimization, structured product data and category content that helps search engines and AI shopping features understand your range.",
      },
      {
        title: "Conversion rate optimization",
        description: "Analysis and testing of product pages, navigation and checkout to reduce friction.",
      },
      {
        title: "Paid media management",
        description: "Google Shopping, Performance Max and Meta campaigns measured against margin, not just revenue.",
      },
      {
        title: "Customer support & automation",
        description: "Email and chat support plus automated order-status and returns workflows.",
      },
    ],
    services: [
      { label: "SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization" },
      { label: "Growth & Marketing", href: "/services/growth-marketing" },
      { label: "Customer Experience & Operations", href: "/services/customer-experience-operations" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
    benefits: [
      "A stronger organic channel alongside paid media",
      "Better visibility for product and category searches",
      "Higher conversion from existing traffic",
      "Responsive customer service through peak periods",
    ],
    faqs: [
      {
        question: "Which e-commerce platforms do you work with?",
        answer:
          "We work with widely used platforms such as Shopify, WooCommerce and others. Some technical changes depend on your platform and theme, which we assess during the audit.",
      },
      {
        question: "Can you help with product feeds and structured data?",
        answer:
          "Yes. Accurate product structured data and feeds help search engines and shopping features understand your catalog. We review and improve them as part of technical SEO.",
      },
    ],
  },
  {
    slug: "hospitality-local-businesses",
    name: "Hospitality & Local Businesses",
    shortName: "Hospitality & Local",
    icon: Store,
    summary: "Be the business people find and choose when they search nearby.",
    meta: {
      title: "Local SEO & Reputation for Hospitality Businesses",
      description:
        "How OPERZAA helps restaurants, hotels and local services improve map and local visibility, appear accurately in AI answers and handle enquiries.",
    },
    hero: {
      title: "Growth support for hospitality and local businesses",
      lead: "When people search for somewhere to eat, stay or get a service nearby, they decide quickly. We help hospitality and local service businesses show up accurately in maps, local search and AI recommendations, and make it easy for customers to book or get in touch.",
    },
    challenges: [
      {
        title: "Map and \"near me\" competition",
        description: "Customers often choose from the first few local results, so map visibility has a direct effect on footfall and bookings.",
      },
      {
        title: "Inconsistent business information",
        description: "Outdated hours, menus or contact details across directories confuse customers and search engines alike.",
      },
      {
        title: "Reviews and reputation",
        description: "Reviews influence both customer choice and local visibility, but responding consistently takes time.",
      },
      {
        title: "Limited time for marketing",
        description: "Owners and managers are busy running the business, leaving little time for online marketing.",
      },
    ],
    howWeHelp: [
      {
        title: "Local SEO & listings",
        description: "Google Business Profile optimization and consistent listings across the directories that matter in your area.",
      },
      {
        title: "AI recommendation readiness",
        description: "Accurate, structured information so AI assistants can describe your business, location and offering correctly.",
      },
      {
        title: "Review response support",
        description: "A consistent, professional process for responding to customer reviews.",
      },
      {
        title: "Enquiry handling",
        description: "Email and chat support for booking requests and common questions.",
      },
    ],
    services: [
      { label: "Local SEO & AI Search Optimization", href: "/services/seo-ai-search-optimization" },
      { label: "Growth & Marketing", href: "/services/growth-marketing" },
      { label: "Customer Experience & Operations", href: "/services/customer-experience-operations" },
      { label: "AI & Automation", href: "/services/ai-automation" },
    ],
    benefits: [
      "Better visibility in map and local searches",
      "Accurate information everywhere customers look",
      "A consistent approach to reviews",
      "More time to focus on running the business",
    ],
    faqs: [
      {
        question: "Is the Foundation package suitable for a single-location business?",
        answer:
          "Often, yes. The Foundation package covers local SEO fundamentals and is designed for smaller businesses establishing their online presence. We'll confirm the right fit after reviewing your situation.",
      },
      {
        question: "Do you write fake reviews or incentivise reviews?",
        answer:
          "Never. Fake or incentivised reviews breach platform policies and consumer protection law in many markets. We help you build a genuine, compliant process for requesting and responding to reviews.",
      },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
