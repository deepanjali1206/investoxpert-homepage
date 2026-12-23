
const events = [
  {
    name: "Mappic 2025",
    city: "Delhi",
    people: "150+ Attendees",
    image: "photo-1511795409834-ef04bbd61622",
  },
  {
    name: "InvestoXpert Property Expo",
    city: "Noida",
    people: "350+ Attendees",
    image: "photo-1511578314322-379afb476865",
  },
  {
    name: "Maha Property Day 2024",
    city: "Noida",
    people: "500+ Attendees",
    image: "photo-1517245386807-bb43f82c33c4",
  },
];

export default function EventsSection() {
  return (
    <section className="bg-white px-5 py-20 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <p className="section-label">PAST EVENTS</p>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="section-title max-w-md">
            Meet, Learn & Grow Together
          </h2>
          <p className="max-w-md text-gray-500">
            We bring homebuyers, investors, and experts together through
            events that help you learn, connect, and make better property decisions.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {events.map((event) => (
            <article key={event.name} className="overflow-hidden rounded-xl bg-[#f6f6f6]">
              <img
                src={`https://images.unsplash.com/${event.image}?auto=format&fit=crop&w=900&q=80`}
                alt={event.name}
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold">{event.name}</h3>
                <div className="mt-4 flex justify-between text-sm text-gray-500">
                  <span>{event.city}</span>
                  <span>{event.people}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a href="#contact" className="font-semibold text-[#ed3970]">
            View All Events →
          </a>
        </div>
      </div>
    </section>
  );
}
