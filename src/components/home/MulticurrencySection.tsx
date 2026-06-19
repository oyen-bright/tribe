import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/Icons";

const balances = [
  { code: "USD", flag: "🇺🇸", label: "United States dollar", amount: "10,650.00" },
  { code: "EUR", flag: "🇪🇺", label: "Euro", amount: "5,275.00" },
  { code: "GBP", flag: "🇬🇧", label: "British pound", amount: "2,625.00" },
  { code: "NGN", flag: "🇳🇬", label: "Nigerian naira", amount: "18,231,650.00" },
];

const checkItems = [
  "Hold multiple currencies in one account",
  "Transfer money in seconds, across the globe",
  "Sell for local currencies at the best rate",
];

export default function MulticurrencySection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold text-[#ec4ea0]">
              Multi-currency
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#190a33] sm:text-4xl">
              One account for 35+ currencies around the world
            </h2>
            <p className="mt-4 text-base leading-7 text-[#190a33]/60">
              Hold and manage multiple currencies in a single multi-currency
              account designed for global commerce.
            </p>

            <ul className="mt-7 space-y-4">
              {checkItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckIcon className="h-5 w-5 text-[#ec4ea0]" />
                  <span className="text-sm font-medium text-[#190a33]/80">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/multicurrency-account"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#190a33]"
            >
              Learn more
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-3xl bg-[#f4f3f7] p-6 sm:p-8">
            <div className="space-y-3">
              {balances.map((balance) => (
                <div
                  key={balance.code}
                  className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm shadow-black/5"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{balance.flag}</span>
                    <div>
                      <p className="text-sm font-semibold text-[#190a33]">
                        {balance.code}
                      </p>
                      <p className="text-xs text-[#190a33]/50">
                        {balance.label}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-[#190a33]">
                    {balance.amount}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
