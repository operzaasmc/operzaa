/**
 * Insights (blog) content.
 *
 * To publish a new article: add an object to `articles` with status "published".
 * Drafts (status "draft") are shown with a visible DRAFT label, are marked
 * noindex, and are left out of the sitemap and llms.txt until published.
 */

export type Block = string | { type: "list"; items: string[] } | { type: "note"; text: string };

export type ArticleSection = { id: string; heading: string; blocks: Block[] };

export type Category = { slug: string; name: string; description: string };

export const categories: Category[] = [
  { slug: "seo", name: "Search Engine Optimization", description: "Technical, on-page, local and content SEO explained for business owners." },
  { slug: "ai-search", name: "AI Search Optimization", description: "How AI assistants and answer engines find, understand and cite businesses." },
  { slug: "digital-marketing", name: "Digital Marketing", description: "Paid media, social, conversion and the channels that bring in customers." },
  { slug: "business-growth", name: "Business Growth", description: "Practical thinking on building a business that scales efficiently." },
  { slug: "sales-revenue", name: "Sales & Revenue Operations", description: "Pipeline, lead generation, CRM and turning interest into revenue." },
  { slug: "ai-automation", name: "AI & Automation", description: "Useful applications of AI and automation in day-to-day operations." },
];

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: Category["slug"];
  status: "published" | "draft";
  /** Organisation byline. Individual author profiles are only added for real, named people. */
  author: string;
  /** ISO date (YYYY-MM-DD). For drafts this is a planned date. */
  date: string;
  /** Shown instead of a full date when only the month is known. */
  dateLabel?: string;
  coverAlt: string;
  sections: ArticleSection[];
};

