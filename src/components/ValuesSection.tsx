
import {
  HeartHandshake, ShieldCheck, Users, Trophy,
} from "lucide-react";

const values = [
  {
    title: "Integrity",
    icon: ShieldCheck,
    description: "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
  },
  {
    title: "Accountability",
    icon: HeartHandshake,
    description: "We take responsibility for outcomes, approaching every challenge with initiative and a solutions-first mindset.",
  },
  {
    title: "Client Commitment",
    icon: Users,
    description: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
  },
  {
    title: "Excellence",
    icon: Trophy,
    description: "We continuously raise our standards and strive for exceptional execution in everything we do.",
  },
];

export default function ValuesSection() {
  return (
    <section className="bg-white px-5 py-24 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <p className="section-label">OUR COMMITMENT. OUR GROWTH.</p>
        <h2 className="section-title">What We Stand For</h2>
        <p className="mt-4 text-gray-500">
          Guiding every interaction, every relationship, every outcome.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <article key={value.title}
                className="rounded-xl border border-gray-100 p-7 transition hover:border-pink-200 hover:shadow-lg">
                <Icon size={34} className="text-[#ed3970]"/>
                <h3 className="mt-6 text-xl font-bold">{value.title}</h3>
                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
