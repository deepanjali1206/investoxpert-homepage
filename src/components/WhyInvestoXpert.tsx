
import {
  ShieldCheck,
  Target,
  SearchCheck,
  Headset,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Verified Network",
    description:
      "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
  },
  {
    icon: Target,
    title: "Strategic Advisory",
    description:
      "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
  },
  {
    icon: SearchCheck,
    title: "Research-Led Insights",
    description:
      "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
  },
  {
    icon: Headset,
    title: "End-to-End Assistance",
    description:
      "From property selection to post-sales support, we stay with you throughout your investment journey.",
  },
];

export default function WhyInvestoXpert() {
  return (
    <section id="about" className="bg-[#071714] px-5 py-24 text-white lg:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="section-label">WHY INVESTOXPERT</p>
          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="mt-6 leading-8 text-white/65">
            Backed by market expertise, trusted partnerships, and a client-first
            approach, we help investors make informed real estate decisions
            with confidence.
          </p>
          <a href="#contact"
            className="mt-8 inline-block rounded-full bg-[#ed3970] px-7 py-3 font-semibold text-white">
            Know more about us →
          </a>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <article key={reason.title}
                className="border-b border-white/15 pb-7">
                <Icon size={32} className="text-[#ed3970]" />
                <h3 className="mt-5 text-xl font-bold">{reason.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
