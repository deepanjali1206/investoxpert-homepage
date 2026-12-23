
import { ArrowUpRight } from "lucide-react";

const cities = [
  { name: "Gurgaon", price: "₹16,500", image: "photo-1486406146926-c627a92ad1ab" },
  { name: "Noida", price: "₹6,250", image: "photo-1497366754035-f200968a6e72" },
  { name: "Pune", price: "₹9,200", image: "photo-1511818966892-d7d671e672a2" },
  { name: "Mumbai", price: "₹27,000", image: "photo-1519501025264-65ba15a82390" },
  { name: "Bangalore", price: "₹11,000", image: "photo-1480714378408-67cf0d13bc1b" },
];

export default function MarketSection() {
  return (
    <section id="markets" className="bg-white px-5 py-20 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <p className="section-label">EXPLORE MARKET</p>
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="section-title max-w-xl">
            Fastest Growing Real Estate Markets in India
          </h2>
          <p className="max-w-md text-gray-500">
            Explore high potential cities driving India's real estate growth
            and investment returns.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {cities.map((city) => (
            <article key={city.name} className="group overflow-hidden rounded-xl bg-[#f7f7f7]">
              <img
                src={`https://images.unsplash.com/${city.image}?auto=format&fit=crop&w=700&q=80`}
                alt={`${city.name} real estate`}
                className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold">{city.name}</h3>
                <p className="mt-2 text-sm text-gray-500">
                  Avg Price {city.price}/ sq. ft.
                </p>
                <a href="#contact"
                  className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4 text-sm font-semibold text-[#ed3970]">
                  Explore {city.name} <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-xs text-gray-400">
          Average prices shown as represented in the supplied design reference.
        </p>
      </div>
    </section>
  );
}
