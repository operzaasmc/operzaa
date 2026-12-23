import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema, type Crumb } from "@/lib/seo";
import { cn } from "@/lib/utils";

/** Visible breadcrumb trail plus matching BreadcrumbList and WebPage structured data. */
export function Breadcrumbs({ items, tone = "dark", className }: { items: Crumb[]; tone?: "dark" | "light"; className?: string }) {
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("text-[13px]", className)}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={tone === "dark" ? "text-slate-300" : "text-slate-600"}>
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={c.path}
                      className={cn(
                        "-my-1.5 inline-block py-1.5 transition-colors",
                        tone === "dark" ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-navy-950",
                      )}
                    >
                      {c.name}
                    </Link>
                    <ChevronRight aria-hidden="true" className={cn("size-3.5", tone === "dark" ? "text-slate-500" : "text-slate-400")} />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={[webPageSchema({ path: trail[trail.length - 1].path, name: trail[trail.length - 1].name }), breadcrumbSchema(trail)]} />
    </>
  );
}
