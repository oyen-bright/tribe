import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";

export default function SendMoneySection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-center text-3xl font-semibold tracking-tight text-[#190a33] sm:text-4xl">
          Fast and secure global payments
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl bg-[#ec4ea0] p-8 text-white sm:p-10">
            <h3 className="text-xl font-semibold">For Individuals</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-white/80">
              Send money to family and friends in over 150 countries, and
              receive money like a local.
            </p>
            <Link
              href="/personal"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#190a33] transition-colors hover:bg-white/90"
            >
              Discover
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <div className="mt-8 flex items-center gap-3">
              <span className="h-16 w-12 rounded-xl bg-white/15" />
              <span className="h-20 w-14 rounded-xl bg-white/25" />
            </div>
          </div>

          <div className="rounded-3xl bg-[#190a33] p-8 text-white sm:p-10">
            <h3 className="text-xl font-semibold">For Businesses</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-white/60">
              Send payments, pay your team, and collect money from clients in
              150+ countries without the complexity.
            </p>
            <Link
              href="/business"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#ec4ea0] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d63d8d]"
            >
              Discover
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <div className="mt-8 flex items-center gap-3">
              <span className="h-16 w-12 rounded-xl bg-white/10" />
              <span className="h-20 w-14 rounded-xl bg-white/15" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
