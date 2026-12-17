import type { Article } from "@/content/insights";

/**
 * Generated featured image for an article, based on its category.
 * Replace with a real image by adding `image` support if photography is commissioned.
 */
export function ArticleCover({ article, className = "" }: { article: Article; className?: string }) {
  const seed = [...article.slug].reduce((a, c) => a + c.charCodeAt(0), 0);
  const variant = article.category;
  const bars = Array.from({ length: 9 }, (_, i) => 18 + ((seed * (i + 3)) % 60));
  return (
    <div role="img" aria-label={article.coverAlt} className={`relative overflow-hidden bg-ink ${className}`}>
      <svg viewBox="0 0 640 360" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <pattern id={`g-${article.slug}`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="rgba(255,255,255,0.06)" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill={`url(#g-${article.slug})`} />
        {variant === "ai-search" && (
          <g>
            <circle cx="470" cy="180" r="120" fill="none" stroke="rgba(255,255,255,0.12)" />
            <circle cx="470" cy="180" r="80" fill="none" stroke="rgba(255,90,31,0.5)" />
            <circle cx="470" cy="180" r="36" fill="#ff5a1f" />
            <circle cx="560" cy="110" r="6" fill="#fff" />
            <circle cx="390" cy="260" r="4" fill="#fff" opacity="0.6" />
            <rect x="60" y="120" width="220" height="14" rx="3" fill="rgba(255,255,255,0.2)" />
            <rect x="60" y="148" width="180" height="14" rx="3" fill="rgba(255,255,255,0.12)" />
            <rect x="60" y="176" width="200" height="14" rx="3" fill="rgba(255,255,255,0.12)" />
            <rect x="60" y="214" width="96" height="22" rx="3" fill="#ff5a1f" />
          </g>
        )}
        {variant === "seo" && (
          <g>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(60 ${80 + i * 56})`}>
                <rect width="28" height="28" rx="3" fill={i === 0 ? "#ff5a1f" : "rgba(255,255,255,0.12)"} />
                <rect x="44" y="4" width={i === 0 ? 300 : 260 - i * 30} height="8" rx="3" fill={i === 0 ? "#fff" : "rgba(255,255,255,0.25)"} />
                <rect x="44" y="18" width={200 - i * 20} height="6" rx="3" fill="rgba(255,255,255,0.12)" />
              </g>
            ))}
            <path d="M420 280 L470 230 L510 250 L580 150" fill="none" stroke="#ff5a1f" strokeWidth="4" />
            <circle cx="580" cy="150" r="7" fill="#ff5a1f" />
          </g>
        )}
        {variant !== "ai-search" && variant !== "seo" && (
          <g>
            {bars.map((h, i) => (
              <rect key={i} x={80 + i * 54} y={300 - h * 3} width="30" height={h * 3} rx="3" fill={i === bars.length - 1 ? "#ff5a1f" : "rgba(255,255,255,0.14)"} />
            ))}
          </g>
        )}
      </svg>
      {article.status === "draft" && (
        <span className="absolute top-4 left-4 rounded-sm bg-signal px-2 py-1 font-mono text-[10.5px] font-medium tracking-[0.12em] text-ink uppercase">Draft</span>
      )}
    </div>
  );
}
