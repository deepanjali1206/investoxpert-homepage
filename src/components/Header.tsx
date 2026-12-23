
"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    "Home",
    "Buy",
    "Rent",
    "Projects",
    "About Us",
    "Contact",
  ];

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">

        <a href="/" className="text-2xl font-bold tracking-tight text-white">
          Investo<span className="text-amber-400">Xpert</span>
        </a>

  
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item}
              href={item === "Home" ? "/" : `#${item.toLowerCase().replaceAll(" ", "-")}`}
              className="text-sm font-medium text-white transition hover:text-amber-400"
            >
              {item}
            </a>
          ))}
        </nav>

       
        <a
          href="#contact"
          className="hidden rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition hover:bg-amber-300 md:block"
        >
          Contact Us
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

   
      {menuOpen && (
        <nav className="mx-5 flex flex-col gap-4 rounded-xl bg-slate-900 p-5 md:hidden">
          {navigation.map((item) => (
            <a
              key={item}
              href={item === "Home" ? "/" : `#${item.toLowerCase().replaceAll(" ", "-")}`}
              onClick={() => setMenuOpen(false)}
              className="text-white hover:text-amber-400"
            >
              {item}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)} className="font-semibold text-amber-400">
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}
