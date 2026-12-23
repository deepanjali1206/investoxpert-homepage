
const developers = [
  "DLF",
  "M3M",
  "EMAAR",
  "GODREJ",
  "SOBHA",
  "ACE",
];

export default function TrustedDevelopers() {
  return (
    <section className="bg-white px-5 py-14 lg:px-12">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <h2 className="max-w-44 text-xl font-bold text-gray-900">
            Our Trusted Developers
          </h2>

          <div className="grid w-full grid-cols-3 items-center gap-6 md:flex md:flex-1 md:justify-around">
            {developers.map((name) => (
              <div key={name}
                className="text-center text-xl font-extrabold tracking-wider text-gray-500">
                {name}
              </div>
            ))}
          </div>

          <p className="whitespace-nowrap text-sm font-semibold text-[#ed3970]">
            + 50 More
          </p>
        </div>
      </div>
    </section>
  );
}
