import Link from "next/link";
import { ROUTES } from "@/content/navigation";
import { insightCategories } from "@/content/insights";
import { cn } from "@/lib/utils";

const base = "rounded-full px-4 py-2 text-sm transition-colors";
const on = "bg-navy-950 font-semibold text-white";
const off = "border border-sand-300 font-medium text-slate-700 hover:border-navy-950/40 hover:text-navy-950";

export function CategoryNav({ active }: { active?: string }) {
  return (
    <nav aria-label="Insight categories" className="flex flex-wrap gap-2">
      <Link href={ROUTES.insights} aria-current={!active ? "page" : undefined} className={cn(base, !active ? on : off)}>
        All insights
      </Link>
      {insightCategories.map((c) => (
        <Link
          key={c.slug}
          href={`/insights/category/${c.slug}`}
          aria-current={active === c.slug ? "page" : undefined}
          className={cn(base, active === c.slug ? on : off)}
        >
          {c.name}
        </Link>
      ))}
    </nav>
  );
}
