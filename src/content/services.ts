import {
  BarChart3,
  CalendarCheck,
  ClipboardList,
  Cpu,
  Database,
  Filter,
  Gauge,
  GitBranch,
  Headphones,
  HeartHandshake,
  Inbox,
  KeyRound,
  Layers,
  LifeBuoy,
  LineChart,
  MapPin,
  Megaphone,
  MessageSquare,
  MessagesSquare,
  MousePointerClick,
  Newspaper,
  PenLine,
  Radar,
  RefreshCw,
  Repeat,
  Rocket,
  Search,
  Settings2,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import type { Division } from "./types";

export const SEO_PAGE_HREF = "/services/seo-ai-search-optimization";

export const divisions: Division[] = [
  /* ───────────────────────── 01 GROWTH & MARKETING ───────────────────────── */
  {
    drives: ["visibility", "growth"],
    slug: "growth-marketing",
    href: "/services/growth-marketing",
    number: "01",
    name: "Growth & Marketing",
    icon: TrendingUp,
    tagline: "Build visibility and demand across search, AI answers and digital channels.",
    summary:
      "SEO, AI Search Optimization, paid media and conversion work, planned as one system so every channel supports the same commercial goal.",
    meta: {
      title: "Growth & Marketing — SEO, AI Search, Ads & CRO",
      description:
        "OPERZAA's Growth & Marketing division combines SEO, AI search optimization, paid media, content and CRO to attract qualified customers.",
    },
    hero: {
      title: "Visibility that turns into qualified enquiries",
      lead: "We help businesses become easier to find on Google, easier to recommend in AI-generated answers, and easier to choose once a buyer lands on their website.",
    },
    intro: {
      heading: "One growth plan, not a collection of disconnected channels",
      body: [
        "Most businesses don't have a traffic problem or a conversion problem in isolation. They have a system problem: search, content, advertising and the website are managed separately, so no one can say which activity is producing revenue.",
        "Our Growth & Marketing division starts with search, because that is where buyers with real intent look for answers. We build strong organic foundations through SEO and AI Search Optimization, then add paid media and conversion work where it accelerates results, all measured against the same business objectives.",
      ],
    },
    services: [
      {
        name: "Search Engine Optimization (SEO)",
        description:
          "Improve how your website ranks for the searches your buyers actually make, through technical, content and authority work.",
        icon: Search,
        href: SEO_PAGE_HREF,
      },
      {
        name: "AI Search Optimization (GEO / AEO)",
        description:
          "Make your business easier for AI assistants such as ChatGPT, Perplexity and Google's AI features to understand, trust and reference.",
        icon: Sparkles,
        href: SEO_PAGE_HREF,
      },
      {
        name: "Content Strategy",
        description:
          "Plan and produce content that answers real buyer questions and supports both search visibility and sales conversations.",
        icon: PenLine,
      },
      {
        name: "Social Media Marketing",
        description:
          "Plan and publish social content that keeps your brand visible and credible with the audiences that influence buying decisions.",
        icon: Share2,
      },
      {
        name: "Conversion Rate Optimization",
        description:
          "Test and improve landing pages, forms and calls to action so more of the traffic you already have becomes enquiries.",
        icon: MousePointerClick,
      },
      {
        name: "Google Ads",
        description:
          "Search and Performance Max campaigns built around qualified leads rather than clicks, with transparent cost tracking.",
        icon: Target,
      },
      {
        name: "Meta Ads",
        description:
          "Facebook and Instagram campaigns for awareness, retargeting and lead generation, measured against business outcomes.",
        icon: Megaphone,
      },
      {
        name: "Website Optimization",
        description:
          "Improve page structure, messaging, speed and usability so visitors understand your offer quickly and know what to do next.",
        icon: Gauge,
      },
      {
        name: "Digital PR & Authority Building",
        description:
          "Earn relevant mentions and links from reputable publications that build your brand's credibility with people and algorithms.",
        icon: Newspaper,
      },
      {
        name: "Technical SEO",
        description:
          "Resolve crawl, indexing, speed, mobile and structured data issues that stop search engines reading your site properly.",
        icon: Wrench,
      },
      {
        name: "Local SEO",
        description:
          "Strengthen your Google Business Profile, local citations and location pages so nearby customers can find and choose you.",
        icon: MapPin,
      },
      {
        name: "Keyword Research",
        description:
          "Identify the terms and questions that signal buying intent in your market, prioritized by commercial value and difficulty.",
        icon: KeyRound,
      },
    ],
    outcomes: [
      {
        title: "Stronger organic visibility",
        description: "Better coverage of the searches that matter to your pipeline, built on a technically sound website.",
      },
      {
        title: "Presence in AI-generated answers",
        description: "Clearer signals that help AI search platforms understand what you do and when you are relevant.",
      },
      {
        title: "More enquiries from existing traffic",
        description: "Pages and journeys designed to convert, so growth doesn't depend on buying more clicks.",
      },
      {
        title: "Clear attribution",
        description: "Reporting that connects activity to leads and revenue, so budget decisions are based on evidence.",
      },
    ],
    approach: [
      { title: "Audit", description: "We review your website, search presence, competitors and current marketing data." },
      { title: "Prioritize", description: "We agree the opportunities with the highest commercial value and a realistic sequence." },
      { title: "Execute", description: "We implement technical fixes, content, campaigns and conversion improvements." },
      { title: "Measure & refine", description: "Monthly reporting shows what moved, what didn't, and what we'll change next." },
    ],
    idealFor: [
      "Businesses that rely on being found by buyers actively searching for a solution",
      "Companies spending on ads without a strong organic foundation",
      "Teams that need one accountable partner across search, content and paid media",
      "Businesses entering or expanding in the UK, US, Canadian or Australian markets",
    ],
    relatedIndustries: ["saas-technology", "professional-services", "real-estate-property", "ecommerce"],
    faqs: [
      {
        question: "Do you guarantee first-page rankings?",
        answer:
          "No. No one can legitimately guarantee rankings or AI citations, because search engines and AI platforms control their own results. We commit to doing the right work well, explaining what we are doing and why, and reporting honestly on progress.",
      },
      {
        question: "Should we start with SEO or paid ads?",
        answer:
          "It depends on your timeline and market. Paid ads can generate demand quickly, while SEO and AI Search Optimization build visibility that compounds over time. Many businesses benefit from both; we'll recommend a balance after reviewing your situation.",
      },
      {
        question: "Is advertising spend included in your fees?",
        answer:
          "No. Advertising spend is paid directly to the platforms (such as Google or Meta) and is always separate from our management fees.",
      },
    ],
    cta: {
      title: "See where your visibility stands today",
      body: "Request a free visibility assessment and we'll review your technical health, search presence and AI search visibility.",
    },
    enquiryKey: "growth-marketing",
  },

  /* ───────────────────────── 02 SALES & REVENUE OPERATIONS ───────────────────────── */
  {
    drives: ["growth"],
    slug: "sales-revenue-operations",
    href: "/services/sales-revenue-operations",
    number: "02",
    name: "Sales & Revenue Operations",
    icon: LineChart,
    tagline: "Turn interest into pipeline, and pipeline into revenue.",
    summary:
      "Lead generation, SDR support, appointment setting and CRM management for businesses that need more consistent follow-up and a clearer pipeline.",
    meta: {
      title: "Sales & Revenue Operations — Lead Gen, SDR & CRM",
      description:
        "OPERZAA supports B2B lead generation, SDR outsourcing, appointment setting, CRM management and revenue operations to turn opportunities into revenue.",
    },
    hero: {
      title: "A sales engine that follows through",
      lead: "Marketing can create opportunities, but revenue depends on what happens next. We help businesses build the prospecting, follow-up and pipeline discipline that turns interest into booked meetings and closed deals.",
    },
    intro: {
      heading: "When opportunities go missing between marketing and sales",
      body: [
        "Leads arrive but aren't followed up fast enough. Prospecting happens in bursts when someone has time. The CRM is out of date, so forecasts are guesswork. These are operational problems, and they quietly cap growth for many otherwise healthy businesses.",
        "Our Sales & Revenue Operations division gives you the people, process and systems to handle the work consistently, whether you need dedicated SDR capacity, cleaner CRM data or a better-defined sales process.",
      ],
    },
    services: [
      {
        name: "B2B Lead Generation",
        description: "Research and build targeted prospect lists around your ideal customer profile, with verified contact data.",
        icon: Filter,
      },
      {
        name: "SDR Outsourcing",
        description: "Dedicated sales development support for outbound prospecting and inbound lead follow-up, aligned to your playbook.",
        icon: Users,
      },
      {
        name: "Appointment Setting",
        description: "Qualify prospects and book meetings directly into your sales team's calendars.",
        icon: CalendarCheck,
      },
      {
        name: "Sales Development",
        description: "Multi-channel outreach sequences across email, phone and LinkedIn, written for your market and audience.",
        icon: MessagesSquare,
      },
      {
        name: "CRM Management",
        description: "Keep your CRM accurate and useful: data hygiene, deduplication, field structure, pipeline stages and user adoption.",
        icon: Database,
      },
      {
        name: "Sales Pipeline Management",
        description: "Track deal progress, flag stalled opportunities and keep follow-ups on schedule so nothing slips through.",
        icon: GitBranch,
      },
      {
        name: "Revenue Operations",
        description: "Align marketing, sales and customer data so the whole revenue process can be measured and improved.",
        icon: BarChart3,
      },
      {
        name: "Sales Process Optimization",
        description: "Map your current sales process, identify where deals stall, and introduce clearer stages, scripts and handoffs.",
        icon: Settings2,
      },
    ],
    outcomes: [
      { title: "Consistent prospecting", description: "Outbound activity that happens every week, not only when the team has spare time." },
      { title: "Faster lead response", description: "Inbound enquiries followed up promptly while buying intent is still high." },
      { title: "A reliable pipeline", description: "CRM data your leadership can actually use for forecasting and decisions." },
      { title: "More selling time", description: "Your closers spend their time in sales conversations rather than on admin and research." },
    ],
    approach: [
      { title: "Understand", description: "We learn your ideal customer, offer, sales cycle and current tools." },
      { title: "Design", description: "We define targeting, messaging, qualification criteria and handoff rules with you." },
      { title: "Operate", description: "Our team runs the agreed activity inside your systems, following your playbook." },
      { title: "Report & improve", description: "Regular reviews of activity, conversion between stages and pipeline quality." },
    ],
    idealFor: [
      "B2B companies with a proven offer that need more qualified meetings",
      "Founders who are still doing all prospecting and follow-up themselves",
      "Sales teams held back by an unreliable or under-used CRM",
      "Businesses expanding into new international markets",
    ],
    relatedIndustries: ["saas-technology", "professional-services", "real-estate-property"],
    faqs: [
      {
        question: "Do you work inside our CRM and tools?",
        answer:
          "Yes. We prefer to work inside your existing CRM and communication tools so data stays with you and your team has full visibility.",
      },
      {
        question: "Can you represent our brand in outreach?",
        answer:
          "Yes. Messaging, tone and qualification criteria are agreed with you before any outreach begins, and we follow applicable regulations such as UK GDPR, PECR and CAN-SPAM for the markets we contact.",
      },
      {
        question: "Is this a fixed package?",
        answer:
          "No. Sales and revenue operations engagements are scoped around your goals, volume and sales cycle. We'll recommend a structure after a discovery call.",
      },
    ],
    cta: {
      title: "Build a pipeline you can rely on",
      body: "Tell us about your sales process and where opportunities are being lost. We'll suggest a practical place to start.",
    },
    enquiryKey: "sales-revenue-operations",
  },

  /* ───────────────────────── 03 CUSTOMER EXPERIENCE & OPERATIONS ───────────────────────── */
  {
    drives: ["operations"],
    slug: "customer-experience-operations",
    href: "/services/customer-experience-operations",
    number: "03",
    name: "Customer Experience & Operations",
    icon: HeartHandshake,
    tagline: "Responsive support and dependable operations that keep customers and teams moving.",
    summary:
      "Customer support, onboarding, customer success and back-office operations that improve retention and free your team to focus on growth.",
    meta: {
      title: "Customer Experience & Operations Outsourcing",
      description:
        "OPERZAA provides customer support outsourcing, email and live chat support, onboarding, customer success and back-office operations for growing businesses.",
    },
    hero: {
      title: "Customer experience that protects the revenue you've won",
      lead: "Growth means more customers to support, onboard and retain. We help businesses deliver responsive, consistent service and dependable back-office operations without overloading their core team.",
    },
    intro: {
      heading: "Growth creates operational pressure",
      body: [
        "As a business grows, response times stretch, onboarding becomes inconsistent and routine operational tasks start consuming the people who should be improving the product or winning new clients.",
        "Our Customer Experience & Operations division provides trained support and operations capacity that follows your processes, tone of voice and quality standards, so customers get a better experience and your team gets its time back.",
      ],
    },
    services: [
      {
        name: "Customer Support Outsourcing",
        description: "Trained support capacity that follows your processes, tone of voice and service standards.",
        icon: Headphones,
      },
      {
        name: "Email Support",
        description: "Accurate, well-written email responses handled within agreed service levels.",
        icon: Inbox,
      },
      {
        name: "Live Chat Support",
        description: "Real-time chat support during the hours that matter to your customers' time zones.",
        icon: MessageSquare,
      },
      {
        name: "Customer Onboarding",
        description: "Structured onboarding that helps new customers get set up correctly and see value sooner.",
        icon: Rocket,
      },
      {
        name: "Customer Success",
        description: "Proactive check-ins, health monitoring and account support that strengthen long-term relationships.",
        icon: UserCheck,
      },
      {
        name: "Customer Retention",
        description: "Identify at-risk accounts early and run retention and win-back processes before customers leave.",
        icon: Repeat,
      },
      {
        name: "Back-Office Support",
        description: "Data entry, order processing, documentation, research and administrative work handled reliably.",
        icon: ClipboardList,
      },
      {
        name: "Business Process Outsourcing",
        description: "Documented, repeatable operational processes run by our team with clear quality controls.",
        icon: Layers,
      },
    ],
    outcomes: [
      { title: "Faster response times", description: "Customers get answers sooner, across the channels and hours they use." },
      { title: "Consistent service quality", description: "Documented processes and quality checks rather than ad-hoc responses." },
      { title: "Better retention", description: "Proactive onboarding and success work that reduces avoidable churn." },
      { title: "A more focused core team", description: "Routine work handled reliably so your people can focus on higher-value tasks." },
    ],
    approach: [
      { title: "Map", description: "We document your current processes, tools, volumes and service expectations." },
      { title: "Train", description: "Our team is trained on your product, policies and tone of voice before going live." },
      { title: "Run", description: "We operate within agreed service levels, with clear escalation paths to your team." },
      { title: "Review", description: "Regular quality reviews, customer feedback analysis and process improvements." },
    ],
    idealFor: [
      "Businesses whose support volume has outgrown the founding team",
      "SaaS and e-commerce companies that need coverage across time zones",
      "Teams losing customers through slow or inconsistent onboarding",
      "Companies that want reliable back-office capacity without hiring locally",
    ],
    relatedIndustries: ["saas-technology", "ecommerce", "healthcare-clinics", "hospitality-local-businesses"],
    faqs: [
      {
        question: "Which time zones can you cover?",
        answer:
          "We serve clients in the UK, US, Canada and Australia. Coverage hours are agreed during scoping based on your customers' needs.",
      },
      {
        question: "How do you handle sensitive customer data?",
        answer:
          "Access is limited to what the work requires, and we work inside your systems wherever possible. Data handling requirements, including any regulatory obligations in your sector, are agreed in writing before work starts.",
      },
      {
        question: "Can we start with a small scope?",
        answer:
          "Yes. Many engagements start with one channel or process, such as email support or onboarding, and expand once quality and fit are proven.",
      },
    ],
    cta: {
      title: "Give your customers a better experience",
      body: "Tell us where service or operations are under pressure, and we'll show you how we would approach it.",
    },
    enquiryKey: "customer-experience-operations",
  },

  /* ───────────────────────── 04 AI & AUTOMATION ───────────────────────── */
  {
    drives: ["operations", "growth"],
    slug: "ai-automation",
    href: "/services/ai-automation",
    number: "04",
    name: "AI & Automation",
    icon: Cpu,
    tagline: "Practical automation that removes repetitive work and speeds up response times.",
    summary:
      "AI-powered workflows, CRM automation and reporting automation focused on measurable operational gains, not technology for its own sake.",
    meta: {
      title: "AI & Automation — Workflow & Support Automation",
      description:
        "OPERZAA designs practical AI and automation: lead qualification, customer support automation, CRM automation, reporting and business process automation.",
    },
    hero: {
      title: "AI and automation, applied where it pays off",
      lead: "We identify the repetitive, time-consuming work in your marketing, sales and operations, then automate it with reliable workflows and carefully applied AI, keeping people in control where judgement matters.",
    },
    intro: {
      heading: "Start with the problem, not the tool",
      body: [
        "Many AI projects fail because they start with technology and look for a use case afterwards. We work the other way round: we find the processes that cost your team the most time or slow down your customers, and then decide whether simple automation, AI, or a combination is the right answer.",
        "The result is a set of practical workflows that save time, reduce errors and improve response times, with clear documentation so your team understands exactly how they work.",
      ],
    },
    services: [
      {
        name: "AI-Powered Workflows",
        description: "Workflows that use AI to classify, summarize, draft or route information, with human review where it matters.",
        icon: Workflow,
      },
      {
        name: "Customer Support Automation",
        description: "Automated triage, suggested replies and self-service answers that reduce response times without losing the human touch.",
        icon: LifeBuoy,
      },
      {
        name: "Lead Qualification Automation",
        description: "Score, enrich and route new leads automatically so sales follows up with the right prospects first.",
        icon: Filter,
      },
      {
        name: "CRM Automation",
        description: "Automate data entry, task creation, follow-up reminders and pipeline updates inside your CRM.",
        icon: RefreshCw,
      },
      {
        name: "Business Process Automation",
        description: "Connect your tools and remove manual handoffs between teams, forms, spreadsheets and systems.",
        icon: Settings2,
      },
      {
        name: "Reporting Automation",
        description: "Scheduled dashboards and reports that pull data together automatically, so decisions aren't delayed.",
        icon: BarChart3,
      },
      {
        name: "AI-Powered Operational Optimization",
        description: "Analyze operational data to identify bottlenecks and opportunities to improve speed, cost and quality.",
        icon: Radar,
      },
    ],
    outcomes: [
      { title: "Hours returned to your team", description: "Repetitive tasks handled automatically, so people focus on work that needs judgement." },
      { title: "Faster responses", description: "Leads and customer requests are routed and acknowledged without waiting in an inbox." },
      { title: "Fewer manual errors", description: "Data moves between systems consistently instead of being copied by hand." },
      { title: "Better information, sooner", description: "Automated reporting gives leaders an up-to-date view without manual compilation." },
    ],
    approach: [
      { title: "Discover", description: "We map your workflows and quantify where time and errors are concentrated." },
      { title: "Prioritize", description: "We shortlist automation opportunities by impact, effort and risk." },
      { title: "Build & test", description: "We build workflows in your tools, test them with real scenarios and document them." },
      { title: "Monitor", description: "We monitor performance, handle exceptions and refine the workflows as your business changes." },
    ],
    idealFor: [
      "Teams spending hours each week on copy-and-paste admin",
      "Businesses with slow lead response or support response times",
      "Companies with data spread across disconnected tools",
      "Leaders who want to adopt AI responsibly and measurably",
    ],
    relatedIndustries: ["saas-technology", "real-estate-property", "healthcare-clinics", "ecommerce"],
    faqs: [
      {
        question: "Which tools do you work with?",
        answer:
          "We work with widely used CRMs, help desks, automation platforms and AI services. Tool choice is driven by your existing stack, budget and data requirements, and we'll recommend options during scoping.",
      },
      {
        question: "Will AI replace our team?",
        answer:
          "That isn't our goal. We automate repetitive tasks and use AI to assist people, keeping humans in control of decisions, customer relationships and quality.",
      },
      {
        question: "How do you handle data privacy with AI tools?",
        answer:
          "We assess what data a workflow needs, avoid sending sensitive data to AI services unless it is appropriate and agreed, and document how each workflow handles information.",
      },
    ],
    cta: {
      title: "Find your best automation opportunities",
      body: "Book a discovery call and we'll talk through the processes that take the most time in your business.",
    },
    enquiryKey: "ai-automation",
  },
];

export const getDivision = (slug: string) => divisions.find((d) => d.slug === slug);

/** Options used by the contact form's "Services required" field. */
export const serviceOptions = [
  { value: "seo-ai-search", label: "SEO & AI Search Optimization" },
  { value: "growth-marketing", label: "Paid media, social & CRO" },
  { value: "sales-revenue-operations", label: "Sales & Revenue Operations" },
  { value: "customer-experience-operations", label: "Customer Experience & Operations" },
  { value: "ai-automation", label: "AI & Automation" },
  { value: "not-sure", label: "Not sure yet — I'd like advice" },
] as const;

export type ServiceOptionValue = (typeof serviceOptions)[number]["value"];
