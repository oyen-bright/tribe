import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";

export default function InfoFeatureSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 rounded-3xl bg-indigo-50 p-10 sm:p-14 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Built for businesses that operate globally
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
              Pay suppliers, pay your team, and reconcile multi-currency
              invoices in one dashboard built for finance teams.
            </p>
            <Link
              href="/business"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Explore business accounts
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm shadow-indigo-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <p className="text-sm font-semibold text-slate-900">
                Invoice #4821
              </p>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                Paid
              </span>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-500">
              <div className="flex justify-between">
                <span>Supplier</span>
                <span className="text-slate-900">Atelier Studio Ltd</span>
              </div>
              <div className="flex justify-between">
                <span>Amount</span>
                <span className="text-slate-900">&euro;12,400.00</span>
              </div>
              <div className="flex justify-between">
                <span>Converted</span>
                <span className="text-slate-900">$13,310.22</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
