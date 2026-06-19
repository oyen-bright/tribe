const brands = ["Asana", "Uber", "Notion", "Stripe", "Framer"];

export default function PressLogos() {
  return (
    <section className="border-y border-slate-100 bg-white py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 sm:flex-row sm:justify-between sm:px-8">
        <p className="shrink-0 text-sm font-medium text-slate-400">
          Trusted by teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-lg font-semibold text-slate-300 transition-colors hover:text-slate-500"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
