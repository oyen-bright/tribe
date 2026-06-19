import { ArrowRightIcon } from "@/components/icons/Icons";

const regions = ["All regions", "Asia", "Europe", "Americas", "Africa", "Oceania"];

const countries = [
  { name: "Austria", flag: "🇦🇹" },
  { name: "Belgium", flag: "🇧🇪" },
  { name: "Croatia", flag: "🇭🇷" },
  { name: "Czech Republic", flag: "🇨🇿" },
  { name: "Denmark", flag: "🇩🇰" },
  { name: "Finland", flag: "🇫🇮" },
  { name: "France", flag: "🇫🇷" },
  { name: "Germany", flag: "🇩🇪" },
];

export default function CountryCoverage() {
  return (
    <section className="bg-[#f4f3f7] py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm font-semibold text-[#ec4ea0]">Country coverage</p>
        <h2 className="mt-3 max-w-md text-3xl font-semibold tracking-tight text-[#190a33] sm:text-4xl">
          Send money to 150+ countries with 3ribe
        </h2>

        <div className="mt-8 flex flex-wrap gap-2">
          {regions.map((region, index) => (
            <button
              key={region}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                index === 0
                  ? "bg-[#190a33] text-white"
                  : "bg-white text-[#190a33]/70 hover:bg-[#190a33]/5"
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="grid grid-cols-2 gap-y-5">
            {countries.map((country) => (
              <div key={country.name} className="flex items-center gap-3">
                <span className="text-xl">{country.flag}</span>
                <span className="text-sm text-[#190a33]">{country.name}</span>
              </div>
            ))}
          </div>

          <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-3xl bg-white">
            <svg viewBox="0 0 400 220" className="h-full w-full text-[#190a33]/15">
              <rect width="400" height="220" fill="none" />
              {Array.from({ length: 12 }).map((_, row) =>
                Array.from({ length: 24 }).map((_, col) => (
                  <circle
                    key={`${row}-${col}`}
                    cx={10 + col * 16}
                    cy={10 + row * 18}
                    r="2"
                    fill="currentColor"
                  />
                )),
              )}
            </svg>
          </div>
        </div>

        <a
          href="/coverage"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#190a33]"
        >
          See full list of coverage
          <ArrowRightIcon className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
