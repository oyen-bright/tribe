import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons/Icons";

export default function Hero() {
  return (
    <section className="bg-[#190a33] pb-16 pt-10 text-center">
      <div className="mx-auto max-w-3xl px-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white">
          🎉 New: 3ribe Business is now live
          <Link href="/business" className="font-semibold text-[#ec4ea0]">
            Get started →
          </Link>
        </div>

        <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
          Global payments infrastructure for individuals &amp; businesses
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/60">
          We help individuals and businesses move money across borders and
          collect money across borders — without the complexity of
          traditional banking.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/sign-up"
            className="inline-flex items-center gap-2 rounded-full bg-[#ec4ea0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d63d8d]"
          >
            Create account
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Contact sales
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-4xl px-5">
        <div className="relative flex items-center justify-center gap-4">
          <div className="hidden aspect-[16/10] w-1/3 rounded-2xl bg-gradient-to-br from-[#2c1854] to-[#190a33] shadow-2xl ring-1 ring-white/10 sm:block" />
          <div className="aspect-[9/16] w-1/4 max-w-[220px] rounded-3xl bg-gradient-to-br from-[#0e0420] to-[#2c1854] shadow-2xl ring-1 ring-white/10" />
          <div className="hidden aspect-square w-1/6 rounded-2xl bg-gradient-to-br from-[#ec4ea0] to-[#2c1854] shadow-2xl ring-1 ring-white/10 sm:block" />
        </div>
      </div>
    </section>
  );
}
