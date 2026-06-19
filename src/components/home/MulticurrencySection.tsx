import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons/Icons";

const balances = [
  { code: "USD", name: "United States Dollar", amount: "$5,806.35" },
  { code: "EUR", name: "Euro", amount: "&euro;3,637.76" },
  { code: "GBP", name: "Great Britain Pound", amount: "&pound;960.00" },
  { code: "NGN", name: "Nigerian Naira", amount: "&#8358;120,500.00" },
];

const checkItems = [
  "No monthly account fees",
  "Real-time exchange rates",
  "Instant currency conversion",
  "Free virtual and physical cards",
];

export default function MulticurrencySection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              One account, every currency you need
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Hold multiple currencies in a single account and convert
              between them instantly, without the markup banks charge.
            </p>

            <ul className="mt-8 space-y-4">
              {checkItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckIcon className="h-6 w-6 text-indigo-600" />
                  <span className="text-sm font-medium text-slate-700">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href="/multicurrency-account"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Explore multicurrency accounts
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-6 sm:p-8">
            <p className="text-sm font-medium text-slate-500">
              Your balances
            </p>
            <div className="mt-4 space-y-3">
              {balances.map((balance) => (
                <div
                  key={balance.code}
                  className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm shadow-slate-100"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                      {balance.code}
                    </span>
                    <p className="text-sm text-slate-600">{balance.name}</p>
                  </div>
                  <p
                    className="text-sm font-semibold text-slate-900"
                    dangerouslySetInnerHTML={{ __html: balance.amount }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
