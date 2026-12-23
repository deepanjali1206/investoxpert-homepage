
import { ArrowUpRight, MapPin } from "lucide-react";

const projects = [
  {
    name: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    price: "₹ 4.97 Cr* Onwards",
    type: "3,4 BHK",
    tag: "Luxury",
    image: "photo-1600585154340-be6161a56a0c",
    possession: "Dec 2027",
    score: "9.2/10",
  },
  {
    name: "Ace The Nest Noida",
    location: "Sector 22A, Greater Noida",
    price: "₹ 55 Lakhs* Onwards",
    type: "1 BHK residences",
    tag: "New Launch",
    image: "photo-1600607687939-ce8a6c25118c",
    possession: "Dec 2026",
    score: "9.5/10",
  },
  {
    name: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    price: "₹ 2.93 Cr* Onwards",
    type: "2,4 BHK residences",
    tag: "Premium",
    image: "photo-1600566753086-00f18fb6b3ea",
    possession: "Dec 2026",
    score: "9.8/10",
  },
  {
    name: "Emaar Urban Oasis",
    location: "Sector 71, Gurgaon",
    price: "₹ 4 Cr* Onwards",
    type: "3,4 BHK residences",
    tag: "High ROI",
    image: "photo-1600607687644-c7171b42498f",
    possession: "Dec 2027",
    score: "9.5/10",
  },
];

const imageUrl = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=85`;

export default function FeaturedProjects() {
  return (
    <section id="projects" className="bg-[#f8f8f8] px-5 py-20 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <p className="section-label">FEATURED PROJECTS</p>
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <h2 className="section-title">Featured Project in Gurgaon</h2>
            <p className="mt-3 text-gray-500">
              Curated opportunities matching your search.
            </p>
          </div>
          <a href="#contact" className="font-semibold text-[#ed3970]">
            View All Projects →
          </a>
        </div>

        <div className="mb-7 flex flex-wrap gap-3">
          {["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"].map((tag) => (
            <span key={tag}
              className="rounded-full border border-gray-200 bg-white px-5 py-2 text-sm text-gray-600">
              {tag}
            </span>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <article key={project.name}
              className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative">
                <img src={imageUrl(project.image)} alt={project.name}
                  className="h-56 w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#ed3970]">
                  {project.tag}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                <p className="mt-2 flex items-center gap-1 text-sm text-gray-500">
                  <MapPin size={15} /> {project.location}
                </p>
                <p className="mt-5 text-xl font-bold text-gray-900">{project.price}</p>
                <p className="mt-2 text-sm text-gray-500">{project.type}</p>
                <div className="mt-4 flex justify-between border-t pt-4 text-xs text-gray-500">
                  <span>Possession: {project.possession}</span>
                  <span>Score: {project.score}</span>
                </div>
                <a href="#contact"
                  className="mt-5 flex items-center justify-between rounded-lg bg-[#171c20] px-4 py-3 text-sm font-semibold text-white">
                  View Details <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
