const currencies = [
  { code: "USD", name: "US Dollar" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "NGN", name: "Nigerian Naira" },
  { code: "ZAR", name: "South African Rand" },
  { code: "AED", name: "UAE Dirham" },
  { code: "INR", name: "Indian Rupee" },
];

export default function CurrencyGrid() {
  return (
    <section
      id="currencies"
      className="border-y border-zinc-200 bg-white px-6 py-20 dark:border-zinc-800 dark:bg-black"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            Supported currencies
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Hold balances and get local account details in over a dozen
            currencies, with more added regularly.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {currencies.map((currency) => (
            <div
              key={currency.code}
              className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-zinc-700 ring-1 ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700">
                {currency.code.slice(0, 2)}
              </span>
              <div>
                <p className="font-medium text-zinc-950 dark:text-zinc-50">
                  {currency.code}
                </p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {currency.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
