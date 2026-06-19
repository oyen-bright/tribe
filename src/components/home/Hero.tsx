import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-gradient-to-b from-indigo-50/70 to-white">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-1.5 text-sm font-medium text-indigo-700 shadow-sm">
            Now available in 30+ countries
            <ArrowRightIcon className="h-4 w-4" />
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Banking without borders
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Open a multicurrency account, send and receive money across the
            globe, and get a card that works everywhere &mdash; all from one
            simple app.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/sign-up"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition-colors hover:bg-indigo-700"
            >
              Get started for free
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/personal"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-8 py-4 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              See how it works
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto mt-16 max-w-5xl pb-10">
          <div className="relative mx-auto aspect-[16/9] w-full max-w-4xl rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-200">
            <div className="flex h-10 items-center gap-1.5 rounded-t-2xl border-b border-slate-100 bg-slate-50 px-4">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            </div>
            <div className="flex h-[calc(100%-2.5rem)] items-center justify-center p-8">
              <div className="grid w-full max-w-md grid-cols-2 gap-3 text-left">
                {[
                  { label: "USD balance", value: "$5,806.35" },
                  { label: "EUR balance", value: "&euro;3,637.76" },
                  { label: "GBP balance", value: "&pound;960.00" },
                  { label: "NGN balance", value: "&#8358;120,500" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <p className="text-xs text-slate-500">{item.label}</p>
                    <p
                      className="mt-1 text-lg font-semibold text-slate-900"
                      dangerouslySetInnerHTML={{ __html: item.value }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute -right-4 bottom-0 hidden h-40 w-24 rotate-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:block lg:right-10">
            <div className="h-6 w-8 rounded-sm bg-amber-300" />
            <p className="mt-6 text-[10px] font-medium text-slate-400">
              3ribe
            </p>
            <p className="mt-3 text-[11px] font-semibold tracking-widest text-slate-700">
              •••• 4242
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
