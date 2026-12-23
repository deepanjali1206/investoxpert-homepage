
import { MapPin, Phone, Mail } from "lucide-react";

const offices = [
  {
    type: "Head Office",
    city: "Noida HQ",
    address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
  },
  {
    type: "Experience Centre",
    city: "Gurgaon",
    address: "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
  },
  {
    type: "Experience Centre",
    city: "Dubai",
    address: "2107, Conrad Business Towers, Sheikh Zayed Road, Dubai, UAE",
  },
  {
    type: "Experience Centre",
    city: "Mumbai (Thane West)",
    address: "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane West, Mumbai",
  },
  {
    type: "Head Office",
    city: "Pune",
    address: "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045",
  },
  {
    type: "Head Office",
    city: "Bangalore",
    address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru",
  },
  {
    type: "Head Office",
    city: "Hyderabad",
    address: "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, Hyderabad",
  },
  {
    type: "Head Office",
    city: "Kolkata",
    address: "Mani Casadona, Unit No. 5WS2E, Newtown, Kolkata, West Bengal",
  },
];

export default function OurPresence() {
  return (
    <section className="bg-[#f5f7f6] px-5 py-20 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <p className="section-label">OUR PRESENCE</p>
        <h2 className="section-title">Across Cities. United by Expertise.</h2>
        <p className="mt-4 max-w-2xl text-gray-500">
          Our growing presence across India allows us to deliver local
          market insights and personalized support wherever your real
          estate journey takes you.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <article key={office.city}
              className="rounded-xl bg-white p-6 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#ed3970]">
                {office.type}
              </span>
              <h3 className="mt-3 text-xl font-bold">{office.city}</h3>
              <p className="mt-3 min-h-20 text-sm leading-6 text-gray-500">
                {office.address}
              </p>
              <div className="mt-4 space-y-3 border-t pt-4 text-xs text-gray-500">
                <p className="flex gap-2"><Phone size={14}/> +91 98800 83870</p>
                <p className="flex gap-2"><Mail size={14}/> info@investoxpert.com</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
                <a href="https://www.google.com/maps/search/?api=1&query=InvestoXpert"
                  target="_blank" rel="noreferrer"
                  className="text-[#ed3970]">
                  <MapPin size={14} className="mr-1 inline"/> View on Maps
                </a>
                <a href="#contact" className="text-gray-800">
                  Book Appointment
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 rounded-xl bg-[#101b19] p-8 text-center text-white md:grid-cols-4">
          {[
            ["8", "Experience Centres"],
            ["200+", "Investment Advisors"],
            ["5,000+", "Client Meetings"],
            ["Pan India", "National Reach"],
          ].map(([number, label]) => (
            <div key={label}>
              <h3 className="text-3xl font-bold text-[#ed3970]">{number}</h3>
              <p className="mt-2 text-sm text-white/70">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
