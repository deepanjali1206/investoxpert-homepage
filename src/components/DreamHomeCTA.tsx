
import { ArrowRight } from "lucide-react";

export default function DreamHomeCTA() {
  return (
    <section className="relative overflow-hidden bg-[#f3f0f0] px-5 py-20 lg:px-12">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-10 md:flex-row md:justify-between">
        <div className="max-w-2xl">
          <p className="section-label">YOUR DREAM HOME</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
            Your dream home is just
            <span className="text-[#ed3970]"> one connection away.</span>
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-gray-600">
            A personalized experience, expert guidance, and the right
            opportunities, all connected to help you invest with confidence.
          </p>
          <a href="#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#ed3970] px-8 py-4 font-semibold text-white hover:bg-[#ce245a]">
            Connect With Us Now <ArrowRight size={18}/>
          </a>
        </div>

        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
          alt="Modern dream home"
          className="h-64 w-full max-w-lg rounded-2xl object-cover shadow-xl md:h-80"
        />
      </div>
    </section>
  );
}
