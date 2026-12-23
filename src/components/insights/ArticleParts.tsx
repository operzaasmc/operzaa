import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info, Lightbulb, PencilLine } from "lucide-react";
import { Badge } from "@/components/ui/Typography";
import {
  articlePlainText,
  getCategory,
  type Article,
  type ArticleBlock,
  type CategorySlug,
} from "@/content/insights";
import { cn, readingTimeMinutes } from "@/lib/utils";

/* ─────────────── Generated cover (used when no featured image is supplied) ─────────────── */

const coverPatterns: Record<CategorySlug, { accent: string; motif: "bars" | "rings" | "grid" | "nodes" | "wave" | "funnel" }> = {
  "search-engine-optimization": { accent: "#3dbcb8", motif: "bars" },
  "ai-search-optimization": { accent: "#74cfcb", motif: "nodes" },
  "digital-marketing": { accent: "#1fa8a6", motif: "wave" },
  "business-growth": { accent: "#3dbcb8", motif: "rings" },
  "sales-revenue-operations": { accent: "#1fa8a6", motif: "funnel" },
  "ai-automation": { accent: "#74cfcb", motif: "grid" },
};

function Motif({ motif, accent }: { motif: string; accent: string }) {
  switch (motif) {
    case "bars":
      return (
        <g>
          {[40, 70, 55, 95, 80, 120, 140].map((h, i) => (
            <rect key={i} x={250 + i * 34} y={230 - h} width="20" height={h} rx="3" fill={i === 6 ? accent : "rgba(255,255,255,0.12)"} />
          ))}
        </g>
      );
    case "nodes":
      return (
        <g stroke="rgba(255,255,255,0.18)" strokeWidth="1.5">
          {[
            [300, 120, 380, 80],
            [300, 120, 360, 180],
            [380, 80, 460, 120],
            [360, 180, 460, 120],
            [460, 120, 520, 70],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
          {[
            [300, 120],
            [380, 80],
            [360, 180],
            [520, 70],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="9" fill="#0b2245" />
          ))}
          <circle cx="460" cy="120" r="16" fill={accent} stroke="none" />
        </g>
      );
    case "rings":
      return (
        <g fill="none" strokeWidth="2">
          {[30, 60, 90, 120].map((r, i) => (
            <circle key={r} cx="440" cy="130" r={r} stroke={i === 0 ? accent : "rgba(255,255,255,0.14)"} />
          ))}
        </g>
      );
    case "wave":
      return (
        <path d="M220 170 C 290 90, 360 210, 430 130 S 540 60, 600 110" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" />
      );
    case "funnel":
      return (
        <g>
          {[200, 160, 120, 80].map((w, i) => (
            <rect key={w} x={440 - w / 2} y={60 + i * 38} width={w} height="26" rx="4" fill={i === 3 ? accent : "rgba(255,255,255,0.12)"} />
          ))}
        </g>
      );
    default:
      return (
        <g>
          {Array.from({ length: 24 }).map((_, i) => (
            <rect
              key={i}
              x={300 + (i % 6) * 40}
              y={50 + Math.floor(i / 6) * 40}
              width="28"
              height="28"
              rx="5"
              fill={i === 9 || i === 16 ? accent : "rgba(255,255,255,0.1)"}
            />
          ))}
        </g>
      );
  }
}

export function ArticleCover({ article, className, priority }: { article: Article; className?: string; priority?: boolean }) {
  if (article.image) {
    return (
      <Image
        src={article.image.src}
        alt={article.image.alt}
        width={article.image.width}
        height={article.image.height}
        priority={priority}
        className={cn("h-auto w-full object-cover", className)}
      />
    );
  }
  const { accent, motif } = coverPatterns[article.category];
  return (
    <svg viewBox="0 0 640 260" preserveAspectRatio="xMidYMid slice" className={cn("block h-auto w-full", className)} role="img" aria-label={`Illustration for ${article.title}`}>
      <rect width="640" height="260" fill="#061429" />
      <g stroke="rgba(255,255,255,0.05)">
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 64} y1="0" x2={i * 64} y2="260" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 64} x2="640" y2={i * 64} />
        ))}
      </g>
      <circle cx="560" cy="20" r="160" fill={accent} opacity="0.1" />
      <Motif motif={motif} accent={accent} />
    </svg>
  );
}

/* ─────────────── Meta helpers ─────────────── */

