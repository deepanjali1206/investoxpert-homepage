
import { Play, Quote } from "lucide-react";

const stories = [
  {
    city: "InvestoXpert in Mumbai",
    image: "photo-1511895426328-dc8714191300",
  },
  {
    city: "InvestoXpert in Gurugram",
    image: "photo-1521737711867-e3b97375f902",
  },
  {
    city: "InvestoXpert in Pune",
    image: "photo-1531123897727-8f129e1688ce",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#071714] px-5 py-20 text-white lg:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <p className="section-label">VIDEO TESTIMONIALS</p>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Their Stories Say It Best
          </h2>
          <p className="mt-5 leading-8 text-white/65">
            Hear from the families and investors who trusted us with
            one of life's most important decisions.
          </p>
          <a href="#contact"
            className="mt-8 inline-block rounded-full bg-[#ed3970] px-7 py-3 font-semibold">
            Watch All Stories
          </a>
        </div>

        <div className="rounded-2xl bg-white p-7 text-gray-800 md:p-10">
          <Quote size={35} className="text-[#ed3970]" />
          <p className="mt-5 text-lg leading-8 md:text-2xl">
            "Buying a home seemed difficult at first, but the InvestoXpert
            team made everything easy to understand. They guided us at
            every step and helped us make the right decision without
            any pressure."
          </p>
          <p className="mt-5 font-semibold">
            — Rahul & Neha Malhotra
          </p>
          <p className="text-sm text-gray-500">Homebuyers, Noida</p>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-[1400px] gap-5 sm:grid-cols-3">
        {stories.map((story) => (
          <div key={story.city}
            className="group relative overflow-hidden rounded-xl">
            <img
              src={`https://images.unsplash.com/${story.image}?auto=format&fit=crop&w=800&q=80`}
              alt={story.city}
              className="h-56 w-full object-cover opacity-70 transition group-hover:opacity-100"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ed3970]">
                <Play fill="white" size={21}/>
              </span>
              <p className="mt-4 font-semibold text-white">{story.city}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
