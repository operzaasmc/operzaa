import { Compass, Eye, Gauge, Cpu, Cog, Target, Handshake, UserRound } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { PageHero, SectionHeading, CtaBand, CtaButtons, Placeholder } from "@/components/ui";
import { site } from "@/content/site";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "OPERZAA combines growth strategy, human expertise, modern technology and AI to help businesses build visibility, revenue and efficient operations.",
  path: "/about/",
});

const philosophy = [
  { icon: Gauge, title: "Growth should be measurable.", body: "Every engagement has agreed goals and honest reporting, so you can see what's working and what isn't." },
  { icon: Cpu, title: "Technology should solve real problems.", body: "We use AI and automation where they save time, reduce errors or improve the customer experience, not for novelty." },
  { icon: Cog, title: "Strong operations support sustainable growth.", body: "More leads mean little if follow-up, service and processes can't keep up. We look at the whole system." },
  { icon: Target, title: "Every business deserves a strategy built around its objectives.", body: "No templated packages pretending to be strategy. Priorities are set by your goals, market and starting point." },
  { icon: Handshake, title: "Long-term partnerships matter more than short-term transactions.", body: "We would rather tell you something isn't worth doing than sell work that won't deliver." },
];

const approach = [
  { n: "01", title: "Understand the business first", body: "Before recommending anything, we learn how you win customers, where growth stalls and what success looks like for you." },
  { n: "02", title: "Prioritise by impact", body: "We focus on the few actions most likely to move your commercial results, and explain the reasoning." },
  { n: "03", title: "Combine people and technology", body: "Specialists do the strategic and creative work; automation handles the repetitive parts." },
  { n: "04", title: "Report honestly, improve continuously", body: "Clear monthly reporting, open conversations about results, and a plan that adapts to the data." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About OPERZAA"
        title={<>We help businesses get found, win customers and <span className="serif-accent text-signal">run better.</span></>}
        lede="OPERZAA exists to help businesses navigate an increasingly competitive digital environment."
        crumbs={[{ name: "About", path: "/about/" }]}
      >
        <CtaButtons dark />
      </PageHero>

      {/* Who we are */}
      <section className="section" id="who-we-are">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <SectionHeading eyebrow="Who we are" title={<>A technology-enabled <span className="serif-accent">growth partner.</span></>} />
          <div className="space-y-5 text-[17.5px] leading-relaxed text-slate-ink" data-reveal>
            <p className="text-[20px] leading-snug text-ink">
              We combine digital growth strategies, human expertise, modern technology and AI-powered solutions to help businesses build visibility, generate revenue and operate more efficiently.
            </p>
            <p>
              Our work starts where most buying journeys now begin: search. We help businesses appear in Google and in AI assistants such as ChatGPT and Perplexity, then make sure that visibility turns into qualified enquiries.
            </p>
            <p>
              Because growth rarely stops at marketing, we also support the operations behind it: sales development and CRM, customer support and success, and the automation that connects them.
            </p>
            <p>
              {site.name} is based in {site.basedIn} and works with businesses in the United Kingdom, United States, Canada, Australia and other international markets.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="on-dark bg-ink text-white">
        <div className="container-x grid md:grid-cols-2">
          <div className="border-white/10 py-16 md:border-r md:py-24 md:pr-12" data-reveal>
            <Compass className="size-7 text-signal" aria-hidden />
            <p className="eyebrow mt-8">Our mission</p>
            <p className="mt-5 text-[26px] leading-snug font-semibold tracking-tight sm:text-[30px]">
              To help ambitious businesses become easier to find, easier to choose and easier to run, through practical strategy, expert execution and useful technology.
            </p>
          </div>
          <div className="border-t border-white/10 py-16 md:border-t-0 md:py-24 md:pl-12" data-reveal>
            <Eye className="size-7 text-signal" aria-hidden />
            <p className="eyebrow mt-8">Our vision</p>
            <p className="mt-5 text-[26px] leading-snug font-semibold tracking-tight sm:text-[30px]">
              To be the operating engine behind growing businesses: the partner they rely on for visibility, revenue and operational excellence as they scale.
            </p>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section" id="approach">
        <div className="container-x">
          <SectionHeading eyebrow="Our approach" title="How we work with clients." lede="Clear thinking first, then disciplined execution." />
          <ol className="mt-12 grid gap-4 md:grid-cols-2">
            {approach.map((a) => (
              <li key={a.n} className="card flex gap-6 p-7" data-reveal>
                <span className="font-mono text-[13px] text-signal-ink">{a.n}</span>
                <div>
                  <h3 className="t-3">{a.title}</h3>
                  <p className="mt-3 text-[16px] text-slate-ink">{a.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Philosophy / values */}
      <section className="section bg-paper" id="values">
        <div className="container-x">
          <SectionHeading eyebrow="Our values" title="What we believe." />
          <div className="mt-12 divide-y divide-line border-y border-line">
            {philosophy.map((p) => (
              <div key={p.title} className="grid gap-4 py-8 md:grid-cols-[auto_1fr_1.2fr] md:items-baseline md:gap-10" data-reveal>
                <p.icon className="size-6 text-signal-ink" aria-hidden />
                <h3 className="t-3">{p.title}</h3>
                <p className="text-[16.5px] text-slate-ink">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section" id="leadership">
        <div className="container-x">
          <SectionHeading
            eyebrow="Leadership team"
            title="The people behind OPERZAA."
            lede="Leadership profiles will be published here with real names, roles and backgrounds."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Founder & CEO", "Head of Growth & SEO", "Head of Operations"].map((role) => (
              <Placeholder key={role} label="Placeholder profile">
                <div className="flex aspect-[4/3] items-center justify-center rounded bg-paper-2">
                  <UserRound className="size-12 text-[#b9bfcb]" aria-hidden />
                </div>
                <p className="mt-4 font-semibold text-ink">Name to be added</p>
                <p className="text-[14px]">{role} (role title to be confirmed)</p>
                <p className="mt-2 text-[14px]">Short bio, experience and LinkedIn link.</p>
              </Placeholder>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Let's talk about where your business is going next." />
    </>
  );
}
