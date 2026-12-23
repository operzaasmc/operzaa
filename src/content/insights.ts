/**
 * ─────────────────────────────────────────────────────────────
 * INSIGHTS (BLOG) CONTENT
 * ─────────────────────────────────────────────────────────────
 * Articles are plain data so they can later be moved to MDX or a
 * headless CMS without changing the page templates.
 *
 * status: "draft"  → shown with a DRAFT label, excluded from the sitemap,
 *                    marked noindex, and no Article schema is emitted.
 * status: "published" → indexable, included in sitemap, BlogPosting schema.
 *
 * Inline formatting supported in text: **bold** and [link text](/path).
 */

export const insightCategories = [
  { slug: "search-engine-optimization", name: "Search Engine Optimization", description: "Technical SEO, content and authority: the foundations of organic visibility." },
  { slug: "ai-search-optimization", name: "AI Search Optimization", description: "How AI-powered search works, and how businesses can become easier to find and reference in it." },
  { slug: "digital-marketing", name: "Digital Marketing", description: "Paid media, social, content and conversion: building demand across channels." },
  { slug: "business-growth", name: "Business Growth", description: "Strategy and practical guidance for growing businesses in international markets." },
  { slug: "sales-revenue-operations", name: "Sales & Revenue Operations", description: "Pipeline, CRM and sales process: turning opportunities into revenue." },
  { slug: "ai-automation", name: "AI & Automation", description: "Practical, measurable ways to apply AI and automation in business operations." },
] as const;

export type CategorySlug = (typeof insightCategories)[number]["slug"];

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "editor-note"; text: string };

