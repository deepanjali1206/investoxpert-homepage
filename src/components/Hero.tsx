
"use client";

import { useState } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";

type SearchTab = "Buy" | "Rent" | "AI";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<SearchTab>("Buy");
  const [propertyType, setPropertyType] = useState("Residential");
  const [location, setLocation] = useState("");

  function handleSearch() {
    const params = new URLSearchParams({
      purpose: activeTab,
      type: propertyType,
      location,
    });

    window.location.href = `/properties?${params.toString()}`;
  }

  return (
    <section
      className="relative flex min-h-[760px] items-center bg-cover bg-center px-5 pb-20 pt-32 md:px-10"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(10,20,35,0.85), rgba(10,20,35,0.25)), url('/assets/images/hero-family.jpg')",
      }}
    >
      <div className="mx-auto w-full max-w-7xl">


        <div className="max-w-2xl text-white">
          <span className="mb-5 inline-block rounded-full border border-white/40 px-4 py-2 text-sm">
            Your Trusted Real Estate Partner
          </span>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            India's #1 Real Estate Partner
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-white/80 md:text-lg">
            Discover your dream property with expert guidance and
            trusted real estate solutions.
          </p>

          <a
            href="#contact"
            className="mt-7 inline-block rounded-full bg-amber-400 px-7 py-3 font-semibold text-black transition hover:bg-amber-300"
          >
            Contact Us
          </a>
        </div>

        
        <div className="mt-14 max-w-5xl rounded-2xl bg-white p-5 shadow-2xl md:p-7">

    
          <div className="mb-6 flex gap-6 border-b border-gray-200">
            {(["Buy", "Rent", "AI"] as SearchTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-base font-semibold transition ${
                  activeTab === tab
                    ? "border-b-2 border-amber-500 text-amber-600"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_1.4fr_auto]">

            
            <div className="relative">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Property Type
              </label>

              <div className="relative">
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-4 py-3 pr-10 text-gray-700 outline-none focus:border-amber-500"
                >
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Plot</option>
                </select>

                <ChevronDown
                  size={18}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                />
              </div>
            </div>

          
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Location
              </label>

              <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-3 focus-within:border-amber-500">
                <MapPin size={19} className="shrink-0 text-gray-400" />

                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter city, area or location"
                  className="w-full text-sm text-gray-700 outline-none"
                />
              </div>
            </div>

          
            <div className="flex items-end">
              <button
                onClick={handleSearch}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 font-semibold text-white transition hover:bg-slate-700"
              >
                <Search size={18} />
                Browse Properties
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
