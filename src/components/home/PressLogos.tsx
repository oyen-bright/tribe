const brands = ["Bloomberg", "TechCrunch", "Forbes", "Techloy"];

export default function PressLogos() {
  return (
    <section className="bg-[#190a33] pb-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-5">
        <p className="text-sm text-white/40">As featured in</p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-lg font-semibold text-white/40 transition-colors hover:text-white/70"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
