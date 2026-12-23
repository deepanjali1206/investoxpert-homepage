
import {
  Search, Users, House, Landmark, KeyRound, Headset,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Select Property",
    subtitle: "Find Your Perfect Match",
    description: "Browse verified properties and choose the one that fits your needs and budget.",
    icon: Search,
  },
  {
    number: "02",
    title: "Meet Our Expert",
    subtitle: "Guidance Every Step of the Way",
    description: "Get expert advice to help you make the right decision with confidence.",
    icon: Users,
  },
  {
    number: "03",
    title: "Visit Property",
    subtitle: "See It for Yourself",
    description: "Schedule a visit and experience the property firsthand before making your choice.",
    icon: House,
  },
  {
    number: "04",
    title: "Loan Assistance",
    subtitle: "Easy Financing Options",
    description: "We help you find the right home loan with guidance throughout the process.",
    icon: Landmark,
  },
  {
    number: "05",
    title: "Book Your Home",
    subtitle: "Make It Yours",
    description: "Complete the paperwork with our support and book your new home.",
    icon: KeyRound,
  },
  {
    number: "06",
    title: "Customer Support",
    subtitle: "We're Here for You",
    description: "Even after your purchase, we're here to help with any questions or assistance you need.",
    icon: Headset,
  },
];

export default function InvestmentJourney() {
  return (
    <section className="bg-[#f7f7f7] px-5 py-24 lg:px-12">
      <div className="mx-auto max-w-[1200px]">
        <p className="section-label text-center">OUR INVESTMENT JOURNEY</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-center text-4xl font-bold leading-tight md:text-5xl">
          Buy Your Dream Home <span className="text-[#ed3970]">With Confidence</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-gray-500">
          Finding the right home doesn't have to be complicated.
          Our team guides you from property search to home ownership.
        </p>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <article key={step.number}
                className="relative rounded-xl bg-white p-7 shadow-sm">
                <span className="text-4xl font-extrabold text-pink-100">
                  {step.number}
                </span>
                <div className="absolute right-7 top-7 flex h-12 w-12 items-center justify-center rounded-full bg-pink-50 text-[#ed3970]">
                  <Icon size={23}/>
                </div>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm font-semibold text-[#ed3970]">
                  {step.subtitle}
                </p>
                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
