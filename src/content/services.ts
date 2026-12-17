import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Headset,
  LineChart,
  Search,
  Target,
  Workflow,
  Sparkles,
  Wrench,
  MapPin,
  KeyRound,
  FileText,
  Gauge,
  Newspaper,
  Share2,
  MousePointerClick,
  Megaphone,
  Users,
  CalendarCheck,
  Database,
  GitBranch,
  BarChart3,
  Mail,
  MessagesSquare,
  Rocket,
  HeartHandshake,
  Repeat,
  ClipboardList,
  Building2,
  Filter,
  RefreshCcw,
  FileBarChart,
  Cog,
} from "lucide-react";

export type ServiceItem = { name: string; description: string; icon: LucideIcon };
export type Faq = { q: string; a: string };

export type Division = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  icon: LucideIcon;
  /** One line used on cards. */
  summary: string;
  /** Used in hero + meta. */
  headline: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  status?: string;
  problems: string[];
  services: ServiceItem[];
  outcomes: { title: string; body: string }[];
  approach: { title: string; body: string }[];
  fit: string[];
  faqs: Faq[];
};

export const divisions: Division[] = [
  {
    slug: "growth-marketing",
    number: "01",
    name: "Growth & Marketing",
    shortName: "Growth & Marketing",
    icon: LineChart,
    summary:
      "SEO, AI Search Optimization, paid media and conversion work that turns search demand into qualified enquiries.",
    headline: "Be the business buyers find, trust and contact first.",
    intro:
      "Most buying journeys now start with a search, whether that is Google, Maps, or an AI assistant such as ChatGPT or Perplexity. Our Growth & Marketing division makes sure your business shows up in those moments, explains itself clearly, and gives the right visitors a reason to get in touch.",
    metaTitle: "Growth & Marketing Services: SEO, AI Search, Paid Media",
    metaDescription:
      "SEO, AI Search Optimization (GEO/AEO), technical and local SEO, content, digital PR, Google Ads, Meta Ads and CRO from OPERZAA, built around qualified leads.",
    status: "Primary focus",
    problems: [
      "Your website gets traffic, but very few visitors become enquiries.",
      "Competitors appear above you in Google and in AI-generated answers.",
      "You publish content, but cannot tell whether it brings in customers.",
      "Paid ads spend steadily without a clear cost per qualified lead.",
    ],
    services: [
      { name: "Search Engine Optimization", description: "A structured SEO programme covering technical health, on-page relevance, content and authority, prioritised by commercial impact.", icon: Search },
      { name: "AI Search Optimization (GEO/AEO)", description: "Making your brand easier for AI assistants and answer engines to understand, trust and reference when buyers ask questions.", icon: Sparkles },
      { name: "Technical SEO", description: "Crawlability, indexation, site speed, Core Web Vitals, structured data and site architecture fixed at the root.", icon: Wrench },
      { name: "Local SEO", description: "Google Business Profile, local landing pages, citations and reviews strategy for businesses that win customers by location.", icon: MapPin },
      { name: "Keyword research", description: "Mapping the searches and questions your buyers actually use, grouped by intent and tied to the pages that should rank.", icon: KeyRound },
      { name: "Content strategy", description: "A content plan built around buyer questions, topical authority and conversion, not volume for its own sake.", icon: FileText },
      { name: "Website optimization", description: "Page structure, messaging, internal linking and performance improvements that help search engines and people alike.", icon: Gauge },
      { name: "Digital PR & authority building", description: "Earning genuine mentions and links from relevant publications, partners and industry sources.", icon: Newspaper },
      { name: "Social media marketing", description: "Channel strategy and consistent publishing that supports brand recognition and demand, especially on LinkedIn for B2B.", icon: Share2 },
      { name: "Google Ads", description: "Search and Performance Max campaigns structured around qualified leads, with clean conversion tracking.", icon: MousePointerClick },
      { name: "Meta Ads", description: "Facebook and Instagram campaigns for awareness, retargeting and lead generation, tested methodically.", icon: Megaphone },
      { name: "Conversion rate optimization", description: "Analysing how visitors behave and testing changes to forms, offers and pages so more of them get in touch.", icon: Target },
    ],
    outcomes: [
      { title: "More qualified visibility", body: "Appear for the searches and questions that signal buying intent, not just broad traffic." },
      { title: "Clearer attribution", body: "Know which channels, pages and keywords produce enquiries, with tracking you can rely on." },
      { title: "Compounding assets", body: "Content, authority and technical foundations that keep working after the campaign month ends." },
    ],
    approach: [
      { title: "Audit and baseline", body: "We review your site, search visibility, AI search presence, analytics and competitors to establish where you stand." },
      { title: "Prioritised roadmap", body: "We agree a plan ordered by likely commercial impact and effort, so the first months focus on what matters most." },
      { title: "Implementation", body: "Our team does the work: technical fixes, content, optimisation, campaigns and outreach." },
      { title: "Measure and refine", body: "Monthly reporting on rankings, AI visibility, traffic quality and leads, with the plan adjusted to what the data shows." },
    ],
    fit: [
      "SMBs that rely on Google and local search to win customers",
      "SaaS and technology companies building organic demand",
      "Professional service firms competing on trust and expertise",
      "Established companies whose digital presence has fallen behind",
    ],
    faqs: [
      { q: "Do you guarantee first-page rankings?", a: "No. Nobody controls Google's or an AI platform's results, and anyone who guarantees rankings is either taking shortcuts that put your site at risk or measuring something meaningless. We commit to the work, the methodology and transparent reporting." },
      { q: "Do you manage ad spend as well as SEO?", a: "Yes, we can manage Google Ads and Meta Ads alongside SEO. Advertising spend is paid directly to the platforms and is separate from our management fee." },
      { q: "Can you work with our existing website platform?", a: "In most cases, yes. We regularly work with WordPress, Webflow, Shopify, Wix, Squarespace and custom-built sites. If a platform limits what is possible, we will tell you early." },
    ],
  },
  {
    slug: "sales-revenue-operations",
    number: "02",
    name: "Sales & Revenue Operations",
    shortName: "Sales & RevOps",
    icon: Target,
    summary:
      "Lead generation, SDR support, appointment setting and CRM operations that turn interest into booked meetings and revenue.",
    headline: "Turn more of your opportunities into revenue.",
    intro:
      "Visibility creates opportunities. Revenue depends on what happens next. Our Sales & Revenue Operations division supports businesses that need more consistent outbound activity, faster follow-up and a pipeline they can trust.",
    metaTitle: "Sales & Revenue Operations: Lead Generation, SDR, CRM",
    metaDescription:
      "B2B lead generation, SDR outsourcing, appointment setting, CRM and pipeline management, and revenue operations from OPERZAA for growing businesses.",
    problems: [
      "Leads arrive but follow-up is slow or inconsistent.",
      "Your pipeline lives in spreadsheets, inboxes and people's heads.",
      "Outbound prospecting stops whenever the team gets busy.",
      "You cannot see where deals stall or why they are lost.",
    ],
    services: [
      { name: "B2B lead generation", description: "Building targeted prospect lists around your ideal customer profile and reaching them with relevant, personalised outreach.", icon: Users },
      { name: "SDR outsourcing", description: "Trained sales development representatives who work as an extension of your team, using your messaging and tools.", icon: Headset },
      { name: "Appointment setting", description: "Qualifying prospects and booking meetings directly into your calendar, so your closers spend time on real conversations.", icon: CalendarCheck },
      { name: "Sales development", description: "Designing sequences, scripts and qualification criteria that improve the quality of opportunities, not just the count.", icon: Rocket },
      { name: "CRM management", description: "Clean data, sensible pipeline stages, consistent records and dashboards in HubSpot, Salesforce, Pipedrive or Zoho.", icon: Database },
      { name: "Sales pipeline management", description: "Keeping deals moving with clear next steps, follow-up discipline and visibility on what is likely to close.", icon: GitBranch },
      { name: "Revenue operations", description: "Aligning marketing, sales and customer data so the whole revenue process is measured and managed as one system.", icon: BarChart3 },
      { name: "Sales process optimization", description: "Mapping your current process, finding where opportunities leak and fixing the handoffs.", icon: Filter },
    ],
    outcomes: [
      { title: "Faster response", body: "Enquiries and prospects followed up quickly and consistently." },
      { title: "A pipeline you can trust", body: "Accurate CRM data and stages that reflect what is really happening." },
      { title: "Predictable activity", body: "Outbound work that continues every week, not only when the team has spare time." },
    ],
    approach: [
      { title: "Discovery", body: "We learn your offer, ideal customer, sales cycle and current tools." },
      { title: "Design", body: "We define targeting, messaging, qualification criteria and the CRM process." },
      { title: "Launch", body: "Outreach, follow-up and pipeline management begin inside your systems." },
      { title: "Review", body: "Weekly and monthly reviews of activity, conversion and pipeline quality." },
    ],
    fit: [
      "B2B companies with a proven offer that need more sales conversations",
      "Founders still doing most of the selling themselves",
      "Teams whose CRM has become unreliable",
      "Businesses adding a new market such as the UK or US",
    ],
    faqs: [
      { q: "Do your SDRs work in our CRM?", a: "Yes. We prefer to work inside your existing CRM and email tools so that data, history and ownership stay with you." },
      { q: "Which markets can you prospect into?", a: "We focus on the United Kingdom, United States, Canada and Australia, with outreach aligned to those business hours. We follow the outreach and data-protection rules that apply in each market." },
      { q: "How are engagements priced?", a: "Sales and revenue operations engagements are scoped individually, based on volume, coverage and complexity. Book a discovery call and we will put together a proposal." },
    ],
  },
  {
    slug: "customer-experience-operations",
    number: "03",
    name: "Customer Experience & Operations",
    shortName: "CX & Operations",
    icon: HeartHandshake,
    summary:
      "Customer support, onboarding, success and back-office operations that keep customers happy and your team focused.",
    headline: "Deliver a better customer experience without overloading your team.",
    intro:
      "Winning a customer is expensive. Keeping one well served is how growth compounds. Our Customer Experience & Operations division handles support, onboarding, success and back-office work with documented processes and clear quality standards.",
    metaTitle: "Customer Experience & Operations Outsourcing",
    metaDescription:
      "Customer support outsourcing, email and live chat support, onboarding, customer success, retention and back-office BPO from OPERZAA.",
    problems: [
      "Support response times slip as the customer base grows.",
      "New customers take too long to get value from your product or service.",
      "Renewals and repeat purchases depend on goodwill rather than process.",
      "Skilled staff spend hours on repetitive administrative tasks.",
    ],
    services: [
      { name: "Customer support outsourcing", description: "A trained support team handling customer queries in your voice, to agreed response times and quality standards.", icon: Headset },
      { name: "Email support", description: "Clear, accurate and timely email responses managed in your helpdesk.", icon: Mail },
      { name: "Live chat support", description: "Real-time chat coverage during the hours your customers need it.", icon: MessagesSquare },
      { name: "Customer onboarding", description: "Structured onboarding that helps new customers set up, adopt and see value sooner.", icon: Rocket },
      { name: "Customer success", description: "Proactive check-ins, health monitoring and account support that reduce churn risk.", icon: HeartHandshake },
      { name: "Customer retention", description: "Renewal, win-back and feedback programmes designed around why customers stay or leave.", icon: Repeat },
      { name: "Back-office support", description: "Data entry, order processing, scheduling, document handling and other operational tasks.", icon: ClipboardList },
      { name: "Business process outsourcing", description: "Taking ownership of defined business processes with documentation, QA and reporting.", icon: Building2 },
    ],
    outcomes: [
      { title: "Consistent service", body: "Documented processes and QA mean customers get the same standard every time." },
      { title: "Coverage that flexes", body: "Support and operations capacity that adjusts as volume changes." },
      { title: "Time back for your team", body: "Your specialists focus on the work only they can do." },
    ],
    approach: [
      { title: "Process mapping", body: "We document how work is done today and agree standards, tone and response targets." },
      { title: "Knowledge transfer", body: "We build playbooks and train the team on your product, policies and tools." },
      { title: "Go live", body: "We start with a defined scope and expand as quality is proven." },
      { title: "Quality and reporting", body: "Regular QA reviews and reporting on volume, response times and customer feedback." },
    ],
    fit: [
      "SaaS companies scaling support and onboarding",
      "E-commerce brands with seasonal peaks",
      "Service businesses with growing administrative workloads",
      "Companies extending support into UK, US or Australian hours",
    ],
    faqs: [
      { q: "Which helpdesk tools do you use?", a: "We work in the tools you already use, such as Zendesk, Freshdesk, Intercom, HubSpot Service Hub, Gorgias or Help Scout." },
      { q: "How do you maintain quality?", a: "Every engagement has documented processes, response standards and regular QA reviews of real conversations, with findings shared in reporting." },
      { q: "Can you combine human support with automation?", a: "Yes. Our AI & Automation division can add triage, suggested replies or self-service where it genuinely improves the experience, with people handling the conversations that need judgement." },
    ],
  },
  {
    slug: "ai-automation",
    number: "04",
    name: "AI & Automation",
    shortName: "AI & Automation",
    icon: Bot,
    summary:
      "Practical AI workflows and automation that remove repetitive work from support, sales, reporting and operations.",
    headline: "Automation that removes real work, not just adds new tools.",
    intro:
      "AI is useful when it solves a specific, measurable problem. Our AI & Automation division starts with your processes, identifies where time and money are lost, and builds automations that your team will actually use.",
    metaTitle: "AI & Business Automation Services",
    metaDescription:
      "AI-powered workflows, customer support automation, lead qualification, CRM automation, reporting automation and process automation from OPERZAA.",
    problems: [
      "Staff copy information between systems by hand every day.",
      "Leads wait hours for a response or are never qualified.",
      "Reports take days to assemble and are out of date when they arrive.",
      "You have tried AI tools but they never became part of how work is done.",
    ],
    services: [
      { name: "AI-powered workflows", description: "Workflows that use AI to classify, summarise, draft or route information, with people reviewing where it matters.", icon: Workflow },
      { name: "Customer support automation", description: "Ticket triage, tagging, suggested replies and self-service answers grounded in your own knowledge base.", icon: Headset },
      { name: "Lead qualification automation", description: "Enriching, scoring and routing new leads instantly so sales follows up on the right ones first.", icon: Filter },
      { name: "CRM automation", description: "Automatic record updates, task creation, reminders and data hygiene inside your CRM.", icon: RefreshCcw },
      { name: "Business process automation", description: "Connecting your tools with platforms such as Zapier, Make or n8n, or custom integrations where needed.", icon: Cog },
      { name: "Reporting automation", description: "Dashboards and scheduled reports that pull data together automatically.", icon: FileBarChart },
      { name: "AI-powered operational optimization", description: "Reviewing operations to find where AI can reduce cost, errors or turnaround time, and building a phased plan.", icon: Sparkles },
    ],
    outcomes: [
      { title: "Hours returned", body: "Repetitive tasks handled automatically, freeing your team for higher-value work." },
      { title: "Faster turnaround", body: "Leads, tickets and requests processed in minutes rather than hours." },
      { title: "Fewer errors", body: "Consistent, rules-based handling reduces manual mistakes." },
    ],
    approach: [
      { title: "Process review", body: "We map the workflow, measure the time it takes and identify what can be automated safely." },
      { title: "Prioritise", body: "We rank opportunities by value, effort and risk, and agree where people stay in the loop." },
      { title: "Build and test", body: "We build the automation, test it with real cases and document how it works." },
      { title: "Monitor and improve", body: "We monitor performance, handle exceptions and refine as your process changes." },
    ],
    fit: [
      "Teams spending hours on manual data entry or reporting",
      "Sales teams that need faster lead response",
      "Support teams handling high volumes of repetitive questions",
      "Owners who want a practical AI plan rather than experiments",
    ],
    faqs: [
      { q: "Will automation replace our staff?", a: "That is not our starting point. Most clients use automation to remove repetitive tasks so their existing people can handle more valuable work and growth without proportional hiring." },
      { q: "Is our data safe with AI tools?", a: "We choose tools and configurations based on your data-protection requirements, keep data inside your own accounts where possible, and document what data each automation touches." },
      { q: "Which tools do you build with?", a: "We use established platforms such as Zapier, Make, n8n, your CRM's native automation and leading AI models, and write custom integrations when off-the-shelf tools are not enough." },
    ],
  },
];

export const seoService = {
  slug: "seo-ai-search-optimization",
  name: "SEO & AI Search Optimization",
  href: "/services/seo-ai-search-optimization/",
};

export function getDivision(slug: string) {
  return divisions.find((d) => d.slug === slug);
}
