import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";

const recipients = [
  { initials: "NG", name: "Lagos, Nigeria", currency: "NGN", amount: "120,500" },
  { initials: "CA", name: "Toronto, Canada", currency: "CAD", amount: "960.00" },
  { initials: "AU", name: "Sydney, Australia", currency: "AUD", amount: "1,240.50" },
];

export default function SendMoneySection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="rounded-3xl bg-indigo-600 p-10 text-white sm:p-14">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Send money to anyone, anywhere
            </h2>
            <p className="mt-4 text-base leading-7 text-indigo-100">
              Move money between countries in seconds with transparent,
              competitive rates and no hidden fees.
            </p>
            <Link
              href="/sign-up"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
            >
              Start sending
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {recipients.map((recipient) => (
              <div
                key={recipient.name}
                className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-5"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                    {recipient.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {recipient.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      Transfer completed
                    </p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-slate-900">
                  {recipient.currency} {recipient.amount}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
