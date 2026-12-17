import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Compass,
  Globe2,
  Layers,
  LineChart,
  SearchCheck,
  ShieldCheck,
  Workflow,
  TrendingDown,
  EyeOff,
  Clock,
  Users2,
  Puzzle,
  MousePointerClick,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { HeroVisual } from "@/components/HeroVisual";
import { SectionHeading, ArrowLink, CtaButtons, FaqList, CtaBand, Placeholder } from "@/components/ui";
import { divisions, seoService } from "@/content/services";
import { industries } from "@/content/industries";
import { homeFaqs } from "@/content/faqs";
import { ctas } from "@/content/site";

export const metadata = buildMetadata({
  title: "OPERZAA: SEO, AI Search Optimization & Growth Operations",
  absoluteTitle: true,
  description:
    "OPERZAA helps businesses get found in Google and AI search, win qualified customers and run smarter operations with SEO, AI Search Optimization and automation.",
  path: "/",
});

const challenges = [
  { icon: EyeOff, title: "Invisible where buyers look", body: "Competitors appear in Google, Maps and AI answers. You don't, or not for the searches that matter.", fix: "SEO & AI Search Optimization" },
  { icon: MousePointerClick, title: "Traffic that doesn't convert", body: "Visitors arrive, read a page and leave without getting in touch.", fix: "Conversion optimisation" },
  { icon: TrendingDown, title: "Rising acquisition costs", body: "Ad spend keeps climbing while the cost of each qualified lead gets harder to justify.", fix: "Organic growth & paid media efficiency" },
  { icon: Clock, title: "Slow follow-up", body: "Enquiries wait hours or days for a reply, and the best ones go to whoever answers first.", fix: "Sales operations & automation" },
  { icon: Users2, title: "Teams stretched thin", body: "Support, onboarding and admin crowd out the work that grows the business.", fix: "Customer experience & operations" },
  { icon: Puzzle, title: "Disconnected tools and data", body: "Marketing, CRM and reporting don't talk to each other, so decisions rely on guesswork.", fix: "RevOps & reporting automation" },
];

const reasons = [
  { icon: SearchCheck, title: "Search and AI search, together", body: "We optimise for Google and for AI assistants as one strategy, built on technical SEO and genuinely useful content rather than shortcuts." },
  { icon: BarChart3, title: "Measured on business outcomes", body: "We report on qualified visibility, enquiries and pipeline, not vanity metrics. You always know what we did and what changed." },
  { icon: Layers, title: "Beyond marketing", body: "When growth exposes gaps in sales follow-up, customer support or manual processes, we can fix those too, under one partner." },
  { icon: Workflow, title: "Practical automation", body: "We use AI and automation where it saves time or improves accuracy, with people in the loop where judgement matters." },
  { icon: ShieldCheck, title: "Honest expectations", body: "No guaranteed rankings, no inflated forecasts and no lock-in surprises. Clear scope, realistic timelines and transparent reporting." },
  { icon: Globe2, title: "Built for international clients", body: "We work with businesses in the UK, US, Canada and Australia, communicating in your business hours and in plain English." },
];

