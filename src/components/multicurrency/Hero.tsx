import { ArrowRightIcon } from "@/components/icons/Icons";

const currencyCards = [
  { code: "USD", flag: "🇺🇸", amount: "1,420.60" },
  { code: "EUR", flag: "🇪🇺", amount: "1,525.00" },
  { code: "GBP", flag: "🇬🇧", amount: "2,500.00" },
  { code: "NGN", flag: "🇳🇬", amount: "11,900,000" },
];

export default function Hero() {
  return (
    <section className="bg-[#190a33] pb-16 pt-10 text-center">
      <div className="mx-auto max-w-3xl px-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white">
          🪙 Multi-currency account
        </div>

        <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
          One account for all your global currencies
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-white/60">
          150+ Countries. 35+ Currencies. One account.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/sign-up"
            className="inline-flex items-center gap-2 rounded-full bg-[#ec4ea0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d63d8d]"
          >
            Open account
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          <a
            href="/pricing"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            See Pricing
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-3 px-5 sm:grid-cols-4">
        {currencyCards.map((card) => (
          <div
            key={card.code}
            className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-left"
          >
            <span className="text-lg">{card.flag}</span>
            <div>
              <p className="text-xs font-semibold text-[#190a33]">
                {card.code}
              </p>
              <p className="text-xs text-[#190a33]/50">{card.amount}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-xs justify-center px-5">
        <div className="aspect-[9/16] w-full max-w-[220px] rounded-3xl bg-gradient-to-br from-[#0e0420] to-[#2c1854] shadow-2xl ring-1 ring-white/10" />
      </div>

      <div className="mx-auto mt-12 max-w-md px-5">
        <p className="text-base font-medium text-white">
          Loved by more than 5 millions users
        </p>
        <p className="mt-1 text-sm text-white/50">
          5 millions+ reviews across all platforms
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <span className="flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-white">
            App Store · 4.9
          </span>
          <span className="flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-white">
            Google Play · 4.7
          </span>
        </div>
      </div>
    </section>
  );
}