export function articleMeta(article: Article) {
  const minutes = readingTimeMinutes(articlePlainText(article));
  const category = getCategory(article.category);
  const format = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const date = article.dateLabel ?? (article.publishedAt ? format.format(new Date(article.publishedAt)) : null);
  return { minutes, category, date };
}

/* ─────────────── Card ─────────────── */

export function ArticleCard({
  article,
  featured,
  index = 0,
  headingLevel = "h3",
}: {
  article: Article;
  featured?: boolean;
  index?: number;
  /** Use "h2" on listing pages where the card title sits directly under the page H1. */
  headingLevel?: "h2" | "h3";
}) {
  const { minutes, category, date } = articleMeta(article);
  const Title = headingLevel;
  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${(index % 3) * 70}ms` } as React.CSSProperties}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-sand-200 bg-white transition-[border-color,box-shadow] duration-300 hover:border-navy-950/20 hover:shadow-[0_18px_40px_-24px_rgb(6_20_41/0.35)]",
        featured && "lg:grid lg:grid-cols-2",
      )}
    >
      <div className="overflow-hidden border-b border-sand-200 lg:border-b-0">
        <ArticleCover article={article} className={cn("transition-transform duration-500 group-hover:scale-[1.02]", featured && "lg:h-full lg:object-cover")} />
      </div>
      <div className={cn("flex flex-1 flex-col p-6 sm:p-7", featured && "lg:p-10")}>
        <div className="flex flex-wrap items-center gap-2">
          {article.status === "draft" && <Badge tone="draft">Draft</Badge>}
          {category && <Badge tone="neutral">{category.name}</Badge>}
        </div>
        <Title className={cn("mt-4 font-bold leading-snug tracking-tight", featured ? "text-2xl sm:text-3xl" : "text-lg")}>
          <Link href={`/insights/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </Title>
        <p className={cn("mt-3 text-[15px] leading-relaxed text-slate-600", !featured && "line-clamp-3")}>{article.description}</p>
        <div className="mt-auto flex items-center justify-between pt-6 text-[13px] text-slate-500">
          <span>
            {date ?? "Not yet published"} · {minutes} min read
          </span>
          <ArrowUpRight
            className="size-4 text-slate-400 transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600"
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  );
}

/* ─────────────── Body renderer ─────────────── */

/** Renders **bold** and [text](href) inline formatting safely (no raw HTML). */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) parts.push(<strong key={key++}>{m[1]}</strong>);
    else if (m[2] && m[3]) {
      const href = m[3];
      parts.push(
        href.startsWith("/") ? (
          <Link key={key++} href={href}>
            {m[2]}
          </Link>
        ) : (
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer">
            {m[2]}
          </a>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function ArticleBlocks({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i}>
                <RichText text={b.text} />
              </p>
            );
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it) => (
                  <li key={it}>
                    <RichText text={it} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i}>
                {b.items.map((it) => (
                  <li key={it}>
                    <RichText text={it} />
                  </li>
                ))}
              </ol>
            );
          case "callout":
            return (
              <aside key={i} className="not-prose rounded-xl border border-accent-200 bg-accent-50/60 p-6">
                <p className="flex items-center gap-2 font-display text-base font-bold text-navy-950">
                  <Lightbulb className="size-4 text-accent-700" aria-hidden="true" /> {b.title}
                </p>
                <p className="mt-2 text-[16px] leading-relaxed text-slate-700">
                  <RichText text={b.text} />
                </p>
              </aside>
            );
          case "editor-note":
            // Notes to the team: shown while developing, never to visitors.
            if (process.env.NODE_ENV !== "development") return null;
            return (
              <aside key={i} className="rounded-lg border border-dashed border-amber-400/70 bg-amber-50/70 p-4 text-[14px] leading-relaxed text-amber-900">
                <span className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-700">
                  <PencilLine className="size-3.5" aria-hidden="true" /> Editor&apos;s note (remove before publishing)
                </span>
                {b.text}
              </aside>
            );
        }
      })}
    </>
  );
}

export function DraftBanner() {
  return (
    <div className="flex gap-3 rounded-xl border border-dashed border-amber-400/70 bg-amber-50/80 p-5 text-sm leading-relaxed text-amber-900">
      <Info className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
      <p>
        <strong className="font-semibold">Draft article.</strong> This is a preview. It hasn&apos;t had its final review yet, so
        details may change before it&apos;s published.
      </p>
    </div>
  );
}