const process = [
  { n: "01", title: "Assess", body: "We review your website, search and AI visibility, competitors, analytics and current processes to find the real constraints." },
  { n: "02", title: "Plan", body: "You get a prioritised roadmap: what we will do, in what order, why, and how success will be measured." },
  { n: "03", title: "Execute", body: "Our specialists implement the work, from technical fixes and content to campaigns, outreach and automation." },
  { n: "04", title: "Measure & scale", body: "Monthly reporting and strategy reviews. We double down on what works and adjust what doesn't." },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="on-dark relative overflow-hidden bg-ink text-white">
        <div className="grid-backdrop pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black_15%,transparent_70%)]" aria-hidden />
        <div className="pointer-events-none absolute top-[-280px] right-[-200px] size-[720px] rounded-full border border-white/[0.06]" aria-hidden />
        <div className="pointer-events-none absolute top-[-160px] right-[-80px] size-[480px] rounded-full border border-white/[0.06]" aria-hidden />
        <div className="container-x relative grid grid-cols-[minmax(0,1fr)] items-center gap-14 pt-16 pb-20 md:pt-24 md:pb-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="animate-rise">
            <p className="eyebrow">Search · Strategy · AI · Operations</p>
            <h1 className="t-display mt-6">
              Get Found.
              <br />
              Get Chosen.
              <br />
              <span className="serif-accent text-signal">Grow.</span>
            </h1>
            <p className="lede mt-7 max-w-[560px]">
              We help ambitious businesses increase digital visibility, attract qualified customers, and build smarter operations through SEO, AI Search Optimization, and technology-driven growth solutions.
            </p>
            <div className="mt-9">
              <CtaButtons dark />
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-mist">
              <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-signal" />Google &amp; AI search visibility</li>
              <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-signal" />Packages from $499/month</li>
              <li className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-signal" />UK · US · Canada · Australia</li>
            </ul>
          </div>
          <div className="animate-rise [animation-delay:150ms]">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHeading
            eyebrow="Your growth partner"
            title={<>The operating engine behind <span className="serif-accent">growing businesses.</span></>}
          />
          <div data-reveal>
            <p className="lede">
              OPERZAA is a technology-enabled growth partner. We make your business visible where buyers search, help you convert that attention into revenue, and strengthen the operations that support growth.
            </p>
            <p className="mt-5 text-[17px] text-slate-ink">
              Most businesses don&apos;t need another channel or another tool. They need the right priorities, done properly. We combine search expertise, commercial thinking and practical automation so the work connects to outcomes you can see in your pipeline.
            </p>
            <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-3">
              {[
                { icon: Compass, k: "Visibility", v: "Be found in Google, Maps and AI answers." },
                { icon: LineChart, k: "Revenue", v: "Turn interest into qualified conversations." },
                { icon: Workflow, k: "Operations", v: "Serve customers and scale efficiently." },
              ].map((p) => (
                <div key={p.k} className="bg-white p-5">
                  <p.icon className="size-5 text-signal-ink" aria-hidden />
                  <p className="mt-4 font-semibold">{p.k}</p>
                  <p className="mt-1 text-[14.5px] leading-snug text-slate-ink">{p.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Challenges */}
      <section className="section bg-paper">
        <div className="container-x">
          <SectionHeading
            eyebrow="Problems we solve"
            title="Growth usually stalls for a handful of fixable reasons."
            lede="If any of these sound familiar, there is likely a clear, practical next step."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.map((c) => (
              <article key={c.title} className="card card-hover flex flex-col p-7" data-reveal>
                <c.icon className="size-6 text-ink" aria-hidden />
                <h3 className="t-3 mt-6">{c.title}</h3>
                <p className="mt-3 flex-1 text-[16px] text-slate-ink">{c.body}</p>
                <p className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-[13.5px] font-semibold text-signal-ink">
                  <ArrowRight className="size-4" aria-hidden /> {c.fix}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Four divisions */}
      <section className="section" id="services">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What we do"
              title="Four divisions. One growth partner."
              lede="Start with the capability you need most today. Add others as your business grows, without changing providers."
            />
            <ArrowLink href="/services/" className="shrink-0">All services</ArrowLink>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {divisions.map((d, i) => (
              <Link
                key={d.slug}
                href={`/services/${d.slug}/`}
                className={`group card card-hover relative flex flex-col p-8 sm:p-10 ${i === 0 ? "on-dark border-ink bg-ink text-white" : ""}`}
                data-reveal
              >
                <div className="flex items-start justify-between">
                  <span className={`flex size-12 items-center justify-center rounded ${i === 0 ? "bg-signal text-ink" : "bg-paper text-ink"}`}>
                    <d.icon className="size-6" aria-hidden />
                  </span>
                  <span className={`font-mono text-[12px] ${i === 0 ? "text-mist" : "text-mist"}`}>{d.number}</span>
                </div>
                {d.status && (
                  <span className="mt-8 w-fit rounded-sm bg-signal/15 px-2 py-1 font-mono text-[10.5px] tracking-[0.12em] text-signal uppercase">{d.status}</span>
                )}
                <h3 className={`${d.status ? "mt-3" : "mt-8"} text-[26px] leading-tight`}>{d.name}</h3>
                <p className={`mt-3 text-[16px] ${i === 0 ? "text-[#b5bdcc]" : "text-slate-ink"}`}>{d.summary}</p>
                <ul className={`mt-6 flex flex-wrap gap-2 text-[13px] ${i === 0 ? "text-[#d7dce6]" : "text-slate-ink"}`}>
                  {d.services.slice(0, 5).map((s) => (
                    <li key={s.name} className={`rounded-sm border px-2.5 py-1 ${i === 0 ? "border-white/15" : "border-line"}`}>{s.name}</li>
                  ))}
                  {d.services.length > 5 && <li className="px-1 py-1 text-mist">+{d.services.length - 5} more</li>}
                </ul>
                <span className={`mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold ${i === 0 ? "text-signal" : "text-ink"}`}>
                  Explore {d.shortName}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why OPERZAA */}
      <section className="section border-t border-line bg-paper">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Why OPERZAA"
              title="What makes us a different kind of partner."
              lede="We are not the cheapest option or the loudest. We aim to be the most useful: clear about what will work, honest about what won't, and focused on your commercial goals."
            />
            <div className="mt-8" data-reveal>
              <CtaButtons secondary={null} />
            </div>
          </div>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} data-reveal className="border-t border-ink/15 pt-6">
                <r.icon className="size-6 text-signal-ink" aria-hidden />
                <h3 className="t-3 mt-5">{r.title}</h3>
                <p className="mt-3 text-[16px] text-slate-ink">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured: SEO & AI Search */}
      <section className="on-dark section relative overflow-hidden bg-navy-900 text-white">
        <div className="grid-backdrop pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Featured service</p>
            <h2 className="t-2 mt-4" data-reveal>
              SEO &amp; AI Search Optimization. <span className="serif-accent text-signal">Be the answer.</span>
            </h2>
            <p className="lede mt-6" data-reveal>
              Buyers still search Google. Increasingly, they also ask ChatGPT, Perplexity, Gemini and Google&apos;s AI features to recommend a supplier. We help your business show up, and stand out, in both.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2" data-reveal>
              {["Technical SEO foundations", "Content built around buyer questions", "Local and map visibility", "Entity and structured data clarity", "Authority and digital PR", "AI visibility monitoring"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[15.5px] text-[#d7dce6]">
                  <span className="h-[2px] w-3.5 bg-signal" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row" data-reveal>
              <Link href={seoService.href} className="btn btn-primary">
                Explore SEO &amp; AI Search <ArrowRight className="arrow" aria-hidden />
              </Link>
              <Link href="/pricing/" className="btn btn-outline-light">
                Pricing from $499/month
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2" data-reveal>
            {[
              { k: "Traditional search", t: "Google & Bing", d: "Rank for the searches that signal buying intent, in organic results and the local map pack." },
              { k: "AI answers in search", t: "Google AI features", d: "Give AI summaries clear, trustworthy content to draw from when they answer questions about your field." },
              { k: "AI assistants", t: "ChatGPT, Gemini, Claude", d: "Help assistants understand who you are, what you do and why you are credible." },
              { k: "Answer engines", t: "Perplexity & others", d: "Earn mentions from the sources answer engines cite, and track how often your brand appears." },
            ].map((c) => (
              <div key={c.t} className="rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-6">
                <p className="font-mono text-[10.5px] tracking-[0.12em] text-mist uppercase">{c.k}</p>
                <p className="mt-3 text-[18px] font-semibold">{c.t}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#b5bdcc]">{c.d}</p>
              </div>
            ))}
            <p className="text-[13px] text-mist sm:col-span-2">
              We never guarantee rankings or AI citations. Search engines and AI platforms decide what they show; we focus on the factors you can influence.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Process */}
      <section className="section" id="process">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="A clear process from first call to measurable progress." align="center" />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <span className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-line md:block" aria-hidden />
            {process.map((s) => (
              <li key={s.n} className="relative" data-reveal>
                <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-ink bg-white font-mono text-[13px] font-medium">{s.n}</span>
                <h3 className="t-3 mt-6">{s.title}</h3>
                <p className="mt-3 text-[16px] text-slate-ink">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex justify-center" data-reveal>
            <Link href={ctas.assessment.href} className="btn btn-dark">
              Start with a free assessment <ArrowRight className="arrow" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Industries */}
      <section className="section bg-paper">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Industries"
              title="Built for businesses that win customers online."
              lede="Our approach adapts to how buyers search and decide in your sector."
            />
            <ArrowLink href="/industries/" className="shrink-0">All industries</ArrowLink>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}/`} className="group flex flex-col bg-white p-7 transition-colors hover:bg-ink hover:text-white" data-reveal>
                <div className="flex items-center justify-between">
                  <ind.icon className="size-6 text-signal-ink transition-colors group-hover:text-signal" aria-hidden />
                  <ArrowUpRight className="size-5 text-mist transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden />
                </div>
                <h3 className="t-3 mt-8">{ind.name}</h3>
                <p className="mt-2 text-[15px] text-slate-ink transition-colors group-hover:text-[#b5bdcc]">{ind.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Results & case studies */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Results & case studies"
            title="Proof, published properly."
            lede="We only publish results that are real, verifiable and shared with our clients' permission. Our first case studies are in preparation. Until then, we are happy to walk you through our methodology, sample reporting and how we would approach your business on a call."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <Placeholder key={n} label={`Case study ${n} · Placeholder`}>
                <p className="font-semibold text-ink">Client name, industry and market</p>
                <p className="mt-2">Challenge, what OPERZAA did, and verified results, added once a client approves publication.</p>
              </Placeholder>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr]">
            <Placeholder label="Testimonial · Placeholder">
              <p>A genuine client testimonial with name, role and company will appear here once supplied and approved. We do not publish invented quotes.</p>
            </Placeholder>
            <div className="flex flex-col justify-between rounded-[var(--radius-card)] bg-ink p-6 text-white">
              <p className="text-[17px] leading-snug font-semibold">See what we would focus on for your business.</p>
              <Link href={ctas.assessment.href} className="link-arrow mt-6 text-[15px] text-white hover:text-signal">
                Get a free assessment <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="section border-t border-line bg-paper" id="faq">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions business owners ask us." />
            <p className="mt-6 text-[16px] text-slate-ink" data-reveal>
              Something else on your mind?{" "}
              <Link href="/contact/" className="font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4">
                Ask our team
              </Link>
              .
            </p>
          </div>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      {/* 11. Final CTA */}
      <CtaBand
        title={<>Ready to get found, get chosen <span className="serif-accent text-signal">and grow?</span></>}
      />
    </>
  );
}