export type ArticleSection = {
  id: string;
  heading: string;
  blocks: ArticleBlock[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  status: "draft" | "published";
  author: { name: string; role?: string };
  /** ISO date (YYYY-MM-DD). Required once published. */
  publishedAt?: string;
  /** Shown instead of the full date when only the month is known. */
  dateLabel?: string;
  updatedAt?: string;
  /** Optional featured image in /public. Falls back to a generated cover. */
  image?: { src: string; alt: string; width: number; height: number };
  intro: string;
  keyTakeaways?: string[];
  sections: ArticleSection[];
};

/** Listed in this order: the first article is the featured one on /insights. */
export const articles: Article[] = [
  /* ─────────────────────────────────────────────────────────── */
  {
    slug: "hidden-cost-of-hiring-your-way-through-growth",
    title: "The hidden cost of hiring your way through operational growth",
    description:
      "Why adding headcount one reactive hire at a time is not the same as building a function that scales, and what to do instead.",
    category: "business-growth",
    status: "published",
    author: { name: "OPERZAA Team" },
    publishedAt: "2026-09-01",
    dateLabel: "September 2026",
    intro:
      "Almost every growing company solves operational strain the same way. Support tickets pile up, so you hire a support rep. Pipeline goes cold, so you hire an SDR. Renewals start slipping, so you hire a customer success manager. Each hire feels like the correct, responsible move, and each one is, in isolation. The problem shows up later, when you add them up.",
    sections: [
      {
        id: "headcount-is-a-lagging-indicator",
        heading: "Headcount is a lagging indicator, not a strategy",
        blocks: [
          {
            type: "p",
            text: "Hiring one person at a time in response to visible pain means you are always building the function after the fact: reacting to a queue that is already backed up, a pipeline that has already gone quiet, a customer who is already frustrated. By the time the hire is trained and productive, the volume has usually moved again. You are perpetually a quarter behind your own growth curve, and the fix for being behind is always the same lever: hire again.",
          },
          {
            type: "p",
            text: "None of this shows up as a single bad decision. It shows up as a slow accumulation of headcount that was each individually justified, sitting inside a function that was never actually designed, just assembled one reactive hire at a time.",
          },
        ],
      },
      {
        id: "where-the-cost-shows-up",
        heading: "Where the cost actually shows up",
        blocks: [
          { type: "p", text: "It rarely shows up as a line item labelled 'inefficiency'. It shows up as three quieter things." },
          {
            type: "ul",
            items: [
              "Inconsistency: five support reps hired six months apart, with no shared process behind them, produce five different qualities of response to the same kind of ticket.",
              "Management drag: someone on your team, often you, ends up spending real hours each week on coordination and quality control that has nothing to do with the product.",
              "Rigidity: headcount hired for last quarter's volume doesn't shrink when volume dips, and doesn't stretch cleanly when it spikes.",
            ],
          },
          {
            type: "p",
            text: "The AI layer that is now available to every function, such as triage, scoring, sentiment and first-pass drafting, makes this gap more visible, not less. A team built one reactive hire at a time rarely has the process discipline to add automation cleanly. The automation ends up sitting alongside the human work rather than inside it.",
          },
        ],
      },
      {
        id: "a-function-instead-of-a-headcount-line",
        heading: "What a function looks like instead of a headcount line",
        blocks: [
          {
            type: "p",
            text: "The alternative is not 'hire less'. It is building the system first, including the process, the coverage model, the AI workflows and the reporting, and then staffing and automating around that system, rather than discovering the system by accident after enough people have been hired into the gap. A function built this way scales by adjusting scope and coverage, not by restarting the hiring process every time volume moves.",
          },
          {
            type: "p",
            text: "That is a different question from 'who do we hire next?'. It is 'what would this function need to look like to run reliably at twice the size?', and it is usually a more useful question to ask before the next reactive hire, not after five of them.",
          },
        ],
      },
    ],
  },
  /* ─────────────────────────────────────────────────────────── */
  {
    slug: "seo-vs-ai-search-optimization",
    title: "SEO vs AI Search Optimization: What Businesses Need to Know",
    description:
      "How traditional SEO and AI Search Optimization (GEO/AEO) differ, where they overlap, and how to decide where your business should focus.",
    category: "ai-search-optimization",
    status: "draft",
    author: { name: "OPERZAA Editorial Team" },
    intro:
      "Buyers no longer search in just one place. Many still type queries into Google, but a growing number also ask AI assistants to compare options, summarize a market or recommend a provider. That raises a practical question for business owners: is SEO still enough, or do you need something new? The short answer is that you need both, and they are more connected than most explanations suggest.",
    keyTakeaways: [
      "SEO improves how your pages rank in search results; AI Search Optimization improves how AI systems understand, summarize and reference your business.",
      "AI search builds on the same foundations as SEO: crawlable pages, clear content and genuine authority.",
      "Measurement differs: rankings and traffic for SEO, sampled visibility and citations for AI search.",
      "Most businesses should treat AI Search Optimization as an additional layer on top of strong SEO, not a replacement.",
    ],
    sections: [
      {
        id: "what-is-seo",
        heading: "What traditional SEO does",
        blocks: [
          {
            type: "p",
            text: "Search Engine Optimization is the practice of improving a website so that search engines can crawl it, understand it and rank it for relevant searches. It has three broad pillars: **technical health** (can search engines access and render your pages?), **content relevance** (do your pages genuinely answer what people search for?) and **authority** (do other reputable sources reference you?).",
          },
          {
            type: "p",
            text: "The outcome of SEO is visibility in a list of results, and success is usually measured through rankings, impressions, clicks and the enquiries or sales that organic visitors generate.",
          },
        ],
      },
      {
        id: "what-is-ai-search-optimization",
        heading: "What AI Search Optimization does",
        blocks: [
          {
            type: "p",
            text: "AI Search Optimization, often called Generative Engine Optimization (GEO) or Answer Engine Optimization (AEO), focuses on a different kind of result: a generated answer. When someone asks ChatGPT, Perplexity, Microsoft Copilot or Google's AI features a question, the system may retrieve information from the web, synthesize it, and sometimes cite or link to its sources.",
          },
          {
            type: "p",
            text: "The goal of AI Search Optimization is to make your business easy for these systems to find, understand accurately and reference when it is relevant. That includes clear descriptions of what you do and who you serve, content that directly answers buyer questions, consistent information across the web, and credible third-party mentions.",
          },
        ],
      },
      {
        id: "where-they-overlap",
        heading: "Where SEO and AI search overlap",
        blocks: [
          {
            type: "p",
            text: "The overlap is substantial. AI search experiences that retrieve live information typically rely on web indexes and crawlers. If your pages are blocked, slow, thin or unclear, they are harder for both search engines and AI systems to use.",
          },
          {
            type: "ul",
            items: [
              "Crawlable, well-structured pages benefit both.",
              "Content that answers specific questions clearly benefits both.",
              "Authority from reputable, relevant sources benefits both.",
              "Accurate structured data helps machines interpret your information.",
            ],
          },
          {
            type: "callout",
            title: "In practice",
            text: "Weak SEO foundations limit what AI Search Optimization can achieve. That's why we treat it as an additional layer, not a shortcut.",
          },
        ],
      },
      {
        id: "where-they-differ",
        heading: "Where they differ",
        blocks: [
          {
            type: "p",
            text: "The differences are mainly in how results are presented and measured. A search ranking is a position you can track. An AI answer varies by prompt, phrasing, user context and platform, and it can change from one day to the next. That means AI visibility is best measured by sampling a defined set of relevant prompts over time and tracking whether, and how accurately, your business appears.",
          },
          {
            type: "p",
            text: "AI answers also tend to reward **clarity about entities**: who you are, what you offer, where you operate, and how you differ. Ambiguous positioning that a human might tolerate can make it harder for a system to summarize your business correctly.",
          },
          {
            type: "editor-note",
            text: "Editorial: consider adding a simple comparison table (goal, where it appears, how it's measured) once the article moves to final review.",
          },
        ],
      },
      {
        id: "what-to-do-next",
        heading: "What this means for your business",
        blocks: [
          {
            type: "ol",
            items: [
              "Fix technical issues that stop search engines and AI crawlers accessing your important pages.",
              "Make your positioning unambiguous on your website: services, audience, locations and differentiators.",
              "Create content that answers the real questions buyers ask before they purchase.",
              "Build genuine authority through relevant mentions, reviews and partnerships.",
              "Start tracking how AI platforms describe you and your competitors today, so you have a baseline.",
            ],
          },
          {
            type: "p",
            text: "If you'd like a second opinion on where your business stands, our [free visibility assessment](/free-visibility-assessment) reviews both your search foundations and your AI search visibility.",
          },
        ],
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── */
  {
    slug: "how-to-be-visible-in-chatgpt-and-ai-search",
    title: "How to Make Your Business More Visible in ChatGPT and AI Search",
    description:
      "Practical steps businesses can take to help ChatGPT, Perplexity and Google's AI features understand and reference them accurately, without gimmicks.",
    category: "ai-search-optimization",
    status: "draft",
    author: { name: "OPERZAA Editorial Team" },
    intro:
      "Ask an AI assistant to recommend a provider in your industry and you'll quickly see the opportunity, and the risk. Some businesses are named and described accurately. Others are missing, or described with outdated information. There is no switch that guarantees a mention, but there are clear, practical steps that make your business easier for AI systems to find, understand and trust.",
    keyTakeaways: [
      "Start by checking how AI platforms currently describe your business and competitors.",
      "Make sure AI and search crawlers can access the pages you want them to use.",
      "Write clear, factual content that answers specific buyer questions directly.",
      "Consistency across your website, profiles and directories reduces confusion.",
      "Earn genuine third-party mentions; there are no shortcuts that hold up over time.",
    ],
    sections: [
      {
        id: "start-with-a-baseline",
        heading: "1. Start with a baseline",
        blocks: [
          {
            type: "p",
            text: "Before changing anything, write down 20 to 30 questions a potential customer might ask an AI assistant, such as \"best accountants for small businesses in Leeds\" or \"which property management companies handle HMOs\". Run them across the platforms your audience uses and record whether your business appears, how it is described, and which sources are cited.",
          },
          {
            type: "p",
            text: "Answers vary between sessions and users, so treat this as a directional sample, not a precise score. Repeat it regularly to see whether things are improving.",
          },
        ],
      },
      {
        id: "make-sure-you-can-be-found",
        heading: "2. Make sure you can be found",
        blocks: [
          {
            type: "p",
            text: "AI search experiences that browse the web rely on crawlers and search indexes. Check that your robots.txt file and firewall or CDN settings don't unintentionally block the crawlers you want to allow, that important pages are indexable, and that key content is available in the page HTML rather than hidden behind scripts or logins.",
          },
          {
            type: "callout",
            title: "Know which crawler does what",
            text: "Several AI companies operate separate crawlers for search features and for model training. Review each provider's documentation so you can make an informed decision about what to allow.",
          },
        ],
      },
      {
        id: "be-unambiguous",
        heading: "3. Be unambiguous about who you are",
        blocks: [
          {
            type: "p",
            text: "AI systems summarize. If your homepage is vague (\"innovative solutions for tomorrow\"), there is little for them to summarize accurately. State plainly what you do, who you do it for, where you operate and what makes you different. Use the same description across your website, Google Business Profile, LinkedIn and relevant directories.",
          },
          {
            type: "p",
            text: "Structured data, such as Organization, LocalBusiness, Service and Product markup, can help machines interpret this information, provided it accurately reflects what is visible on the page.",
          },
        ],
      },
      {
        id: "answer-real-questions",
        heading: "4. Answer real questions directly",
        blocks: [
          {
            type: "p",
            text: "Content that performs well in AI answers tends to be specific and well organized: a clear question, a direct answer, then supporting detail. Pricing explanations, comparisons, process descriptions and honest \"who this is for\" sections are often more useful than generic blog posts.",
          },
          {
            type: "ul",
            items: [
              "Lead with the answer, then add context.",
              "Use descriptive headings that mirror how people ask questions.",
              "Include facts you can stand behind: prices, processes, locations, timelines.",
              "Update content when details change, and show when it was last reviewed.",
            ],
          },
        ],
      },
      {
        id: "earn-credible-mentions",
        heading: "5. Earn credible mentions",
        blocks: [
          {
            type: "p",
            text: "AI systems often draw on sources beyond your own website: industry publications, review platforms, directories, community discussions and news coverage. Genuine mentions from relevant, reputable sources help establish that your business is real, active and credible.",
          },
          {
            type: "p",
            text: "Avoid shortcuts such as fake reviews, paid link schemes or mass-produced content. They breach platform policies, can damage your reputation and are unlikely to produce lasting visibility.",
          },
          {
            type: "editor-note",
            text: "Editorial: add a short checklist graphic and link to the AI Search Optimization service page in final version.",
          },
        ],
      },
      {
        id: "measure-and-iterate",
        heading: "6. Measure and iterate",
        blocks: [
          {
            type: "p",
            text: "Re-run your prompt sample monthly, track referral traffic from AI platforms where your analytics can identify it, and watch for changes in how your business is described. Combine this with standard SEO metrics, because the two move together.",
          },
          {
            type: "p",
            text: "Want help? Our [SEO & AI Search Optimization service](/services/seo-ai-search-optimization) covers each of these steps, starting with an honest baseline.",
          },
        ],
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────── */
  {
    slug: "why-traditional-seo-still-matters",
    title: "Why Traditional SEO Still Matters in the Age of AI",
    description:
      "AI-generated answers are changing search, but the fundamentals of SEO remain the foundation of online visibility. Here's why, and what to prioritize.",
    category: "search-engine-optimization",
    status: "draft",
    author: { name: "OPERZAA Editorial Team" },
    intro:
      "Every few years, someone declares that SEO is dead. The rise of AI-generated answers has revived the claim. But look closely at how AI search works and a different picture emerges: the work that makes a website rank well is much of the same work that makes it usable by AI systems. Here's why traditional SEO still matters, and where businesses should focus.",
    keyTakeaways: [
      "AI search experiences that retrieve web content depend on crawlable, indexable, well-structured pages.",
      "Search engines still send meaningful traffic, and searchers with high intent still click.",
      "Authority and trust signals matter to both search engines and AI systems.",
      "Technical SEO is the lowest-risk, highest-leverage starting point for most websites.",
    ],
    sections: [
      {
        id: "ai-search-is-built-on-search",
        heading: "AI search is built on search",
        blocks: [
          {
            type: "p",
            text: "When an AI assistant answers a question about current products, services or businesses, it often retrieves information from the web first. Google's AI features draw on Google's search systems, and other AI search tools use their own crawlers and indexes. If your site can't be crawled, rendered and understood, it is at a disadvantage everywhere.",
          },
        ],
      },
      {
        id: "high-intent-searches-still-convert",
        heading: "High-intent searches still convert",
        blocks: [
          {
            type: "p",
            text: "AI answers can satisfy simple informational questions without a click. But when a buyer is close to a decision, comparing providers, checking prices, or looking for a local service, they still visit websites to verify details and get in touch. Those are exactly the searches most businesses care about.",
          },
          {
            type: "callout",
            title: "Focus point",
            text: "Prioritize the commercial and local searches that lead to enquiries, not just high-volume informational keywords.",
          },
        ],
      },
      {
        id: "fundamentals-that-matter-more",
        heading: "The fundamentals that matter more than ever",
        blocks: [
          { type: "h3", text: "Technical health" },
          {
            type: "p",
            text: "Fast, mobile-friendly pages with clean architecture, correct indexing and accurate structured data are easier for every system to process.",
          },
          { type: "h3", text: "Clear, helpful content" },
          {
            type: "p",
            text: "Content written for people, organized with descriptive headings and direct answers, is what both search engines and AI summaries are built to surface.",
          },
          { type: "h3", text: "Genuine authority" },
          {
            type: "p",
            text: "Mentions and links from relevant, reputable sources remain one of the strongest signals that a business is credible.",
          },
          { type: "h3", text: "Local presence" },
          {
            type: "p",
            text: "For businesses serving specific areas, an accurate Google Business Profile and consistent local listings remain essential.",
          },
        ],
      },
      {
        id: "what-changes",
        heading: "What does change",
        blocks: [
          {
            type: "p",
            text: "What changes is how you measure success and how you write. Expect some informational traffic to shift into AI answers, monitor how AI platforms describe your brand, and make your positioning unambiguous. These are additions to SEO, not replacements for it.",
          },
          {
            type: "editor-note",
            text: "Editorial: add sources for any platform-specific statements before publishing, and include the review date.",
          },
        ],
      },
      {
        id: "where-to-start",
        heading: "Where to start",
        blocks: [
          {
            type: "ol",
            items: [
              "Run a technical audit and fix crawl, indexing and speed issues.",
              "Map your most valuable commercial and local searches.",
              "Improve the pages that should rank for them.",
              "Build authority through genuine relationships and coverage.",
              "Add AI visibility monitoring so you can see the full picture.",
            ],
          },
          {
            type: "p",
            text: "Not sure where your site stands? [Request a free visibility assessment](/free-visibility-assessment) and we'll review it for you.",
          },
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const getCategory = (slug: string) => insightCategories.find((c) => c.slug === slug);

/** Plain text of an article, used for reading-time estimates. */
export function articlePlainText(article: Article) {
  const parts: string[] = [article.intro, ...(article.keyTakeaways ?? [])];
  for (const section of article.sections) {
    parts.push(section.heading);
    for (const block of section.blocks) {
      if (block.type === "ul" || block.type === "ol") parts.push(...block.items);
      else if (block.type === "callout") parts.push(block.title, block.text);
      else if (block.type !== "editor-note") parts.push(block.text);
    }
  }
  return parts.join(" ");
}

export function relatedArticles(article: Article, limit = 3) {
  const others = articles.filter((a) => a.slug !== article.slug);
  const sameCategory = others.filter((a) => a.category === article.category);
  const rest = others.filter((a) => a.category !== article.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
