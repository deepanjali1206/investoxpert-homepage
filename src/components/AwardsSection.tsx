
import { Award, ArrowUpRight } from "lucide-react";

const awards = [
  {
    title: "Excellent Iconic Real Estate Consultancy",
    description: "Awarded at ET Now Business Conclave & Awards",
    year: "2025",
  },
  {
    title: "Excellence in Real Estate Consultancy",
    description: "Awarded in ET Leadership Excellence Awards (North)",
    year: "2025",
  },
  {
    title: "Emerging Proptech Brand of the Year",
    description: "Awarded at ET Young Industry Leaders Awards",
    year: "2025",
  },
  {
    title: "Excellence in Real Estate Advisory Services",
    description: "Awarded in Times Realty & Infrastructure Conclave",
    year: "2024",
  },
];

export default function AwardsSection() {
  return (
    <section className="bg-white px-5 py-20 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <p className="section-label">AWARD & RECOGNITION</p>
        <h2 className="section-title">A Decade of Trust. A Legacy of Excellence.</h2>
        <p className="mt-4 max-w-2xl text-gray-500">
          Our achievements are a reflection of the trust of our clients,
          the strength of our partnerships, and our commitment to raising
          industry standards.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {awards.map((award) => (
            <article key={award.title}
              className="flex gap-5 rounded-xl border border-gray-100 bg-[#fafafa] p-7 transition hover:border-pink-200 hover:shadow-lg">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-pink-50 text-[#ed3970]">
                <Award size={29} />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                  Award · {award.year}
                </span>
                <h3 className="mt-2 text-lg font-bold">{award.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {award.description}
                </p>
                <a href="#contact"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#ed3970]">
                  Read more <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href="#contact" className="font-semibold text-[#ed3970]">
            Click here to view all awards →
          </a>
        </div>
      </div>
    </section>
  );
}
