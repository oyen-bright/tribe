const currencyBadges = ["$", "€", "£", "¥"];

export default function MobileAppSection() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Your money, in your pocket
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
              Manage transfers, top-ups and cards on the go with the 3ribe
              app for iOS and Android.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700">
                Download on the App Store
              </span>
              <span className="flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700">
                Get it on Google Play
              </span>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative h-[480px] w-60 rounded-[2.5rem] border-8 border-slate-900 bg-slate-900 shadow-2xl">
              <div className="absolute inset-1 overflow-hidden rounded-[2rem] bg-gradient-to-b from-indigo-50 to-white">
                <div className="p-5">
                  <p className="text-xs text-slate-400">Total balance</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">
                    $9,640.20
                  </p>
                  <div className="mt-6 space-y-2">
                    {["USD", "EUR", "GBP"].map((code) => (
                      <div
                        key={code}
                        className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm shadow-slate-100"
                      >
                        <span className="text-xs font-semibold text-slate-600">
                          {code}
                        </span>
                        <span className="h-2 w-16 rounded-full bg-slate-100" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {currencyBadges.map((symbol, index) => (
              <span
                key={symbol}
                className="absolute hidden h-12 w-12 items-center justify-center rounded-full bg-white text-lg font-semibold text-indigo-600 shadow-lg sm:flex"
                style={{
                  top: `${15 + index * 22}%`,
                  left: index % 2 === 0 ? "-1rem" : undefined,
                  right: index % 2 !== 0 ? "-1rem" : undefined,
                }}
              >
                {symbol}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