export const articles: Article[] = [
  {
    slug: "seo-vs-ai-search-optimization",
    title: "SEO vs AI Search Optimization: What Businesses Need to Know",
    description:
      "How traditional SEO and AI Search Optimization (GEO/AEO) differ, where they overlap, and how to decide where to invest first.",
    category: "ai-search",
    status: "draft",
    author: "OPERZAA Team",
    date: "2027-01-15",
    coverAlt: "Abstract illustration of a search results page beside an AI assistant answer",
    sections: [
      { id: "introduction", heading: "Introduction", blocks: [
        { type: "note", text: "Draft outline. This article structure is a placeholder and has not been published." },
        "Open with the shift business owners are noticing: customers now find suppliers through Google results, map listings and AI assistants. Set up the question the article answers: do you need SEO, AI Search Optimization, or both?",
      ] },
      { id: "what-is-seo", heading: "What traditional SEO covers", blocks: [
        "Define SEO in plain terms and outline its pillars.",
        { type: "list", items: ["Technical foundations: crawling, indexing, speed", "Relevance: content that matches search intent", "Authority: links and mentions from credible sources", "Local signals for location-based businesses"] },
      ] },
      { id: "what-is-ai-search-optimization", heading: "What AI Search Optimization adds", blocks: [
        "Explain GEO (Generative Engine Optimization) and AEO (Answer Engine Optimization) without jargon, and how AI assistants assemble answers from sources they can access and trust.",
      ] },
      { id: "where-they-overlap", heading: "Where they overlap", blocks: [
        "Show that strong technical SEO, clear content and genuine authority underpin both. AI Search Optimization is an additional layer, not a replacement.",
      ] },
      { id: "where-they-differ", heading: "Where they differ", blocks: [
        { type: "list", items: ["How visibility is measured (rankings vs mentions and citations)", "Format of content that gets surfaced", "Role of brand mentions beyond your own website"] },
      ] },
      { id: "what-to-do-first", heading: "What to do first", blocks: [
        "A practical prioritisation checklist for SMBs, ending with an invitation to request a free visibility assessment.",
      ] },
    ],
  },
  {
    slug: "how-to-be-visible-in-chatgpt-and-ai-search",
    title: "How to Make Your Business More Visible in ChatGPT and AI Search",
    description:
      "The practical steps that help AI assistants understand, trust and mention your business, and what nobody can promise.",
    category: "ai-search",
    status: "draft",
    author: "OPERZAA Team",
    date: "2027-02-05",
    coverAlt: "Abstract illustration of an AI chat interface referencing a company website",
    sections: [
      { id: "introduction", heading: "Introduction", blocks: [
        { type: "note", text: "Draft outline. This article structure is a placeholder and has not been published." },
        "Frame the question many owners are asking: 'Why does ChatGPT recommend my competitor and not me?' Explain what is realistic and what is not.",
      ] },
      { id: "how-ai-assistants-find-information", heading: "How AI assistants find information", blocks: [
        "Explain at a high level the difference between what a model learned in training and what it retrieves from the web at answer time, and why both depend on accessible, credible content.",
      ] },
      { id: "make-your-site-accessible", heading: "Step 1: Make your site accessible to AI crawlers", blocks: [
        { type: "list", items: ["Check robots.txt rules for AI crawlers", "Ensure key content is in HTML, not only images or scripts", "Fix indexation and speed issues"] },
      ] },
      { id: "be-clear-about-who-you-are", heading: "Step 2: Be unambiguous about who you are and what you do", blocks: [
        "Consistent business information, clear service pages, accurate structured data and an about page with real details.",
      ] },
      { id: "answer-real-questions", heading: "Step 3: Answer the questions buyers actually ask", blocks: [
        "Content that directly and accurately answers buyer questions, with evidence and specifics.",
      ] },
      { id: "earn-mentions", heading: "Step 4: Earn credible mentions elsewhere", blocks: [
        "Reviews, directories, industry publications and partner sites that reinforce your expertise.",
      ] },
      { id: "measure", heading: "How to measure progress", blocks: [
        "Tracking prompts, mentions and referral traffic from AI platforms, with honest caveats about variability. Close with a CTA to the free visibility assessment.",
      ] },
    ],
  },
  {
    slug: "why-traditional-seo-still-matters",
    title: "Why Traditional SEO Still Matters in the Age of AI",
    description:
      "AI answers have changed search, but technical SEO, quality content and authority remain the foundation of being found.",
    category: "seo",
    status: "draft",
    author: "OPERZAA Team",
    date: "2027-02-26",
    coverAlt: "Abstract illustration of website architecture supporting search visibility",
    sections: [
      { id: "introduction", heading: "Introduction", blocks: [
        { type: "note", text: "Draft outline. This article structure is a placeholder and has not been published." },
        "Address the common claim that 'SEO is dead' and explain why the evidence points the other way for most businesses.",
      ] },
      { id: "search-is-still-search", heading: "Most buying journeys still include a search", blocks: [
        "Discuss how Google, Maps and AI assistants coexist in a typical buyer journey, using properly sourced, current data at publication time.",
      ] },
      { id: "ai-relies-on-the-web", heading: "AI answers are built on web content", blocks: [
        "Explain that AI search features draw on pages that are crawlable, relevant and trusted, which is what SEO produces.",
      ] },
      { id: "what-has-changed", heading: "What has genuinely changed", blocks: [
        { type: "list", items: ["Fewer clicks for simple informational queries", "Greater weight on clear, expert content", "Brand mentions and reputation matter more"] },
      ] },
      { id: "what-to-keep-doing", heading: "What to keep doing", blocks: [
        "Technical health, intent-led content, authority building and conversion, adapted for AI-era search. End with a CTA.",
      ] },
    ],
  },
  {
    slug: "hidden-cost-of-hiring-your-way-through-growth",
    title: "The hidden cost of hiring your way through operational growth",
    description:
      "Why adding headcount one reactive hire at a time is not the same as building a function that scales, and what to do instead.",
    category: "business-growth",
    status: "published",
    author: "OPERZAA Team",
    date: "2026-09-01",
    dateLabel: "September 2026",
    coverAlt: "Abstract illustration of an organisation chart growing one box at a time",
    sections: [
      { id: "introduction", heading: "Introduction", blocks: [
        "Almost every growing company solves operational strain the same way. Support tickets pile up, so you hire a support rep. Pipeline goes cold, so you hire an SDR. Renewals start slipping, so you hire a customer success manager. Each hire feels like the correct, responsible move, and each one is, in isolation. The problem shows up later, when you add them up.",
      ] },
      { id: "headcount-is-a-lagging-indicator", heading: "Headcount is a lagging indicator, not a strategy", blocks: [
        "Hiring one person at a time in response to visible pain means you are always building the function after the fact: reacting to a queue that is already backed up, a pipeline that has already gone quiet, a customer who is already frustrated. By the time the hire is trained and productive, the volume has usually moved again. You are perpetually a quarter behind your own growth curve, and the fix for being behind is always the same lever: hire again.",
        "None of this shows up as a single bad decision. It shows up as a slow accumulation of headcount that was each individually justified, sitting inside a function that was never actually designed, just assembled one reactive hire at a time.",
      ] },
      { id: "where-the-cost-shows-up", heading: "Where the cost actually shows up", blocks: [
        "It rarely shows up as a line item labelled 'inefficiency'. It shows up as three quieter things.",
        { type: "list", items: [
          "Inconsistency: five support reps hired six months apart, with no shared process behind them, produce five different qualities of response to the same kind of ticket.",
          "Management drag: someone on your team, often you, ends up spending real hours each week on coordination and quality control that has nothing to do with the product.",
          "Rigidity: headcount hired for last quarter's volume doesn't shrink when volume dips, and doesn't stretch cleanly when it spikes.",
        ] },
        "The AI layer that is now available to every function, such as triage, scoring, sentiment and first-pass drafting, makes this gap more visible, not less. A team built one reactive hire at a time rarely has the process discipline to add automation cleanly. The automation ends up sitting alongside the human work rather than inside it.",
      ] },
      { id: "a-function-instead-of-a-headcount-line", heading: "What a function looks like instead of a headcount line", blocks: [
        "The alternative is not 'hire less'. It is building the system first, including the process, the coverage model, the AI workflows and the reporting, and then staffing and automating around that system, rather than discovering the system by accident after enough people have been hired into the gap. A function built this way scales by adjusting scope and coverage, not by restarting the hiring process every time volume moves.",
        "That is a different question from 'who do we hire next?'. It is 'what would this function need to look like to run reliably at twice the size?', and it is usually a more useful question to ask before the next reactive hire, not after five of them.",
      ] },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

function blockText(b: Block) {
  return typeof b === "string" ? b : b.type === "list" ? b.items.join(" ") : b.text;
}

export function readingMinutes(a: Article) {
  const words = a.sections
    .flatMap((s) => [s.heading, ...s.blocks.map(blockText)])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(a: Article) {
  if (a.dateLabel) return a.dateLabel;
  return new Date(a.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export const publishedArticles = () => articles.filter((a) => a.status === "published");
