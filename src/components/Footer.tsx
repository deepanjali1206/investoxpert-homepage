
export default function Footer() {
  return (
    <footer className="bg-[#071714] px-5 py-16 text-white lg:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-12 sm:grid-cols-2 lg:grid-cols-4">

        
        <div className="lg:col-span-2">
          <a href="#home" className="text-3xl font-extrabold">
            Investo<span className="text-[#ed3970]">Xpert</span>
          </a>

          <p className="mt-6 max-w-md text-sm leading-7 text-white/60">
            InvestoXpert is one of the fastest growing companies in the
            real estate arena, offering comprehensive real estate solutions
            to fulfill the diverse requirements of customers.
          </p>

         
          <div className="mt-6 flex gap-4">
            <a href="#contact" aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 font-bold hover:bg-pink-500">
              f
            </a>

            <a href="#contact" aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-sm font-bold hover:bg-pink-500">
              IG
            </a>

            <a href="#contact" aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 font-bold hover:bg-pink-500">
              in
            </a>
          </div>
        </div>

    
        <div>
          <h3 className="text-lg font-bold">Contact Us</h3>

          <p className="mt-5 text-sm leading-7 text-white/60">
            C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301
          </p>

          <p className="mt-4 text-sm text-white/60">
            CALL US: 9880083870
          </p>

          <p className="mt-3 text-sm text-white/60">
            MAIL US: info@investoxpert.com
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold">Explore</h3>

          <div className="mt-5 flex flex-col gap-4 text-sm text-white/60">
            {[
              ["Home", "#home"],
              ["About Us", "#about"],
              ["Projects", "#projects"],
              ["Insights", "#insights"],
              ["Contact Us", "#contact"],
              ["Privacy Policy", "#contact"],
              ["Careers", "#contact"],
              ["Blog", "#insights"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="flex items-center justify-between hover:text-pink-400"
              >
                {label}
                <span>↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>

     
      <div className="mx-auto mt-14 flex max-w-[1400px] flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-white/50 md:flex-row">
        <p>
© 2026 InvestoXpert. All Rights Reserved.
        </p>

        <p>Designed for a better real estate experience.</p>
      </div>
    </footer>
  );
}
