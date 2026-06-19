export default function Hero() {
  return (
    <section className="bg-zinc-50 px-6 py-20 dark:bg-black sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 lg:flex-row">
        <div className="flex flex-1 flex-col items-start gap-6 text-left">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
            Multicurrency account
          </span>
          <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
            One account. Every currency you need.
          </h1>
          <p className="max-w-md text-lg leading-7 text-zinc-600 dark:text-zinc-400">
            Hold, send, and receive money in multiple currencies without the
            hidden fees. Get local account details and spend anywhere with
            real exchange rates.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#get-started"
              className="flex h-12 items-center justify-center rounded-full bg-zinc-950 px-6 text-base font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Open an account
            </a>
            <a
              href="#currencies"
              className="flex h-12 items-center justify-center rounded-full border border-zinc-300 px-6 text-base font-medium text-zinc-950 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              See supported currencies
            </a>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm rounded-3xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Total balance
            </p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950 dark:text-zinc-50">
              $24,560.18
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {[
                { code: "USD", flag: "US", amount: "12,340.00" },
                { code: "EUR", flag: "EU", amount: "8,120.55" },
                { code: "GBP", flag: "GB", amount: "3,099.63" },
              ].map((row) => (
                <div
                  key={row.code}
                  className="flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-3 dark:bg-zinc-800"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-xs font-semibold text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200">
                      {row.flag}
                    </span>
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      {row.code}
                    </span>
                  </div>
                  <span className="text-zinc-700 dark:text-zinc-300">
                    {row.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
