import Link from "next/link";
import { ArticleCover } from "./ArticleCover";
import { type Article, getCategory, readingMinutes, formatDate } from "@/content/insights";

export function ArticleCard({ article, large = false }: { article: Article; large?: boolean }) {
  const cat = getCategory(article.category);
  return (
    <Link href={`/insights/${article.slug}/`} className={`group card card-hover flex flex-col overflow-hidden ${large ? "lg:grid lg:grid-cols-[1.2fr_1fr]" : ""}`} data-reveal>
      <ArticleCover article={article} className={large ? "aspect-[16/9] lg:aspect-auto lg:min-h-[340px]" : "aspect-[16/9]"} />
      <div className={`flex flex-1 flex-col ${large ? "p-8 sm:p-10" : "p-6"}`}>
        <p className="font-mono text-[11px] tracking-[0.12em] text-signal-ink uppercase">{cat?.name}</p>
        <h3 className={`mt-3 leading-tight tracking-tight group-hover:text-signal-ink ${large ? "text-[28px]" : "text-[20px]"}`}>{article.title}</h3>
        <p className="mt-3 flex-1 text-[15px] text-slate-ink">{article.description}</p>
        <p className="mt-6 flex flex-wrap gap-x-3 text-[13px] text-mist">
          <span>{article.status === "draft" ? "Draft · not yet published" : formatDate(article)}</span>
          <span aria-hidden>·</span>
          <span>{readingMinutes(article)} min read</span>
        </p>
      </div>
    </Link>
  );
}
