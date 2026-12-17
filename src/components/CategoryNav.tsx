import Link from "next/link";
import { categories } from "@/content/insights";

export function CategoryNav({ active }: { active?: string }) {
  return (
    <nav aria-label="Insight categories" className="border-b border-line">
      <div className="container-x">
        <ul className="-mx-2 flex gap-1 overflow-x-auto py-3 text-[14px] whitespace-nowrap [scrollbar-width:none]">
          <li>
            <Link href="/insights/" aria-current={!active ? "page" : undefined} className={`block rounded-sm px-3 py-1.5 ${!active ? "bg-ink text-white" : "text-slate-ink hover:bg-paper hover:text-ink"}`}>
              All
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/insights/category/${c.slug}/`}
                aria-current={active === c.slug ? "page" : undefined}
                className={`block rounded-sm px-3 py-1.5 ${active === c.slug ? "bg-ink text-white" : "text-slate-ink hover:bg-paper hover:text-ink"}`}
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
